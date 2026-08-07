import { useRef, type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeSlideUp } from '@/animations/variants'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { Variants } from 'framer-motion'

interface ScrollRevealProps {
  children: ReactNode
  variants?: Variants
  className?: string
  delay?: number
  once?: boolean
}

export function ScrollReveal({
  children,
  variants = fadeSlideUp,
  className = '',
  delay = 0,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once, margin: '-80px' })

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  )
}
