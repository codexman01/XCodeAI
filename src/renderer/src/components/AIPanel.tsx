import { useState, useRef, useEffect, useCallback } from 'react'
import {
  Send, Sparkles, Trash2, ChevronDown, Bot, User,
  Code, FileText, Bug, TestTube, GitCommit, Mic, Image, BookOpen
} from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { cn, formatRelativeTime } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'
import { DEFAULT_MODELS, AI_PROVIDERS, PROMPT_TEMPLATES } from '@shared/constants'
import { streamChatCompletion, generateMockResponse } from '@/services/aiService'
import type { AIProviderId } from '@shared/types'

const quickActions = [
  { icon: Code, label: 'Explain', prompt: 'Explain the selected code' },
  { icon: Bug, label: 'Fix Bug', prompt: 'Find and fix bugs in this code' },
  { icon: TestTube, label: 'Tests', prompt: 'Generate unit tests' },
  { icon: FileText, label: 'Docs', prompt: 'Generate documentation' },
  { icon: GitCommit, label: 'Commit', prompt: 'Generate commit message' }
]

export function AIPanel() {
  const {
    aiProvider, aiModel, chatMessages, isAiStreaming,
    setAiProvider, setAiModel, addChatMessage, updateChatMessage,
    setIsAiStreaming, clearChat, tabs, activeTabId
  } = useAppStore()

  const [input, setInput] = useState('')
  const [showModelPicker, setShowModelPicker] = useState(false)
  const [showPromptLibrary, setShowPromptLibrary] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  const providerModels = DEFAULT_MODELS.filter((m) => m.provider === aiProvider)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail
      if (detail?.prompt) setInput(detail.prompt)
    }
    window.addEventListener('xcodeai:prompt', handler)
    return () => window.removeEventListener('xcodeai:prompt', handler)
  }, [])

  const sendMessage = useCallback(async (text?: string) => {
    const message = text || input.trim()
    if (!message || isAiStreaming) return

    setInput('')
    addChatMessage({ role: 'user', content: message, model: aiModel, provider: aiProvider })

    const assistantId = addChatMessage({
      role: 'assistant',
      content: '',
      model: aiModel,
      provider: aiProvider,
      isStreaming: true
    })

    setIsAiStreaming(true)
    abortRef.current = new AbortController()

    const activeTab = tabs.find((t) => t.id === activeTabId)
    const contextMessages = [
      ...(activeTab ? [{
        id: 'ctx',
        role: 'system' as const,
        content: `Current file: ${activeTab.path}\nLanguage: ${activeTab.language}\n\nFile content:\n\`\`\`${activeTab.language}\n${activeTab.content.slice(0, 8000)}\n\`\`\``,
        timestamp: Date.now()
      }] : []),
      ...useAppStore.getState().chatMessages.filter((m) => m.id !== assistantId),
      { id: 'current', role: 'user' as const, content: message, timestamp: Date.now() }
    ]

    const apiKey = localStorage.getItem(`xcodeai_key_${aiProvider}`) || undefined

    if (!apiKey && aiProvider !== 'ollama') {
      let mockContent = ''
      const chunks = generateMockResponse(message, aiModel).split(' ')
      for (const chunk of chunks) {
        mockContent += chunk + ' '
        updateChatMessage(assistantId, mockContent)
        await new Promise((r) => setTimeout(r, 30))
      }
      setIsAiStreaming(false)
      return
    }

    await streamChatCompletion({
      provider: aiProvider,
      model: aiModel,
      messages: contextMessages,
      apiKey,
      onChunk: (chunk) => {
        const current = useAppStore.getState().chatMessages.find((m) => m.id === assistantId)
        updateChatMessage(assistantId, (current?.content || '') + chunk)
      },
      onDone: () => setIsAiStreaming(false),
      onError: (err) => updateChatMessage(assistantId, `⚠️ ${err}`),
      signal: abortRef.current.signal
    })
  }, [input, isAiStreaming, aiProvider, aiModel, addChatMessage, updateChatMessage, setIsAiStreaming, tabs, activeTabId])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col w-96 bg-xcode-bg-secondary border-l border-xcode-border-subtle shrink-0 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-10 border-b border-xcode-border-subtle shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-xcode-accent" />
          <span className="text-sm font-medium">AI Assistant</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowPromptLibrary(!showPromptLibrary)}
            title="Prompt Library"
            className="p-1.5 hover:bg-xcode-bg-tertiary rounded-md transition-colors"
          >
            <BookOpen size={14} className="text-xcode-text-muted" />
          </button>
          <button
            onClick={clearChat}
            title="Clear chat"
            className="p-1.5 hover:bg-xcode-bg-tertiary rounded-md transition-colors"
          >
            <Trash2 size={14} className="text-xcode-text-muted" />
          </button>
        </div>
      </div>

      {/* Model Selector */}
      <div className="px-3 py-2 border-b border-xcode-border-subtle shrink-0">
        <div className="relative">
          <button
            onClick={() => setShowModelPicker(!showModelPicker)}
            className="flex items-center justify-between w-full px-3 py-1.5 text-xs bg-xcode-bg-tertiary rounded-lg border border-xcode-border-subtle hover:border-xcode-accent/30 transition-colors"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: AI_PROVIDERS[aiProvider].color }}
              />
              <span className="text-xcode-text-muted">{AI_PROVIDERS[aiProvider].name}</span>
              <span className="font-medium">{DEFAULT_MODELS.find((m) => m.id === aiModel)?.name || aiModel}</span>
            </div>
            <ChevronDown size={12} className="text-xcode-text-muted" />
          </button>

          {showModelPicker && (
            <div className="absolute top-full left-0 right-0 mt-1 py-1 bg-xcode-bg-elevated border border-xcode-border rounded-lg shadow-xl z-50 max-h-64 overflow-auto">
              {(Object.keys(AI_PROVIDERS) as AIProviderId[]).map((pid) => (
                <div key={pid}>
                  <div className="px-3 py-1 text-[10px] font-semibold text-xcode-text-muted uppercase tracking-wider">
                    {AI_PROVIDERS[pid].name}
                  </div>
                  {DEFAULT_MODELS.filter((m) => m.provider === pid).map((model) => (
                    <button
                      key={model.id}
                      onClick={() => {
                        setAiProvider(pid)
                        setAiModel(model.id)
                        setShowModelPicker(false)
                      }}
                      className={cn(
                        'flex items-center w-full px-3 py-1.5 text-xs hover:bg-xcode-bg-tertiary transition-colors',
                        aiModel === model.id && 'text-xcode-accent bg-xcode-accent-subtle'
                      )}
                    >
                      {model.name}
                      {model.supportsVision && <span className="ml-auto text-[10px] text-xcode-text-muted">👁</span>}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Prompt Library */}
      {showPromptLibrary && (
        <div className="px-3 py-2 border-b border-xcode-border-subtle max-h-40 overflow-auto shrink-0">
          {PROMPT_TEMPLATES.map((tmpl) => (
            <button
              key={tmpl.id}
              onClick={() => { setInput(tmpl.prompt); setShowPromptLibrary(false) }}
              className="flex items-center w-full px-2 py-1.5 text-xs hover:bg-xcode-bg-tertiary rounded transition-colors text-left"
            >
              <span className="font-medium mr-2">{tmpl.name}</span>
              <span className="text-xcode-text-muted truncate">{tmpl.description}</span>
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-auto px-3 py-3 space-y-4">
        {chatMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-12 h-12 rounded-2xl bg-xcode-accent-subtle flex items-center justify-center mb-4">
              <Sparkles size={24} className="text-xcode-accent" />
            </div>
            <h3 className="text-sm font-medium mb-1">XCodeAI Assistant</h3>
            <p className="text-xs text-xcode-text-muted mb-4">
              Your AI pair programmer. Ask anything about your code.
            </p>
            <div className="grid grid-cols-2 gap-2 w-full">
              {quickActions.map(({ icon: Icon, label, prompt }) => (
                <button
                  key={label}
                  onClick={() => sendMessage(prompt)}
                  className="flex items-center gap-1.5 px-2 py-2 text-[11px] bg-xcode-bg-tertiary rounded-lg hover:bg-xcode-bg-elevated transition-colors"
                >
                  <Icon size={12} className="text-xcode-accent" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {chatMessages.map((msg) => (
          <div key={msg.id} className={cn('flex gap-2 animate-fade-in', msg.role === 'user' && 'flex-row-reverse')}>
            <div className={cn(
              'w-6 h-6 rounded-lg flex items-center justify-center shrink-0',
              msg.role === 'assistant' ? 'bg-xcode-accent-subtle' : 'bg-xcode-bg-elevated'
            )}>
              {msg.role === 'assistant' ? (
                <Bot size={14} className="text-xcode-accent" />
              ) : (
                <User size={14} className="text-xcode-text-muted" />
              )}
            </div>
            <div className={cn(
              'flex-1 min-w-0 text-sm leading-relaxed',
              msg.role === 'user' ? 'text-right' : ''
            )}>
              <div className={cn(
                'inline-block px-3 py-2 rounded-xl text-left max-w-full',
                msg.role === 'user'
                  ? 'bg-xcode-accent text-white'
                  : 'bg-xcode-bg-tertiary'
              )}>
                {msg.role === 'assistant' ? (
                  <div className="prose prose-sm prose-invert max-w-none [&_pre]:bg-xcode-bg [&_pre]:rounded-lg [&_pre]:p-3 [&_code]:text-xs">
                    <ReactMarkdown>{msg.content || (msg.isStreaming ? '▊' : '')}</ReactMarkdown>
                  </div>
                ) : (
                  <span className="text-xs">{msg.content}</span>
                )}
              </div>
              <div className="text-[10px] text-xcode-text-muted mt-1 px-1">
                {formatRelativeTime(msg.timestamp)}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-3 py-3 border-t border-xcode-border-subtle shrink-0">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask XCodeAI anything..."
            rows={3}
            className="w-full px-3 py-2 pr-20 text-sm bg-xcode-bg-tertiary border border-xcode-border-subtle rounded-xl resize-none outline-none focus:border-xcode-accent/50 transition-colors placeholder:text-xcode-text-muted"
          />
          <div className="absolute bottom-2 right-2 flex items-center gap-1">
            <button title="Voice input" className="p-1.5 hover:bg-xcode-bg-elevated rounded-lg transition-colors">
              <Mic size={14} className="text-xcode-text-muted" />
            </button>
            <button title="Image to code" className="p-1.5 hover:bg-xcode-bg-elevated rounded-lg transition-colors">
              <Image size={14} className="text-xcode-text-muted" />
            </button>
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isAiStreaming}
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                input.trim() && !isAiStreaming
                  ? 'bg-xcode-accent text-white hover:bg-xcode-accent-hover'
                  : 'bg-xcode-bg-elevated text-xcode-text-muted'
              )}
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
