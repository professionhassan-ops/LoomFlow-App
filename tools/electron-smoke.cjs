'use strict';
// REAL Electron smoke test: starts the actual app (electron/main.cjs, preload.cjs, sandbox + contextIsolation,
// native node:sqlite) against a throw-away data folder, drives the real window and fails on ANY console
// error/warning or main-process error.
//
//   npm run build            (creates dist/)
//   npm run electron:smoke   (= electron tools/electron-smoke.cjs)
//   Linux without a display: xvfb-run -a npm run electron:smoke
//
// Exit code 0 = all checks passed. Report is printed as JSON at the end.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { app, BrowserWindow, dialog } = require('electron');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'loomflow-smoke-'));
process.env.LOOMFLOW_USER_DATA = path.join(tmp, 'userData');
delete process.env.VITE_DEV_SERVER_URL; // always test the built dist/ the way a packaged app loads it

const results = [];
const problems = [];
const check = (name, cond, extra) => { results.push({ name, ok: !!cond, ...(extra ? { extra } : {}) }); if (!cond) problems.push(name); console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra && !cond ? `  -> ${extra}` : ''}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- main-process error capture --------------------------------------------------------------------------
const mainErrors = [];
process.on('uncaughtException', (e) => mainErrors.push(`uncaughtException: ${e && e.stack || e}`));
process.on('unhandledRejection', (e) => mainErrors.push(`unhandledRejection: ${e && e.stack || e}`));

// ---- native dialogs are replaced by scripted answers (nobody is there to click them) ----------------------
let nextOpenPath = null;
dialog.showOpenDialog = async () => ({ canceled: !nextOpenPath, filePaths: nextOpenPath ? [nextOpenPath] : [] });
dialog.showMessageBox = async () => ({ response: 0 });       // "Restore" / first button
dialog.showMessageBoxSync = () => 0;
dialog.showErrorBox = (t, m) => mainErrors.push(`errorBox: ${t}: ${m}`);

require('../electron/main.cjs');

async function waitFor(win, js, label, ms = 15000) {
  const t0 = Date.now();
  for (;;) {
    let v; try { v = await win.webContents.executeJavaScript(js); } catch (_) { v = false; }
    if (v) return v;
    if (Date.now() - t0 > ms) throw new Error(`timeout waiting for: ${label}`);
    await sleep(150);
  }
}
const run = (win, js) => win.webContents.executeJavaScript(js, true);

// Helpers injected into the page: set a React-controlled input value, click a button by its text.
const HELPERS = `
  window.__t = {
    set(el, v) { const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); },
    byPlaceholder(p) { return [...document.querySelectorAll('input')].find((i) => i.placeholder === p); },
    btn(txt) { return [...document.querySelectorAll('button')].find((b) => (b.textContent || '').trim().includes(txt)); },
    text() { return document.body.innerText; },
  }; true;`;

