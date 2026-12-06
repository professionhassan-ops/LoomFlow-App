'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopDB', {
  isDesktop: true,
  loadSync: () => ipcRenderer.sendSync('db:load-sync'),
  save: (payload) => ipcRenderer.invoke('db:save', payload),
  saveSync: (payload) => ipcRenderer.sendSync('db:save-sync', payload),
  info: () => ipcRenderer.invoke('db:info'),
  // live audit entries created by the main process (login, credential changes, restore...)
  onAudit: (cb) => {
    const handler = (_e, entry) => { try { cb(entry); } catch (_) { /* ignore renderer errors */ } };
    ipcRenderer.on('audit:added', handler);
    return () => ipcRenderer.removeListener('audit:added', handler);
  },
  auth: {
    status: () => ipcRenderer.invoke('auth:status'),
    login: (username, password) => ipcRenderer.invoke('auth:login', username, password),
    logout: () => ipcRenderer.invoke('auth:logout'),
    ownerInfo: () => ipcRenderer.invoke('auth:owner-info'),
    changeCredentials: (p) => ipcRenderer.invoke('auth:change-credentials', p),
    setRecoveryEmail: (p) => ipcRenderer.invoke('auth:set-recovery-email', p),
    regenerateKey: (p) => ipcRenderer.invoke('auth:regenerate-key', p),
    emailKey: (key) => ipcRenderer.invoke('auth:email-key', key),
    printKey: (key) => ipcRenderer.invoke('auth:print-key', key),
    recoverVerify: (p) => ipcRenderer.invoke('auth:recover-verify', p),
    recoverReset: (p) => ipcRenderer.invoke('auth:recover-reset', p),
  },
  backup: {
    info: () => ipcRenderer.invoke('backup:info'),
    now: () => ipcRenderer.invoke('backup:now'),
    chooseFolder: () => ipcRenderer.invoke('backup:choose-folder'),
    clearFolder: () => ipcRenderer.invoke('backup:clear-folder'),
    setAuto: (enabled) => ipcRenderer.invoke('backup:set-auto', !!enabled),
    restore: () => ipcRenderer.invoke('backup:restore'),
    exportEmail: () => ipcRenderer.invoke('backup:export'),
  },
});
