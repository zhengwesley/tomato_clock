// main.js (Electron 主进程)
const { app, BrowserWindow, Menu, Tray } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    frame: false,  // 无边框自定义窗口
    transparent: true  // 透明背景
  })
  win.loadFile('index.html')
}

app.whenReady().then(createWindow)