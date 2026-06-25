import { GitBranch, Check, RefreshCw } from 'lucide-react'
import { useAppStore } from '@/stores/appStore'

export function GitPanel() {
  const { gitStatus, workspacePath } = useAppStore()

  if (!workspacePath) {
    return (
      <div className="px-4 py-6 text-center text-sm text-xcode-text-muted">
        Open a folder to view source control
      </div>
    )
  }

  if (!gitStatus) {
    return (
      <div className="px-4 py-6 text-center text-sm text-xcode-text-muted">
        Not a git repository
      </div>
    )
  }

  return (
    <div className="px-3 py-2">
      <div className="flex items-center gap-2 mb-3">
        <GitBranch size={14} className="text-xcode-accent" />
        <span className="text-sm font-medium">{gitStatus.branch}</span>
        {(gitStatus.ahead > 0 || gitStatus.behind > 0) && (
          <span className="text-xs text-xcode-text-muted">
            ↑{gitStatus.ahead} ↓{gitStatus.behind}
          </span>
        )}
      </div>

      <div className="flex gap-2 mb-4">
        <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs bg-xcode-accent text-white rounded-md hover:bg-xcode-accent-hover transition-colors">
          <Check size={12} /> Commit
        </button>
        <button className="p-1.5 hover:bg-xcode-bg-tertiary rounded-md transition-colors">
          <RefreshCw size={14} className="text-xcode-text-muted" />
        </button>
      </div>

      <textarea
        placeholder="Commit message (AI-generated with ⌘⇧G)"
        className="w-full h-16 px-3 py-2 text-xs bg-xcode-bg-tertiary border border-xcode-border-subtle rounded-lg resize-none outline-none focus:border-xcode-accent transition-colors placeholder:text-xcode-text-muted"
      />

      <div className="mt-4 space-y-1">
        {gitStatus.staged > 0 && (
          <div className="text-xs text-xcode-text-muted uppercase tracking-wider mb-1">
            Staged Changes ({gitStatus.staged})
          </div>
        )}
        {gitStatus.modified > 0 && (
          <div className="flex items-center gap-2 px-2 py-1 text-sm text-xcode-warning hover:bg-xcode-bg-tertiary rounded">
            <span className="text-xs">M</span>
            <span>{gitStatus.modified} modified file(s)</span>
          </div>
        )}
        {gitStatus.untracked > 0 && (
          <div className="flex items-center gap-2 px-2 py-1 text-sm text-xcode-success hover:bg-xcode-bg-tertiary rounded">
            <span className="text-xs">U</span>
            <span>{gitStatus.untracked} untracked file(s)</span>
          </div>
        )}
        {gitStatus.staged === 0 && gitStatus.modified === 0 && gitStatus.untracked === 0 && (
          <p className="text-xs text-xcode-text-muted text-center py-4">Working tree clean</p>
        )}
      </div>
    </div>
  )
}
