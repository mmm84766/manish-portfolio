import { motion } from 'framer-motion'
import { GlassCard } from '@/components/GlassCard'
import { AnimatedCounter } from '@/components/AnimatedCounter'
import { ScrollReveal } from '@/components/ScrollReveal'
import { SectionHeading } from '@/components/SectionHeading'
import { personalInfo, stats } from '@/data/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'

const PROFILE_IMG = '/profile.jpg'

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-padding"
      aria-labelledby="about-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="About"
          title="Building AI That Matters"
          subtitle="7+ years transforming complex AI research into enterprise-grade systems that deliver real business value."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — avatar + bio */}
          <ScrollReveal>
            <div className="flex flex-col gap-6">
              {/* Avatar — real photo */}
              <GlassCard className="p-6 flex items-center gap-5">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 ring-2 ring-primary/30">
                  <img
                    src={PROFILE_IMG}
                    alt="Manish Kumar — Lead AI Engineer"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to initials if image not found
                      const target = e.currentTarget
                      target.style.display = 'none'
                      const parent = target.parentElement
                      if (parent) {
                        parent.style.background = 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))'
                        parent.innerHTML = '<span style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:white;font-size:1.5rem;font-weight:800;font-family:monospace">MK</span>'
                      }
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-main">{personalInfo.name}</h3>
                  <p className="text-muted text-sm">{personalInfo.title}</p>
                  <p className="text-muted text-sm">{personalInfo.location}</p>
                </div>
              </GlassCard>

              {/* Bio paragraphs */}
              <div className="space-y-4">
                {personalInfo.bio.map((para, i) => (
                  <p key={i} className="text-muted leading-relaxed text-sm md:text-base">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right — stats grid */}
          <div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="grid grid-cols-2 gap-4 mb-6"
            >
              {stats.map(stat => (
                <motion.div key={stat.label} variants={itemSlideUp}>
                  <GlassCard className="p-6 text-center" hover spotlight>
                    <div className="text-4xl font-black text-gradient mb-1">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-muted text-sm font-medium">{stat.label}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>

            {/* Availability note */}
            <ScrollReveal>
              <GlassCard className="p-5" spotlight>
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shrink-0" />
                  <p className="text-sm text-muted leading-relaxed">{personalInfo.availability}</p>
                </div>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
