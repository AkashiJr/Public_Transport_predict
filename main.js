const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
//const fs = require('fs');

let mainWindow;
//let itineraryWindow;

const dataPath = path.join('data/favorites.json');

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  mainWindow.loadFile('renderer/index.html');
}

app.whenReady().then(createMainWindow);