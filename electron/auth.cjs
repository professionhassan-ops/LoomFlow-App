'use strict';
// Owner / Munshi credentials, Master Recovery Key and login rate-limiting.
// Everything runs in the Electron main process; passwords and keys are never stored in plain text.
const crypto = require('crypto');

const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64, maxmem: 64 * 1024 * 1024 };
const DEFAULTS = {
  OWNER: { username: 'owner@loomflow.pk', password: 'owner123' },
  MUNSHI: { username: 'munshi@loomflow.pk', password: 'munshi123' },
};
const KEY_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 symbols, no 0/O/1/I -> 80-bit key
const MAX_FAILS = 5;
const BASE_LOCK_SEC = 30;
const MAX_LOCK_SEC = 900;
const MIN_PASSWORD = 6;

const pw = (v) => String(v == null ? '' : v).trim().normalize('NFKC');

function hashSecret(secret) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(secret, salt, SCRYPT.keylen, SCRYPT);
  return { salt: salt.toString('hex'), hash: hash.toString('hex'), params: JSON.stringify({ N: SCRYPT.N, r: SCRYPT.r, p: SCRYPT.p }) };
}

function verifySecret(secret, rec) {
  const prm = JSON.parse(rec.params);
  const expected = Buffer.from(rec.hash, 'hex');
  const got = crypto.scryptSync(secret, Buffer.from(rec.salt, 'hex'), expected.length, { N: prm.N, r: prm.r, p: prm.p, maxmem: SCRYPT.maxmem });
  return got.length === expected.length && crypto.timingSafeEqual(got, expected);
}

function newRecoveryKey() {
  let raw = '';
  for (let i = 0; i < 16; i++) raw += KEY_ALPHABET[crypto.randomInt(0, KEY_ALPHABET.length)];
  return raw.match(/.{4}/g).join('-');
}
const normKey = (k) => String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

function waitText(sec) {
  return sec < 60 ? `${sec} second${sec === 1 ? '' : 's'}` : `${Math.ceil(sec / 60)} minute${Math.ceil(sec / 60) === 1 ? '' : 's'}`;
}

class AuthService {
  constructor(getDb) {
    this.getDb = getDb;
    this.ownerSession = false; // set only by a successful OWNER login in this process
    this.current = null;       // { username, role } of whoever is signed in (audit actor)
    this.tokens = new Map();   // single-use password-reset tokens (memory only)
    this.dummy = null;
  }

  get db() { return this.getDb().db; }

  actor() { return this.current ? { actor: this.current.username, actorRole: this.current.role } : null; }
  _audit(e, bestEffort) { // joins the caller's transaction, so a change and its audit entry commit together
    try { return this.getDb().appendAudit(e); } catch (err) { if (!bestEffort) throw err; return null; }
  }
  _tx(fn) { return this.getDb().tx(fn); }

  // ---- storage helpers -------------------------------------------------
  _kvGet(key) { const r = this.db.prepare('SELECT value FROM kv WHERE key = ?').get(key); return r ? r.value : null; }
  _kvSet(key, val) {
    this.db.prepare('INSERT INTO kv(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').run(key, val);
  }
  _kvDel(key) { this.db.prepare('DELETE FROM kv WHERE key = ?').run(key); }

  _seed() { // idempotent: creates default accounts only when a role has no row yet
    const have = new Set(this.db.prepare('SELECT role FROM auth').all().map((r) => r.role));
    for (const [role, d] of Object.entries(DEFAULTS)) {
      if (have.has(role)) continue;
      const h = hashSecret(d.password);
      this.db.prepare('INSERT INTO auth(role, username, salt, hash, params, updated_at) VALUES(?, ?, ?, ?, ?, ?)')
        .run(role, d.username, h.salt, h.hash, h.params, new Date().toISOString());
    }
  }
  _row(role) { this._seed(); return this.db.prepare('SELECT role, username, salt, hash, params FROM auth WHERE role = ?').get(role); }

  // ---- rate limiting (persisted, so restarting the app does not reset it) ----
  _th(scope) {
    const raw = this._kvGet(`auth.throttle.${scope}`);
    try { return raw ? JSON.parse(raw) : { fails: 0, lockouts: 0, lockUntil: 0 }; } catch (_) { return { fails: 0, lockouts: 0, lockUntil: 0 }; }
  }
  _locked(scope) {
    const left = Math.ceil((this._th(scope).lockUntil - Date.now()) / 1000);
    return left > 0 ? { ok: false, locked: true, retryAfterSec: left, error: `Too many failed attempts. Try again in ${waitText(left)}.` } : null;
  }
  _fail(scope, what, who) {
    const s = this._th(scope);
    s.fails += 1;
    let msg = what;
    if (s.fails >= MAX_FAILS) {
      s.lockouts += 1;
      const sec = Math.min(MAX_LOCK_SEC, BASE_LOCK_SEC * 2 ** (s.lockouts - 1));
      s.lockUntil = Date.now() + sec * 1000;
      s.fails = 0;
      msg = `Too many failed attempts. Try again in ${waitText(sec)}.`;
      this._kvSet(`auth.throttle.${scope}`, JSON.stringify(s));
      this._audit({ action: 'LOGIN_LOCKOUT', actor: String(who || '-').slice(0, 64), actorRole: '-', ref: scope, detail: `Too many failed ${scope} attempts - locked for ${waitText(sec)}` }, true);
      return { ok: false, locked: true, retryAfterSec: sec, error: msg };
    }
    this._kvSet(`auth.throttle.${scope}`, JSON.stringify(s));
    const left = MAX_FAILS - s.fails;
    if (left <= 2) msg += ` (${left} attempt${left === 1 ? '' : 's'} left before a temporary lock)`;
    return { ok: false, error: msg };
  }
  _clear(scope) { this._kvDel(`auth.throttle.${scope}`); }

