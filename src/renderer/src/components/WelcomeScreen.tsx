import { FolderOpen, FilePlus, Sparkles, Clock, Github } from 'lucide-react'
import { useAppStore } from '@/stores/appStore'

const recentProjects = [
  { name: 'xcodeai', path: '~/Projects/xcodeai' },
  { name: 'taskflow-app', path: '~/taskflow-app' },
  { name: 'ai-seo-os', path: '~/ai-seo-os' }
]

export function WelcomeScreen() {
  const { setWorkspacePath, setFileTree, setGitStatus, toggleAiPanel } = useAppStore()

  const openFolder = async () => {
    const path = await window.electron.openFolder()
    if (!path) return
    setWorkspacePath(path)
    setFileTree(await window.electron.readDirectory(path))
    setGitStatus(await window.electron.getGitStatus(path))
  }

  return (
    <div className="flex-1 flex items-center justify-center bg-xcode-bg overflow-auto">
      <div className="max-w-2xl w-full px-8 py-12 animate-fade-in">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-xcode-accent to-purple-600 mb-6 shadow-lg shadow-xcode-accent/20">
            <Sparkles size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-xcode-text to-xcode-text-secondary bg-clip-text">
            XCodeAI
          </h1>
          <p className="text-xcode-text-muted">
            The next-generation AI-powered development studio
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-10">
          <button
            onClick={openFolder}
            className="flex items-center gap-3 p-4 bg-xcode-bg-secondary border border-xcode-border-subtle rounded-xl hover:border-xcode-accent/30 hover:bg-xcode-bg-tertiary transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-xcode-accent-subtle flex items-center justify-center group-hover:bg-xcode-accent/20 transition-colors">
              <FolderOpen size={20} className="text-xcode-accent" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium">Open Folder</div>
              <div className="text-xs text-xcode-text-muted">Open an existing project</div>
            </div>
          </button>

          <button className="flex items-center gap-3 p-4 bg-xcode-bg-secondary border border-xcode-border-subtle rounded-xl hover:border-xcode-accent/30 hover:bg-xcode-bg-tertiary transition-all group">
            <div className="w-10 h-10 rounded-lg bg-xcode-accent-subtle flex items-center justify-center group-hover:bg-xcode-accent/20 transition-colors">
              <FilePlus size={20} className="text-xcode-accent" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium">New File</div>
              <div className="text-xs text-xcode-text-muted">Start from scratch</div>
            </div>
          </button>

          <button
            onClick={toggleAiPanel}
            className="flex items-center gap-3 p-4 bg-xcode-bg-secondary border border-xcode-border-subtle rounded-xl hover:border-xcode-accent/30 hover:bg-xcode-bg-tertiary transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-xcode-accent-subtle flex items-center justify-center group-hover:bg-xcode-accent/20 transition-colors">
              <Sparkles size={20} className="text-xcode-accent" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium">AI Chat</div>
              <div className="text-xs text-xcode-text-muted">Start an AI conversation</div>
            </div>
          </button>

          <button className="flex items-center gap-3 p-4 bg-xcode-bg-secondary border border-xcode-border-subtle rounded-xl hover:border-xcode-accent/30 hover:bg-xcode-bg-tertiary transition-all group">
            <div className="w-10 h-10 rounded-lg bg-xcode-accent-subtle flex items-center justify-center group-hover:bg-xcode-accent/20 transition-colors">
              <Github size={20} className="text-xcode-accent" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium">Clone Repository</div>
              <div className="text-xs text-xcode-text-muted">Clone from GitHub</div>
            </div>
          </button>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Clock size={14} className="text-xcode-text-muted" />
            <span className="text-xs font-semibold text-xcode-text-muted uppercase tracking-wider">Recent</span>
          </div>
          <div className="space-y-1">
            {recentProjects.map((project) => (
              <button
                key={project.path}
                onClick={async () => {
                  setWorkspacePath(project.path)
                  try {
                    setFileTree(await window.electron.readDirectory(project.path))
                    setGitStatus(await window.electron.getGitStatus(project.path))
                  } catch { /* path may not exist */ }
                }}
                className="flex items-center w-full px-3 py-2 text-sm rounded-lg hover:bg-xcode-bg-secondary transition-colors text-left"
              >
                <FolderOpen size={14} className="mr-3 text-xcode-text-muted" />
                <span className="font-medium mr-2">{project.name}</span>
                <span className="text-xs text-xcode-text-muted truncate">{project.path}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {['OpenAI', 'Claude', 'Gemini', 'Grok', 'DeepSeek', 'Ollama', 'OpenRouter'].map((p) => (
            <span key={p} className="px-2.5 py-1 text-[10px] bg-xcode-bg-secondary border border-xcode-border-subtle rounded-full text-xcode-text-muted">
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
