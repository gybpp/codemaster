const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('codemaster', {
  loadSave: () => ipcRenderer.invoke('save:load'),
  writeSave: (data) => ipcRenderer.invoke('save:write', data),
  toggleFullscreen: () => ipcRenderer.invoke('app:toggleFullscreen'),
  setResolution: (width, height) => ipcRenderer.invoke('app:setResolution', { width, height }),
  quit: () => ipcRenderer.invoke('app:quit')
});
