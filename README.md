# LoomFlow ERP – Desktop (Offline)

Electron + SQLite. Koi internet ya browser nahi chahiye.

## Pehli dafa (Node.js 22+ install hona chahiye)
```
npm install
```

## Chalane ke liye
- Development (hot reload):  `npm run electron:dev`
- Build karke chalana:       `npm run electron:start`
- Windows installer (.exe):  `npm run electron:build`   → `release/` folder me Setup.exe banega

## Data kahan save hota hai?
SQLite file: `loomflow.db` inside the app data folder (exact location: File → Open Data Folder; usually under `%APPDATA%`)
App ke menu me: File → Open Data Folder / Backup Database…

## Purana browser data
Purane browser app me: Settings → JSON Backup download karo, phir naye desktop app me
usi jagah se "Restore" karo. (Auto-save phir SQLite me hota rahega.)

## Password fields
Login, Forgot Password, and Owner password-change fields have a small eye button (shown once you type). It shows /
hides the text so you can check what you typed. Fields are masked by default and re-mask when you leave the field,
press Escape, switch window, or submit. Passwords are never written to the audit log or the console.

## Tests
- `npm run test:backend` - database / auth / backup logic (Node 22+, no Electron).
- `npm run build && npm run electron:smoke` - real Electron window smoke test (`xvfb-run -a` on Linux without a display).

## Audit log, backup safety and tamper resistance
See `docs/TAMPER-RESISTANCE.md` for what the SQLite triggers protect and where protection stops (file / OS level).
