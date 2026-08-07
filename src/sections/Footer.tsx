import { Github, Linkedin, Mail, ArrowUp, Heart } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'
import { MagneticButton } from '@/components/MagneticButton'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const year = new Date().getFullYear()

  return (
    <footer
      className="relative border-t py-10 px-6"
      style={{ borderColor: 'rgba(248, 250, 252, 0.08)' }}
      role="contentinfo"
    >
      <div className="max-content flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-bold text-gradient font-mono text-lg">MK</span>
          <p className="text-muted text-xs">
            © {year} Manish Kumar. Built with{' '}
            <Heart size={11} className="inline text-red-400" aria-label="love" />{' '}
            and AI.
          </p>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-3" role="list" aria-label="Social links">
          <div role="listitem">
            <MagneticButton
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-xl glass text-muted hover:text-text-main transition-all duration-200"
            >
              <Github size={18} />
            </MagneticButton>
          </div>
          <div role="listitem">
            <MagneticButton
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-xl glass text-muted hover:text-primary transition-all duration-200"
            >
              <Linkedin size={18} />
            </MagneticButton>
          </div>
          <div role="listitem">
            <MagneticButton
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email"
              className="p-2.5 rounded-xl glass text-muted hover:text-accent transition-all duration-200"
            >
              <Mail size={18} />
            </MagneticButton>
          </div>
        </div>

        {/* Back to top */}
        <MagneticButton
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-muted text-sm hover:text-text-main transition-all duration-200"
        >
          <ArrowUp size={15} />
          Back to top
        </MagneticButton>
      </div>
    </footer>
  )
}
