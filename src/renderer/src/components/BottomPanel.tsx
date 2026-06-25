import { useEffect, useRef } from 'react'
import { Terminal as TerminalIcon, AlertCircle, FileOutput, Bug } from 'lucide-react'
import { Terminal } from 'xterm'
import { FitAddon } from '@xterm/addon-fit'
import { WebLinksAddon } from '@xterm/addon-web-links'
import 'xterm/css/xterm.css'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'
import type { PanelView } from '@shared/types'

const panels: { id: PanelView; icon: typeof TerminalIcon; label: string }[] = [
  { id: 'terminal', icon: TerminalIcon, label: 'Terminal' },
  { id: 'problems', icon: AlertCircle, label: 'Problems' },
  { id: 'output', icon: FileOutput, label: 'Output' },
  { id: 'debug-console', icon: Bug, label: 'Debug Console' }
]

function TerminalPanel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const termRef = useRef<Terminal | null>(null)
  const terminalIdRef = useRef<number | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const term = new Terminal({
      theme: {
        background: '#0d0d0f',
        foreground: '#e4e4e7',
        cursor: '#6366f1',
        selectionBackground: '#6366f140',
        black: '#18181b',
        red: '#ef4444',
        green: '#22c55e',
        yellow: '#f59e0b',
        blue: '#6366f1',
        magenta: '#a855f7',
        cyan: '#06b6d4',
        white: '#e4e4e7'
      },
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 13,
      cursorBlink: true,
      cursorStyle: 'bar'
    })

    const fitAddon = new FitAddon()
    term.loadAddon(fitAddon)
    term.loadAddon(new WebLinksAddon())
    term.open(containerRef.current)
    fitAddon.fit()

    termRef.current = term

    window.electron.createTerminal().then((id) => {
      terminalIdRef.current = id
      term.writeln('\x1b[1;35m╭─ XCodeAI Terminal\x1b[0m')
      term.writeln('\x1b[90m│  Type commands below. AI assistant available with @ai prefix.\x1b[0m')
      term.writeln('\x1b[90m╰─\x1b[0m')
      term.write('\r\n$ ')
    })

    const unsubData = window.electron.onTerminalData((id, data) => {
      if (id === terminalIdRef.current) term.write(data)
    })

    term.onData((data) => {
      if (terminalIdRef.current !== null) {
        window.electron.terminalWrite(terminalIdRef.current, data)
      }
    })

    const resizeObserver = new ResizeObserver(() => fitAddon.fit())
    resizeObserver.observe(containerRef.current)

    return () => {
      unsubData()
      resizeObserver.disconnect()
      term.dispose()
    }
  }, [])

  return <div ref={containerRef} className="h-full w-full" />
}

export function BottomPanel() {
  const { activePanel, setActivePanel, toggleBottomPanel } = useAppStore()

  return (
    <div className="flex flex-col h-52 bg-xcode-bg border-t border-xcode-border-subtle shrink-0">
      <div className="flex items-center h-9 px-2 border-b border-xcode-border-subtle shrink-0">
        {panels.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActivePanel(id)}
            className={cn(
              'flex items-center gap-1.5 px-3 h-full text-xs transition-colors',
              activePanel === id
                ? 'text-xcode-text border-b-2 border-xcode-accent'
                : 'text-xcode-text-muted hover:text-xcode-text'
            )}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
        <div className="flex-1" />
        <button
          onClick={toggleBottomPanel}
          className="px-2 py-1 text-xs text-xcode-text-muted hover:text-xcode-text transition-colors"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-hidden">
        {activePanel === 'terminal' && <TerminalPanel />}
        {activePanel === 'problems' && (
          <div className="p-4 text-sm text-xcode-text-muted">No problems detected</div>
        )}
        {activePanel === 'output' && (
          <div className="p-4 font-mono text-xs text-xcode-text-secondary">
            <div>[XCodeAI] Extension host started</div>
            <div>[XCodeAI] Language server ready</div>
            <div>[XCodeAI] AI providers initialized</div>
          </div>
        )}
        {activePanel === 'debug-console' && (
          <div className="p-4 text-sm text-xcode-text-muted">Debug console ready</div>
        )}
      </div>
    </div>
  )
}
