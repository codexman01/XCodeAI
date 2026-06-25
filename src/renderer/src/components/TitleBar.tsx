import { useEffect, useState } from 'react'
import { Minus, Square, X, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

export function TitleBar() {
  const [isMaximized, setIsMaximized] = useState(false)
  const isMac = window.electron?.platform === 'darwin'

  useEffect(() => {
    window.electron?.isMaximized().then(setIsMaximized)
  }, [])

  const handleMaximize = async () => {
    await window.electron?.maximize()
    setIsMaximized(await window.electron?.isMaximized())
  }

  return (
    <div
      className={cn(
        'flex items-center h-10 bg-xcode-bg-secondary border-b border-xcode-border-subtle shrink-0',
        isMac ? 'pl-[78px]' : 'pl-3'
      )}
    >
      <div className="flex-1 flex items-center justify-center drag-region">
        <span className="text-xs text-xcode-text-muted font-medium tracking-wide">
          XCodeAI
        </span>
      </div>

      {!isMac && (
        <div className="flex items-center no-drag">
          <button
            onClick={() => window.electron?.minimize()}
            className="flex items-center justify-center w-11 h-10 hover:bg-xcode-bg-tertiary transition-colors"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={handleMaximize}
            className="flex items-center justify-center w-11 h-10 hover:bg-xcode-bg-tertiary transition-colors"
          >
            {isMaximized ? <Copy size={12} /> : <Square size={12} />}
          </button>
          <button
            onClick={() => window.electron?.close()}
            className="flex items-center justify-center w-11 h-10 hover:bg-red-600 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  )
}
