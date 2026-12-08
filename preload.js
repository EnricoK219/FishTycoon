// Angel Tycoon – sichere Brücke zwischen Spiel (Renderer) und Hauptprozess: nur Update-Funktionen
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('updater', {
  check: () => ipcRenderer.invoke('upd:check'),
  install: () => ipcRenderer.invoke('upd:install'),
  version: () => ipcRenderer.invoke('upd:version'),
  onStatus: cb => ipcRenderer.on('upd:status', (_e, s) => cb(s)),
});
contextBridge.exposeInMainWorld('gfx', {
  get: () => ipcRenderer.invoke('gpu:get'),
  set: off => ipcRenderer.invoke('gpu:set', off),
  restart: () => ipcRenderer.invoke('app:restart'),
});
