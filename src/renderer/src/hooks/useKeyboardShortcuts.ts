import { useEffect } from 'react'
import { useAppStore } from '@/stores/appStore'

export function useKeyboardShortcuts() {
  const {
    setCommandPaletteOpen, commandPaletteOpen, toggleSidebar,
    toggleAiPanel, toggleBottomPanel, toggleTheme
  } = useAppStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey

      if (mod && e.key === 'p' && e.shiftKey) {
        e.preventDefault()
        setCommandPaletteOpen(!commandPaletteOpen)
        return
      }

      if (mod && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen(true)
        return
      }

      if (mod && e.key === 'b') {
        e.preventDefault()
        toggleSidebar()
        return
      }

      if (mod && e.shiftKey && e.key === 'a') {
        e.preventDefault()
        toggleAiPanel()
        return
      }

      if (mod && e.key === '`') {
        e.preventDefault()
        toggleBottomPanel()
        return
      }

      if (mod && e.key === 'o') {
        e.preventDefault()
        window.electron.openFolder().then(async (path) => {
          if (path) {
            const store = useAppStore.getState()
            store.setWorkspacePath(path)
            store.setFileTree(await window.electron.readDirectory(path))
            store.setGitStatus(await window.electron.getGitStatus(path))
          }
        })
        return
      }

      if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false)
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [commandPaletteOpen, setCommandPaletteOpen, toggleSidebar, toggleAiPanel, toggleBottomPanel, toggleTheme])
}
