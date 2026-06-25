import { app, shell, BrowserWindow, ipcMain, dialog } from 'electron'
import { join } from 'path'
import { spawn, type ChildProcessWithoutNullStreams } from 'child_process'
import { readdir, readFile, writeFile } from 'fs/promises'
import { extname } from 'path'
import { execSync } from 'child_process'
import type { FileNode, GitStatus } from '../shared/types'

const isDev = !app.isPackaged
const terminals = new Map<number, ChildProcessWithoutNullStreams>()
let terminalIdCounter = 0

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    show: false,
    frame: false,
    titleBarStyle: 'hidden',
    backgroundColor: '#0d0d0f',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (isDev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  ipcMain.handle('window:minimize', () => mainWindow.minimize())
  ipcMain.handle('window:maximize', () => {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize()
    } else {
      mainWindow.maximize()
    }
  })
  ipcMain.handle('window:close', () => mainWindow.close())
  ipcMain.handle('window:isMaximized', () => mainWindow.isMaximized())
}

async function readDirRecursive(dirPath: string, depth = 0): Promise<FileNode[]> {
  if (depth > 4) return []

  const entries = await readdir(dirPath, { withFileTypes: true })
  const nodes: FileNode[] = []

  const sorted = entries
    .filter((e) => !e.name.startsWith('.') && e.name !== 'node_modules')
    .sort((a, b) => {
      if (a.isDirectory() && !b.isDirectory()) return -1
      if (!a.isDirectory() && b.isDirectory()) return 1
      return a.name.localeCompare(b.name)
    })

  for (const entry of sorted.slice(0, 200)) {
    const fullPath = join(dirPath, entry.name)
    if (entry.isDirectory()) {
      nodes.push({
        name: entry.name,
        path: fullPath,
        type: 'directory',
        children: depth < 2 ? await readDirRecursive(fullPath, depth + 1) : [],
        expanded: depth === 0
      })
    } else {
      nodes.push({ name: entry.name, path: fullPath, type: 'file' })
    }
  }

  return nodes
}

function getGitStatus(repoPath: string): GitStatus | null {
  try {
    const branch = execSync('git rev-parse --abbrev-ref HEAD', { cwd: repoPath, encoding: 'utf-8' }).trim()
    const status = execSync('git status --porcelain', { cwd: repoPath, encoding: 'utf-8' })
    const lines = status.split('\n').filter(Boolean)
    let staged = 0
    let modified = 0
    let untracked = 0

    for (const line of lines) {
      const index = line[0]
      const workTree = line[1]
      if (index === '?' && workTree === '?') untracked++
      else if (index !== ' ' && index !== '?') staged++
      else if (workTree !== ' ' && workTree !== '?') modified++
    }

    let ahead = 0
    let behind = 0
    try {
      const counts = execSync('git rev-list --left-right --count HEAD...@{u}', { cwd: repoPath, encoding: 'utf-8' }).trim().split('\t')
      behind = parseInt(counts[0] || '0', 10)
      ahead = parseInt(counts[1] || '0', 10)
    } catch {
      // no upstream
    }

    return { branch, staged, modified, untracked, ahead, behind }
  } catch {
    return null
  }
}

app.whenReady().then(() => {
  if (process.platform === 'win32') {
    app.setAppUserModelId(isDev ? process.execPath : 'com.xcodeai.app')
  }

  ipcMain.handle('dialog:openFolder', async () => {
    const result = await dialog.showOpenDialog({ properties: ['openDirectory'] })
    return result.canceled ? null : result.filePaths[0]
  })

  ipcMain.handle('fs:readDirectory', async (_, dirPath: string) => {
    return readDirRecursive(dirPath)
  })

  ipcMain.handle('fs:readFile', async (_, filePath: string) => {
    return readFile(filePath, 'utf-8')
  })

  ipcMain.handle('fs:writeFile', async (_, filePath: string, content: string) => {
    await writeFile(filePath, content, 'utf-8')
  })

  ipcMain.handle('git:status', async (_, repoPath: string) => {
    return getGitStatus(repoPath)
  })

  ipcMain.handle('terminal:create', (event) => {
    const id = ++terminalIdCounter
    const shellCmd = process.platform === 'win32' ? 'powershell.exe' : process.env.SHELL || '/bin/zsh'
    const cwd = process.env.HOME || process.cwd()

    const term = spawn(shellCmd, [], {
      cwd,
      env: process.env,
      shell: false
    })

    terminals.set(id, term)

    term.stdout.on('data', (data: Buffer) => {
      event.sender.send('terminal:data', id, data.toString())
    })

    term.stderr.on('data', (data: Buffer) => {
      event.sender.send('terminal:data', id, data.toString())
    })

    term.on('exit', (code) => {
      event.sender.send('terminal:exit', id, code ?? 0)
      terminals.delete(id)
    })

    return id
  })

  ipcMain.on('terminal:write', (_, id: number, data: string) => {
    const term = terminals.get(id)
    if (term) term.stdin.write(data)
  })

  ipcMain.handle('app:getPlatform', () => process.platform)

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