async function main(win) {
  const consoleProblems = [];
  win.webContents.on('console-message', (...args) => {
    const e = args[0] && typeof args[0] === 'object' && 'message' in args[0] ? args[0] : { level: args[1], message: args[2] };
    const lvl = e.level;
    const bad = lvl === 2 || lvl === 3 || lvl === 'warning' || lvl === 'error';
    if (bad) consoleProblems.push(String(e.message).slice(0, 300));
  });

  await waitFor(win, `document.readyState === 'complete' && !!document.querySelector('#root')?.children.length`, 'app to render');
  await run(win, HELPERS);
  check('window.desktopDB bridge exposed (contextIsolation preload ok)', await run(win, `!!(window.desktopDB && window.desktopDB.isDesktop && window.desktopDB.auth && window.desktopDB.backup)`));
  check('Node is NOT reachable from the page (nodeIntegration off, sandbox on)', await run(win, `typeof require === 'undefined' && typeof process === 'undefined'`));
  const wp = win.webContents.getLastWebPreferences ? win.webContents.getLastWebPreferences() : {};
  check('webPreferences: sandbox + contextIsolation, no nodeIntegration', wp.sandbox === true && wp.contextIsolation === true && !wp.nodeIntegration, JSON.stringify({ s: wp.sandbox, c: wp.contextIsolation, n: wp.nodeIntegration }));
  check('userData is the isolated test folder, DB file created there', fs.existsSync(path.join(process.env.LOOMFLOW_USER_DATA, 'loomflow.db')));
  const info = await run(win, `window.desktopDB.info()`);
  check('db:info reports schema version 4 and the test DB path', info && info.schemaVersion === 4 && info.file.startsWith(process.env.LOOMFLOW_USER_DATA));

  // ---- password view / hide toggle on the real login screen --------------------------------------------
  const pwSel = `window.__t.byPlaceholder('Enter password')`;
  check('login password input is masked by default', await run(win, `${pwSel}.type === 'password'`));
  check('no toggle button while the field is empty', await run(win, `!document.querySelector('button[aria-label="Show password"]')`));
  await run(win, `window.__t.set(${pwSel}, 'owner123'); ${pwSel}.focus(); true`);
  await sleep(150);
  check('toggle appears once something is typed', await run(win, `!!document.querySelector('button[aria-label="Show password"]')`));
  await run(win, `document.querySelector('button[aria-label="Show password"]').click(); true`); await sleep(100);
  check('toggle reveals (type=text) and label flips to "Hide password"', await run(win, `${pwSel}.type === 'text' && !!document.querySelector('button[aria-label="Hide password"]')`));
  await run(win, `document.querySelector('button[aria-label="Hide password"]').click(); true`); await sleep(100);
  check('toggle hides again (type=password)', await run(win, `${pwSel}.type === 'password'`));
  await run(win, `document.querySelector('button[aria-label="Show password"]').click(); true`); await sleep(100);
  await run(win, `${pwSel}.blur(); true`); await sleep(150);
  check('leaving the field re-masks it', await run(win, `${pwSel}.type === 'password'`));
  await run(win, `${pwSel}.focus(); document.querySelector('button[aria-label="Show password"]').click(); true`); await sleep(100);
  await run(win, `${pwSel}.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); true`); await sleep(100);
  check('Escape re-masks it', await run(win, `${pwSel}.type === 'password'`));

  // ---- real login through the UI + first-login recovery key -------------------------------------------
  await run(win, `window.__t.btn('Sign In to Factory Portal').click(); true`);
  await waitFor(win, `/recovery key/i.test(document.body.innerText)`, 'first-login recovery key dialog', 20000);
  check('owner login (default creds) works and first-login recovery key dialog appears', true);
  const keyText = await run(win, `(document.body.innerText.match(/[A-HJ-NP-Z2-9]{4}(?:-[A-HJ-NP-Z2-9]{4}){3}/) || [''])[0]`);
  check('recovery key is shown once in the dialog', /^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$/.test(keyText));

  // ---- live audit events pushed from the main process ------------------------------------------------
  const live = await run(win, `new Promise((res) => { const got = []; const off = window.desktopDB.onAudit((e) => got.push(e.action)); window.desktopDB.auth.regenerateKey({ currentPassword: 'owner123' }).then(() => setTimeout(() => { off(); res(got); }, 400)); })`);
  check('live audit event (RECOVERY_KEY_REGENERATED) reaches the renderer without reload', Array.isArray(live) && live.includes('RECOVERY_KEY_REGENERATED'), JSON.stringify(live));

  // ---- forgot password via IPC (the UI card uses the same calls) --------------------------------------
  const newKey = (await run(win, `window.desktopDB.auth.regenerateKey({ currentPassword: 'owner123' })`)).key;
  const ver = await run(win, `window.desktopDB.auth.recoverVerify({ key: ${JSON.stringify(newKey)}, email: '' })`);
  check('Forgot Password: recovery key verified', ver && ver.ok && ver.token);
  const rst = await run(win, `window.desktopDB.auth.recoverReset({ token: ${JSON.stringify(ver.token)}, newUsername: 'owner@loomflow.pk', newPassword: 'SmokeTest#42', confirmPassword: 'SmokeTest#42' })`);
  check('Forgot Password: reset ok and recovery key rotated', rst && rst.ok && rst.key && rst.key !== newKey);
  const relog = await run(win, `window.desktopDB.auth.login('owner@loomflow.pk', 'SmokeTest#42')`);
  check('login with the new password works', relog && relog.ok);

  await sleep(2500); // let the app's own debounced autosave settle so it cannot overwrite the test payloads below

  // ---- save, backup, wipe, restore ------------------------------------------------------------------
  const payload = (n, audit) => `(() => { const mk = (p) => Array.from({ length: ${n} }, (_, i) => ({ id: p + i, name: p + i })); return { skus: mk('s'), suppliers: mk('p'), dyeingBatches: mk('d'), customers: mk('c'), transactions: mk('t'), expenses: mk('e'), closedMonths: [], auditLog: ${audit}, settings: {}, nextSeq: 1100 }; })()`;
  const sv = await run(win, `window.desktopDB.save(${payload(30, `[{ id: 'smoke-1', timestamp: new Date().toISOString(), actorRole: 'OWNER', action: 'SMOKE_CREATE', ref: '-', detail: 'x' }]`)})`);
  check('save via IPC ok (BEGIN IMMEDIATE transaction)', sv && sv.ok);
  const bk = await run(win, `window.desktopDB.backup.now()`);
  check('manual backup created and verified (integrity_check)', bk && bk.ok && fs.existsSync(bk.file));

  const wipe = await run(win, `window.desktopDB.save(${payload(0, `[{ id: 'smoke-wipe', timestamp: new Date().toISOString(), actorRole: 'OWNER', action: 'DANGER_WIPE', ref: '-', detail: 'x' }]`)})`);
  check('wipe (empty collections) saved', wipe && wipe.ok);
  const bd = path.join(process.env.LOOMFLOW_USER_DATA, 'backups');
  check('safety snapshot taken before the wipe', fs.readdirSync(bd).some((f) => f.startsWith('loomflow-pre-bulk-delete-')));

  // reload like the app does after a wipe: the audit view must still contain the history
  await win.webContents.reloadIgnoringCache();
  await waitFor(win, `!!window.desktopDB && document.readyState === 'complete'`, 'reload');
  const st = await run(win, `window.desktopDB.loadSync()`);
  const acts = (st.state.auditLog || []).map((a) => a.action);
  check('after wipe + reload: audit history kept (SMOKE_CREATE + DANGER_WIPE + LOGIN...)', ['SMOKE_CREATE', 'DANGER_WIPE', 'LOGIN'].every((a) => acts.includes(a)), acts.join(','));
  check('after wipe + reload: business data is empty', st.state.transactions.length === 0);

  await run(win, HELPERS);
  nextOpenPath = bk.file;
  const rs = await run(win, `window.desktopDB.backup.restore()`);
  check('restore of the earlier backup succeeds', rs && rs.ok, rs && rs.error);
  await sleep(1500); // the main process reloads the page after a restore
  await waitFor(win, `!!window.desktopDB && document.readyState === 'complete'`, 'reload after restore');
  const st2 = await run(win, `window.desktopDB.loadSync()`);
  const acts2 = (st2.state.auditLog || []).map((a) => a.action);
  check('after restore: 30 transactions are back', st2.state.transactions.length === 30);
  check('after restore: audit keeps DANGER_WIPE (newer than the backup) + BACKUP_RESTORE', acts2.includes('DANGER_WIPE') && acts2.includes('BACKUP_RESTORE'), acts2.join(','));
  nextOpenPath = path.join(process.env.LOOMFLOW_USER_DATA, 'loomflow.db');
  const self = await run(win, `window.desktopDB.backup.restore()`);
  check('restoring the live database file onto itself is refused', self && !self.ok && /live database/i.test(self.error || ''));

  // ---- IPC sender check: a second, untrusted window must be refused -----------------------------------
  const evil = new BrowserWindow({ show: false, webPreferences: { sandbox: true, contextIsolation: true, preload: path.join(__dirname, '..', 'electron', 'preload.cjs') } });
  await evil.loadURL('data:text/html,<p>x</p>');
  const denied = await evil.webContents.executeJavaScript(`window.desktopDB.auth.login('owner@loomflow.pk', 'x')`);
  check('IPC from any other window/page is rejected (sender check)', denied && denied.ok === false && /untrusted/i.test(denied.error || ''), JSON.stringify(denied));
  evil.destroy();

  // ---- secrets must not leak into the console / audit -------------------------------------------------
  const finalAudit = JSON.stringify((await run(win, `window.desktopDB.loadSync()`)).state.auditLog);
  check('no plaintext password / recovery key in the audit log', !/owner123|SmokeTest#42/.test(finalAudit) && !finalAudit.includes(newKey));
  check('ZERO console errors/warnings in the renderer', consoleProblems.length === 0, consoleProblems.join(' | '));
  const logFile = path.join(process.env.LOOMFLOW_USER_DATA, 'logs', 'main-errors.log');
  check('ZERO main-process errors', mainErrors.length === 0 && !fs.existsSync(logFile), mainErrors.join(' | ') + (fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf8') : ''));
}

app.whenReady().then(async () => {
  let win = null;
  try {
    for (let i = 0; i < 100 && !win; i++) { win = BrowserWindow.getAllWindows()[0]; if (!win) await sleep(100); }
    if (!win) throw new Error('main window was never created');
    await main(win);
  } catch (err) {
    check(`smoke run completed (${err.message})`, false, err.stack);
  }
  const passed = results.filter((r) => r.ok).length;
  console.log(`\n${passed}/${results.length} checks passed`);
  console.log(JSON.stringify({ packaged: app.isPackaged, electron: process.versions.electron, node: process.versions.node, results }, null, 1));
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (_) { /* ignore */ }
  app.exit(problems.length ? 1 : 0);
});
