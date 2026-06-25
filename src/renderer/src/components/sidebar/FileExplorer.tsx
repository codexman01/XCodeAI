import { useCallback } from 'react'
import { FolderOpen, ChevronRight, ChevronDown, RefreshCw } from 'lucide-react'
import { cn, getFileIcon } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'
import type { FileNode } from '@shared/types'

function FileTreeNode({ node, depth = 0 }: { node: FileNode; depth?: number }) {
  const { openFile, toggleFileExpanded } = useAppStore()

  const handleClick = useCallback(async () => {
    if (node.type === 'directory') {
      toggleFileExpanded(node.path)
      if (!node.children?.length) {
        const children = await window.electron.readDirectory(node.path)
        // Update tree with loaded children - simplified for MVP
      }
    } else {
      const content = await window.electron.readFile(node.path)
      const ext = node.name.split('.').pop() || ''
      const langMap: Record<string, string> = {
        ts: 'typescript', tsx: 'typescript', js: 'javascript', jsx: 'javascript',
        py: 'python', json: 'json', md: 'markdown', css: 'css', html: 'html'
      }
      openFile(node.path, content, langMap[ext] || 'plaintext')
    }
  }, [node, openFile, toggleFileExpanded])

  const isDir = node.type === 'directory'

  return (
    <>
      <button
        onClick={handleClick}
        className={cn(
          'flex items-center w-full px-2 py-[3px] text-[13px] hover:bg-xcode-bg-tertiary transition-colors rounded-sm mx-1',
          'text-xcode-text-secondary hover:text-xcode-text'
        )}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        {isDir ? (
          node.expanded ? (
            <ChevronDown size={14} className="shrink-0 mr-0.5 text-xcode-text-muted" />
          ) : (
            <ChevronRight size={14} className="shrink-0 mr-0.5 text-xcode-text-muted" />
          )
        ) : (
          <span className="w-[14px] shrink-0" />
        )}
        <span className="mr-1.5 text-xs">{isDir ? '📁' : getFileIcon(node.name)}</span>
        <span className="truncate">{node.name}</span>
      </button>

      {isDir && node.expanded && node.children?.map((child) => (
        <FileTreeNode key={child.path} node={child} depth={depth + 1} />
      ))}
    </>
  )
}

export function FileExplorer() {
  const { workspacePath, fileTree, setWorkspacePath, setFileTree, setGitStatus } = useAppStore()

  const openFolder = async () => {
    const path = await window.electron.openFolder()
    if (!path) return

    setWorkspacePath(path)
    const tree = await window.electron.readDirectory(path)
    setFileTree(tree)

    const git = await window.electron.getGitStatus(path)
    setGitStatus(git)
  }

  const refresh = async () => {
    if (!workspacePath) return
    const tree = await window.electron.readDirectory(workspacePath)
    setFileTree(tree)
  }

  if (!workspacePath) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center">
        <p className="text-sm text-xcode-text-muted mb-4">No folder opened</p>
        <button
          onClick={openFolder}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-xcode-accent text-white rounded-lg hover:bg-xcode-accent-hover transition-colors"
        >
          <FolderOpen size={16} />
          Open Folder
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between px-3 py-1">
        <span className="text-xs text-xcode-text-muted truncate">{workspacePath.split('/').pop()}</span>
        <button onClick={refresh} className="p-1 hover:bg-xcode-bg-tertiary rounded transition-colors">
          <RefreshCw size={12} className="text-xcode-text-muted" />
        </button>
      </div>
      {fileTree.map((node) => (
        <FileTreeNode key={node.path} node={node} />
      ))}
    </div>
  )
}
