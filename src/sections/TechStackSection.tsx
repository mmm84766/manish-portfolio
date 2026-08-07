import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/SectionHeading'
import { techStack } from '@/data/portfolio'
import type { TechGroup } from '@/types/portfolio'
import { staggerContainer, scaleIn } from '@/animations/variants'

const GROUPS: TechGroup[] = ['AI/ML', 'Cloud', 'Frameworks', 'Infrastructure', 'Databases']

const GROUP_COLORS: Record<TechGroup, string> = {
  'AI/ML': '#2563eb',
  'Cloud': '#7c3aed',
  'Frameworks': '#06b6d4',
  'Infrastructure': '#f59e0b',
  'Databases': '#22c55e',
}

// Simple icon text fallback — first 2 letters of tech name
function TechIcon({ name }: { name: string }) {
  return (
    <span className="text-xs font-bold font-mono text-muted select-none">
      {name.slice(0, 2).toUpperCase()}
    </span>
  )
}

export function TechStackSection() {
  const [tooltip, setTooltip] = useState<string | null>(null)

  return (
    <section
      id="techstack"
      className="section-padding"
      aria-labelledby="techstack-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Tech Stack"
          title="Full Ecosystem"
          subtitle="The complete technology landscape I operate in."
        />

        <div className="space-y-10">
          {GROUPS.map(group => {
            const items = techStack.filter(t => t.group === group)
            if (!items.length) return null
            const color = GROUP_COLORS[group]

            return (
              <div key={group}>
                <h3
                  className="text-sm font-semibold mb-4 flex items-center gap-2"
                  style={{ color }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  {group}
                </h3>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3"
                >
                  {items.map(tech => (
                    <motion.div
                      key={tech.name}
                      variants={scaleIn}
                      className="relative"
                      onMouseEnter={() => setTooltip(tech.name)}
                      onMouseLeave={() => setTooltip(null)}
                      onFocus={() => setTooltip(tech.name)}
                      onBlur={() => setTooltip(null)}
                    >
                      <div
                        tabIndex={0}
                        aria-label={`${tech.name} (${tech.group})`}
                        role="img"
                        className="glass w-full aspect-square rounded-xl flex items-center justify-center transition-all duration-200 hover:border-primary/40 hover:scale-110 cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        style={{ color }}
                      >
                        <TechIcon name={tech.name} />
                      </div>

                      {/* Tooltip */}
                      {tooltip === tech.name && (
                        <div
                          role="tooltip"
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-lg text-xs font-medium text-text-main glass border border-white/10 whitespace-nowrap z-10 pointer-events-none"
                        >
                          {tech.name}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white/20" aria-hidden="true" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
