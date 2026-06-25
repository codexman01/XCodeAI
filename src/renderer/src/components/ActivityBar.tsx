import {
  Files, Search, GitBranch, Bug, Blocks, Database,
  Container, Globe, Sparkles, Settings
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'
import type { ActivityView } from '@shared/types'

const views: { id: ActivityView; icon: typeof Files; label: string }[] = [
  { id: 'explorer', icon: Files, label: 'Explorer' },
  { id: 'search', icon: Search, label: 'Search' },
  { id: 'git', icon: GitBranch, label: 'Source Control' },
  { id: 'debug', icon: Bug, label: 'Run and Debug' },
  { id: 'extensions', icon: Blocks, label: 'Extensions' },
  { id: 'database', icon: Database, label: 'Database' },
  { id: 'docker', icon: Container, label: 'Docker' },
  { id: 'api', icon: Globe, label: 'API Client' }
]

export function ActivityBar() {
  const { activeView, setActiveView, toggleAiPanel, aiPanelVisible } = useAppStore()

  return (
    <div className="flex flex-col items-center w-12 bg-xcode-bg-secondary border-r border-xcode-border-subtle py-2 shrink-0">
      {views.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setActiveView(id)}
          title={label}
          className={cn(
            'relative flex items-center justify-center w-10 h-10 rounded-lg mb-0.5 transition-all duration-150',
            activeView === id
              ? 'text-xcode-text bg-xcode-accent-subtle'
              : 'text-xcode-text-muted hover:text-xcode-text hover:bg-xcode-bg-tertiary'
          )}
        >
          {activeView === id && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-xcode-accent rounded-r" />
          )}
          <Icon size={20} strokeWidth={1.5} />
        </button>
      ))}

      <div className="flex-1" />

      <button
        onClick={toggleAiPanel}
        title="AI Assistant"
        className={cn(
          'flex items-center justify-center w-10 h-10 rounded-lg mb-0.5 transition-all duration-150',
          aiPanelVisible
            ? 'text-xcode-accent bg-xcode-accent-subtle'
            : 'text-xcode-text-muted hover:text-xcode-accent hover:bg-xcode-accent-subtle'
        )}
      >
        <Sparkles size={20} strokeWidth={1.5} />
      </button>

      <button
        title="Settings"
        className="flex items-center justify-center w-10 h-10 rounded-lg text-xcode-text-muted hover:text-xcode-text hover:bg-xcode-bg-tertiary transition-all duration-150"
      >
        <Settings size={20} strokeWidth={1.5} />
      </button>
    </div>
  )
}
