'use strict';
const { app, BrowserWindow, Menu, ipcMain, shell, dialog, session } = require('electron');
const path = require('path');
const { LoomflowDB, friendlyError } = require('./db.cjs');
const { createBackupManager } = require('./backup.cjs');
const { AuthService } = require('./auth.cjs');

const DEV_URL = process.env.VITE_DEV_SERVER_URL;
const isDev = !!DEV_URL;

// Test runs (tools/electron-smoke.cjs) use a throw-away data folder. Ignored in an installed/packaged app,
// so nobody can redirect a real install to another database through an environment variable.
if (!app.isPackaged && process.env.LOOMFLOW_USER_DATA) app.setPath('userData', path.resolve(process.env.LOOMFLOW_USER_DATA));

// Last-resort error log (messages only - IPC arguments such as passwords are never logged).
function logMainError(kind, err) {
  try {
    const dir = path.join(app.getPath('userData'), 'logs');
    require('fs').mkdirSync(dir, { recursive: true });
    const msg = err && err.stack ? err.stack : String(err);
    require('fs').appendFileSync(path.join(dir, 'main-errors.log'), `${new Date().toISOString()} ${kind}: ${msg}\n`);
  } catch (_) { /* logging must never crash the app */ }
}
process.on('uncaughtException', (err) => { logMainError('uncaughtException', err); });
process.on('unhandledRejection', (err) => { logMainError('unhandledRejection', err); });

let db = null;
let mainWindow = null;
let backups = null;
let auth = null;
let restoreLock = false; // after a restore, ignore the old page's last save until the new page has loaded

function openDb() {
  const userData = app.getPath('userData');
  const d = new LoomflowDB(path.join(userData, 'loomflow.db'), { backupDir: path.join(userData, 'backups') });
  d.actorProvider = () => (auth ? auth.actor() : null); // audit entries are stamped with the signed-in user
  d.auditListener = (entry) => { // main-process audit entries appear live in the Audit Log screen
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('audit:added', entry);
  };
  return d;
}

