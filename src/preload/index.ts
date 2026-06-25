import { contextBridge, ipcRenderer } from 'electron'
import type { ElectronAPI } from '../shared/types'

const api: ElectronAPI = {
  openFolder: () => ipcRenderer.invoke('dialog:openFolder'),
  readDirectory: (path: string) => ipcRenderer.invoke('fs:readDirectory', path),
  readFile: (path: string) => ipcRenderer.invoke('fs:readFile', path),
  writeFile: (path: string, content: string) => ipcRenderer.invoke('fs:writeFile', path, content),
  getGitStatus: (path: string) => ipcRenderer.invoke('git:status', path),
  createTerminal: () => ipcRenderer.invoke('terminal:create'),
  terminalWrite: (id: number, data: string) => ipcRenderer.send('terminal:write', id, data),
  onTerminalData: (callback) => {
    const handler = (_: unknown, id: number, data: string) => callback(id, data)
    ipcRenderer.on('terminal:data', handler)
    return () => ipcRenderer.removeListener('terminal:data', handler)
  },
  onTerminalExit: (callback) => {
    const handler = (_: unknown, id: number, code: number) => callback(id, code)
    ipcRenderer.on('terminal:exit', handler)
    return () => ipcRenderer.removeListener('terminal:exit', handler)
  },
  platform: process.platform as NodeJS.Platform,
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximize: () => ipcRenderer.invoke('window:maximize'),
  close: () => ipcRenderer.invoke('window:close'),
  isMaximized: () => ipcRenderer.invoke('window:isMaximized')
}

contextBridge.exposeInMainWorld('electron', api)
