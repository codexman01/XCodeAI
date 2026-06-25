import { Search } from 'lucide-react'
import { useAppStore } from '@/stores/appStore'

export function SearchPanel() {
  const { searchQuery, setSearchQuery } = useAppStore()

  return (
    <div className="px-3 py-2">
      <div className="flex items-center gap-2 px-3 py-1.5 bg-xcode-bg-tertiary rounded-lg border border-xcode-border-subtle">
        <Search size={14} className="text-xcode-text-muted shrink-0" />
        <input
          type="text"
          placeholder="Search files..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 bg-transparent text-sm text-xcode-text placeholder:text-xcode-text-muted outline-none"
        />
      </div>
      {searchQuery && (
        <p className="mt-4 text-xs text-xcode-text-muted text-center">
          Search results for "{searchQuery}" will appear here
        </p>
      )}
    </div>
  )
}
