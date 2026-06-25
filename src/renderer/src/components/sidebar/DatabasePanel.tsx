import { Plus, Table } from 'lucide-react'

export function DatabasePanel() {
  const connections = [
    { name: 'Local PostgreSQL', type: 'PostgreSQL', status: 'connected' },
    { name: 'Dev Redis', type: 'Redis', status: 'disconnected' }
  ]

  return (
    <div className="px-3 py-2">
      <button className="flex items-center gap-1.5 w-full px-3 py-1.5 mb-3 text-xs bg-xcode-bg-tertiary text-xcode-text-secondary rounded-md hover:bg-xcode-bg-elevated transition-colors">
        <Plus size={12} /> Add Connection
      </button>

      {connections.map((conn) => (
        <div key={conn.name} className="flex items-center gap-2 px-2 py-2 hover:bg-xcode-bg-tertiary rounded-lg transition-colors cursor-pointer">
          <Table size={14} className="text-xcode-accent" />
          <div className="flex-1">
            <div className="text-sm">{conn.name}</div>
            <div className="text-[10px] text-xcode-text-muted">{conn.type}</div>
          </div>
          <div className={`w-2 h-2 rounded-full ${conn.status === 'connected' ? 'bg-xcode-success' : 'bg-xcode-text-muted'}`} />
        </div>
      ))}
    </div>
  )
}
