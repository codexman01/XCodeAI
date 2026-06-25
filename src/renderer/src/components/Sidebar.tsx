import { useAppStore } from '@/stores/appStore'
import { FileExplorer } from './sidebar/FileExplorer'
import { SearchPanel } from './sidebar/SearchPanel'
import { GitPanel } from './sidebar/GitPanel'
import { DebugPanel } from './sidebar/DebugPanel'
import { ExtensionsPanel } from './sidebar/ExtensionsPanel'
import { DatabasePanel } from './sidebar/DatabasePanel'
import { DockerPanel } from './sidebar/DockerPanel'
import { ApiPanel } from './sidebar/ApiPanel'

const panelTitles: Record<string, string> = {
  explorer: 'EXPLORER',
  search: 'SEARCH',
  git: 'SOURCE CONTROL',
  debug: 'RUN AND DEBUG',
  extensions: 'EXTENSIONS',
  database: 'DATABASE',
  docker: 'DOCKER',
  api: 'API CLIENT'
}

export function Sidebar() {
  const { activeView } = useAppStore()

  return (
    <div className="flex flex-col w-64 bg-xcode-bg-secondary border-r border-xcode-border-subtle shrink-0 animate-fade-in">
      <div className="flex items-center justify-between px-4 h-9 text-[11px] font-semibold tracking-wider text-xcode-text-muted uppercase">
        {panelTitles[activeView]}
      </div>

      <div className="flex-1 overflow-auto">
        {activeView === 'explorer' && <FileExplorer />}
        {activeView === 'search' && <SearchPanel />}
        {activeView === 'git' && <GitPanel />}
        {activeView === 'debug' && <DebugPanel />}
        {activeView === 'extensions' && <ExtensionsPanel />}
        {activeView === 'database' && <DatabasePanel />}
        {activeView === 'docker' && <DockerPanel />}
        {activeView === 'api' && <ApiPanel />}
      </div>
    </div>
  )
}
