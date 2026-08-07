import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, TrendingUp } from 'lucide-react'
import { GlassCard } from '@/components/GlassCard'
import { SectionHeading } from '@/components/SectionHeading'
import { projects } from '@/data/portfolio'
import type { ProjectCategory } from '@/types/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'

const FILTERS: { label: string; value: ProjectCategory | 'All' }[] = [
  { label: 'All', value: 'All' },
  { label: 'GenAI', value: 'GenAI' },
  { label: 'MLOps', value: 'MLOps' },
  { label: 'Computer Vision', value: 'ComputerVision' },
]

const CATEGORY_COLORS: Record<string, string> = {
  GenAI: '#2563eb',
  MLOps: '#7c3aed',
  ComputerVision: '#06b6d4',
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'All'>('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section
      id="projects"
      className="section-padding"
      aria-labelledby="projects-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Projects"
          title="Featured Work"
          subtitle="Production AI systems with measurable business impact."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Project category filter">
          {FILTERS.map(f => (
            <button
              key={f.value}
              role="tab"
              aria-selected={activeFilter === f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeFilter === f.value
                  ? 'text-white shadow-lg'
                  : 'glass text-muted hover:text-text-main'
              }`}
              style={
                activeFilter === f.value
                  ? { background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }
                  : {}
              }
            >
              {f.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map(project => (
              <motion.div key={project.id} variants={itemSlideUp} layout>
                <GlassCard className="p-6 h-full flex flex-col" spotlight hover>
                  {/* Category badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                      style={{
                        color: CATEGORY_COLORS[project.category] ?? 'var(--color-muted)',
                        background: `${CATEGORY_COLORS[project.category] ?? 'var(--color-muted)'}18`,
                        border: `1px solid ${CATEGORY_COLORS[project.category] ?? 'var(--color-muted)'}33`,
                      }}
                    >
                      {project.category}
                    </span>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} project`}
                        className="text-muted hover:text-text-main transition-colors"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>

                  <h3 className="font-bold text-text-main text-base mb-3">{project.title}</h3>
                  <p className="text-muted text-sm leading-relaxed flex-1 mb-4">{project.description}</p>

                  {/* Outcome metric */}
                  <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                    <TrendingUp size={14} className="text-success shrink-0" />
                    <span className="text-success text-sm font-semibold">{project.outcome}</span>
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map(tech => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-xs font-medium text-muted glass"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
