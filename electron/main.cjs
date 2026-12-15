const { app, BrowserWindow } = require('electron');
const path = require('node:path');

const APP_ID = 'com.wastensouza.calculadoraimpressos';
let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 720,
    minHeight: 560,
    title: 'Calculadora de Impressos',
    icon: path.join(__dirname, '../public/icons/icon-512x512.png'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  });

  if (app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  } else {
    mainWindow.loadURL('http://localhost:8080');
  }

  mainWindow.on('closed', () => { mainWindow = null; });
}

app.setAppUserModelId(APP_ID);
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (mainWindow === null) createWindow(); });
