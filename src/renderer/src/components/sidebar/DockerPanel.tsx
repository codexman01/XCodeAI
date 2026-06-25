import { Play, Square, Container } from 'lucide-react'

export function DockerPanel() {
  const containers = [
    { name: 'xcodeai-dev', image: 'node:20-alpine', status: 'running', port: '3000:3000' },
    { name: 'postgres-db', image: 'postgres:16', status: 'running', port: '5432:5432' },
    { name: 'redis-cache', image: 'redis:7-alpine', status: 'stopped', port: '6379:6379' }
  ]

  return (
    <div className="px-3 py-2">
      <div className="flex gap-2 mb-3">
        <button className="flex-1 py-1.5 text-xs bg-xcode-bg-tertiary rounded-md hover:bg-xcode-bg-elevated transition-colors">
          Containers
        </button>
        <button className="flex-1 py-1.5 text-xs text-xcode-text-muted rounded-md hover:bg-xcode-bg-tertiary transition-colors">
          Images
        </button>
      </div>

      {containers.map((c) => (
        <div key={c.name} className="flex items-center gap-2 px-2 py-2 hover:bg-xcode-bg-tertiary rounded-lg transition-colors">
          <Container size={14} className={c.status === 'running' ? 'text-xcode-success' : 'text-xcode-text-muted'} />
          <div className="flex-1 min-w-0">
            <div className="text-sm truncate">{c.name}</div>
            <div className="text-[10px] text-xcode-text-muted">{c.image} · {c.port}</div>
          </div>
          <button className="p-1 hover:bg-xcode-bg-elevated rounded transition-colors">
            {c.status === 'running' ? <Square size={12} className="text-xcode-error" /> : <Play size={12} className="text-xcode-success" />}
          </button>
        </div>
      ))}
    </div>
  )
}
