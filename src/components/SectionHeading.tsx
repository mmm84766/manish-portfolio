import { ScrollReveal } from './ScrollReveal'

interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
}

export function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-16 text-center">
      <ScrollReveal>
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass text-accent border border-accent/20">
          {label}
        </span>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-text-main">
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.2}>
          <p className="text-muted text-lg max-w-2xl mx-auto">{subtitle}</p>
        </ScrollReveal>
      )}
    </div>
  )
}
