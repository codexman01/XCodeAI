import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export function getFileIcon(name: string): string {
  const ext = name.split('.').pop()?.toLowerCase() || ''
  const icons: Record<string, string> = {
    ts: '🟦', tsx: '⚛️', js: '🟨', jsx: '⚛️',
    py: '🐍', java: '☕', cs: '💜', cpp: '⚙️',
    go: '🔵', rs: '🦀', php: '🐘', rb: '💎',
    swift: '🍎', kt: '🟣', dart: '🎯',
    html: '🌐', css: '🎨', scss: '🎨',
    sql: '🗄️', json: '📋', yaml: '📋', yml: '📋',
    md: '📝', sh: '💻', dockerfile: '🐳'
  }
  return icons[ext] || '📄'
}

export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp
  if (diff < 60000) return 'just now'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`
  return new Date(timestamp).toLocaleDateString()
}

export function truncate(str: string, len: number): string {
  return str.length > len ? str.slice(0, len) + '…' : str
}
