import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true)
  const [text, setText] = useState('')
  const fullText = 'MK'

  useEffect(() => {
    // Check session storage — show once per session
    try {
      if (sessionStorage.getItem('portfolio-loaded')) {
        setVisible(false)
        onComplete()
        return
      }
    } catch { /* ignore */ }

    // Typewrite the initials
    let i = 0
    const t = setInterval(() => {
      i++
      setText(fullText.slice(0, i))
      if (i >= fullText.length) {
        clearInterval(t)
        // Exit after short pause
        setTimeout(() => {
          setVisible(false)
          try { sessionStorage.setItem('portfolio-loaded', '1') } catch { /* ignore */ }
          onComplete()
        }, 800)
      }
    }, 200)

    return () => clearInterval(t)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center aurora-bg"
          style={{ backgroundColor: 'var(--color-bg)' }}
        >
          {/* Grid bg */}
          <div className="absolute inset-0 grid-bg opacity-30" aria-hidden="true" />

          {/* Logo */}
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="w-20 h-20 rounded-2xl glass flex items-center justify-center border border-primary/30 glow-primary"
            >
              <span className="text-3xl font-bold font-mono text-gradient">{text}</span>
              <span
                className="inline-block w-0.5 h-7 ml-0.5 animate-pulse"
                style={{ backgroundColor: 'var(--color-accent)' }}
                aria-hidden="true"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-muted text-sm tracking-[0.3em] uppercase font-medium"
            >
              Manish Kumar
            </motion.div>

            {/* Progress dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex gap-1.5"
              aria-hidden="true"
            >
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
