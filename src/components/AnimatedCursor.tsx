import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function AnimatedCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const reduced = useReducedMotion()

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

  useEffect(() => {
    if (isTouch || reduced) return

    let x = 0, y = 0
    let curX = 0, curY = 0
    let rafId: number

    const moveCursor = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`
      }
    }

    const animate = () => {
      curX += (x - curX) * 0.12
      curY += (y - curY) * 0.12
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${curX - 20}px, ${curY - 20}px)`
      }
      rafId = requestAnimationFrame(animate)
    }

    const handleHover = () => setIsHovering(true)
    const handleLeave = () => setIsHovering(false)

    const interactables = document.querySelectorAll('a, button, [role="button"], input, select, textarea, [data-cursor-hover]')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', handleHover)
      el.addEventListener('mouseleave', handleLeave)
    })

    window.addEventListener('mousemove', moveCursor)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      cancelAnimationFrame(rafId)
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', handleHover)
        el.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [isTouch, reduced])

  if (isTouch || reduced) return null

  return (
    <>
      {/* Outer ring — laggy follow */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] transition-[width,height,opacity] duration-200"
        style={{
          width: isHovering ? 48 : 40,
          height: isHovering ? 48 : 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(37, 99, 235, 0.7)',
          backgroundColor: isHovering ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
          mixBlendMode: 'normal',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s, border-color 0.2s',
        }}
      />
      {/* Inner dot — instant */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: 'var(--color-primary)',
        }}
      />
    </>
  )
}
