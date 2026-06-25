import { GitBranch, Sparkles } from 'lucide-react'
import { useAppStore } from '@/stores/appStore'
import { DEFAULT_MODELS } from '@shared/constants'

export function StatusBar() {
  const { gitStatus, aiModel, activeTabId, tabs, theme } = useAppStore()
  const activeTab = tabs.find((t) => t.id === activeTabId)

  return (
    <div className="flex items-center h-6 px-3 bg-xcode-accent text-white text-[11px] shrink-0 select-none">
      <div className="flex items-center gap-3">
        {gitStatus && (
          <div className="flex items-center gap-1 hover:bg-white/10 px-1.5 py-0.5 rounded cursor-pointer transition-colors">
            <GitBranch size={11} />
            <span>{gitStatus.branch}</span>
            {(gitStatus.modified > 0 || gitStatus.untracked > 0) && (
              <span className="opacity-75">*</span>
            )}
          </div>
        )}

        <div className="flex items-center gap-1 opacity-75">
          <CheckCircle size={11} />
          <span>No Problems</span>
        </div>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 hover:bg-white/10 px-1.5 py-0.5 rounded cursor-pointer transition-colors">
          <Sparkles size={11} />
          <span>{DEFAULT_MODELS.find((m) => m.id === aiModel)?.name || aiModel}</span>
        </div>

        {activeTab && (
          <>
            <span className="opacity-75">{activeTab.language}</span>
            <span className="opacity-75">UTF-8</span>
            <span className="opacity-75">Spaces: 2</span>
          </>
        )}

        <span className="opacity-75 capitalize">{theme}</span>
      </div>
    </div>
  )
}
