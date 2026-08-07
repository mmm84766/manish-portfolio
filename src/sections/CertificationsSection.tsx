import { motion } from 'framer-motion'
import { Shield, Cloud, Cpu, Brain, CheckCircle, Clock } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { certifications } from '@/data/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Shield, Cloud, Cpu, Brain,
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="section-padding"
      aria-labelledby="certifications-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Certifications"
          title="Formal Qualifications"
          subtitle="Verified credentials in AI, ML, and cloud platforms."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          {certifications.map(cert => {
            const Icon = ICON_MAP[cert.issuerIcon] ?? Shield
            return (
              <motion.div key={cert.id} variants={itemSlideUp}>
                <div
                  className="group glass glass-hover rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(37,99,235,0.25)]"
                  style={cert.isActive ? {
                    borderColor: 'rgba(37, 99, 235, 0.3)',
                    animation: 'border-glow 3s ease-in-out infinite',
                  } : {}}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: cert.isActive
                          ? 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(6,182,212,0.2))'
                          : 'rgba(148, 163, 184, 0.1)',
                        border: '1px solid rgba(37, 99, 235, 0.2)',
                      }}
                    >
                      <Icon size={22} className={cert.isActive ? 'text-primary' : 'text-muted'} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-semibold text-text-main text-sm leading-snug">{cert.name}</h3>
                        {cert.isActive ? (
                          <span className="flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold bg-success/15 text-success border border-success/20">
                            <CheckCircle size={10} />
                            Active
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full text-xs text-muted glass">
                            <Clock size={10} />
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="text-muted text-xs font-medium mb-1">{cert.issuer}</p>
                      <p className="text-muted text-xs">
                        {cert.date}{cert.validUntil ? ` – ${cert.validUntil}` : ''}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
