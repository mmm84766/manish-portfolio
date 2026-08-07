import { useEffect, useState } from 'react'

interface TypewriterTextProps {
  texts: string[]
  className?: string
  typingSpeed?: number
  deletingSpeed?: number
  pauseMs?: number
}

export function TypewriterText({
  texts,
  className = '',
  typingSpeed = 65,
  deletingSpeed = 40,
  pauseMs = 1800,
}: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (texts.length === 0) return
    const current = texts[textIndex]

    if (isPaused) {
      const t = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pauseMs)
      return () => clearTimeout(t)
    }

    if (isDeleting) {
      if (displayed.length === 0) {
        setIsDeleting(false)
        setTextIndex(i => (i + 1) % texts.length)
        return
      }
      const t = setTimeout(() => {
        setDisplayed(prev => prev.slice(0, -1))
      }, deletingSpeed)
      return () => clearTimeout(t)
    }

    if (displayed.length < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1))
      }, typingSpeed)
      return () => clearTimeout(t)
    }

    // Finished typing
    setIsPaused(true)
  }, [displayed, textIndex, isDeleting, isPaused, texts, typingSpeed, deletingSpeed, pauseMs])

  return (
    <span className={className} aria-live="polite" aria-label={texts[textIndex]}>
      {displayed}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block w-0.5 h-[1em] align-middle animate-pulse"
        style={{ backgroundColor: 'var(--color-accent)' }}
      />
    </span>
  )
}
