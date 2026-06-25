import Editor, { type OnMount } from '@monaco-editor/react'
import { useCallback, useRef } from 'react'
import type { editor } from 'monaco-editor'
import { useAppStore } from '@/stores/appStore'
import type { EditorTab } from '@shared/types'

interface Props {
  tab: EditorTab
}

export function MonacoEditor({ tab }: Props) {
  const { theme, updateTabContent } = useAppStore()
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null)

  const handleMount: OnMount = (editorInstance, monaco) => {
    editorRef.current = editorInstance

    monaco.editor.defineTheme('xcode-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6A9955' },
        { token: 'keyword', foreground: 'C586C0' },
        { token: 'string', foreground: 'CE9178' },
        { token: 'number', foreground: 'B5CEA8' },
        { token: 'type', foreground: '4EC9B0' }
      ],
      colors: {
        'editor.background': '#0d0d0f',
        'editor.foreground': '#e4e4e7',
        'editor.lineHighlightBackground': '#1a1a1f',
        'editor.selectionBackground': '#6366f140',
        'editorCursor.foreground': '#6366f1',
        'editorLineNumber.foreground': '#52525b',
        'editorLineNumber.activeForeground': '#a1a1aa',
        'editorIndentGuide.background': '#1f1f26',
        'editorWidget.background': '#141418',
        'editorSuggestWidget.background': '#141418'
      }
    })

    monaco.editor.defineTheme('xcode-light', {
      base: 'vs',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#fafafa',
        'editor.foreground': '#18181b',
        'editor.lineHighlightBackground': '#f4f4f5',
        'editor.selectionBackground': '#6366f130'
      }
    })

    monaco.editor.setTheme(theme === 'dark' ? 'xcode-dark' : 'xcode-light')

    editorInstance.addAction({
      id: 'xcodeai.explain',
      label: 'XCodeAI: Explain Code',
      keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyE],
      run: (ed) => {
        const selection = ed.getModel()?.getValueInRange(ed.getSelection()!)
        if (selection) {
          window.dispatchEvent(new CustomEvent('xcodeai:prompt', {
            detail: { prompt: `Explain the following code:\n\n\`\`\`${tab.language}\n${selection}\n\`\`\`` }
          }))
        }
      }
    })

    editorInstance.focus()
  }

  const handleChange = useCallback(
    (value: string | undefined) => {
      if (value !== undefined) updateTabContent(tab.id, value)
    },
    [tab.id, updateTabContent]
  )

  return (
    <Editor
      height="100%"
      language={tab.language}
      value={tab.content}
      theme={theme === 'dark' ? 'xcode-dark' : 'xcode-light'}
      onChange={handleChange}
      onMount={handleMount}
      options={{
        fontSize: 14,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontLigatures: true,
        minimap: { enabled: true, scale: 1 },
        scrollBeyondLastLine: false,
        smoothScrolling: true,
        cursorBlinking: 'smooth',
        cursorSmoothCaretAnimation: 'on',
        padding: { top: 12 },
        lineNumbers: 'on',
        renderLineHighlight: 'all',
        bracketPairColorization: { enabled: true },
        automaticLayout: true,
        tabSize: 2,
        wordWrap: 'off',
        suggest: { preview: true, showIcons: true },
        quickSuggestions: { other: true, comments: false, strings: true },
        formatOnPaste: true,
        formatOnType: true
      }}
      loading={
        <div className="flex items-center justify-center h-full bg-xcode-bg">
          <div className="flex items-center gap-2 text-sm text-xcode-text-muted">
            <div className="w-4 h-4 border-2 border-xcode-accent border-t-transparent rounded-full animate-spin" />
            Loading editor...
          </div>
        </div>
      }
    />
  )
}
