import { lazy, Suspense, useState, useEffect, useCallback } from 'react'
import { Toaster } from 'sonner'
import { AnimatedCursor } from '@/components/AnimatedCursor'
import { ScrollIndicator } from '@/components/ScrollIndicator'
import { Navbar } from '@/components/Navbar'
import { CommandPalette } from '@/components/CommandPalette'
import { LoadingScreen } from '@/components/LoadingScreen'
import { HeroSection } from '@/sections/HeroSection'
import { useLenis } from '@/hooks/useLenis'

// Lazy-load all below-fold sections for performance
const AboutSection = lazy(() => import('@/sections/AboutSection').then(m => ({ default: m.AboutSection })))
const ExperienceSection = lazy(() => import('@/sections/ExperienceSection').then(m => ({ default: m.ExperienceSection })))
const AIExpertiseSection = lazy(() => import('@/sections/AIExpertiseSection').then(m => ({ default: m.AIExpertiseSection })))
const ProjectsSection = lazy(() => import('@/sections/ProjectsSection').then(m => ({ default: m.ProjectsSection })))
const SkillsSection = lazy(() => import('@/sections/SkillsSection').then(m => ({ default: m.SkillsSection })))
const CertificationsSection = lazy(() => import('@/sections/CertificationsSection').then(m => ({ default: m.CertificationsSection })))
const AchievementsSection = lazy(() => import('@/sections/AchievementsSection').then(m => ({ default: m.AchievementsSection })))
const TechStackSection = lazy(() => import('@/sections/TechStackSection').then(m => ({ default: m.TechStackSection })))
const EducationSection = lazy(() => import('@/sections/EducationSection').then(m => ({ default: m.EducationSection })))
const ContactSection = lazy(() => import('@/sections/ContactSection').then(m => ({ default: m.ContactSection })))
const Footer = lazy(() => import('@/sections/Footer').then(m => ({ default: m.Footer })))

function SectionFallback() {
  return (
    <div className="section-padding flex items-center justify-center" aria-hidden="true">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function withErrorBoundary(Component: React.ComponentType) {
  return function BoundedSection() {
    return (
      <Suspense fallback={<SectionFallback />}>
        <Component />
      </Suspense>
    )
  }
}

const SafeAbout = withErrorBoundary(AboutSection as React.ComponentType)
const SafeExperience = withErrorBoundary(ExperienceSection as React.ComponentType)
const SafeExpertise = withErrorBoundary(AIExpertiseSection as React.ComponentType)
const SafeProjects = withErrorBoundary(ProjectsSection as React.ComponentType)
const SafeSkills = withErrorBoundary(SkillsSection as React.ComponentType)
const SafeCertifications = withErrorBoundary(CertificationsSection as React.ComponentType)
const SafeAchievements = withErrorBoundary(AchievementsSection as React.ComponentType)
const SafeTechStack = withErrorBoundary(TechStackSection as React.ComponentType)
const SafeEducation = withErrorBoundary(EducationSection as React.ComponentType)
const SafeContact = withErrorBoundary(ContactSection as React.ComponentType)
const SafeFooter = withErrorBoundary(Footer as React.ComponentType)

export function App() {
  const [loaded, setLoaded] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  useLenis()

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  const openCommand = useCallback(() => setCommandOpen(true), [])
  const closeCommand = useCallback(() => setCommandOpen(false), [])

  // Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setCommandOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      {/* Skip to main content */}
      <a href="#hero" className="skip-link">
        Skip to main content
      </a>

      {/* Loading screen */}
      <LoadingScreen onComplete={handleLoadComplete} />

      {/* Premium cursor */}
      <AnimatedCursor />

      {/* Scroll progress */}
      <ScrollIndicator />

      {/* Navigation */}
      <Navbar onCommandPalette={openCommand} />

      {/* Command palette */}
      <CommandPalette open={commandOpen} onClose={closeCommand} />

      {/* Toast notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--color-surface)',
            border: '1px solid rgba(248, 250, 252, 0.1)',
            color: 'var(--color-text)',
          },
        }}
      />

      {/* Main content — only shown after loading */}
      {loaded && (
        <main id="main-content">
          <HeroSection />
          <SafeAbout />
          <SafeExperience />
          <SafeExpertise />
          <SafeProjects />
          <SafeSkills />
          <SafeCertifications />
          <SafeAchievements />
          <SafeTechStack />
          <SafeEducation />
          <SafeContact />
          <SafeFooter />
        </main>
      )}
    </>
  )
}
