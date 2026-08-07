import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, ArrowRight, Hash, Download, Mail, Github, Linkedin, Sun, Moon } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'
import { useTheme } from '@/hooks/useTheme'
import { toast } from 'sonner'

interface Command {
  id: string
  label: string
  description?: string
  icon: React.ReactNode
  action: () => void
  category: 'Navigate' | 'Action'
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

const SECTION_LABELS: Record<string, string> = {
  hero: 'Home',
  about: 'About',
  experience: 'Experience',
  expertise: 'AI Expertise',
  projects: 'Projects',
  skills: 'Skills',
  certifications: 'Certifications',
  achievements: 'Achievements',
  techstack: 'Tech Stack',
  education: 'Education',
  contact: 'Contact',
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const { theme, toggleTheme } = useTheme()

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      toast.success('Email copied to clipboard')
    } catch {
      try {
        const ta = document.createElement('textarea')
        ta.value = personalInfo.email
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
        toast.success('Email copied to clipboard')
      } catch {
        toast.error('Could not copy — please copy manually')
      }
    }
  }, [])

  const commands: Command[] = [
    ...Object.entries(SECTION_LABELS).map(([id, label]) => ({
      id: `nav-${id}`,
      label: `Go to ${label}`,
      description: `Navigate to the ${label} section`,
      icon: <Hash size={15} className="text-muted" />,
      action: () => { scrollToSection(id); onClose() },
      category: 'Navigate' as const,
    })),
    {
      id: 'download-resume',
      label: 'Download Resume',
      description: 'Download Manish Kumar\'s CV',
      icon: <Download size={15} className="text-accent" />,
      action: () => { window.open(personalInfo.resumeUrl, '_blank'); onClose() },
      category: 'Action',
    },
    {
      id: 'copy-email',
      label: 'Copy Email',
      description: personalInfo.email,
      icon: <Mail size={15} className="text-success" />,
      action: () => { copyEmail(); onClose() },
      category: 'Action',
    },
    {
      id: 'toggle-theme',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
      icon: theme === 'dark' ? <Sun size={15} className="text-warning" /> : <Moon size={15} className="text-muted" />,
      action: () => { toggleTheme(); onClose() },
      category: 'Action',
    },
    {
      id: 'open-github',
      label: 'Open GitHub',
      description: 'github.com/mmm84766',
      icon: <Github size={15} className="text-muted" />,
      action: () => { window.open(personalInfo.github, '_blank', 'noopener,noreferrer'); onClose() },
      category: 'Action',
    },
    {
      id: 'open-linkedin',
      label: 'Open LinkedIn',
      description: 'linkedin.com/in/mmm84766',
      icon: <Linkedin size={15} className="text-primary" />,
      action: () => { window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer'); onClose() },
      category: 'Action',
    },
  ]

  const filtered = query
    ? commands.filter(c =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        (c.description?.toLowerCase().includes(query.toLowerCase()) ?? false)
      )
    : commands

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => { setSelectedIndex(0) }, [query])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'Escape') { onClose(); return }
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(i => Math.min(i + 1, filtered.length - 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(i => Math.max(i - 1, 0)) }
      if (e.key === 'Enter') { e.preventDefault(); filtered[selectedIndex]?.action() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, filtered, selectedIndex, onClose])

  if (!open) return null

  const categories = ['Navigate', 'Action'] as const

  return (
    <div
      role="dialog"
      aria-label="Command palette"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full max-w-xl glass rounded-2xl shadow-2xl overflow-hidden border border-white/10">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search size={18} className="text-muted shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search commands..."
            aria-label="Search commands"
            className="flex-1 bg-transparent text-text-main placeholder-muted text-sm outline-none"
          />
          <kbd className="px-2 py-1 rounded text-xs font-mono text-muted glass">ESC</kbd>
        </div>

        {/* Results */}
        <ul
          ref={listRef}
          className="max-h-80 overflow-y-auto py-2"
          role="listbox"
          aria-label="Commands"
        >
          {filtered.length === 0 && (
            <li className="px-4 py-8 text-center text-muted text-sm">No commands found</li>
          )}
          {categories.map(cat => {
            const items = filtered.filter(c => c.category === cat)
            if (items.length === 0) return null
            return (
              <li key={cat}>
                <p className="px-4 py-1.5 text-xs font-semibold text-muted uppercase tracking-widest">{cat}</p>
                <ul>
                  {items.map((cmd) => {
                    const globalIndex = filtered.indexOf(cmd)
                    return (
                      <li key={cmd.id}>
                        <button
                          role="option"
                          aria-selected={selectedIndex === globalIndex}
                          onClick={cmd.action}
                          onMouseEnter={() => setSelectedIndex(globalIndex)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors duration-100 ${
                            selectedIndex === globalIndex
                              ? 'bg-primary/15 text-text-main'
                              : 'text-muted hover:bg-white/5 hover:text-text-main'
                          }`}
                        >
                          <span className="shrink-0">{cmd.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{cmd.label}</p>
                            {cmd.description && (
                              <p className="text-xs text-muted truncate">{cmd.description}</p>
                            )}
                          </div>
                          {selectedIndex === globalIndex && (
                            <ArrowRight size={14} className="text-muted shrink-0" />
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </li>
            )
          })}
        </ul>

        <div className="px-4 py-2 border-t border-white/10 flex gap-4 text-xs text-muted">
          <span><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span><kbd className="font-mono">↵</kbd> select</span>
          <span><kbd className="font-mono">ESC</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
