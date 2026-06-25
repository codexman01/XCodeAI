import { useEffect } from 'react'
import { TitleBar } from './components/TitleBar'
import { ActivityBar } from './components/ActivityBar'
import { Sidebar } from './components/Sidebar'
import { EditorArea } from './components/EditorArea'
import { BottomPanel } from './components/BottomPanel'
import { AIPanel } from './components/AIPanel'
import { StatusBar } from './components/StatusBar'
import { CommandPalette } from './components/CommandPalette'
import { WelcomeScreen } from './components/WelcomeScreen'
import { useAppStore } from './stores/appStore'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'

export default function App() {
  const { theme, workspacePath, tabs, sidebarVisible, aiPanelVisible, bottomPanelVisible, setTheme } = useAppStore()

  useKeyboardShortcuts()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme, setTheme])

  const showWelcome = !workspacePath && tabs.length === 0

  return (
    <div className="flex flex-col h-full bg-xcode-bg text-xcode-text">
      <TitleBar />

      <div className="flex flex-1 overflow-hidden">
        <ActivityBar />

        {sidebarVisible && !showWelcome && <Sidebar />}

        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          {showWelcome ? (
            <WelcomeScreen />
          ) : (
            <>
              <EditorArea />
              {bottomPanelVisible && <BottomPanel />}
            </>
          )}
        </div>

        {aiPanelVisible && !showWelcome && <AIPanel />}
      </div>

      <StatusBar />
      <CommandPalette />
    </div>
  )
}
