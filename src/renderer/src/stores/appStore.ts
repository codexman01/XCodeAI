import { create } from 'zustand'
import { v4 as uuid } from 'uuid'
import type {
  ActivityView,
  AIProviderId,
  ChatMessage,
  EditorTab,
  FileNode,
  GitStatus,
  PanelView,
  ThemeMode
} from '@shared/types'
import { DEFAULT_MODELS } from '@shared/constants'

interface AppState {
  theme: ThemeMode
  workspacePath: string | null
  fileTree: FileNode[]
  tabs: EditorTab[]
  activeTabId: string | null
  activeView: ActivityView
  sidebarVisible: boolean
  aiPanelVisible: boolean
  bottomPanelVisible: boolean
  activePanel: PanelView
  commandPaletteOpen: boolean
  gitStatus: GitStatus | null
  aiProvider: AIProviderId
  aiModel: string
  chatMessages: ChatMessage[]
  isAiStreaming: boolean
  searchQuery: string

  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
  setWorkspacePath: (path: string | null) => void
  setFileTree: (tree: FileNode[]) => void
  openFile: (path: string, content: string, language: string) => void
  closeTab: (id: string) => void
  setActiveTab: (id: string) => void
  updateTabContent: (id: string, content: string) => void
  setActiveView: (view: ActivityView) => void
  toggleSidebar: () => void
  toggleAiPanel: () => void
  toggleBottomPanel: () => void
  setActivePanel: (panel: PanelView) => void
  setCommandPaletteOpen: (open: boolean) => void
  setGitStatus: (status: GitStatus | null) => void
  setAiProvider: (provider: AIProviderId) => void
  setAiModel: (model: string) => void
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => string
  updateChatMessage: (id: string, content: string) => void
  setIsAiStreaming: (streaming: boolean) => void
  clearChat: () => void
  setSearchQuery: (query: string) => void
  toggleFileExpanded: (path: string) => void
}

function toggleNodeExpanded(nodes: FileNode[], path: string): FileNode[] {
  return nodes.map((node) => {
    if (node.path === path) {
      return { ...node, expanded: !node.expanded }
    }
    if (node.children) {
      return { ...node, children: toggleNodeExpanded(node.children, path) }
    }
    return node
  })
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: 'dark',
  workspacePath: null,
  fileTree: [],
  tabs: [],
  activeTabId: null,
  activeView: 'explorer',
  sidebarVisible: true,
  aiPanelVisible: true,
  bottomPanelVisible: true,
  activePanel: 'terminal',
  commandPaletteOpen: false,
  gitStatus: null,
  aiProvider: 'anthropic',
  aiModel: 'claude-sonnet-4-20250514',
  chatMessages: [],
  isAiStreaming: false,
  searchQuery: '',

  setTheme: (theme) => {
    document.documentElement.setAttribute('data-theme', theme)
    set({ theme })
  },

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    set({ theme: next })
  },

  setWorkspacePath: (path) => set({ workspacePath: path }),

  setFileTree: (tree) => set({ fileTree: tree }),

  openFile: (path, content, language) => {
    const { tabs } = get()
    const existing = tabs.find((t) => t.path === path)
    if (existing) {
      set({
        tabs: tabs.map((t) => ({ ...t, isActive: t.id === existing.id })),
        activeTabId: existing.id
      })
      return
    }

    const id = uuid()
    const name = path.split('/').pop() || path
    const newTab: EditorTab = {
      id,
      path,
      name,
      content,
      language,
      isDirty: false,
      isActive: true
    }

    set({
      tabs: [...tabs.map((t) => ({ ...t, isActive: false })), newTab],
      activeTabId: id
    })
  },

  closeTab: (id) => {
    const { tabs, activeTabId } = get()
    const filtered = tabs.filter((t) => t.id !== id)
    let newActiveId = activeTabId

    if (activeTabId === id) {
      const idx = tabs.findIndex((t) => t.id === id)
      const next = filtered[idx] || filtered[idx - 1]
      newActiveId = next?.id ?? null
    }

    set({
      tabs: filtered.map((t) => ({ ...t, isActive: t.id === newActiveId })),
      activeTabId: newActiveId
    })
  },

  setActiveTab: (id) => {
    set({
      tabs: get().tabs.map((t) => ({ ...t, isActive: t.id === id })),
      activeTabId: id
    })
  },

  updateTabContent: (id, content) => {
    set({
      tabs: get().tabs.map((t) =>
        t.id === id ? { ...t, content, isDirty: true } : t
      )
    })
  },

  setActiveView: (view) => set({ activeView: view, sidebarVisible: true }),

  toggleSidebar: () => set({ sidebarVisible: !get().sidebarVisible }),

  toggleAiPanel: () => set({ aiPanelVisible: !get().aiPanelVisible }),

  toggleBottomPanel: () => set({ bottomPanelVisible: !get().bottomPanelVisible }),

  setActivePanel: (panel) => set({ activePanel: panel, bottomPanelVisible: true }),

  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),

  setGitStatus: (status) => set({ gitStatus: status }),

  setAiProvider: (provider) => {
    const model = DEFAULT_MODELS.find((m) => m.provider === provider)
    set({ aiProvider: provider, aiModel: model?.id ?? get().aiModel })
  },

  setAiModel: (model) => set({ aiModel: model }),

  addChatMessage: (message) => {
    const id = uuid()
    set({
      chatMessages: [
        ...get().chatMessages,
        { ...message, id, timestamp: Date.now() }
      ]
    })
    return id
  },

  updateChatMessage: (id, content) => {
    set({
      chatMessages: get().chatMessages.map((m) =>
        m.id === id ? { ...m, content } : m
      )
    })
  },

  setIsAiStreaming: (streaming) => set({ isAiStreaming: streaming }),

  clearChat: () => set({ chatMessages: [] }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleFileExpanded: (path) => {
    set({ fileTree: toggleNodeExpanded(get().fileTree, path) })
  }
}))
