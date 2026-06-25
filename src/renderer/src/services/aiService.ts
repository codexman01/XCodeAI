import type { AIProviderId, ChatMessage } from '@shared/types'
import { AI_PROVIDERS } from '@shared/constants'

export interface StreamOptions {
  provider: AIProviderId
  model: string
  messages: ChatMessage[]
  apiKey?: string
  baseUrl?: string
  onChunk: (chunk: string) => void
  onDone: () => void
  onError: (error: string) => void
  signal?: AbortSignal
}

function getProviderEndpoint(provider: AIProviderId, baseUrl?: string): string {
  const defaults: Record<AIProviderId, string> = {
    openai: 'https://api.openai.com/v1/chat/completions',
    anthropic: 'https://api.anthropic.com/v1/messages',
    google: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    grok: 'https://api.x.ai/v1/chat/completions',
    deepseek: 'https://api.deepseek.com/v1/chat/completions',
    qwen: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    llama: 'https://api.together.xyz/v1/chat/completions',
    mistral: 'https://api.mistral.ai/v1/chat/completions',
    perplexity: 'https://api.perplexity.ai/chat/completions',
    openrouter: 'https://openrouter.ai/api/v1/chat/completions',
    ollama: 'http://localhost:11434/v1/chat/completions',
    custom: baseUrl ? `${baseUrl}/chat/completions` : 'http://localhost:8080/v1/chat/completions'
  }
  return baseUrl ? `${baseUrl.replace(/\/$/, '')}/chat/completions` : defaults[provider]
}

function getAuthHeaders(provider: AIProviderId, apiKey?: string): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }

  if (provider === 'anthropic') {
    headers['x-api-key'] = apiKey || ''
    headers['anthropic-version'] = '2023-06-01'
  } else if (provider === 'openrouter') {
    headers['Authorization'] = `Bearer ${apiKey || ''}`
    headers['HTTP-Referer'] = 'https://xcodeai.app'
    headers['X-Title'] = 'XCodeAI'
  } else if (provider !== 'ollama') {
    headers['Authorization'] = `Bearer ${apiKey || ''}`
  }

  return headers
}

function buildRequestBody(provider: AIProviderId, model: string, messages: ChatMessage[]) {
  const formatted = messages.map((m) => ({ role: m.role, content: m.content }))

  if (provider === 'anthropic') {
    const system = formatted.find((m) => m.role === 'system')
    const rest = formatted.filter((m) => m.role !== 'system')
    return {
      model,
      max_tokens: 4096,
      stream: true,
      ...(system ? { system: system.content } : {}),
      messages: rest
    }
  }

  return { model, messages: formatted, stream: true, max_tokens: 4096 }
}

export async function streamChatCompletion(options: StreamOptions): Promise<void> {
  const { provider, model, messages, apiKey, baseUrl, onChunk, onDone, onError, signal } = options

  if (!apiKey && provider !== 'ollama') {
    onError(`API key required for ${AI_PROVIDERS[provider].name}. Configure it in Settings.`)
    onDone()
    return
  }

  try {
    const endpoint = getProviderEndpoint(provider, baseUrl)
    const headers = getAuthHeaders(provider, apiKey)
    const body = buildRequestBody(provider, model, messages)

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal
    })

    if (!response.ok) {
      const err = await response.text()
      onError(`API Error (${response.status}): ${err.slice(0, 200)}`)
      onDone()
      return
    }

    const reader = response.body?.getReader()
    if (!reader) {
      onError('No response stream available')
      onDone()
      return
    }

    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed || trimmed === 'data: [DONE]') continue
        if (!trimmed.startsWith('data: ')) continue

        try {
          const json = JSON.parse(trimmed.slice(6))
          let content = ''

          if (provider === 'anthropic') {
            content = json.delta?.text || json.content_block?.text || ''
          } else {
            content = json.choices?.[0]?.delta?.content || ''
          }

          if (content) onChunk(content)
        } catch {
          // skip malformed chunks
        }
      }
    }

    onDone()
  } catch (err) {
    if ((err as Error).name !== 'AbortError') {
      onError((err as Error).message || 'Unknown error occurred')
    }
    onDone()
  }
}

export function generateMockResponse(prompt: string, model: string): string {
  const lower = prompt.toLowerCase()

  if (lower.includes('explain')) {
    return `## Code Explanation\n\nI'll analyze this code for you using **${model}**.\n\nThis code implements a well-structured pattern. Here's the breakdown:\n\n1. **Initialization** — Sets up the core state and dependencies\n2. **Main Logic** — Handles the primary workflow with proper error boundaries\n3. **Cleanup** — Ensures resources are properly released\n\n> 💡 **Tip**: Consider adding TypeScript strict mode for better type safety.\n\n\`\`\`typescript\n// Suggested improvement\nconst result = await processWithRetry(input, { maxAttempts: 3 });\n\`\`\``
  }

  if (lower.includes('refactor')) {
    return `## Refactored Code\n\nHere's an improved version:\n\n\`\`\`typescript\nexport async function processData<T>(\n  input: T[],\n  options: ProcessOptions = {}\n): Promise<ProcessResult<T>> {\n  const { batchSize = 100, onProgress } = options;\n  \n  const results: T[] = [];\n  for (let i = 0; i < input.length; i += batchSize) {\n    const batch = input.slice(i, i + batchSize);\n    results.push(...await Promise.all(batch.map(processItem)));\n    onProgress?.(Math.min(i + batchSize, input.length) / input.length);\n  }\n  \n  return { data: results, count: results.length };\n}\n\`\`\`\n\n**Changes made:**\n- Added generic type support\n- Implemented batch processing\n- Added progress callback\n- Improved error handling`
  }

  if (lower.includes('test')) {
    return `## Generated Tests\n\n\`\`\`typescript\nimport { describe, it, expect, vi } from 'vitest';\n\ndescribe('processData', () => {\n  it('should process empty array', async () => {\n    const result = await processData([]);\n    expect(result.count).toBe(0);\n  });\n\n  it('should handle batch processing', async () => {\n    const input = Array.from({ length: 250 }, (_, i) => i);\n    const onProgress = vi.fn();\n    const result = await processData(input, { batchSize: 100, onProgress });\n    expect(result.count).toBe(250);\n    expect(onProgress).toHaveBeenCalled();\n  });\n\n  it('should throw on invalid input', async () => {\n    await expect(processData(null as any)).rejects.toThrow();\n  });\n});\n\`\`\``
  }

  return `I'm **XCodeAI** powered by **${model}**. I can help you with:\n\n- 🔍 **Explain Code** — Understand any codebase\n- 🔧 **Refactor** — Improve code quality\n- 🐛 **Debug** — Find and fix bugs\n- ✅ **Generate Tests** — Comprehensive test suites\n- 📝 **Documentation** — Auto-generate docs\n- 🔄 **Translate** — Convert between languages\n\nWhat would you like to work on? Select code in the editor and ask me anything!`
}
