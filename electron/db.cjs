'use strict';
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

// state key  ->  SQLite table
const COLLECTIONS = {
  skus: 'skus',
  suppliers: 'suppliers',
  dyeingBatches: 'dyeing_batches',
  customers: 'customers',
  transactions: 'transactions',
  expenses: 'expenses',
  auditLog: 'audit_log',
  closedMonths: 'closed_months',
};

// Virtual generated columns that mirror JSON fields of the `data` column, so
// the JSON documents stay the single source of truth but can be indexed.
// (JSON field -> SQL type). A field that a record doesn't have is simply NULL.
const GENERATED = {
  transactions: { date: 'TEXT', type: 'TEXT', customerId: 'TEXT', supplierId: 'TEXT', skuId: 'TEXT',
    batchId: 'TEXT', shade: 'TEXT', ref: 'TEXT', linkedChallanRef: 'TEXT', voided: 'INTEGER' },
  dyeing_batches: { date: 'TEXT', supplierId: 'TEXT', skuId: 'TEXT', shade: 'TEXT', status: 'TEXT', voided: 'INTEGER' },
  skus: { shade: 'TEXT', voided: 'INTEGER' },
  expenses: { date: 'TEXT', type: 'TEXT', voided: 'INTEGER' },
};
const EXTRA_INDEXES = {
  transactions: [['customerId', 'date'], ['supplierId', 'date'], ['voided', 'date']],
  dyeing_batches: [['supplierId', 'date']],
  expenses: [['voided', 'date']],
};