  // ---- public API --------------------------------------------------------
  status() {
    this._seed();
    const lock = this._locked('login');
    return {
      ownerUsername: this._row('OWNER').username,
      munshiUsername: this._row('MUNSHI').username,
      locked: !!lock,
      retryAfterSec: lock ? lock.retryAfterSec : 0,
    };
  }

  login(username, password) {
    const lock = this._locked('login');
    if (lock) return lock;
    this._seed();
    const key = String(username || '').trim().toLowerCase();
    const secret = pw(password);
    const row = this.db.prepare('SELECT role, username, salt, hash, params FROM auth WHERE username = ?').get(key);
    let ok = false;
    if (row) ok = verifySecret(secret, row);
    else { // same work for unknown users so timing does not reveal valid usernames
      if (!this.dummy) this.dummy = hashSecret(crypto.randomBytes(8).toString('hex'));
      verifySecret(secret, this.dummy);
    }
    if (!ok) { this.ownerSession = false; this.current = null; return this._fail('login', 'Invalid username or password.', key); }
    this._clear('login');
    this.ownerSession = row.role === 'OWNER';
    this.current = { username: row.username, role: row.role };
    this._audit({ action: 'LOGIN', ref: '-', detail: `${row.role} signed in` }, true);
    return { ok: true, role: row.role, username: row.username, needsRecoveryKey: row.role === 'OWNER' && !this._kvGet('auth.recoveryKey') };
  }

  logout() { this.ownerSession = false; this.current = null; return { ok: true }; }

  _needOwner(currentPassword) { // owner session + current password, throttled
    if (!this.ownerSession) return { ok: false, error: 'Please sign out and sign in as Owner again.' };
    const lock = this._locked('login');
    if (lock) return lock;
    if (!verifySecret(pw(currentPassword), this._row('OWNER'))) return this._fail('login', 'Current password is incorrect.', this.current && this.current.username);
    this._clear('login');
    return null;
  }

  ownerInfo() {
    if (!this.ownerSession) return { ok: false, error: 'Owner sign-in required.' };
    const owner = this._row('OWNER');
    let created = null;
    try { created = JSON.parse(this._kvGet('auth.recoveryKey') || 'null'); } catch (_) { /* ignore */ }
    return {
      ok: true,
      username: owner.username,
      recoveryEmail: this._kvGet('auth.recoveryEmail') || '',
      hasRecoveryKey: !!created,
      recoveryKeyCreatedAt: created ? created.createdAt : null,
      usingDefaultPassword: verifySecret(DEFAULTS.OWNER.password, owner),
    };
  }

  _validUsername(u, otherRole) {
    const name = String(u || '').trim().toLowerCase();
    if (!/^\S{3,64}$/.test(name)) return { error: 'Username must be 3-64 characters with no spaces.' };
    const other = this._row(otherRole);
    if (other && other.username === name) return { error: 'That username is already used by the Munshi account.' };
    return { name };
  }
  _validPassword(p, confirm) {
    if (p.length < MIN_PASSWORD) return `New password must be at least ${MIN_PASSWORD} characters.`;
    if (p !== confirm) return 'New password and confirmation do not match.';
    return null;
  }

  changeCredentials({ currentPassword, newUsername, newPassword, confirmPassword }) {
    const bad = this._needOwner(currentPassword);
    if (bad) return bad;
    const owner = this._row('OWNER');
    const u = this._validUsername(newUsername, 'MUNSHI');
    if (u.error) return { ok: false, error: u.error };
    const np = pw(newPassword);
    const changePw = np.length > 0;
    if (changePw) {
      const e = this._validPassword(np, pw(confirmPassword));
      if (e) return { ok: false, error: e };
    }
    if (!changePw && u.name === owner.username) return { ok: false, error: 'Nothing to change.' };
    const h = changePw ? hashSecret(np) : null;
    this._tx(() => {
      if (changePw) {
        this.db.prepare("UPDATE auth SET username = ?, salt = ?, hash = ?, params = ?, updated_at = ? WHERE role = 'OWNER'")
          .run(u.name, h.salt, h.hash, h.params, new Date().toISOString());
      } else {
        this.db.prepare("UPDATE auth SET username = ?, updated_at = ? WHERE role = 'OWNER'").run(u.name, new Date().toISOString());
      }
      const what = [changePw ? 'password changed' : null, u.name !== owner.username ? `username ${owner.username} -> ${u.name}` : null].filter(Boolean).join(', ');
      this._audit({ action: 'OWNER_LOGIN_CHANGED', ref: '-', detail: `Owner ${what}`, actor: owner.username, actorRole: 'OWNER' });
    });
    if (this.current) this.current.username = u.name;
    return { ok: true, username: u.name, passwordChanged: changePw };
  }

