import { Download, Check } from 'lucide-react'
import { SAMPLE_EXTENSIONS } from '@shared/constants'
import { cn } from '@/lib/utils'

export function ExtensionsPanel() {
  return (
    <div className="px-2 py-1">
      <input
        type="text"
        placeholder="Search extensions..."
        className="w-full px-3 py-1.5 mb-2 text-sm bg-xcode-bg-tertiary border border-xcode-border-subtle rounded-lg outline-none focus:border-xcode-accent placeholder:text-xcode-text-muted"
      />

      {SAMPLE_EXTENSIONS.map((ext) => (
        <div
          key={ext.id}
          className="flex items-start gap-3 p-2 rounded-lg hover:bg-xcode-bg-tertiary transition-colors"
        >
          <div className="w-10 h-10 bg-xcode-bg-elevated rounded-lg flex items-center justify-center text-lg shrink-0">
            {ext.category === 'AI' ? '🤖' : ext.category === 'Git' ? '🔀' : '📦'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium truncate">{ext.name}</span>
              <span className="text-[10px] text-xcode-text-muted">{ext.version}</span>
            </div>
            <p className="text-xs text-xcode-text-muted truncate">{ext.description}</p>
            <span className="text-[10px] text-xcode-text-muted">{ext.author}</span>
          </div>
          <button
            className={cn(
              'flex items-center gap-1 px-2 py-1 text-[11px] rounded-md shrink-0 transition-colors',
              ext.installed
                ? 'bg-xcode-success/15 text-xcode-success'
                : 'bg-xcode-accent/15 text-xcode-accent hover:bg-xcode-accent/25'
            )}
          >
            {ext.installed ? <><Check size={10} /> Installed</> : <><Download size={10} /> Install</>}
          </button>
        </div>
      ))}
    </div>
  )
}
