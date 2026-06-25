import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'
import { MonacoEditor } from './MonacoEditor'

export function EditorArea() {
  const { tabs, activeTabId, closeTab, setActiveTab } = useAppStore()
  const activeTab = tabs.find((t) => t.id === activeTabId)

  if (tabs.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-xcode-bg">
        <p className="text-sm text-xcode-text-muted">Open a file to start editing</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="flex items-center bg-xcode-bg-secondary border-b border-xcode-border-subtle overflow-x-auto shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'group flex items-center gap-2 px-3 h-9 text-xs border-r border-xcode-border-subtle shrink-0 transition-colors',
              tab.isActive
                ? 'bg-xcode-bg text-xcode-text border-t-2 border-t-xcode-accent'
                : 'bg-xcode-bg-secondary text-xcode-text-muted hover:text-xcode-text hover:bg-xcode-bg-tertiary'
            )}
          >
            <span>{tab.name}</span>
            {tab.isDirty && <span className="w-2 h-2 rounded-full bg-xcode-accent" />}
            <span
              onClick={(e) => { e.stopPropagation(); closeTab(tab.id) }}
              className="opacity-0 group-hover:opacity-100 hover:bg-xcode-bg-elevated rounded p-0.5 transition-all"
            >
              <X size={12} />
            </span>
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0">
        {activeTab && <MonacoEditor tab={activeTab} />}
      </div>
    </div>
  )
}
