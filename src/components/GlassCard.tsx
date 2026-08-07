import { useRef, useState } from 'react'
import type { ReactNode, MouseEvent } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  spotlight?: boolean
  hover?: boolean
  onClick?: () => void
}

export function GlassCard({ children, className = '', spotlight = false, hover = true, onClick }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [spotPos, setSpotPos] = useState({ x: 0, y: 0 })
  const [showSpot, setShowSpot] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!spotlight || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setSpotPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    setShowSpot(true)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setShowSpot(false)}
      onClick={onClick}
      className={`glass relative overflow-hidden rounded-2xl ${hover ? 'glass-hover transition-all duration-300' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {spotlight && showSpot && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 transition-opacity duration-300"
          style={{
            left: spotPos.x - 150,
            top: spotPos.y - 150,
            width: 300,
            height: 300,
            background: 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
