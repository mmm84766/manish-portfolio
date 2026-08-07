import { motion } from 'framer-motion'
import { GlassCard } from '@/components/GlassCard'
import { SectionHeading } from '@/components/SectionHeading'
import { skills } from '@/data/portfolio'
import { staggerContainer, itemSlideUp, staggerContainerFast, scaleIn } from '@/animations/variants'
const COLOR_MAP: Record<string, { bg: string; text: string; border: string }> = {
  blue: { bg: 'rgba(37,99,235,0.1)', text: '#60a5fa', border: 'rgba(37,99,235,0.25)' },
  purple: { bg: 'rgba(124,58,237,0.1)', text: '#a78bfa', border: 'rgba(124,58,237,0.25)' },
  cyan: { bg: 'rgba(6,182,212,0.1)', text: '#22d3ee', border: 'rgba(6,182,212,0.25)' },
  green: { bg: 'rgba(34,197,94,0.1)', text: '#4ade80', border: 'rgba(34,197,94,0.25)' },
  orange: { bg: 'rgba(249,115,22,0.1)', text: '#fb923c', border: 'rgba(249,115,22,0.25)' },
  red: { bg: 'rgba(239,68,68,0.1)', text: '#f87171', border: 'rgba(239,68,68,0.25)' },
  teal: { bg: 'rgba(20,184,166,0.1)', text: '#2dd4bf', border: 'rgba(20,184,166,0.25)' },
  sky: { bg: 'rgba(14,165,233,0.1)', text: '#38bdf8', border: 'rgba(14,165,233,0.25)' },
  yellow: { bg: 'rgba(234,179,8,0.1)', text: '#facc15', border: 'rgba(234,179,8,0.25)' },
  indigo: { bg: 'rgba(99,102,241,0.1)', text: '#818cf8', border: 'rgba(99,102,241,0.25)' },
  pink: { bg: 'rgba(236,72,153,0.1)', text: '#f472b6', border: 'rgba(236,72,153,0.25)' },
  lime: { bg: 'rgba(132,204,22,0.1)', text: '#a3e635', border: 'rgba(132,204,22,0.25)' },
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-padding"
      aria-labelledby="skills-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Skills"
          title="Technical Arsenal"
          subtitle="A comprehensive stack built over 7+ years of production AI engineering."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {skills.map(cat => {
            const colors = COLOR_MAP[cat.color] ?? COLOR_MAP.blue

            return (
              <motion.div key={cat.category} variants={itemSlideUp}>
                <GlassCard className="p-5 h-full" hover>
                  <h3
                    className="font-semibold text-sm mb-4 flex items-center gap-2"
                    style={{ color: colors.text }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: colors.text }}
                      aria-hidden="true"
                    />
                    {cat.category}
                  </h3>

                  <motion.div
                    variants={staggerContainerFast}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-wrap gap-2"
                    role="list"
                    aria-label={`${cat.category} skills`}
                  >
                    {cat.skills.map(skill => (
                      <motion.span
                        key={skill}
                        variants={scaleIn}
                        role="listitem"
                        tabIndex={0}
                        className="px-3 py-1 rounded-full text-xs font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 cursor-default"
                        style={{
                          background: colors.bg,
                          color: colors.text,
                          border: `1px solid ${colors.border}`,
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </motion.div>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
