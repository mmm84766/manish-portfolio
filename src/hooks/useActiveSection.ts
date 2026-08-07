import { useState, useEffect } from 'react'

export const SECTIONS = [
  'hero', 'about', 'experience', 'expertise',
  'projects', 'skills', 'certifications',
  'achievements', 'techstack', 'education', 'contact',
] as const

export type SectionId = typeof SECTIONS[number]

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('hero')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    SECTIONS.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id)
          }
        },
        { threshold: 0.4, rootMargin: '-80px 0px 0px 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  return active
}