// Only the app's own window may talk to the database / auth layer.
const APP_INDEX_PATH = path.join(__dirname, '..', 'dist', 'index.html');
function trusted(event) {
  if (!mainWindow || mainWindow.isDestroyed() || event.sender !== mainWindow.webContents) return false;
  const frame = event.senderFrame;
  if (!frame || frame !== mainWindow.webContents.mainFrame) return false; // no iframes / destroyed frames
  const url = String(frame.url || '');
  if (isDev) return url.startsWith(DEV_URL);
  try { // compare as file paths (drive-letter case / %20 escaping differ between URL spellings on Windows)
    const norm = (f) => (process.platform === 'win32' ? path.normalize(f).toLowerCase() : path.normalize(f));
    return norm(require('url').fileURLToPath(url.split(/[?#]/)[0])) === norm(APP_INDEX_PATH);
  } catch (_) { return false; }
}
function ipcHandle(channel, fn) {
  ipcMain.handle(channel, (event, ...a) => (trusted(event) ? fn(event, ...a) : { ok: false, error: 'Untrusted sender.' }));
}
function ipcOn(channel, fn) {
  ipcMain.on(channel, (event, ...a) => {
    if (!trusted(event)) { event.returnValue = { ok: false, error: 'Untrusted sender.' }; return; }
    fn(event, ...a);
  });
}

function errMsg(err) {
  return friendlyError(err);
}

function registerIpc() {
  ipcOn('db:load-sync', (event) => {
    restoreLock = false;
    if (auth) auth.logout(); // a (re)loaded page always starts at the login screen
    try {
      event.returnValue = { ok: true, state: db.load() };
    } catch (err) {
      event.returnValue = { ok: false, error: errMsg(err) };
    }
  });

  ipcHandle('db:save', (_event, payload) => {
    if (restoreLock) return { ok: true };
    try {
      db.save(payload);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: errMsg(err) };
    }
  });

  // used on window close / reload so the last edit is never lost
  ipcOn('db:save-sync', (event, payload) => {
    if (restoreLock) { event.returnValue = { ok: true }; return; }
    try {
      db.save(payload);
      event.returnValue = { ok: true };
    } catch (err) {
      event.returnValue = { ok: false, error: errMsg(err) };
    }
  });

  ipcHandle('db:info', () => ({ file: db.file, schemaVersion: db.schemaVersion() }));

  const safe = (fn) => (_e, ...a) => {
    try { return fn(...a); } catch (err) { return { ok: false, error: errMsg(err) }; }
  };
  ipcHandle('auth:status', safe(() => auth.status()));
  ipcHandle('auth:login', safe((u, p) => auth.login(u, p)));
  ipcHandle('auth:logout', safe(() => auth.logout()));
  ipcHandle('auth:owner-info', safe(() => auth.ownerInfo()));
  ipcHandle('auth:change-credentials', safe((p) => auth.changeCredentials(p || {})));
  ipcHandle('auth:set-recovery-email', safe((p) => auth.setRecoveryEmail(p || {})));
  ipcHandle('auth:regenerate-key', safe((p) => auth.regenerateKey(p || {})));
  ipcHandle('auth:recover-verify', safe((p) => auth.recoverVerify(p || {})));
  ipcHandle('auth:recover-reset', safe((p) => auth.recoverReset(p || {})));
  // email / print only ever carry a key that matches the stored hash
  ipcHandle('auth:email-key', async (_e, key) => {
    try {
      if (!auth.keyMatches(key)) return { ok: false, error: 'That is not the current recovery key.' };
      const subject = encodeURIComponent('LoomFlow ERP recovery key');
      const body = encodeURIComponent(`LoomFlow ERP Master Recovery Key:\n\n${key}\n\nKeep this email private. Anyone with this key (and your recovery email) can reset the owner password.`);
      await shell.openExternal(`mailto:${encodeURIComponent(auth.recoveryEmail())}?subject=${subject}&body=${body}`);
      return { ok: true };
    } catch (err) { return { ok: false, error: errMsg(err) }; }
  });
  ipcHandle('auth:print-key', async (_e, key) => {
    try {
      if (!auth.keyMatches(key)) return { ok: false, error: 'That is not the current recovery key.' };
      const html = `<html><body style="font-family:Arial,sans-serif;padding:48px"><h2>LoomFlow ERP - Master Recovery Key</h2><p>Keep this page somewhere safe. It lets the owner reset the password if it is forgotten.</p><p style="font:bold 32px Consolas,monospace;letter-spacing:3px;border:2px solid #000;padding:20px;display:inline-block">${key}</p><p style="color:#555">Printed ${new Date().toLocaleString()}</p></body></html>`;
      const w = new BrowserWindow({ show: false, webPreferences: { sandbox: true } });
      await w.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
      w.webContents.print({ silent: false, printBackground: false }, () => w.close());
      return { ok: true };
    } catch (err) { return { ok: false, error: errMsg(err) }; }
  });

  ipcHandle('backup:info', () => backups.info());
  ipcHandle('backup:now', () => backups.runBackup('manual'));
  ipcHandle('backup:choose-folder', () => backups.chooseFolder());
  ipcHandle('backup:clear-folder', () => backups.clearFolder());
  ipcHandle('backup:set-auto', (_e, enabled) => backups.setAuto(enabled));
  ipcHandle('backup:restore', () => backups.restore());
  ipcHandle('backup:export', () => backups.exportOrEmail());
}

async function menuResult(promise, okTitle) {
  const r = await promise;
  if (r && r.ok) dialog.showMessageBox(mainWindow, { type: 'info', message: okTitle, detail: r.file || r.dir || '' });
  else if (r && r.error) dialog.showErrorBox('LoomFlow backup', r.error);
}

function buildMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        { label: 'Open Data Folder', click: () => shell.showItemInFolder(db.file) },
        { label: 'Backup Now', click: () => menuResult(Promise.resolve(backups.runBackup('manual')), 'Backup saved') },
        { label: 'Export / Email Backup…', click: () => menuResult(backups.exportOrEmail(), 'Backup exported') },
        { label: 'Restore Backup…', click: () => menuResult(backups.restore(), 'Backup restored') },
        { type: 'separator' },
        { role: 'quit' },
      ],
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        ...(isDev ? [{ type: 'separator' }, { role: 'toggleDevTools' }] : []),
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1366,
    height: 860,
    minWidth: 1024,
    minHeight: 680,
    show: false,
    autoHideMenuBar: true,
    title: 'LoomFlow ERP',
    backgroundColor: '#F5F5F7',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      nodeIntegrationInWorker: false,
      nodeIntegrationInSubFrames: false,
      webviewTag: false,
    },
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.maximize();
    mainWindow.show();
  });

  // app is fully offline: never open external pages inside / outside the app
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event, url) => {
    const allowed = isDev ? url.startsWith(DEV_URL) : url.startsWith('file://');
    if (!allowed) event.preventDefault();
  });

  if (isDev) {
    mainWindow.loadURL(DEV_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWindow.webContents.on('will-redirect', (event, url) => {
    const allowed = isDev ? url.startsWith(DEV_URL) : url.startsWith('file://');
    if (!allowed) event.preventDefault();
  });
  mainWindow.webContents.on('render-process-gone', (_e, details) => logMainError('render-process-gone', details && details.reason));
  mainWindow.on('closed', () => { mainWindow = null; });
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.on('web-contents-created', (_e, contents) => {
    contents.on('will-attach-webview', (ev) => ev.preventDefault());
  });

  app.whenReady().then(async () => {
    // offline app: deny every permission except copying text (recovery key / references)
    session.defaultSession.setPermissionRequestHandler((_wc, permission, cb) => cb(permission === 'clipboard-sanitized-write'));
    session.defaultSession.setPermissionCheckHandler((_wc, permission) => permission === 'clipboard-sanitized-write');
    const userData = app.getPath('userData');
    const holder = { get: () => db, set: (d) => { db = d; } };
    backups = createBackupManager({
      userData,
      getDb: holder.get,
      setDb: holder.set,
      openDb,
      getWindow: () => mainWindow,
      dialog,
      shell,
      onRestored: () => {
        restoreLock = true;
        if (mainWindow) mainWindow.webContents.reload();
      },
    });
    try {
      db = openDb();
    } catch (err) {
      // Never delete anything: offer the newest valid backup, keeping the broken file aside.
      const choice = dialog.showMessageBoxSync({
        type: 'error',
        buttons: ['Restore latest backup', 'Quit'],
        defaultId: 0,
        cancelId: 1,
        title: 'LoomFlow ERP – database error',
        message: 'Could not open the database.',
        detail: `${errMsg(err)}\n\nThe damaged file will be kept aside (not deleted) if you restore.`,
      });
      if (choice === 0) {
        const rec = backups.recoverFromLatest(path.join(userData, 'loomflow.db'));
        if (rec.ok) {
          try { db = openDb(); } catch (err2) { dialog.showErrorBox('LoomFlow ERP – database error', errMsg(err2)); app.quit(); return; }
          try { db.appendAudit({ action: 'DB_RECOVERED', ref: '-', detail: `Database failed to open; restored newest backup ${path.basename(rec.from)}`, actor: 'system', actorRole: '-' }); } catch (_) { /* best effort */ }
          dialog.showMessageBoxSync({ type: 'info', message: 'Backup restored', detail: `From: ${rec.from}\nDamaged file kept at: ${rec.aside}` });
        } else {
          dialog.showErrorBox('LoomFlow ERP – recovery failed', rec.error);
          app.quit();
          return;
        }
      } else {
        app.quit();
        return;
      }
    }
    auth = new AuthService(() => db);
    const notes = db.flushIntegrityNotes(); // dropped triggers / audit rows removed outside the app
    backups.start();
    registerIpc();
    buildMenu();
    createWindow();
    if (notes.some((n) => n.code === 'AUDIT_ROWS_MISSING')) {
      mainWindow.once('show', () => dialog.showMessageBox(mainWindow, {
        type: 'warning', title: 'LoomFlow ERP - audit log check', message: 'Audit entries were removed outside LoomFlow.',
        detail: `${notes.map((n) => n.detail).join('\n')}\n\nThis was recorded in the audit log. Consider restoring a recent backup and checking who had access to this computer.`,
      }));
    }

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });

  app.on('will-quit', () => {
    try { if (backups) backups.stop(); } catch (_) { /* never block quitting */ }
    if (db) { db.close(); db = null; }
  });
}
