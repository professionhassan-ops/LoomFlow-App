'use strict';
// Node-level self-test of the Electron-side logic (db.cjs / auth.cjs / backup.cjs) against a temp folder.
// Run:  node tools/selftest.cjs      (needs Node 22+ for node:sqlite; no Electron required)
// NOTE: this is NOT a substitute for tools/electron-smoke.cjs, which drives the real Electron window.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const { LoomflowDB } = require('../electron/db.cjs');
const { AuthService } = require('../electron/auth.cjs');
const { createBackupManager } = require('../electron/backup.cjs');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'loomflow-selftest-'));
let pass = 0; const fails = [];
const ok = (cond, name) => { if (cond) { pass++; console.log(`  ok   ${name}`); } else { fails.push(name); console.log(`  FAIL ${name}`); } };
const throws = (fn) => { try { fn(); return null; } catch (e) { return String(e.message || e); } };

function stateWith(n, audit = []) {
  const mk = (p, i) => ({ id: `${p}${i}`, name: `${p} ${i}` });
  const state = { settings: { shop: 'T' }, nextSeq: 1001 + n, auditLog: audit };
  for (const k of ['skus', 'suppliers', 'dyeingBatches', 'customers', 'transactions', 'expenses', 'closedMonths']) {
    state[k] = Array.from({ length: n }, (_, i) => (k === 'closedMonths' ? `2026-${i}` : mk(k, i)));
  }
  return state;
}
const aud = (id, action) => ({ id, timestamp: new Date().toISOString(), actorRole: 'OWNER', action, ref: '-', detail: 'x' });

const file = path.join(tmp, 'ud', 'loomflow.db');
const backupDir = path.join(tmp, 'ud', 'backups');
let db = new LoomflowDB(file, { backupDir });
let auth = new AuthService(() => db);
db.actorProvider = () => auth.actor();

console.log('1. audit log append-only + actor stamping');
let r = auth.login('owner@loomflow.pk', 'owner123');
ok(r.ok && r.needsRecoveryKey, 'default owner login works and asks for a recovery key');
db.save(stateWith(3, [aud('a1', 'CREATE')]));
const stamped = JSON.parse(db.db.prepare("SELECT data FROM audit_log WHERE id='a1'").get().data);
ok(stamped.actor === 'owner@loomflow.pk', 'renderer audit entry stamped with signed-in username');
ok(/append-only/.test(throws(() => db.db.exec("DELETE FROM audit_log WHERE id='a1'")) || ''), 'DELETE on audit_log is blocked by trigger');
ok(/append-only/.test(throws(() => db.db.exec("UPDATE audit_log SET data='{}' WHERE id='a1'")) || ''), 'UPDATE of audit_log data is blocked by trigger');
ok(db.integrityCheck() === 'ok', 'PRAGMA integrity_check ok');

console.log('2. wipe keeps audit history (snapshot + append-only)');
const before = db.exportAudit().length;
const big = stateWith(40, [aud('a1', 'CREATE')]);
db.save(big);
const wipe = stateWith(0, [aud('w1', 'DANGER_WIPE'), aud('a1', 'CREATE')]);
db.save(wipe);
ok(db.load().transactions.length === 0, 'records wiped');
const afterIds = db.load().auditLog.map((a) => a.id);
ok(afterIds.includes('a1') && afterIds.includes('w1') && db.exportAudit().length >= before + 1, 'audit history preserved and wipe entry added');
ok(fs.readdirSync(backupDir).some((f) => f.startsWith('loomflow-pre-bulk-delete-')), 'safety snapshot written before bulk delete');
db.save(stateWith(0, [])); // a payload that "forgets" the audit log must not delete rows
ok(db.load().auditLog.length === afterIds.length, 'payload without audit rows does not remove them');

