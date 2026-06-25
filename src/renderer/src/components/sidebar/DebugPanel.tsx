import { Play, Bug } from 'lucide-react'

export function DebugPanel() {
  return (
    <div className="px-3 py-2">
      <div className="flex gap-2 mb-4">
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-xcode-success/20 text-xcode-success rounded-md hover:bg-xcode-success/30 transition-colors">
          <Play size={12} /> Run
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-xcode-bg-tertiary text-xcode-text-secondary rounded-md hover:bg-xcode-bg-elevated transition-colors">
          <Bug size={12} /> Debug
        </button>
      </div>

      <div className="text-xs text-xcode-text-muted uppercase tracking-wider mb-2">Configurations</div>
      {['Node.js', 'Python', 'Chrome', 'Jest'].map((config) => (
        <button
          key={config}
          className="flex items-center w-full px-2 py-1.5 text-sm text-xcode-text-secondary hover:bg-xcode-bg-tertiary rounded transition-colors"
        >
          <Play size={12} className="mr-2 text-xcode-text-muted" />
          {config}
        </button>
      ))}

      <div className="mt-4 text-xs text-xcode-text-muted uppercase tracking-wider mb-2">Breakpoints</div>
      <p className="text-xs text-xcode-text-muted px-2">No breakpoints set</p>
    </div>
  )
}
