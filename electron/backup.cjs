'use strict';
// Automatic + manual backups for the LoomFlow SQLite database.
//   local : <userData>/backups            (last 15 automatic snapshots kept)
//   second: any folder the user picks     (OneDrive / Google Drive / USB), same files copied there
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const { SCHEMA_VERSION, friendlyError, integrityVerdict } = require('./db.cjs');

const KEEP = 15;           // automatic backups kept (local and secondary)
const KEEP_SAFETY = 10;    // pre-restore safety snapshots kept
const KEEP_EXPORTS = 5;
const AUTO = 'loomflow-auto-';
const SAFETY = 'loomflow-pre-restore-';
const DEFAULTS = { secondaryDir: null, autoEnabled: true, intervalHours: 6, lastBackupAt: 0, lastError: null, lastSecondaryError: null };

function stamp(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

function listBy(dir, prefix) {
  try {
    return fs.readdirSync(dir).filter((f) => f.startsWith(prefix) && f.endsWith('.db')).sort().reverse();
  } catch (_) { return []; }
}

function prune(dir, prefix, keep) {
  listBy(dir, prefix).slice(keep).forEach((f) => fs.rmSync(path.join(dir, f), { force: true }));
}

// Opens a .db file read-only and proves it is a healthy LoomFlow database.
function validate(file) {
  let d;
  try {
    const st = fs.statSync(file);
    if (!st.isFile() || st.size < 512) return { ok: false, error: 'This file is empty or is not a SQLite database.' };
    const fd = fs.openSync(file, 'r');
    try { // every SQLite file starts with this 16-byte header
      const head = Buffer.alloc(16);
      fs.readSync(fd, head, 0, 16, 0);
      if (head.toString('latin1') !== 'SQLite format 3\0') return { ok: false, error: 'This is not a SQLite database file.' };
    } finally { fs.closeSync(fd); }
    d = new DatabaseSync(file, { readOnly: true });
    const verdict = integrityVerdict(d); // full PRAGMA integrity_check, not the shallow quick_check
    if (verdict !== 'ok') return { ok: false, error: `The file failed the SQLite integrity check (${verdict}).` };
    const names = d.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
    for (const need of ['kv', 'skus', 'transactions']) {
      if (!names.includes(need)) return { ok: false, error: 'This is not a LoomFlow database backup.' };
    }
    let version = 1;
    if (names.includes('schema_version')) {
      const r = d.prepare('SELECT MAX(version) AS v FROM schema_version').get();
      if (r && r.v != null) version = Number(r.v);
    }
    if (version > SCHEMA_VERSION) return { ok: false, error: `This backup is from a newer LoomFlow (schema v${version}). Update the app first.` };
    const tx = Number(d.prepare('SELECT COUNT(*) AS c FROM transactions').get().c);
    return { ok: true, version, transactions: tx };
  } catch (err) {
    return { ok: false, error: friendlyError(err) };
  } finally {
    try { if (d) d.close(); } catch (_) { /* ignore */ }
  }
}

function samePath(a, b) {
  const norm = (f) => { try { return fs.realpathSync.native(f); } catch (_) { return path.resolve(f); } };
  const x = norm(a); const y = norm(b);
  return process.platform === 'win32' || process.platform === 'darwin' ? x.toLowerCase() === y.toLowerCase() : x === y;
}

// Windows antivirus / indexers briefly lock freshly written files; retry instead of failing a restore.
function renameRetry(from, to, tries = 6) {
  for (let i = 0; ; i++) {
    try { fs.renameSync(from, to); return; } catch (err) {
      if (i >= tries - 1 || !/EBUSY|EPERM|EACCES/.test(String(err && err.code))) throw err;
      const until = Date.now() + 150 * (i + 1);
      while (Date.now() < until) { /* short synchronous wait: the app is mid-restore and idle */ }
    }
  }
}

function createBackupManager({ userData, getDb, setDb, openDb, getWindow, dialog, shell, onRestored }) {
  const localDir = path.join(userData, 'backups');
  const exportDir = path.join(userData, 'exports');
  const cfgFile = path.join(userData, 'backup-config.json');
  let cfg = { ...DEFAULTS };
  let timer = null;

  function loadCfg() {
    try { cfg = { ...DEFAULTS, ...JSON.parse(fs.readFileSync(cfgFile, 'utf8')) }; } catch (_) { cfg = { ...DEFAULTS }; }
  }
  function saveCfg() {
    try {
      fs.mkdirSync(userData, { recursive: true });
      fs.writeFileSync(`${cfgFile}.tmp`, JSON.stringify(cfg, null, 2));
      fs.renameSync(`${cfgFile}.tmp`, cfgFile);
    } catch (_) { /* config is a convenience; never block on it */ }
  }

  // Create one clean snapshot (VACUUM INTO) + verify it + copy to the secondary folder.
  function runBackup(reason) {
    const db = getDb();
    if (!db) return { ok: false, error: 'Database is not open.' };
    const name = `${AUTO}${stamp()}-${reason}.db`;
    const dest = path.join(localDir, name);
    try {
      fs.mkdirSync(localDir, { recursive: true });
      db.checkpoint();
      db.backupTo(dest);
      const v = validate(dest);
      if (!v.ok) throw new Error(`Backup verification failed: ${v.error}`);
    } catch (err) {
      fs.rmSync(dest, { force: true });
      cfg.lastError = `${new Date().toLocaleString()}: ${friendlyError(err)}`;
      saveCfg();
      return { ok: false, error: friendlyError(err) };
    }
    prune(localDir, AUTO, KEEP);

    let secondaryError = null;
    let secondaryFile = null;
    if (cfg.secondaryDir) {
      try {
        fs.mkdirSync(cfg.secondaryDir, { recursive: true });
        secondaryFile = path.join(cfg.secondaryDir, name);
        fs.copyFileSync(dest, `${secondaryFile}.part`); // cloud clients ignore .part until renamed
        const cv = validate(`${secondaryFile}.part`); // a flaky USB stick must not get a silently broken copy
        if (!cv.ok || fs.statSync(`${secondaryFile}.part`).size !== fs.statSync(dest).size) {
          throw new Error(`copy did not verify (${cv.ok ? 'size differs' : cv.error})`);
        }
        renameRetry(`${secondaryFile}.part`, secondaryFile);
        prune(cfg.secondaryDir, AUTO, KEEP);
      } catch (err) {
        if (secondaryFile) fs.rmSync(`${secondaryFile}.part`, { force: true });
        secondaryFile = null;
        secondaryError = `Could not copy to "${cfg.secondaryDir}": ${friendlyError(err)}`;
      }
    }
    db.dirty = false;
    cfg.lastBackupAt = Date.now();
    cfg.lastError = null;
    cfg.lastSecondaryError = secondaryError;
    saveCfg();
    return { ok: true, file: dest, secondaryFile, secondaryError };
  }

  // Skips when nothing changed since the previous backup, so the 15 slots hold useful history.
  function maybeAuto(reason) {
    const db = getDb();
    if (!cfg.autoEnabled || !db) return null;
    if (!db.dirty && cfg.lastBackupAt) return null;
    return runBackup(reason);
  }

  function tick() {
    const due = Date.now() - (cfg.lastBackupAt || 0) >= cfg.intervalHours * 3600 * 1000;
    if (due) maybeAuto('scheduled');
  }

  function start() {
    loadCfg();
    const db = getDb();
    if (db) { // changes since last backup (even if the app was killed before a backup)?
      let m = 0;
      for (const f of [db.file, `${db.file}-wal`]) { try { m = Math.max(m, fs.statSync(f).mtimeMs); } catch (_) { /* ignore */ } }
      db.dirty = m > (cfg.lastBackupAt || 0);
    }
    setTimeout(tick, 20000).unref();
    timer = setInterval(tick, 15 * 60 * 1000);
    timer.unref();
  }

  function stop() { // call on quit, before the DB is closed
    if (timer) clearInterval(timer);
    return maybeAuto('exit');
  }

  function info() {
    const db = getDb();
    return {
      dir: localDir,
      secondaryDir: cfg.secondaryDir,
      autoEnabled: cfg.autoEnabled,
      intervalHours: cfg.intervalHours,
      lastBackupAt: cfg.lastBackupAt || null,
      lastError: cfg.lastError,
      lastSecondaryError: cfg.lastSecondaryError,
      count: listBy(localDir, AUTO).length,
      keep: KEEP,
      schemaVersion: SCHEMA_VERSION,
      dbFile: db ? db.file : null,
    };
  }

  async function chooseFolder() {
    const { canceled, filePaths } = await dialog.showOpenDialog(getWindow(), {
      title: 'Choose secondary backup folder (OneDrive / Google Drive / external drive)',
      properties: ['openDirectory', 'createDirectory'],
    });
    if (canceled || !filePaths[0]) return { ok: false, canceled: true };
    const dir = filePaths[0];
    const dbd = getDb() ? path.dirname(getDb().file) : null;
    if (samePath(dir, localDir) || (dbd && samePath(dir, dbd))) {
      return { ok: false, error: 'Choose a folder on another drive, OneDrive or USB stick - not the folder LoomFlow already uses.' };
    }
    try { // prove we can write there before trusting it with backups
      const probe = path.join(dir, `.loomflow-write-test-${Date.now()}`);
      fs.writeFileSync(probe, 'ok');
      fs.rmSync(probe, { force: true });
    } catch (err) {
      return { ok: false, error: `Cannot write to that folder: ${friendlyError(err)}` };
    }
    cfg.secondaryDir = dir;
    cfg.lastSecondaryError = null;
    saveCfg();
    const res = runBackup('manual'); // copy a first backup there right away
    return { ok: true, dir, backup: res };
  }

  function clearFolder() { cfg.secondaryDir = null; cfg.lastSecondaryError = null; saveCfg(); return { ok: true }; }
  function setAuto(enabled) { cfg.autoEnabled = !!enabled; saveCfg(); return { ok: true }; }

  async function restore() {
    const win = getWindow();
    const { canceled, filePaths } = await dialog.showOpenDialog(win, {
      title: 'Restore LoomFlow backup',
      defaultPath: localDir,
      filters: [{ name: 'SQLite database', extensions: ['db'] }],
      properties: ['openFile'],
    });
    if (canceled || !filePaths[0]) return { ok: false, canceled: true };
    const src = filePaths[0];
    const live = getDb();
    if (!live) return { ok: false, error: 'Database is not open.' };
    if (samePath(src, live.file) || [`${live.file}-wal`, `${live.file}-shm`].some((x) => samePath(src, x))) {
      return { ok: false, error: 'That is the live database itself. Choose a backup file instead.' };
    }
    // Validate a private copy: the file that is checked is exactly the file that gets swapped in
    // (the original could change on a USB stick / cloud folder between the check and the copy).
    const staged = `${live.file}.restore-tmp`;
    try {
      fs.rmSync(staged, { force: true });
      fs.copyFileSync(src, staged);
    } catch (err) {
      fs.rmSync(staged, { force: true });
      return { ok: false, error: `Could not read that backup file: ${friendlyError(err)}` };
    }
    const v = validate(staged);
    if (!v.ok) { fs.rmSync(staged, { force: true }); return { ok: false, error: v.error }; }

    const { response } = await dialog.showMessageBox(win, {
      type: 'warning',
      buttons: ['Restore', 'Cancel'],
      defaultId: 1,
      cancelId: 1,
      title: 'Restore backup',
      message: 'Replace ALL current data with this backup?',
      detail: `${path.basename(src)}\nContains ${v.transactions} transactions.\n\nLogin username/password also come from the backup.\nThe audit history is kept (entries are never lost).\n\nA safety snapshot of your current data is saved first, so this can be undone.`,
    });
    if (response !== 0) { fs.rmSync(staged, { force: true }); return { ok: false, canceled: true }; }

    const db = getDb();
    const file = db.file;
    const safety = path.join(localDir, `${SAFETY}${stamp()}.db`);
    try { // 1) safety snapshot of what is there now - abort if it can't be made
      fs.mkdirSync(localDir, { recursive: true });
      db.backupTo(safety);
      const sv = validate(safety);
      if (!sv.ok) throw new Error(sv.error);
    } catch (err) {
      fs.rmSync(safety, { force: true });
      fs.rmSync(staged, { force: true });
      return { ok: false, error: `Restore cancelled - could not take a safety snapshot first. Your data is unchanged. (${friendlyError(err)})` };
    }
    prune(localDir, SAFETY, KEEP_SAFETY);

    const tmp = staged; // 2) already staged and verified next to the live file
    try {
      const authSnap = db.exportAuth();
      const auditSnap = db.exportAudit();
      db.close();
      setDb(null);
      for (const ext of ['-wal', '-shm']) fs.rmSync(`${file}${ext}`, { force: true });
      renameRetry(tmp, file);   // 3) swap
      setDb(openDb());          // 4) reopen (runs migrations if the backup is older)
      const after = getDb().integrityCheck();
      if (after !== 'ok') throw new Error(`restored database failed the integrity check (${after})`);
      getDb().flushIntegrityNotes();
      getDb().importAuthIfMissing(authSnap); // pre-login-era backup: keep current credentials
      getDb().mergeAudit(auditSnap);         // the audit trail never loses entries, even across a restore
      getDb().appendAudit({ action: 'BACKUP_RESTORE', ref: path.basename(src), detail: `Restored ${path.basename(src)} (${v.transactions} transactions); safety snapshot ${path.basename(safety)}` });
      getDb().dirty = true;
    } catch (err) { // roll back to the safety snapshot
      fs.rmSync(tmp, { force: true });
      try {
        for (const ext of ['-wal', '-shm']) fs.rmSync(`${file}${ext}`, { force: true });
        fs.copyFileSync(safety, file);
        setDb(openDb());
        getDb().flushIntegrityNotes();
      } catch (err2) {
        return { ok: false, error: `Restore failed and automatic rollback also failed. Your safety snapshot is at: ${safety}. (${friendlyError(err2)})` };
      }
      return { ok: false, error: `Restore failed; your previous data was put back. (${friendlyError(err)})` };
    }
    if (onRestored) onRestored();
    return { ok: true, safety };
  }

  // Save a copy anywhere, or snapshot + open mail client (mailto: cannot attach files by itself).
  async function exportOrEmail() {
    const win = getWindow();
    const db = getDb();
    const { response } = await dialog.showMessageBox(win, {
      type: 'question',
      buttons: ['Save a Copy…', 'Email Backup', 'Cancel'],
      defaultId: 0,
      cancelId: 2,
      title: 'Export / Email Backup',
      message: 'Export a backup of your data',
      detail: 'Save a Copy: choose any folder or drive.\nEmail Backup: a clean snapshot is created, its folder opens, and a new email draft opens - drag the highlighted file into the email as an attachment.',
    });
    if (response === 2) return { ok: false, canceled: true };
    const name = `loomflow-backup-${stamp()}.db`;
    try {
      if (response === 0) {
        const { canceled, filePath } = await dialog.showSaveDialog(win, {
          title: 'Export LoomFlow backup',
          defaultPath: name,
          filters: [{ name: 'SQLite database', extensions: ['db'] }],
        });
        if (canceled || !filePath) return { ok: false, canceled: true };
        db.backupTo(filePath);
        const ev = validate(filePath);
        if (!ev.ok) { fs.rmSync(filePath, { force: true }); throw new Error(`the exported copy did not verify (${ev.error})`); }
        try { db.appendAudit({ action: 'BACKUP_EXPORT', ref: path.basename(filePath), detail: 'Database backup saved to a chosen location' }); } catch (_) { /* best effort */ }
        return { ok: true, file: filePath };
      }
      fs.mkdirSync(exportDir, { recursive: true });
      const out = path.join(exportDir, name);
      db.backupTo(out);
      const ov = validate(out);
      if (!ov.ok) { fs.rmSync(out, { force: true }); throw new Error(`the backup copy did not verify (${ov.error})`); }
      prune(exportDir, 'loomflow-backup-', KEEP_EXPORTS);
      try { db.appendAudit({ action: 'BACKUP_EXPORT', ref: name, detail: 'Database backup prepared for email' }); } catch (_) { /* best effort */ }
      shell.showItemInFolder(out);
      const subject = encodeURIComponent(`LoomFlow backup ${new Date().toLocaleDateString()}`);
      const body = encodeURIComponent(`LoomFlow database backup attached: ${name}\n\n(Attach the file from: ${out})`);
      await shell.openExternal(`mailto:?subject=${subject}&body=${body}`);
      return { ok: true, file: out, emailed: true };
    } catch (err) {
      return { ok: false, error: `Export failed: ${friendlyError(err)}` };
    }
  }

  // Startup recovery: the live DB won't open. Keep it aside (never delete) and restore newest good backup.
  function recoverFromLatest(file) {
    for (const f of listBy(localDir, AUTO).concat(listBy(localDir, SAFETY))) {
      const cand = path.join(localDir, f);
      if (!validate(cand).ok) continue;
      const aside = `${file}.corrupt-${stamp()}`;
      try {
        if (fs.existsSync(file)) fs.renameSync(file, aside);
        for (const ext of ['-wal', '-shm']) if (fs.existsSync(`${file}${ext}`)) fs.renameSync(`${file}${ext}`, `${aside}${ext}`);
        fs.copyFileSync(cand, file);
        const rv = validate(file);
        if (!rv.ok) { fs.rmSync(file, { force: true }); continue; } // never leave an unverified file as the live database
        return { ok: true, from: cand, aside };
      } catch (err) { return { ok: false, error: friendlyError(err) }; }
    }
    return { ok: false, error: 'No valid backup was found.' };
  }

  loadCfg();
  return { start, stop, info, runBackup, chooseFolder, clearFolder, setAuto, restore, exportOrEmail, recoverFromLatest, localDir };
}

module.exports = { createBackupManager };
