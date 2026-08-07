import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X, Terminal } from 'lucide-react'
import { useActiveSection, SECTIONS } from '@/hooks/useActiveSection'
import { useTheme } from '@/hooks/useTheme'

const NAV_LABELS: Record<typeof SECTIONS[number], string> = {
  hero: 'Home',
  about: 'About',
  experience: 'Experience',
  expertise: 'Expertise',
  projects: 'Projects',
  skills: 'Skills',
  certifications: 'Certs',
  achievements: 'Awards',
  techstack: 'Stack',
  education: 'Education',
  contact: 'Contact',
}

const NAV_ITEMS = SECTIONS.filter(s => s !== 'hero')

interface NavbarProps {
  onCommandPalette: () => void
}

export function Navbar({ onCommandPalette }: NavbarProps) {
  const active = useActiveSection()
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={`fixed top-[3px] left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'glass shadow-lg' : 'bg-transparent'}`}
        role="banner"
      >
        <nav
          className="max-content flex items-center justify-between px-4 md:px-8 h-16"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 font-bold text-lg text-text-main hover:text-primary transition-colors duration-200 focus-visible:outline-none"
            aria-label="Go to top"
          >
            <span className="text-gradient font-mono font-bold">MK</span>
          </button>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_ITEMS.map(id => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  aria-current={active === id ? 'page' : undefined}
                  aria-label={`Navigate to ${NAV_LABELS[id]} section`}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active === id
                      ? 'text-primary bg-primary/10'
                      : 'text-muted hover:text-text-main hover:bg-white/5'
                  }`}
                >
                  {NAV_LABELS[id]}
                </button>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Command Palette trigger */}
            <button
              onClick={onCommandPalette}
              aria-label="Open command palette (Ctrl+K)"
              title="Ctrl+K"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-muted text-xs hover:text-text-main transition-colors"
            >
              <Terminal size={13} />
              <span className="font-mono">⌘K</span>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle colour theme"
              aria-pressed={theme === 'light'}
              className="p-2 rounded-lg text-muted hover:text-text-main hover:bg-white/5 transition-colors"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-lg text-muted hover:text-text-main hover:bg-white/5 transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ top: 67 }}
        >
          <div
            className="absolute inset-0 bg-bg/80 backdrop-blur-xl"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            className="relative glass m-4 mt-0 rounded-2xl p-6"
            aria-label="Mobile navigation"
          >
            <ul className="space-y-1" role="list">
              {[...SECTIONS].map(id => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    aria-current={active === id ? 'page' : undefined}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                      active === id
                        ? 'text-primary bg-primary/10'
                        : 'text-muted hover:text-text-main hover:bg-white/5'
                    }`}
                  >
                    {NAV_LABELS[id]}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <button
                onClick={onCommandPalette}
                className="flex items-center gap-2 text-muted text-sm hover:text-text-main transition-colors"
              >
                <Terminal size={15} />
                Command Palette (Ctrl+K)
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
