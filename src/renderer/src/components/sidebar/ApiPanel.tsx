import { Send, Plus } from 'lucide-react'
import { useState } from 'react'

export function ApiPanel() {
  const [method, setMethod] = useState('GET')
  const [url, setUrl] = useState('https://api.example.com/v1/users')

  return (
    <div className="px-3 py-2">
      <div className="flex items-center gap-1 mb-3">
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="px-2 py-1.5 text-xs font-semibold bg-xcode-bg-tertiary border border-xcode-border-subtle rounded-md outline-none"
        >
          {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 px-2 py-1.5 text-xs bg-xcode-bg-tertiary border border-xcode-border-subtle rounded-md outline-none focus:border-xcode-accent"
        />
        <button className="p-1.5 bg-xcode-accent text-white rounded-md hover:bg-xcode-accent-hover transition-colors">
          <Send size={14} />
        </button>
      </div>

      <div className="flex gap-2 mb-2">
        {['Headers', 'Body', 'Auth', 'Tests'].map((tab) => (
          <button key={tab} className="px-2 py-1 text-[11px] text-xcode-text-muted hover:text-xcode-text hover:bg-xcode-bg-tertiary rounded transition-colors">
            {tab}
          </button>
        ))}
      </div>

      <button className="flex items-center gap-1.5 text-xs text-xcode-accent hover:text-xcode-accent-hover transition-colors">
        <Plus size={12} /> New Request
      </button>
    </div>
  )
}
