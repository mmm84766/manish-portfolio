import { motion } from 'framer-motion'
import { Brain, Network, Search, GitBranch, Eye, Database } from 'lucide-react'
import { GlassCard } from '@/components/GlassCard'
import { SectionHeading } from '@/components/SectionHeading'
import { aiExpertise } from '@/data/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Brain, Network, Search, GitBranch, Eye, Database,
}

export function AIExpertiseSection() {
  return (
    <section
      id="expertise"
      className="section-padding"
      aria-labelledby="expertise-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="AI Expertise"
          title="Core Specialisations"
          subtitle="Deep expertise across the full AI stack — from foundation models to production MLOps."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {aiExpertise.map(domain => {
            const Icon = ICON_MAP[domain.icon] ?? Brain
            return (
              <motion.div key={domain.id} variants={itemSlideUp}>
                <GlassCard className="p-6 h-full" spotlight hover>
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'linear-gradient(135deg, var(--color-primary)/20, var(--color-secondary)/20)', border: '1px solid rgba(37, 99, 235, 0.2)' }}
                    >
                      <Icon size={20} className="text-primary" />
                    </div>
                    <h3 className="font-bold text-text-main text-base mt-1.5">{domain.title}</h3>
                  </div>

                  <p className="text-muted text-sm leading-relaxed mb-4">{domain.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {domain.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          background: 'rgba(37, 99, 235, 0.1)',
                          color: 'var(--color-accent)',
                          border: '1px solid rgba(6, 182, 212, 0.2)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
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
