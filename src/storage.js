// Persistence layer.
//  - Inside the Electron desktop app  -> SQLite (via window.desktopDB, see electron/preload.cjs)
//  - Inside a normal browser (npm run dev) -> localStorage fallback, same as before
const LEGACY_KEY = 'loomflow_velvet_erp_v4_state';

const desktop = typeof window !== 'undefined' ? window.desktopDB : undefined;

let loadFailed = false;
let timer = null;
let pending = null;
let statusCb = null;
let unloadHooked = false;
let loadError = null;
let alertedSave = false;
let lastAuditLen = null;

// Native alert so a database problem can never pass unnoticed (shown once per kind).
function alertOnce(msg) {
  try { window.alert(msg); } catch (_) { /* ignore */ }
}

export function getLoadError() {
  return loadError;
}

const LOAD_FAILED_MSG =
  'Database could not be read at startup. Saving is disabled to protect existing data. Close and restart the app.';

export function loadStoredState() {
  if (desktop) {
    const res = desktop.loadSync();
    if (!res || !res.ok) {
      loadFailed = true;
      loadError = (res && res.error) || 'Database load failed';
      alertOnce(
        `LoomFlow could not read your database.\n\n${loadError}\n\nNothing has been changed or deleted, and saving is disabled so existing data stays safe. ` +
          'Close the app, then restart. If this repeats, use File > Restore Backup.'
      );
      throw new Error(loadError);
    }
    if (res.state) return res.state;
    // Empty database: import old browser data once, if present (auto-migration)
    return readLegacy();
  }
  return readLegacy();
}

function readLegacy() {
  try {
    const raw = localStorage.getItem(LEGACY_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function writeNow(payload) {
  if (loadFailed) return { ok: false, error: LOAD_FAILED_MSG };
  if (desktop) return desktop.saveSync(payload);
  try {
    localStorage.setItem(LEGACY_KEY, JSON.stringify(payload));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: `Failed to save ledger: ${(err && err.message) || 'storage blocked'}` };
  }
}

async function writeAsync(payload) {
  if (loadFailed) return { ok: false, error: LOAD_FAILED_MSG };
  if (desktop) {
    try {
      return await desktop.save(payload);
    } catch (err) {
      return { ok: false, error: `Failed to save to SQLite: ${(err && err.message) || err}` };
    }
  }
  return writeNow(payload);
}

function flushSync() {
  if (!pending) return;
  clearTimeout(timer);
  const payload = pending;
  pending = null;
  const res = writeNow(payload);
  if (res && !res.ok) alertOnce(`LoomFlow could not save your last change:\n\n${res.error}\n\nUse Settings > Backup Now / Export before closing.`);
}

// Debounced save: many rapid state changes -> one SQLite transaction.
export function scheduleSave(payload, onStatus) {
  pending = payload;
  statusCb = onStatus || null;
  if (!unloadHooked && typeof window !== 'undefined') {
    unloadHooked = true;
    window.addEventListener('beforeunload', flushSync);
  }
  // A logged business action (void, payment, batch, month close...) is written straight away
  // instead of waiting for the 300 ms batching window, so a power cut cannot lose it.
  const auditLen = Array.isArray(payload && payload.auditLog) ? payload.auditLog.length : null;
  const urgent = lastAuditLen !== null && auditLen !== null && auditLen !== lastAuditLen;
  if (auditLen !== null) lastAuditLen = auditLen;
  clearTimeout(timer);
  timer = setTimeout(async () => {
    const payloadNow = pending;
    pending = null;
    if (!payloadNow) return;
    const res = await writeAsync(payloadNow);
    const failed = !(res && res.ok);
    if (failed && !alertedSave) {
      alertedSave = true; // one popup per failure streak; the red banner stays until a save works
      alertOnce(`LoomFlow could not save to the database:\n\n${(res && res.error) || 'Save failed'}\n\nYour data is still on screen. Do not close the app - export a backup from Settings.`);
    }
    if (!failed) alertedSave = false;
    if (statusCb) statusCb(failed ? (res && res.error) || 'Save failed' : null);
  }, urgent ? 0 : 300);
}