  setRecoveryEmail({ currentPassword, email }) {
    const bad = this._needOwner(currentPassword);
    if (bad) return bad;
    const e = String(email || '').trim().toLowerCase();
    if (e && (e.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))) return { ok: false, error: 'Enter a valid email address.' };
    this._tx(() => {
      if (e) this._kvSet('auth.recoveryEmail', e); else this._kvDel('auth.recoveryEmail');
      this._audit({ action: 'RECOVERY_EMAIL_CHANGED', ref: '-', detail: e ? `Recovery email set to ${e}` : 'Recovery email removed' });
    });
    return { ok: true, email: e };
  }

  _storeNewKey() {
    const key = newRecoveryKey();
    const h = hashSecret(normKey(key));
    this._kvSet('auth.recoveryKey', JSON.stringify({ ...h, createdAt: new Date().toISOString() }));
    return key;
  }

  // First key (none exists yet) needs only the owner session; replacing one also needs the current password.
  regenerateKey({ currentPassword }) {
    if (!this.ownerSession) return { ok: false, error: 'Please sign out and sign in as Owner again.' };
    if (this._kvGet('auth.recoveryKey')) {
      const bad = this._needOwner(currentPassword);
      if (bad) return bad;
    }
    const existed = !!this._kvGet('auth.recoveryKey');
    let key;
    this._tx(() => {
      key = this._storeNewKey();
      this._audit({ action: 'RECOVERY_KEY_REGENERATED', ref: '-', detail: existed ? 'Master recovery key replaced' : 'Master recovery key created' });
    });
    return { ok: true, key };
  }

  // Used by print / email so only the real key (never arbitrary text) can be sent out.
  keyMatches(key) {
    try {
      const rec = JSON.parse(this._kvGet('auth.recoveryKey') || 'null');
      const n = normKey(key);
      return !!rec && n.length === 16 && verifySecret(n, rec);
    } catch (_) { return false; }
  }
  recoveryEmail() { return this._kvGet('auth.recoveryEmail') || ''; }

  recoverVerify({ key, email }) {
    const lock = this._locked('recovery');
    if (lock) return lock;
    const rec = this._kvGet('auth.recoveryKey');
    if (!rec) return { ok: false, error: 'No recovery key has been created on this computer yet.' };
    const keyOk = this.keyMatches(key);
    const onFile = this.recoveryEmail();
    const emailOk = !onFile || String(email || '').trim().toLowerCase() === onFile;
    if (!keyOk || !emailOk) return this._fail('recovery', 'Recovery key or recovery email did not match.', 'recovery');
    this._clear('recovery');
    this._audit({ action: 'RECOVERY_KEY_VERIFIED', ref: '-', detail: 'Recovery key accepted for password reset', actor: this._row('OWNER').username, actorRole: 'OWNER' }, true);
    this.tokens.clear();
    const token = crypto.randomBytes(24).toString('hex');
    this.tokens.set(token, Date.now() + 10 * 60 * 1000);
    return { ok: true, token, username: this._row('OWNER').username };
  }

  recoverReset({ token, newUsername, newPassword, confirmPassword }) {
    const exp = this.tokens.get(token);
    if (!exp || exp < Date.now()) { this.tokens.delete(token); return { ok: false, error: 'Recovery session expired. Start again.' }; }
    const np = pw(newPassword);
    const e = this._validPassword(np, pw(confirmPassword));
    if (e) return { ok: false, error: e };
    const u = this._validUsername(newUsername || this._row('OWNER').username, 'MUNSHI');
    if (u.error) return { ok: false, error: u.error };
    this.tokens.delete(token);
    const h = hashSecret(np);
    let key;
    this._tx(() => {
      this.db.prepare("UPDATE auth SET username = ?, salt = ?, hash = ?, params = ?, updated_at = ? WHERE role = 'OWNER'")
        .run(u.name, h.salt, h.hash, h.params, new Date().toISOString());
      this._clear('login');
      key = this._storeNewKey(); // the used key is retired; the new one is shown once
      this._audit({ action: 'PASSWORD_RESET_RECOVERY', ref: '-', detail: 'Owner password reset with the Master Recovery Key; key rotated', actor: u.name, actorRole: 'OWNER' });
    });
    return { ok: true, username: u.name, key };
  }
}

module.exports = { AuthService, hashSecret, verifySecret, DEFAULTS };
