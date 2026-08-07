import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar } from 'lucide-react'
import { GlassCard } from '@/components/GlassCard'
import { SectionHeading } from '@/components/SectionHeading'
import { education } from '@/data/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'

export function EducationSection() {
  return (
    <section
      id="education"
      className="section-padding"
      aria-labelledby="education-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Education"
          title="Academic Foundation"
          subtitle="Computer science education that grounded 7+ years of applied AI engineering."
        />

        <div className="relative max-w-2xl mx-auto">
          {/* Timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, var(--color-primary), var(--color-secondary))' }}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-6"
          >
            {education.map((edu, i) => (
              <motion.div key={edu.id} variants={itemSlideUp} className="relative flex gap-8">
                {/* Dot */}
                <div
                  aria-hidden="true"
                  className="absolute left-[18px] top-6 w-4 h-4 rounded-full border-2 border-primary -translate-x-1/2 z-10 shrink-0"
                  style={{ backgroundColor: i === 0 ? 'var(--color-primary)' : 'var(--color-surface)' }}
                />

                {/* Card */}
                <div className="ml-14 w-full">
                  <GlassCard className="p-6" spotlight hover>
                    <div className="flex items-start gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.15))',
                          border: '1px solid rgba(37, 99, 235, 0.2)',
                        }}
                      >
                        <GraduationCap size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-text-main mb-0.5">{edu.degree}</h3>
                        <p className="text-primary text-sm font-medium mb-2">{edu.institution}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-muted">
                          <span className="flex items-center gap-1">
                            <Calendar size={11} />
                            {edu.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={11} />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
