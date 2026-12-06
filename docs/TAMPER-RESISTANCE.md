# Audit log, backups and tamper resistance - what is and is not protected

## What is protected (inside the app and inside SQLite)

| Layer | Protection | Where |
|---|---|---|
| SQLite triggers | `audit_log` rows cannot be `DELETE`d or have `id` / `data` `UPDATE`d by any statement run through SQLite, including bugs in the app. Only `INSERT` works. | `electron/db.cjs` (`AUDIT_TRIGGERS`) |
| Triggers re-asserted on every start | If a trigger is missing or was replaced by one that does nothing (e.g. `WHEN 0`), it is re-created at startup and an `AUDIT_TRIGGER_RESTORED` entry is written. | `_ensureAuditGuards()` |
| Row-count seal | The highest audit row count ever reached is stored in `kv` (`integrity.auditSeal`) inside the same transaction as the write. If, at startup, fewer rows exist than were sealed, rows were removed *outside* the app: an `AUDIT_ROWS_MISSING` entry is logged and the owner gets a warning dialog. | `_ensureAuditGuards()`, `tx()` |
| Audit survives wipe / import / restore | Saves only insert unseen audit ids; a payload that omits audit rows deletes nothing. A DB restore merges back audit rows that the older backup does not contain. The on-screen list merges by id and never replaces itself. | `_syncAudit`, `mergeAudit`, `mergeAuditEntries` in `App.jsx` |
| Actor stamping | Entries are stamped with the signed-in username in the main process; the renderer cannot choose the actor. | `actorProvider` |
| Atomic writes | Every save and credential change runs in one `BEGIN IMMEDIATE` transaction together with its audit entry; if the audit insert fails, the change rolls back. | `tx()`, `auth.cjs` |
| Backups | `VACUUM INTO` snapshot -> full `PRAGMA integrity_check` -> file-header check -> (secondary copy) size + integrity check before it becomes visible. | `backup.cjs` |
| Restore | Chosen file is copied to a staging file first and **that copy** is verified, a pre-restore safety snapshot is mandatory, the swap retries on Windows file locks, the reopened DB is integrity-checked, and any failure rolls back to the snapshot. Restoring the live DB onto itself is refused. | `restore()` |
| Export / backup targets | A backup can never be written over the live DB file; exported copies are verified. | `backupTo()`, `exportOrEmail()` |
| Startup recovery | A DB that will not open is renamed aside (never deleted) and the newest *verified* backup is used. | `recoverFromLatest()` |
| IPC | Only the app's own window, top frame, and `dist/index.html` (or the dev URL) can call the database / auth handlers. | `trusted()` in `main.cjs` |

## Where SQLite-level protection STOPS

Triggers are rules that run **inside the SQLite engine**. They do not protect against anyone who can reach the file with the app closed:

* **Anyone with write access to `loomflow.db`** (the Windows user, an administrator, malware running as that user) can open it with any SQLite tool, `DROP TRIGGER`, edit or delete audit rows, and save. The startup checks above will *notice and log* trigger removal and removed rows, but they cannot prevent it, and an attacker who also edits `kv` can reset the seal.
* **Replacing the whole file** with an older or edited copy (or restoring an old copy over it while the app is closed) removes entries that only existed in the newer file. The app cannot see what it never recorded.
* **The audit log is not signed.** Rows that were *added* with a fake timestamp or actor by someone using SQLite directly look like normal rows.
* **Passwords** are stored only as salted scrypt hashes, but a user who can edit the file can overwrite the `auth` table (that is what `tools/reset-auth.cjs` does on purpose, as the last-resort reset).
* **OS-level**: another Windows account on the same PC, a stolen laptop without disk encryption, or a copy of `%APPDATA%` taken offline all bypass the application entirely.

## Practical safeguards to use together with the app

1. **Secondary backup folder** (Settings -> Backups): point it at OneDrive / Google Drive / a USB stick. Cloud copies are outside the reach of someone editing the local file, and old copies are proof of what the audit log looked like earlier.
2. **Use a normal (non-admin) Windows account for daily work** and keep the owner's Windows password private: file permissions on `%APPDATA%` are the real lock on the database file.
3. **Turn on BitLocker / Device Encryption** so the database cannot be read or edited by booting another OS or removing the disk.
4. Keep an occasional **offline copy** (File -> Export / Email Backup) in someone else's hands. Compare its audit entries with the live ones if you ever suspect tampering.
5. Treat an `AUDIT_TRIGGER_RESTORED` or `AUDIT_ROWS_MISSING` entry as a real alert: it means the file was modified outside LoomFlow.

## Testing

* `npm run test:backend` - Node-level tests of the logic above (no Electron needed).
* `npm run build && npm run electron:smoke` - starts the real Electron app against a temporary data folder, drives the window and fails on any console or main-process error. On a Linux machine without a display use `xvfb-run -a npm run electron:smoke`.
