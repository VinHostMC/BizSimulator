const { app, BrowserWindow, Menu, dialog, shell } = require('electron');
const path = require('path');

const GAME_URL = 'https://33m.vinsite.ru/game/biz';

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: 'БизнессСимулятор',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true
    },
    autoHideMenuBar: true,
    show: false
  });

  // Убираем меню
  Menu.setApplicationMenu(null);

  mainWindow.loadURL(GAME_URL);

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Обработка ошибок загрузки
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    if (errorCode === -2 || errorCode === -105 || errorCode === -106 || errorCode === -118) {
      // Нет интернета или DNS
      mainWindow.loadURL(`data:text/html;charset=utf-8,
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { margin:0; background:#121212; color:#fff; font-family:Arial,sans-serif;
                   display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; }
            h1 { font-size:48px; margin:0; }
            p { font-size:18px; margin:16px 0 32px; text-align:center; max-width:400px; }
            button { background:#FFD700; color:#000; border:none; padding:12px 32px; font-size:16px;
                     border-radius:8px; cursor:pointer; font-weight:bold; }
            button:hover { background:#FFC107; }
          </style>
        </head>
        <body>
          <h1>😢</h1>
          <p>Нет подключения к интернету или не удалось загрузить игру.<br>Проверьте сеть и попробуйте снова.</p>
          <button onclick="location.reload()">Попробовать снова</button>
        </body>
        </html>`);
    }
  });

  // Открывать внешние ссылки в браузере
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
