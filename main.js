// Angel Tycoon – Electron-Hauptprozess
const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');

// Musik darf ohne extra Klick starten
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

// Hardware-Beschleunigung abschaltbar (hilft bei weißem Flackern mancher Grafiktreiber) – wirkt nach Neustart
const fs = require('fs');
const gpuFile = () => path.join(app.getPath('userData'), 'gpu.json');
let gpuOff = false;
try { gpuOff = JSON.parse(fs.readFileSync(gpuFile(), 'utf8')).off === true; } catch (e) {}
if (gpuOff) app.disableHardwareAcceleration();
ipcMain.handle('gpu:get', () => ({ off: gpuOff }));
ipcMain.handle('gpu:set', (_e, off) => { try { fs.writeFileSync(gpuFile(), JSON.stringify({ off: !!off })); return true; } catch (e) { return false; } });
ipcMain.handle('app:restart', () => { app.relaunch(); app.exit(0); });

let win = null;
function createWindow() {
  win = new BrowserWindow({
    width: 1600, height: 900, minWidth: 960, minHeight: 540,
    title: 'Angel Tycoon', backgroundColor: '#6ab538', autoHideMenuBar: true,
    webPreferences: { backgroundThrottling: false, contextIsolation: true, nodeIntegration: false, preload: path.join(__dirname, 'preload.js') },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'game', 'index.html'));
  // F11 = Vollbild, F12 = Entwicklerkonsole
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (input.key === 'F12') win.webContents.toggleDevTools();
  });
}

// ---------------- Auto-Update (GitHub-Releases von EnricoK219/FishTycoon) ----------------
// Funktioniert nur in der installierten Version (Setup.exe), nicht beim Entwickeln oder in einer portablen .exe.
let updater = null, updState = { state: 'idle' };
function sendStatus(s) { updState = Object.assign({ current: app.getVersion() }, s); if (win && !win.isDestroyed()) win.webContents.send('upd:status', updState); }
function setupUpdater() {
  if (!app.isPackaged || process.env.PORTABLE_EXECUTABLE_DIR) return;
  try { updater = require('electron-updater').autoUpdater; } catch (e) { return; }
  updater.autoDownload = true;              // gefundenes Update sofort im Hintergrund laden
  updater.autoInstallOnAppQuit = true;      // spätestens beim nächsten Beenden installieren
  updater.on('checking-for-update', () => sendStatus({ state: 'checking' }));
  updater.on('update-available', i => sendStatus({ state: 'downloading', version: i.version, percent: 0 }));
  updater.on('update-not-available', i => sendStatus({ state: 'latest', version: i.version }));
  updater.on('download-progress', p => sendStatus({ state: 'downloading', version: updState.version, percent: Math.round(p.percent || 0), speed: p.bytesPerSecond, total: p.total }));
  updater.on('update-downloaded', i => sendStatus({ state: 'ready', version: i.version }));
  updater.on('error', err => sendStatus({ state: 'error', message: String((err && err.message) || err).slice(0, 200) }));
}
ipcMain.handle('upd:version', () => ({ version: app.getVersion(), supported: !!updater, portable: !!process.env.PORTABLE_EXECUTABLE_DIR, dev: !app.isPackaged, status: updState }));
ipcMain.handle('upd:check', async () => {
  if (!updater) { sendStatus({ state: 'unsupported' }); return updState; }
  if (updState.state === 'downloading' || updState.state === 'ready') return updState;
  try { await updater.checkForUpdates(); } catch (e) { sendStatus({ state: 'error', message: String(e.message || e).slice(0, 200) }); }
  return updState;
});
ipcMain.handle('upd:install', () => {
  if (!updater || updState.state !== 'ready') return false;
  setImmediate(() => updater.quitAndInstall(true, true));   // still installieren, danach automatisch neu starten
  return true;
});

app.whenReady().then(() => { setupUpdater(); createWindow(); });
app.on('window-all-closed', () => app.quit());
