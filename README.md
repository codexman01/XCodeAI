# XCodeAI

**The next-generation AI-powered development studio** — a modern, lightning-fast, cross-platform IDE that combines the best of VS Code, Cursor, Windsurf, and Claude Desktop into one unified workspace.

![XCodeAI](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-blue)
![Electron](https://img.shields.io/badge/Electron-36-47848F)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6)

## Features

### AI Integrations
- **Multi-Model Support** — OpenAI, Anthropic Claude, Google Gemini, Grok, DeepSeek, Qwen, Llama, Mistral, Perplexity, OpenRouter, Ollama, Custom Providers
- **AI Chat Sidebar** with project context awareness
- **Code Generation, Refactoring, Bug Detection, Test Generation**
- **Prompt Library** with pre-built templates
- **Git Commit Message Generator** and PR Review
- **Voice Commands** and Image-to-Code (UI ready)

### IDE Features
- **Monaco Editor** with syntax highlighting for 20+ languages
- **File Explorer** with native filesystem access
- **Git Integration** with branch status and commit UI
- **Integrated Terminal** (xterm.js with PTY)
- **Command Palette** (⌘K / ⌘⇧P)
- **Activity Bar** with Explorer, Search, Git, Debug, Extensions, Database, Docker, API Client
- **Dockable Panels** — Terminal, Problems, Output, Debug Console
- **Extension Marketplace** UI
- **Dark & Light Themes** with glassmorphism design

## Quick Start

```bash
# Install dependencies
npm install

# Start development
npm run dev

# Build for production
npm run build

# Package for current platform
npm run dist

# Platform-specific builds
npm run dist:mac
npm run dist:win
npm run dist:linux
```

## AI Provider Setup

Store API keys in localStorage (Settings UI coming soon):

```javascript
localStorage.setItem('xcodeai_key_openai', 'sk-...')
localStorage.setItem('xcodeai_key_anthropic', 'sk-ant-...')
localStorage.setItem('xcodeai_key_google', 'AIza...')
```

Ollama works out of the box with no API key at `http://localhost:11434`.

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘K` | Command Palette |
| `⌘⇧P` | Command Palette |
| `⌘O` | Open Folder |
| `⌘B` | Toggle Sidebar |
| `⌘⇧A` | Toggle AI Panel |
| `⌘\`` | Toggle Terminal |
| `⌘⇧E` | AI: Explain Code |

## Tech Stack

- **Desktop**: Electron 36
- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **Editor**: Monaco Editor
- **Terminal**: xterm.js
- **State**: Zustand
- **Build**: electron-vite, Vite 6

## Architecture

```
src/
├── main/           # Electron main process (filesystem, git, terminal)
├── preload/        # Secure IPC bridge
├── renderer/       # React UI
│   └── src/
│       ├── components/   # UI components
│       ├── stores/       # Zustand state
│       ├── services/     # AI provider service
│       └── hooks/        # Keyboard shortcuts
└── shared/         # Shared types & constants
```

## License

MIT
