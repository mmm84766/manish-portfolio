import { motion } from 'framer-motion'
import { Award, TrendingUp, GraduationCap, Trophy } from 'lucide-react'
import { GlassCard } from '@/components/GlassCard'
import { SectionHeading } from '@/components/SectionHeading'
import { achievements } from '@/data/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Award, TrendingUp, GraduationCap, Trophy,
}

export function AchievementsSection() {
  const reduced = useReducedMotion()

  return (
    <section
      id="achievements"
      className="section-padding"
      aria-labelledby="achievements-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Achievements"
          title="Recognition & Impact"
          subtitle="Awards and recognitions for delivering measurable business value."
        />

        <motion.div
          variants={reduced ? undefined : staggerContainer}
          initial={reduced ? false : 'hidden'}
          whileInView={reduced ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {achievements.map(ach => {
            const Icon = ICON_MAP[ach.icon] ?? Award
            const isHighlight = ach.metric === '₹8.8 Crore Saved'

            return (
              <motion.div
                key={ach.id}
                variants={reduced ? undefined : itemSlideUp}
                style={{ visibility: 'visible', opacity: 1 }}
              >
                <GlassCard
                  className={`p-6 h-full ${isHighlight ? 'border-success/30' : ''}`}
                  spotlight
                  hover
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: isHighlight
                          ? 'rgba(34, 197, 94, 0.15)'
                          : 'rgba(37, 99, 235, 0.1)',
                        border: isHighlight
                          ? '1px solid rgba(34, 197, 94, 0.3)'
                          : '1px solid rgba(37, 99, 235, 0.2)',
                      }}
                    >
                      <Icon
                        size={20}
                        className={isHighlight ? 'text-success' : 'text-primary'}
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-text-main text-sm mb-1.5">{ach.headline}</h3>
                      <p className="text-muted text-sm leading-relaxed">{ach.description}</p>

                      {ach.metric && (
                        <div
                          className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-bold"
                          style={{
                            background: 'rgba(34, 197, 94, 0.1)',
                            color: 'var(--color-success)',
                            border: '1px solid rgba(34, 197, 94, 0.25)',
                          }}
                        >
                          <TrendingUp size={14} />
                          {ach.metric}
                        </div>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