console.log('3. auth flows + atomic audit, no secrets in audit');
r = auth.regenerateKey({});
ok(r.ok && /^[A-Z2-9]{4}(-[A-Z2-9]{4}){3}$/.test(r.key), 'first recovery key created');
const key1 = r.key;
r = auth.recoverVerify({ key: 'AAAA-AAAA-AAAA-AAAA', email: '' });
ok(!r.ok, 'wrong recovery key rejected');
r = auth.recoverVerify({ key: key1, email: '' });
ok(r.ok && r.token, 'forgot-password: correct key accepted');
const res = auth.recoverReset({ token: r.token, newUsername: 'boss@loomflow.pk', newPassword: 'Secret#Pass9', confirmPassword: 'Secret#Pass9' });
ok(res.ok && res.key && res.key !== key1, 'forgot-password: reset ok and key rotated');
ok(!auth.login('owner@loomflow.pk', 'owner123').ok, 'old default password no longer works');
ok(auth.login('boss@loomflow.pk', 'Secret#Pass9').ok, 'new password works');
const cc = auth.changeCredentials({ currentPassword: 'Secret#Pass9', newUsername: 'boss@loomflow.pk', newPassword: 'Another#Pass7', confirmPassword: 'Another#Pass7' });
ok(cc.ok, 'change credentials ok');
const dump = JSON.stringify(db.db.prepare('SELECT data FROM audit_log').all()) + JSON.stringify(db.db.prepare('SELECT * FROM kv').all());
ok(!/Secret#Pass9|Another#Pass7|owner123/.test(dump), 'no plaintext password anywhere in audit_log / kv');
ok(!dump.includes(key1.replace(/-/g, '')) && !dump.includes(key1) && !dump.includes(res.key), 'no plaintext recovery key stored');
const acts = db.load().auditLog.map((a) => a.action);
ok(['LOGIN', 'RECOVERY_KEY_REGENERATED', 'RECOVERY_KEY_VERIFIED', 'PASSWORD_RESET_RECOVERY', 'OWNER_LOGIN_CHANGED'].every((a) => acts.includes(a)), 'LOGIN / key / reset / credential audit events present');
{ // a failing audit insert inside the change must roll the credential change back (main.cjs turns the throw into {ok:false})
  const old = db.appendAudit.bind(db); db.appendAudit = () => { throw new Error('boom'); };
  const err = throws(() => auth.changeCredentials({ currentPassword: 'Another#Pass7', newUsername: 'x@loomflow.pk', newPassword: 'Third#Pass5', confirmPassword: 'Third#Pass5' }));
  db.appendAudit = old;
  ok(err === 'boom', 'failed audit insert aborts the credential change');
}
ok(auth.login('boss@loomflow.pk', 'Another#Pass7').ok, 'credential change rolled back atomically when audit insert fails');

console.log('4. tamper resistance at open');
db.close();
let raw = new DatabaseSync(file);
raw.exec('DROP TRIGGER audit_log_no_delete; DROP TRIGGER audit_log_no_edit;');
raw.exec("DELETE FROM audit_log WHERE id IN (SELECT id FROM audit_log LIMIT 2)"); // tamper with triggers gone
raw.close();
db = new LoomflowDB(file, { backupDir });
auth = new AuthService(() => db); db.actorProvider = () => auth.actor();
const notes = db.flushIntegrityNotes();
ok(notes.some((n) => n.code === 'AUDIT_TRIGGER_RESTORED'), 'dropped triggers are detected and re-created at startup');
ok(notes.some((n) => n.code === 'AUDIT_ROWS_MISSING'), 'removed audit rows are detected (seal) and logged');
ok(/append-only/.test(throws(() => db.db.exec('DELETE FROM audit_log')) || ''), 'triggers active again');
ok(db.load().auditLog.some((a) => a.action === 'AUDIT_ROWS_MISSING'), 'tamper event is itself in the audit log');
// neutered trigger (WHEN 0) is also replaced
db.close();
raw = new DatabaseSync(file);
raw.exec("DROP TRIGGER audit_log_no_delete; CREATE TRIGGER audit_log_no_delete BEFORE DELETE ON audit_log WHEN 0 BEGIN SELECT RAISE(ABORT,'x'); END;");
raw.close();
db = new LoomflowDB(file, { backupDir }); auth = new AuthService(() => db); db.actorProvider = () => auth.actor();
ok(db.flushIntegrityNotes().some((n) => n.code === 'AUDIT_TRIGGER_RESTORED'), 'neutered (WHEN 0) trigger is replaced');

console.log('5. backup / restore');
const dialogCalls = [];
let pick = null;
const dialog = {
  showOpenDialog: async () => ({ canceled: false, filePaths: [pick] }),
  showMessageBox: async () => ({ response: 0 }),
  showSaveDialog: async () => ({ canceled: false, filePath: pick }),
};
let cur = db;
let restored = false;
const bm = createBackupManager({ userData: path.join(tmp, 'ud'), getDb: () => cur, setDb: (d) => { cur = d; }, openDb: () => { const d = new LoomflowDB(file, { backupDir }); d.actorProvider = () => null; return d; }, getWindow: () => null, dialog, shell: {}, onRestored: () => { restored = true; } });
(async () => {
  cur.save(stateWith(5, []));
  const b1 = bm.runBackup('manual');
  ok(b1.ok && fs.existsSync(b1.file), 'manual backup created + verified');
  cur.save(stateWith(9, [])); cur.appendAudit({ action: 'AFTER_BACKUP', ref: '-', detail: 'newer than backup' });
  pick = file;
  let rr = await bm.restore();
  ok(!rr.ok && /live database/.test(rr.error), 'restoring the live DB file onto itself is refused');
  pick = path.join(tmp, 'junk.db'); fs.writeFileSync(pick, Buffer.alloc(4096, 7));
  rr = await bm.restore();
  ok(!rr.ok, 'garbage .db file rejected');
  fs.writeFileSync(pick, 'not sqlite');
  rr = await bm.restore();
  ok(!rr.ok, 'tiny non-SQLite file rejected');
  const corrupt = path.join(tmp, 'corrupt.db'); fs.copyFileSync(b1.file, corrupt);
  const fd = fs.openSync(corrupt, 'r+'); fs.writeSync(fd, Buffer.alloc(900, 0xff), 0, 900, 4096 * 2); fs.closeSync(fd);
  pick = corrupt; rr = await bm.restore();
  ok(!rr.ok, 'bit-damaged backup rejected by integrity check');
  ok(!fs.existsSync(`${file}.restore-tmp`), 'no staging file left behind after rejected restores');
  ok(throws(() => cur.backupTo(file)) !== null && cur.integrityCheck() === 'ok', 'backupTo(live file) refused and live DB intact');
  pick = b1.file; rr = await bm.restore();
  ok(rr.ok && restored, 'valid older backup restored');
  ok(cur.load().transactions.length === 5, 'restored data matches the backup');
  const acts2 = cur.load().auditLog.map((a) => a.action);
  ok(acts2.includes('AFTER_BACKUP') && acts2.includes('BACKUP_RESTORE'), 'audit entries newer than the backup survive the restore');
  ok(fs.readdirSync(backupDir).some((f) => f.startsWith('loomflow-pre-restore-')), 'pre-restore safety snapshot exists');
  ok(cur.integrityCheck() === 'ok', 'integrity_check ok after restore');
  const out = path.join(tmp, 'export.db'); pick = out;
  const ex = await bm.exportOrEmail.call(null) ; // dialog returns response 0 => Save a Copy
  ok(ex.ok && fs.existsSync(out), 'export copy written and verified');
  // startup recovery from a damaged live file
  cur.close(); fs.writeFileSync(file, Buffer.alloc(8192, 1));
  const rec = bm.recoverFromLatest(file);
  ok(rec.ok && fs.existsSync(rec.aside), 'damaged DB kept aside (not deleted) and newest valid backup restored');
  cur = new LoomflowDB(file, { backupDir }); ok(cur.integrityCheck() === 'ok', 'recovered DB opens cleanly');
  cur.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\n${pass} passed, ${fails.length} failed`);
  if (fails.length) { console.log('FAILED:\n - ' + fails.join('\n - ')); process.exit(1); }
})().catch((e) => { console.error('SELFTEST CRASH', e); process.exit(2); });
