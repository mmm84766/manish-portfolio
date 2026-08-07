import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Copy, Check, ExternalLink } from 'lucide-react'
import { GlassCard } from '@/components/GlassCard'
import { MagneticButton } from '@/components/MagneticButton'
import { SectionHeading } from '@/components/SectionHeading'
import { personalInfo } from '@/data/portfolio'
import { staggerContainer, itemSlideUp } from '@/animations/variants'
import { toast } from 'sonner'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
    } catch {
      try {
        const ta = document.createElement('textarea')
        ta.value = personalInfo.email
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        toast.error('Could not copy — please copy manually')
        return
      }
    }
    setCopied(true)
    toast.success('Email copied to clipboard')
    setTimeout(() => setCopied(false), 2500)
  }

  const contacts = [
    {
      label: 'Email',
      value: personalInfo.email,
      icon: Mail,
      action: copyEmail,
      actionLabel: copied ? 'Copied!' : 'Copy',
      href: `mailto:${personalInfo.email}`,
    },
    {
      label: 'Phone',
      value: personalInfo.phone,
      icon: Phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      label: 'Location',
      value: personalInfo.location,
      icon: MapPin,
    },
  ]

  return (
    <section
      id="contact"
      className="section-padding"
      aria-labelledby="contact-heading"
    >
      <div className="max-content">
        <SectionHeading
          label="Contact"
          title="Let's Build Something"
          subtitle="Open to senior AI/ML opportunities at top companies worldwide."
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-4"
          >
            {contacts.map(c => {
              const Icon = c.icon
              return (
                <motion.div key={c.label} variants={itemSlideUp}>
                  <GlassCard className="p-5" hover>
                    <div className="flex items-center gap-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: 'rgba(37, 99, 235, 0.1)',
                          border: '1px solid rgba(37, 99, 235, 0.2)',
                        }}
                      >
                        <Icon size={18} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted font-medium uppercase tracking-wider mb-0.5">{c.label}</p>
                        {c.href ? (
                          <a
                            href={c.href}
                            className="text-text-main text-sm font-medium hover:text-primary transition-colors truncate block"
                          >
                            {c.value}
                          </a>
                        ) : (
                          <p className="text-text-main text-sm font-medium">{c.value}</p>
                        )}
                      </div>
                      {c.action && (
                        <button
                          onClick={c.action}
                          aria-label={`Copy email address`}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass text-muted hover:text-text-main transition-colors"
                        >
                          {copied ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                          {c.actionLabel}
                        </button>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-8 h-full flex flex-col justify-between" spotlight>
              <div>
                <h3 className="text-xl font-bold text-text-main mb-3">Ready to collaborate?</h3>
                <p className="text-muted text-sm leading-relaxed mb-6">
                  {personalInfo.availability}
                </p>

                {/* Availability badge */}
                <div className="flex items-center gap-2 mb-8 px-4 py-3 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse shrink-0" />
                  <span className="text-success text-sm font-medium">Available for opportunities</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <MagneticButton
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect on LinkedIn"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: 'linear-gradient(135deg, #0077B5, #0a66c2)' }}
                >
                  <Linkedin size={18} />
                  Connect on LinkedIn
                  <ExternalLink size={13} />
                </MagneticButton>

                <MagneticButton
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View GitHub profile"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-semibold glass text-text-main hover:border-primary/40 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Github size={18} />
                  View GitHub
                  <ExternalLink size={13} />
                </MagneticButton>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
