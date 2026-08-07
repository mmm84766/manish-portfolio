import { motion } from 'framer-motion'
import { Github, Linkedin, Download, ArrowDown, Cpu, Brain, Network, Zap } from 'lucide-react'
import { TypewriterText } from '@/components/TypewriterText'
import { MagneticButton } from '@/components/MagneticButton'
import { personalInfo } from '@/data/portfolio'
import { slideUpStagger, itemSlideUp, heroHeading } from '@/animations/variants'

const ROLES = [
  'Lead AI Engineer',
  'LLM Architect',
  'Agentic AI Specialist',
  'GenAI Solutions Builder',
  'MLOps Engineer',
]

const FLOATING_ICONS = [
  { icon: Brain, top: '15%', left: '8%', delay: 0 },
  { icon: Network, top: '20%', right: '10%', delay: 0.5 },
  { icon: Cpu, bottom: '25%', left: '6%', delay: 1 },
  { icon: Zap, bottom: '30%', right: '8%', delay: 1.5 },
]

const PROFILE_IMG = '/profile.jpg'

export function HeroSection() {
  const scrollToWork = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise"
      aria-label="Introduction"
    >
      {/* Aurora background */}
      <div className="absolute inset-0 aurora-bg" aria-hidden="true" />
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />

      {/* Glow orbs */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--color-primary), transparent 70%)',
          animation: 'aurora-shift 8s ease-in-out infinite',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--color-secondary), transparent 70%)',
          animation: 'aurora-shift 12s ease-in-out infinite reverse',
        }}
      />

      {/* Floating icons */}
      {FLOATING_ICONS.map(({ icon: Icon, top, left, right, bottom, delay }, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute hidden lg:flex items-center justify-center w-12 h-12 glass rounded-xl text-muted opacity-40"
          style={{
            top, left, right, bottom,
            animation: `float ${5 + i}s ease-in-out infinite`,
            animationDelay: `${delay}s`,
          }}
        >
          <Icon size={22} />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-content section-padding text-center">
        <motion.div
          variants={slideUpStagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemSlideUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-semibold tracking-widest uppercase text-accent border border-accent/20">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Available for Opportunities
            </span>
          </motion.div>

          {/* Profile photo */}
          <motion.div variants={itemSlideUp} className="relative">
            <div className="relative w-28 h-28 md:w-36 md:h-36 mx-auto">
              {/* Animated glow ring */}
              <div
                aria-hidden="true"
                className="absolute inset-[-4px] rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, var(--color-primary), var(--color-accent), var(--color-secondary), var(--color-primary))',
                  animation: 'spin 4s linear infinite',
                  borderRadius: '50%',
                }}
              />
              <div className="absolute inset-[3px] rounded-full overflow-hidden z-10"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                <img
                  src={PROFILE_IMG}
                  alt="Manish Kumar"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    const t = e.currentTarget
                    t.style.display = 'none'
                    const p = t.parentElement
                    if (p) {
                      p.style.background = 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))'
                      p.innerHTML = '<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:white;font-size:2rem;font-weight:800;font-family:monospace">MK</span>'
                    }
                  }}
                />
              </div>
              {/* Online indicator */}
              <span
                className="absolute bottom-1 right-1 z-20 w-4 h-4 rounded-full bg-success border-2"
                style={{ borderColor: 'var(--color-bg)' }}
                aria-label="Available"
              />
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={heroHeading}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-text-main"
          >
            {personalInfo.name}
          </motion.h1>

          {/* Title under name */}
          <motion.p variants={itemSlideUp} className="text-lg md:text-xl font-semibold text-muted -mt-2">
            {personalInfo.title} <span className="text-gradient">@ Arrow Electronics</span>
          </motion.p>

          {/* Typewriter role */}
          <motion.div variants={itemSlideUp} className="h-10 flex items-center">
            <TypewriterText
              texts={ROLES}
              className="text-xl md:text-2xl font-medium text-gradient"
            />
          </motion.div>

          {/* Summary */}
          <motion.p
            variants={itemSlideUp}
            className="text-muted text-base md:text-lg max-w-2xl leading-relaxed"
          >
            {personalInfo.summary}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemSlideUp}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }}
              onClick={scrollToWork}
            >
              View My Work
              <ArrowDown size={16} />
            </MagneticButton>

            <MagneticButton
              href={personalInfo.resumeUrl}
              download="Manish_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold glass text-text-main hover:border-primary/50 transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="Download Manish Kumar's resume"
            >
              <Download size={16} />
              Download Resume
            </MagneticButton>

            <MagneticButton
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-primary))' }}
              onClick={scrollToContact}
            >
              Hire Me
            </MagneticButton>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemSlideUp} className="flex items-center gap-4">
            <MagneticButton
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-xl glass text-muted hover:text-text-main hover:border-primary/30 transition-all duration-200"
            >
              <Github size={20} />
            </MagneticButton>
            <MagneticButton
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-xl glass text-muted hover:text-primary hover:border-primary/30 transition-all duration-200"
            >
              <Linkedin size={20} />
            </MagneticButton>

            <div className="w-px h-6 bg-white/10" aria-hidden="true" />

            <span className="text-muted text-sm font-mono">{personalInfo.location}</span>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            variants={itemSlideUp}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted"
            aria-hidden="true"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
