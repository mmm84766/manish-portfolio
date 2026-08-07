import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp, MapPin, Calendar, Briefcase } from 'lucide-react'
import { GlassCard } from '@/components/GlassCard'
import { SectionHeading } from '@/components/SectionHeading'
import { experience } from '@/data/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<string>(experience[0].id)

  return (
    <section
      id="experience"
      className="section-padding"
      aria-labelledby="experience-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Experience"
          title="Career Journey"
          subtitle="5 roles across AI, ML, and software engineering — from intern to AI Engineer III."
        />

        <div className="relative">
          {/* Timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--color-primary), var(--color-secondary), transparent)' }}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-8"
          >
            {experience.map((exp, index) => {
              const isLeft = index % 2 === 0
              const isOpen = expanded === exp.id

              return (
                <motion.div
                  key={exp.id}
                  variants={itemSlideUp}
                  className={`relative flex items-start gap-4 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Timeline dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-4 md:left-1/2 top-6 w-3 h-3 rounded-full border-2 -translate-x-1.5 md:-translate-x-1.5 z-10 transition-colors duration-300 ${
                      exp.isCurrent
                        ? 'bg-primary border-primary shadow-[0_0_12px_rgba(37,99,235,0.6)]'
                        : 'bg-surface border-muted'
                    }`}
                  />

                  {/* Date side (hidden on mobile) */}
                  <div className={`hidden md:flex w-1/2 ${isLeft ? 'justify-end pr-12' : 'justify-start pl-12'}`}>
                    <div className={`flex flex-col ${isLeft ? 'items-end' : 'items-start'} pt-4`}>
                      <span className="text-sm font-medium text-primary">{exp.startDate} — {exp.endDate}</span>
                      <span className="text-xs text-muted flex items-center gap-1 mt-1">
                        <MapPin size={11} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className={`ml-10 md:ml-0 w-full md:w-1/2 ${isLeft ? 'md:pl-12' : 'md:pr-12'}`}>
                    <GlassCard className="p-6" spotlight hover>
                      {/* Header */}
                      <button
                        onClick={() => setExpanded(isOpen ? '' : exp.id)}
                        aria-expanded={isOpen}
                        aria-controls={`exp-${exp.id}-details`}
                        className="w-full text-left"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Briefcase size={14} className="text-primary shrink-0" />
                              <h3 className="font-bold text-text-main">{exp.company}</h3>
                              {exp.isCurrent && (
                                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-success/15 text-success border border-success/20">
                                  Active
                                </span>
                              )}
                            </div>
                            <p className="text-muted text-sm font-medium">{exp.title}</p>
                            {/* Date on mobile */}
                            <div className="flex items-center gap-3 mt-1 md:hidden text-xs text-muted">
                              <span className="flex items-center gap-1"><Calendar size={11} />{exp.startDate} – {exp.endDate}</span>
                              <span className="flex items-center gap-1"><MapPin size={11} />{exp.location}</span>
                            </div>
                          </div>
                          {isOpen ? <ChevronUp size={16} className="text-muted mt-1 shrink-0" /> : <ChevronDown size={16} className="text-muted mt-1 shrink-0" />}
                        </div>
                      </button>

                      {/* Contributions */}
                      {isOpen && (
                        <motion.div
                          id={`exp-${exp.id}-details`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4 pt-4 border-t border-white/10"
                        >
                          <ul className="space-y-2.5">
                            {exp.contributions.map((c, i) => (
                              <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </GlassCard>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
