import { useState, useEffect, useMemo } from 'react'
import { Search, Command } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'

export function CommandPalette() {
  const {
    commandPaletteOpen, setCommandPaletteOpen, toggleTheme, toggleSidebar,
    toggleAiPanel, toggleBottomPanel, setActiveView, setWorkspacePath,
    setFileTree, setGitStatus
  } = useAppStore()

  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const commands = useMemo(() => [
    { id: 'open-folder', label: 'Open Folder', category: 'File', shortcut: '⌘O', action: async () => {
      const path = await window.electron.openFolder()
      if (path) {
        setWorkspacePath(path)
        setFileTree(await window.electron.readDirectory(path))
        setGitStatus(await window.electron.getGitStatus(path))
      }
    }},
    { id: 'toggle-sidebar', label: 'Toggle Sidebar', category: 'View', shortcut: '⌘B', action: toggleSidebar },
    { id: 'toggle-ai', label: 'Toggle AI Panel', category: 'View', shortcut: '⌘⇧A', action: toggleAiPanel },
    { id: 'toggle-terminal', label: 'Toggle Terminal', category: 'View', shortcut: '⌘`', action: toggleBottomPanel },
    { id: 'toggle-theme', label: 'Toggle Theme', category: 'Preferences', shortcut: '⌘K ⌘T', action: toggleTheme },
    { id: 'explorer', label: 'Show Explorer', category: 'View', action: () => setActiveView('explorer') },
    { id: 'git', label: 'Show Source Control', category: 'View', action: () => setActiveView('git') },
    { id: 'extensions', label: 'Show Extensions', category: 'View', action: () => setActiveView('extensions') },
    { id: 'debug', label: 'Show Debug', category: 'View', action: () => setActiveView('debug') },
    { id: 'ai-explain', label: 'AI: Explain Code', category: 'AI', shortcut: '⌘⇧E', action: () => {
      window.dispatchEvent(new CustomEvent('xcodeai:prompt', { detail: { prompt: 'Explain the selected code' } }))
    }},
    { id: 'ai-refactor', label: 'AI: Refactor Code', category: 'AI', action: () => {
      window.dispatchEvent(new CustomEvent('xcodeai:prompt', { detail: { prompt: 'Refactor the selected code' } }))
    }},
    { id: 'ai-tests', label: 'AI: Generate Tests', category: 'AI', action: () => {
      window.dispatchEvent(new CustomEvent('xcodeai:prompt', { detail: { prompt: 'Generate unit tests for the selected code' } }))
    }},
    { id: 'ai-commit', label: 'AI: Generate Commit Message', category: 'AI', shortcut: '⌘⇧G', action: () => {
      window.dispatchEvent(new CustomEvent('xcodeai:prompt', { detail: { prompt: 'Generate a commit message for the current changes' } }))
    }}
  ], [toggleSidebar, toggleAiPanel, toggleBottomPanel, toggleTheme, setActiveView, setWorkspacePath, setFileTree, setGitStatus])

  const filtered = useMemo(() => {
    if (!query) return commands
    const q = query.toLowerCase()
    return commands.filter((c) => c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
  }, [query, commands])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!commandPaletteOpen) {
      setQuery('')
      setSelectedIndex(0)
    }
  }, [commandPaletteOpen])

  const execute = (cmd: typeof commands[0]) => {
    setCommandPaletteOpen(false)
    cmd.action()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      execute(filtered[selectedIndex])
    } else if (e.key === 'Escape') {
      setCommandPaletteOpen(false)
    }
  }

  if (!commandPaletteOpen) return null

  const categories = [...new Set(filtered.map((c) => c.category))]

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-[560px] glass-panel rounded-xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-xcode-border-subtle">
          <Search size={18} className="text-xcode-text-muted shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-xcode-text-muted"
          />
          <kbd className="px-1.5 py-0.5 text-[10px] bg-xcode-bg-tertiary rounded border border-xcode-border-subtle text-xcode-text-muted">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-auto py-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-sm text-xcode-text-muted text-center">No commands found</div>
          ) : (
            categories.map((cat) => (
              <div key={cat}>
                <div className="px-4 py-1.5 text-[10px] font-semibold text-xcode-text-muted uppercase tracking-wider">
                  {cat}
                </div>
                {filtered.filter((c) => c.category === cat).map((cmd) => {
                  const idx = filtered.indexOf(cmd)
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => execute(cmd)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={cn(
                        'flex items-center w-full px-4 py-2 text-sm transition-colors',
                        idx === selectedIndex ? 'bg-xcode-accent-subtle text-xcode-accent' : 'hover:bg-xcode-bg-tertiary'
                      )}
                    >
                      <Command size={14} className="mr-3 opacity-50" />
                      <span className="flex-1 text-left">{cmd.label}</span>
                      {cmd.shortcut && (
                        <kbd className="text-[10px] text-xcode-text-muted">{cmd.shortcut}</kbd>
                      )}
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
