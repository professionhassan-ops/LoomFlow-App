'use strict';
// LAST-RESORT offline reset (owner lost BOTH password and recovery key).
// Close LoomFlow first, then run:  node tools/reset-auth.cjs "<full path to loomflow.db>"
// Resets owner/munshi to the default logins and clears the recovery key + lockouts. Business data is untouched.
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');
const file = process.argv[2];
if (!file || !fs.existsSync(file)) { console.error('Usage: node tools/reset-auth.cjs "<path to loomflow.db>"'); process.exit(1); }
const copy = `${file}.before-auth-reset-${Date.now()}`;
fs.copyFileSync(file, copy);
const db = new DatabaseSync(file);
db.exec("DELETE FROM auth; DELETE FROM kv WHERE key IN ('auth.recoveryKey') OR key LIKE 'auth.throttle.%';");
db.close();
console.log(`Done. Safety copy: ${copy}\nDefault logins are active again; sign in and set a new password + recovery key.`);
