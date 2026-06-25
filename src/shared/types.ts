export type AIProviderId =
  | 'openai'
  | 'anthropic'
  | 'google'
  | 'grok'
  | 'deepseek'
  | 'qwen'
  | 'llama'
  | 'mistral'
  | 'perplexity'
  | 'openrouter'
  | 'ollama'
  | 'custom'

export interface AIModel {
  id: string
  name: string
  provider: AIProviderId
  contextWindow?: number
  supportsVision?: boolean
  supportsTools?: boolean
}

export interface AIProviderConfig {
  id: AIProviderId
  name: string
  apiKey?: string
  baseUrl?: string
  enabled: boolean
  models: AIModel[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  model?: string
  provider?: AIProviderId
  timestamp: number
  isStreaming?: boolean
}

export interface FileNode {
  name: string
  path: string
  type: 'file' | 'directory'
  children?: FileNode[]
  expanded?: boolean
}

export interface EditorTab {
  id: string
  path: string
  name: string
  content: string
  language: string
  isDirty: boolean
  isActive: boolean
}

export type ActivityView =
  | 'explorer'
  | 'search'
  | 'git'
  | 'debug'
  | 'extensions'
  | 'database'
  | 'docker'
  | 'api'

export type PanelView = 'terminal' | 'output' | 'problems' | 'debug-console'

export type ThemeMode = 'dark' | 'light'

export interface WorkspaceSettings {
  theme: ThemeMode
  fontSize: number
  tabSize: number
  wordWrap: boolean
  minimap: boolean
  aiProvider: AIProviderId
  aiModel: string
}

export interface CommandItem {
  id: string
  label: string
  category: string
  shortcut?: string
  action: () => void
}

export interface GitStatus {
  branch: string
  staged: number
  modified: number
  untracked: number
  ahead: number
  behind: number
}

export interface ExtensionInfo {
  id: string
  name: string
  description: string
  author: string
  version: string
  installed: boolean
  category: string
}

export interface PromptTemplate {
  id: string
  name: string
  description: string
  prompt: string
  category: string
}

export interface ElectronAPI {
  openFolder: () => Promise<string | null>
  readDirectory: (path: string) => Promise<FileNode[]>
  readFile: (path: string) => Promise<string>
  writeFile: (path: string, content: string) => Promise<void>
  getGitStatus: (path: string) => Promise<GitStatus | null>
  createTerminal: () => Promise<number>
  terminalWrite: (id: number, data: string) => void
  onTerminalData: (callback: (id: number, data: string) => void) => () => void
  onTerminalExit: (callback: (id: number, code: number) => void) => () => void
  platform: NodeJS.Platform
  minimize: () => void
  maximize: () => void
  close: () => void
  isMaximized: () => Promise<boolean>
}

declare global {
  interface Window {
    electron: ElectronAPI
  }
}
