import { useRef, type ReactNode, type MouseEvent } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit'
  'aria-label'?: string
  download?: string | boolean
}

export function MagneticButton({
  children, className = '', style, onClick, href, target, rel, type = 'button', download, ...ariaProps
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)

  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isTouch || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const deltaX = (e.clientX - centerX) * 0.25
    const deltaY = (e.clientY - centerY) * 0.25
    ref.current.style.transform = `translate(${deltaX}px, ${deltaY}px)`
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'translate(0, 0)'
  }

  const inner = (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          className={className}
          style={style}
          {...ariaProps}
        >
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={className} style={style} {...ariaProps}>
          {children}
        </button>
      )}
    </div>
  )

  return inner
}
