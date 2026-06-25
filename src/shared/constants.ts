import { AIProviderId, AIModel } from './types'

export const AI_PROVIDERS: Record<
  AIProviderId,
  { name: string; defaultBaseUrl?: string; color: string }
> = {
  openai: { name: 'OpenAI', color: '#10a37f' },
  anthropic: { name: 'Anthropic', color: '#d4a574' },
  google: { name: 'Google Gemini', color: '#4285f4' },
  grok: { name: 'Grok', defaultBaseUrl: 'https://api.x.ai/v1', color: '#1d9bf0' },
  deepseek: { name: 'DeepSeek', defaultBaseUrl: 'https://api.deepseek.com/v1', color: '#4d6bfe' },
  qwen: { name: 'Qwen', defaultBaseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1', color: '#615ced' },
  llama: { name: 'Meta Llama', color: '#0668E1' },
  mistral: { name: 'Mistral', defaultBaseUrl: 'https://api.mistral.ai/v1', color: '#ff7000' },
  perplexity: { name: 'Perplexity', defaultBaseUrl: 'https://api.perplexity.ai', color: '#20b8cd' },
  openrouter: { name: 'OpenRouter', defaultBaseUrl: 'https://openrouter.ai/api/v1', color: '#6366f1' },
  ollama: { name: 'Ollama', defaultBaseUrl: 'http://localhost:11434/v1', color: '#ffffff' },
  custom: { name: 'Custom Provider', color: '#888888' }
}

export const DEFAULT_MODELS: AIModel[] = [
  { id: 'gpt-4o', name: 'GPT-4o', provider: 'openai', contextWindow: 128000, supportsVision: true, supportsTools: true },
  { id: 'gpt-4o-mini', name: 'GPT-4o Mini', provider: 'openai', contextWindow: 128000, supportsVision: true },
  { id: 'o3-mini', name: 'o3-mini', provider: 'openai', contextWindow: 200000, supportsTools: true },
  { id: 'claude-sonnet-4-20250514', name: 'Claude Sonnet 4', provider: 'anthropic', contextWindow: 200000, supportsVision: true, supportsTools: true },
  { id: 'claude-3-5-haiku-20241022', name: 'Claude 3.5 Haiku', provider: 'anthropic', contextWindow: 200000 },
  { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', provider: 'google', contextWindow: 1000000, supportsVision: true },
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', provider: 'google', contextWindow: 1000000, supportsVision: true },
  { id: 'grok-3', name: 'Grok 3', provider: 'grok', contextWindow: 131072 },
  { id: 'deepseek-chat', name: 'DeepSeek Chat', provider: 'deepseek', contextWindow: 64000 },
  { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner', provider: 'deepseek', contextWindow: 64000 },
  { id: 'qwen-max', name: 'Qwen Max', provider: 'qwen', contextWindow: 32000 },
  { id: 'llama-3.3-70b', name: 'Llama 3.3 70B', provider: 'llama', contextWindow: 128000 },
  { id: 'mistral-large-latest', name: 'Mistral Large', provider: 'mistral', contextWindow: 128000 },
  { id: 'sonar-pro', name: 'Sonar Pro', provider: 'perplexity', contextWindow: 200000 },
  { id: 'openrouter/auto', name: 'OpenRouter Auto', provider: 'openrouter', contextWindow: 128000 },
  { id: 'llama3.2', name: 'Llama 3.2 (Local)', provider: 'ollama', contextWindow: 128000 },
  { id: 'codellama', name: 'Code Llama (Local)', provider: 'ollama', contextWindow: 16000 },
  { id: 'deepseek-coder-v2', name: 'DeepSeek Coder V2 (Local)', provider: 'ollama', contextWindow: 64000 }
]

export const LANGUAGE_MAP: Record<string, string> = {
  js: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  py: 'python',
  java: 'java',
  cs: 'csharp',
  cpp: 'cpp',
  cc: 'cpp',
  cxx: 'cpp',
  h: 'cpp',
  hpp: 'cpp',
  go: 'go',
  rs: 'rust',
  php: 'php',
  rb: 'ruby',
  swift: 'swift',
  kt: 'kotlin',
  kts: 'kotlin',
  dart: 'dart',
  html: 'html',
  htm: 'html',
  css: 'css',
  scss: 'scss',
  sql: 'sql',
  json: 'json',
  yaml: 'yaml',
  yml: 'yaml',
  md: 'markdown',
  xml: 'xml',
  sh: 'shell',
  bash: 'shell',
  zsh: 'shell',
  dockerfile: 'dockerfile'
}

export const PROMPT_TEMPLATES = [
  {
    id: 'explain',
    name: 'Explain Code',
    description: 'Explain selected code in detail',
    prompt: 'Explain the following code in detail, including its purpose, logic flow, and any potential issues:\n\n',
    category: 'Code Understanding'
  },
  {
    id: 'refactor',
    name: 'Refactor Code',
    description: 'Improve code quality and structure',
    prompt: 'Refactor the following code to improve readability, maintainability, and performance while preserving functionality:\n\n',
    category: 'Code Generation'
  },
  {
    id: 'fix-bug',
    name: 'Fix Bug',
    description: 'Detect and fix bugs in code',
    prompt: 'Analyze the following code for bugs and provide a fixed version with explanations of what was wrong:\n\n',
    category: 'Debugging'
  },
  {
    id: 'generate-tests',
    name: 'Generate Tests',
    description: 'Create comprehensive unit tests',
    prompt: 'Generate comprehensive unit tests for the following code, covering edge cases and error scenarios:\n\n',
    category: 'Testing'
  },
  {
    id: 'generate-docs',
    name: 'Generate Documentation',
    description: 'Create documentation for code',
    prompt: 'Generate comprehensive documentation including JSDoc/docstrings, usage examples, and API reference for:\n\n',
    category: 'Documentation'
  },
  {
    id: 'commit-message',
    name: 'Git Commit Message',
    description: 'Generate a commit message from diff',
    prompt: 'Generate a concise, conventional commit message for the following changes:\n\n',
    category: 'Git'
  },
  {
    id: 'pr-review',
    name: 'Pull Request Review',
    description: 'Review code changes for a PR',
    prompt: 'Review the following pull request changes. Identify issues, suggest improvements, and assess code quality:\n\n',
    category: 'Git'
  },
  {
    id: 'translate',
    name: 'Translate Code',
    description: 'Convert code between languages',
    prompt: 'Translate the following code to {targetLanguage}, maintaining the same logic and best practices:\n\n',
    category: 'Code Generation'
  }
]

export const SAMPLE_EXTENSIONS = [
  { id: 'prettier', name: 'Prettier', description: 'Code formatter for consistent style', author: 'Prettier', version: '3.4.2', installed: true, category: 'Formatters' },
  { id: 'eslint', name: 'ESLint', description: 'JavaScript and TypeScript linter', author: 'Microsoft', version: '9.18.0', installed: true, category: 'Linters' },
  { id: 'python', name: 'Python', description: 'Rich Python language support', author: 'Microsoft', version: '2025.4.0', installed: false, category: 'Languages' },
  { id: 'rust-analyzer', name: 'rust-analyzer', description: 'Rust language server', author: 'rust-lang', version: '0.3.2300', installed: false, category: 'Languages' },
  { id: 'docker', name: 'Docker', description: 'Docker container management', author: 'Microsoft', version: '1.29.4', installed: false, category: 'DevOps' },
  { id: 'github-copilot', name: 'GitHub Copilot', description: 'AI pair programmer', author: 'GitHub', version: '1.250.0', installed: false, category: 'AI' },
  { id: 'tailwindcss', name: 'Tailwind CSS IntelliSense', description: 'Tailwind class completion', author: 'Tailwind Labs', version: '0.12.9', installed: false, category: 'CSS' },
  { id: 'gitlens', name: 'GitLens', description: 'Supercharge Git capabilities', author: 'GitKraken', version: '16.0.0', installed: false, category: 'Git' }
]