// Ordered, append-only list. NEVER edit a shipped migration: add a new one.
const MIGRATIONS = [
  {
    version: 1,
    description: 'baseline: kv + one JSON table per collection',
    up(db) {
      db.exec(`CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL);`);
      for (const table of Object.values(COLLECTIONS)) {
        db.exec(`CREATE TABLE IF NOT EXISTS ${table} (
          id TEXT PRIMARY KEY, pos INTEGER NOT NULL, data TEXT NOT NULL);`);
        db.exec(`CREATE INDEX IF NOT EXISTS idx_${table}_pos ON ${table}(pos);`);
      }
    },
  },
  {
    version: 2,
    description: 'generated columns + indexes on date / party / supplier / batch / shade / voided',
    up(db) {
      for (const [table, cols] of Object.entries(GENERATED)) {
        const have = new Set(db.prepare(`PRAGMA table_xinfo(${table})`).all().map((r) => r.name));
        for (const [field, type] of Object.entries(cols)) {
          const col = `g_${field}`;
          if (!have.has(col)) {
            db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${type} GENERATED ALWAYS AS (json_extract(data, '$.${field}')) VIRTUAL`);
          }
          db.exec(`CREATE INDEX IF NOT EXISTS idx_${table}_${col} ON ${table}(${col})`);
        }
      }
      for (const [table, list] of Object.entries(EXTRA_INDEXES)) {
        for (const cols of list) {
          const c = cols.map((f) => `g_${f}`);
          db.exec(`CREATE INDEX IF NOT EXISTS idx_${table}_${c.join('_')} ON ${table}(${c.join(', ')})`);
        }
      }
    },
  },
  {
    version: 3,
    description: 'auth table: owner/munshi credentials (scrypt hashes only)',
    up(db) {
      db.exec(`CREATE TABLE IF NOT EXISTS auth (
        role TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, salt TEXT NOT NULL,
        hash TEXT NOT NULL, params TEXT NOT NULL, updated_at TEXT NOT NULL);`);
    },
  },
  {
    version: 4,
    description: 'audit_log: append-only triggers + indexed columns',
    up(db) {
      const have = new Set(db.prepare('PRAGMA table_xinfo(audit_log)').all().map((r) => r.name));
      for (const f of ['timestamp', 'action', 'ref', 'actor']) {
        if (!have.has(`g_${f}`)) {
          db.exec(`ALTER TABLE audit_log ADD COLUMN g_${f} TEXT GENERATED ALWAYS AS (json_extract(data, '$.${f}')) VIRTUAL`);
        }
        db.exec(`CREATE INDEX IF NOT EXISTS idx_audit_log_g_${f} ON audit_log(g_${f})`);
      }
      // Entries can be added, never removed or rewritten (pos, a display hint, may still change).
      db.exec(`CREATE TRIGGER IF NOT EXISTS audit_log_no_delete BEFORE DELETE ON audit_log
        BEGIN SELECT RAISE(ABORT, 'audit_log is append-only: entries cannot be deleted'); END;`);
      db.exec(`CREATE TRIGGER IF NOT EXISTS audit_log_no_edit BEFORE UPDATE OF id, data ON audit_log
        BEGIN SELECT RAISE(ABORT, 'audit_log is append-only: entries cannot be edited'); END;`);
    },
  },
];
const SCHEMA_VERSION = MIGRATIONS[MIGRATIONS.length - 1].version;

// Append-only guards for audit_log. Re-checked on EVERY start (not only at migration time), so a
// trigger that was dropped or neutered by an outside tool is put back and the event is audited.
const AUDIT_TRIGGERS = {
  audit_log_no_delete: `CREATE TRIGGER audit_log_no_delete BEFORE DELETE ON audit_log
    BEGIN SELECT RAISE(ABORT, 'audit_log is append-only: entries cannot be deleted'); END;`,
  audit_log_no_edit: `CREATE TRIGGER audit_log_no_edit BEFORE UPDATE OF id, data ON audit_log
    BEGIN SELECT RAISE(ABORT, 'audit_log is append-only: entries cannot be edited'); END;`,
};
const SEAL_KEY = 'integrity.auditSeal'; // {count}: audit rows can only grow, so a smaller count = rows removed outside the app

// Full SQLite integrity check on an open handle. Returns 'ok' or a short description of the problems.
function integrityVerdict(handle) {
  const rows = handle.prepare('PRAGMA integrity_check').all();
  const msgs = rows.map((r) => String(Object.values(r)[0]));
  return msgs.length === 1 && msgs[0] === 'ok' ? 'ok' : msgs.slice(0, 3).join('; ');
}

// Turn low-level SQLite errors into something a shop owner can act on.
function friendlyError(err) {
  const m = err && err.message ? err.message : String(err);
  if (/full/i.test(m)) return `Disk is full - free some space and try again. (${m})`;
  if (/locked|busy/i.test(m)) return `Database is busy (locked by another program). Close other copies of LoomFlow and retry. (${m})`;
  if (/readonly|read-only|permission/i.test(m)) return `Database file is read-only or access was denied. (${m})`;
  if (/malformed|corrupt|not a database|disk image/i.test(m)) return `Database file looks corrupted. Do not delete anything - restore the latest backup from Settings. (${m})`;
  if (/I\/O|disk I/i.test(m)) return `Disk read/write error - check the drive. (${m})`;
  return m;
}

class LoomflowDB {
  constructor(file, opts = {}) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    this.file = file;
    this.dirty = false; // true when data changed since the last backup
    this.backupDir = opts.backupDir || null;
    this.inTx = false;
    this.integrityNotes = [];
    this.sealCount = null;
    this.pendingNotify = [];
    this.auditListener = null; // (entry) => void, fired after commit for main-process audit entries
    this.actorProvider = null; // () => ({ actor, actorRole }) | null
    this.db = new DatabaseSync(file);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec('PRAGMA synchronous = FULL;'); // fsync every commit: survives power cuts
    this.db.exec('PRAGMA foreign_keys = ON;');
    this.db.exec('PRAGMA busy_timeout = 5000;');

    try {
      const verdict = integrityVerdict(this.db);
      if (verdict !== 'ok') throw new Error(`Integrity check failed: ${verdict}`);
      this._migrate(opts.backupDir);
      this.integrityNotes = this._ensureAuditGuards();
    } catch (err) {
      try { this.db.close(); } catch (_) { /* ignore */ }
      throw err;
    }

    this.stmts = {};
    for (const table of Object.values(COLLECTIONS)) {
      this.stmts[table] = {
        upsert: this.db.prepare(
          `INSERT INTO ${table}(id, pos, data) VALUES(?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET pos = excluded.pos, data = excluded.data`
        ),
        del: table === 'audit_log' ? null : this.db.prepare(`DELETE FROM ${table} WHERE id = ?`),
        all: this.db.prepare(
          table === 'audit_log'
            ? 'SELECT id, pos, data FROM audit_log ORDER BY g_timestamp DESC, pos ASC'
            : `SELECT id, pos, data FROM ${table} ORDER BY pos ASC`
        ),
      };
    }
    this.auditInsert = this.db.prepare('INSERT OR IGNORE INTO audit_log(id, pos, data) VALUES(?, ?, ?)');
    this.kvGet = this.db.prepare('SELECT value FROM kv WHERE key = ?');
    this.kvSet = this.db.prepare(
      `INSERT INTO kv(key, value) VALUES(?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`
    );
    this._loadCache();
  }

  _migrate(backupDir) {
    this.db.exec(`CREATE TABLE IF NOT EXISTS schema_version (
      version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL, description TEXT);`);
    const row = this.db.prepare('SELECT MAX(version) AS v FROM schema_version').get();
    let current = row && row.v != null ? Number(row.v) : 0;
    if (current > SCHEMA_VERSION) {
      throw new Error(`This database was created by a newer LoomFlow (schema v${current}, this app supports v${SCHEMA_VERSION}). Update the app - your data was not touched.`);
    }
    const pending = MIGRATIONS.filter((m) => m.version > current);
    if (!pending.length) return;
    const hasData = !!this.db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='kv'").get();
    if (hasData && backupDir) { // safety copy before touching an existing database
      try {
        fs.mkdirSync(backupDir, { recursive: true });
        const snap = path.join(backupDir, `loomflow-pre-migration-v${current}-to-v${SCHEMA_VERSION}.db`);
        fs.rmSync(snap, { force: true });
        this.db.exec(`VACUUM INTO '${snap.replace(/'/g, "''")}'`);
      } catch (_) { /* a failed courtesy copy must not block startup; migration is transactional */ }
    }
    for (const m of pending) {
      this.db.exec('BEGIN IMMEDIATE');
      try {
        m.up(this.db);
        this.db.prepare('INSERT INTO schema_version(version, applied_at, description) VALUES(?, ?, ?)')
          .run(m.version, new Date().toISOString(), m.description);
        this.db.exec('COMMIT');
      } catch (err) {
        try { this.db.exec('ROLLBACK'); } catch (_) { /* ignore */ }
        throw new Error(`Database upgrade to v${m.version} failed and was rolled back: ${friendlyError(err)}`);
      }
    }
    this.db.exec(`PRAGMA user_version = ${SCHEMA_VERSION};`);
  }

  // Puts back missing / neutered audit triggers and compares the audit row count with the stored seal.
  // Returns notes; flushIntegrityNotes() turns them into audit entries once the DB is fully open.
  _ensureAuditGuards() {
    const notes = [];
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const have = new Map(this.db.prepare("SELECT name, sql FROM sqlite_master WHERE type='trigger' AND tbl_name='audit_log'").all().map((r) => [r.name, String(r.sql || '')]));
      for (const [name, sql] of Object.entries(AUDIT_TRIGGERS)) {
        const cur = have.get(name);
        const healthy = cur && /RAISE\s*\(\s*ABORT/i.test(cur) && !/\bWHEN\b/i.test(cur);
        if (healthy) continue;
        this.db.exec(`DROP TRIGGER IF EXISTS ${name}`);
        this.db.exec(sql);
        notes.push({ code: 'AUDIT_TRIGGER_RESTORED', detail: `Audit protection trigger "${name}" was ${cur ? 'altered' : 'missing'} and has been re-created` });
      }
      const count = Number(this.db.prepare('SELECT COUNT(*) AS c FROM audit_log').get().c);
      const row = this.db.prepare('SELECT value FROM kv WHERE key = ?').get(SEAL_KEY);
      let sealed = null;
      try { sealed = row ? Number(JSON.parse(row.value).count) : null; } catch (_) { sealed = null; }
      if (sealed !== null && Number.isFinite(sealed) && count < sealed) {
        notes.push({ code: 'AUDIT_ROWS_MISSING', detail: `Audit log has ${count} entries but ${sealed} were recorded earlier: ${sealed - count} entries were removed outside LoomFlow` });
      }
      this.db.prepare('INSERT INTO kv(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
        .run(SEAL_KEY, JSON.stringify({ count: Math.max(count, sealed || 0) }));
      this.sealCount = Math.max(count, sealed || 0);
      this.db.exec('COMMIT');
    } catch (err) {
      try { this.db.exec('ROLLBACK'); } catch (_) { /* ignore */ }
      throw err;
    }
    return notes;
  }

  // Call once after open: records what _ensureAuditGuards found in the (append-only) audit log itself.
  flushIntegrityNotes() {
    const notes = this.integrityNotes || [];
    this.integrityNotes = [];
    for (const n of notes) {
      try { this.appendAudit({ action: n.code, ref: '-', detail: n.detail, actor: 'system', actorRole: '-' }); } catch (_) { /* best effort */ }
    }
    return notes;
  }

  integrityCheck() {
    return integrityVerdict(this.db);
  }

  schemaVersion() {
    return SCHEMA_VERSION;
  }

  // id -> {pos, data} per table; lets save() write only what changed
  _loadCache() {
    this.cache = {};
    for (const table of Object.values(COLLECTIONS)) {
      const m = new Map();
      for (const row of this.stmts[table].all.all()) {
        m.set(row.id, { pos: Number(row.pos), data: row.data });
      }
      this.cache[table] = m;
    }
    let min = 0;
    for (const v of this.cache.audit_log.values()) if (v.pos < min) min = v.pos;
    this.auditMinPos = min; // new audit rows go below this, so they sort first when timestamps tie
  }

  // Returns null when nothing has ever been saved (fresh database).
  load() {
    const settingsRow = this.kvGet.get('settings');
    if (!settingsRow) return null;
    const state = {};
    for (const [key, table] of Object.entries(COLLECTIONS)) {
      state[key] = this.stmts[table].all.all().map((r) => {
        try { return JSON.parse(r.data); } catch (_) {
          throw new Error(`Record "${r.id}" in ${table} is unreadable. Nothing was changed - restore a backup from Settings.`);
        }
      });
    }
    state.settings = JSON.parse(settingsRow.value);
    const seq = this.kvGet.get('nextSeq');
    state.nextSeq = seq ? Number(seq.value) : 1001;
    return state;
  }

  // Runs fn inside ONE immediate transaction (re-entrant). Everything inside commits together or not at all.
  tx(fn) {
    if (this.inTx) return fn();
    this.db.exec('BEGIN IMMEDIATE');
    this.inTx = true;
    this.pendingNotify = [];
    try {
      const out = fn();
      const n = this.cache.audit_log.size;
      if (n !== this.sealCount) { // audit rows only grow; remember the high-water mark (same transaction)
        this.kvSet.run(SEAL_KEY, JSON.stringify({ count: Math.max(n, this.sealCount || 0) }));
        this.sealCount = Math.max(n, this.sealCount || 0);
      }
      this.db.exec('COMMIT');
      this.inTx = false;
      this.dirty = true;
      const notify = this.pendingNotify;
      this.pendingNotify = [];
      if (this.auditListener) notify.forEach((e) => { try { this.auditListener(e); } catch (_) { /* ignore */ } });
      return out;
    } catch (err) {
      try { this.db.exec('ROLLBACK'); } catch (_) { /* ignore */ }
      this.inTx = false;
      this.pendingNotify = [];
      this._loadCache(); // cache may be ahead of disk after a rollback
      try { // so may the seal
        const r = this.kvGet.get(SEAL_KEY);
        this.sealCount = r ? Number(JSON.parse(r.value).count) : null;
      } catch (_) { this.sealCount = null; }
      throw err;
    }
  }

  static _ids(items) {
    const seen = new Set();
    return items.map((item, pos) => {
      let id = null;
      if (item !== null && typeof item === 'object') {
        if (item.id !== undefined && item.id !== null) id = String(item.id);
      } else if (item !== undefined && item !== null) {
        id = String(item); // primitives (e.g. closed month strings)
      }
      if (id === null || seen.has(id)) id = `~${pos}`; // missing or duplicate id
      seen.add(id);
      return id;
    });
  }

  // A save that would delete most records (e.g. "wipe all data") first keeps a safety snapshot.
  _guardBulkDelete(state) {
    if (!this.backupDir) return;
    let existing = 0;
    let doomed = 0;
    for (const [key, table] of Object.entries(COLLECTIONS)) {
      if (table === 'audit_log') continue;
      const keep = new Set(LoomflowDB._ids(state[key]));
      const cache = this.cache[table];
      existing += cache.size;
      for (const id of cache.keys()) if (!keep.has(id)) doomed += 1;
    }
    if (doomed < 10 || doomed * 2 < existing) return;
    try {
      fs.mkdirSync(this.backupDir, { recursive: true });
      const snap = path.join(this.backupDir, `loomflow-pre-bulk-delete-${new Date().toISOString().replace(/[:.]/g, '-')}.db`);
      this.backupTo(snap);
      fs.readdirSync(this.backupDir).filter((f) => f.startsWith('loomflow-pre-bulk-delete-')).sort().reverse()
        .slice(5).forEach((f) => fs.rmSync(path.join(this.backupDir, f), { force: true }));
    } catch (err) {
      throw new Error(`Save stopped: could not take a safety snapshot before deleting ${doomed} records (${friendlyError(err)}). Nothing was changed.`);
    }
  }

  save(state) {
    if (!state || typeof state !== 'object') throw new Error('Invalid state payload');
    // A malformed payload must never be read as "delete everything".
    for (const key of Object.keys(COLLECTIONS)) {
      if (!Array.isArray(state[key])) throw new Error(`Save rejected: "${key}" is missing or invalid. Nothing was changed.`);
    }
    this._guardBulkDelete(state);
    try {
      this.tx(() => {
        for (const [key, table] of Object.entries(COLLECTIONS)) {
          if (table === 'audit_log') this._syncAudit(state[key]);
          else this._syncTable(table, state[key]);
        }
        this.kvSet.run('settings', JSON.stringify(state.settings || {}));
        this.kvSet.run('nextSeq', String(state.nextSeq != null ? state.nextSeq : 1001));
      });
    } catch (err) {
      throw new Error(friendlyError(err));
    }
  }

  _syncTable(table, items) {
    const cache = this.cache[table];
    const { upsert, del } = this.stmts[table];
    const ids = LoomflowDB._ids(items);
    items.forEach((item, pos) => {
      const id = ids[pos];
      const data = JSON.stringify(item);
      const prev = cache.get(id);
      if (!prev || prev.data !== data || prev.pos !== pos) {
        upsert.run(id, pos, data);
        cache.set(id, { pos, data });
      }
    });
    const keep = new Set(ids);
    for (const id of Array.from(cache.keys())) {
      if (!keep.has(id)) {
        del.run(id);
        cache.delete(id);
      }
    }
  }

  // audit_log is append-only: unseen ids are inserted, nothing is ever updated or deleted.
  _syncAudit(items) {
    const cache = this.cache.audit_log;
    const fresh = [];
    const seen = new Set();
    for (const item of items) {
      if (!item || typeof item !== 'object' || item.id == null) continue;
      const id = String(item.id);
      if (cache.has(id) || seen.has(id)) continue;
      seen.add(id);
      fresh.push([id, item]);
    }
    const who = this.actorProvider ? this.actorProvider() : null;
    for (let i = fresh.length - 1; i >= 0; i--) { // payload is newest-first: insert oldest first
      const [id, raw] = fresh[i];
      const entry = who && !raw.actor ? { ...raw, actor: who.actor } : raw; // stamp the signed-in user
      this._auditPut(id, entry);
    }
  }

  _auditPut(id, entry) {
    const data = JSON.stringify(entry);
    this.auditMinPos -= 1;
    this.auditInsert.run(id, this.auditMinPos, data);
    this.cache.audit_log.set(id, { pos: this.auditMinPos, data });
  }

  // Main-process audit entry (login, credential changes, restore...). Joins the caller's transaction if any.
  appendAudit({ action, ref, detail, actor, actorRole }) {
    const who = this.actorProvider ? this.actorProvider() : null;
    const entry = {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      actorRole: actorRole || (who && who.actorRole) || '-',
      actor: actor || (who && who.actor) || 'system',
      action,
      ref: ref || '-',
      detail: detail || '',
    };
    this.tx(() => {
      this._auditPut(entry.id, entry);
      this.pendingNotify.push(entry);
    });
    return entry;
  }

  exportAudit() {
    return this.db.prepare('SELECT id, pos, data FROM audit_log').all().map((r) => ({ ...r }));
  }

  // After restoring an older backup: bring back audit entries the backup does not have.
  mergeAudit(rows) {
    if (!rows || !rows.length) return;
    this.tx(() => {
      for (const r of rows) {
        if (this.cache.audit_log.has(r.id)) continue;
        this.auditInsert.run(r.id, r.pos, r.data);
        this.cache.audit_log.set(r.id, { pos: Number(r.pos), data: r.data });
      }
    });
  }

  backupTo(target) {
    const norm = (f) => { try { return fs.realpathSync.native(f); } catch (_) { return path.resolve(f); } };
    const live = [this.file, `${this.file}-wal`, `${this.file}-shm`].map(norm);
    const t = path.resolve(String(target));
    const tn = fs.existsSync(t) ? norm(t) : path.join(norm(path.dirname(t)), path.basename(t));
    const same = (a, b) => (process.platform === 'win32' || process.platform === 'darwin' ? a.toLowerCase() === b.toLowerCase() : a === b);
    if (live.some((l) => same(l, tn))) throw new Error('A backup cannot be written over the live database file. Choose a different file name or folder.');
    fs.rmSync(target, { force: true });
    this.db.exec(`VACUUM INTO '${String(target).replace(/'/g, "''")}'`);
  }

  // Credentials live in the same DB (so backups carry them). When an OLD backup that has no
  // credentials is restored, these let the restore keep the current ones instead of resetting to defaults.
  exportAuth() {
    return {
      auth: this.db.prepare('SELECT * FROM auth').all().map((r) => ({ ...r })),
      kv: this.db.prepare("SELECT key, value FROM kv WHERE key LIKE 'auth.%'").all().map((r) => ({ ...r })),
    };
  }

  importAuthIfMissing(snap) {
    if (!snap || !snap.auth || !snap.auth.length) return;
    if (Number(this.db.prepare('SELECT COUNT(*) AS c FROM auth').get().c) > 0) return;
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const ins = this.db.prepare('INSERT INTO auth(role, username, salt, hash, params, updated_at) VALUES(?, ?, ?, ?, ?, ?)');
      snap.auth.forEach((r) => ins.run(r.role, r.username, r.salt, r.hash, r.params, r.updated_at));
      const kv = this.db.prepare('INSERT INTO kv(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
      snap.kv.forEach((r) => kv.run(r.key, r.value));
      this.db.exec('COMMIT');
    } catch (err) {
      try { this.db.exec('ROLLBACK'); } catch (_) { /* ignore */ }
    }
  }

  checkpoint() {
    try { this.db.exec('PRAGMA wal_checkpoint(TRUNCATE);'); } catch (_) { /* ignore */ }
  }

  close() {
    try { this.db.exec('PRAGMA wal_checkpoint(TRUNCATE);'); } catch (_) { /* ignore */ }
    this.db.close();
  }
}

module.exports = { LoomflowDB, COLLECTIONS, SCHEMA_VERSION, friendlyError, integrityVerdict, AUDIT_TRIGGERS };
