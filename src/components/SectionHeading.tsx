import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  id?: string
  children?: ReactNode
  tone?: 'dark' | 'light' | 'navy'
}

const tones = {
  dark: { eyebrow: 'text-gold', title: 'text-cream', body: 'text-muted' },
  navy: { eyebrow: 'text-gold', title: 'text-cream', body: 'text-mist' },
  light: { eyebrow: 'text-gold-dark', title: 'text-navy', body: 'text-slate' },
}

export function SectionHeading({ eyebrow, title, id, children, tone = 'dark' }: SectionHeadingProps) {
  const t = tones[tone]
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow flex items-center gap-3 ${t.eyebrow}`}>
        <span className="h-px w-8 bg-current" aria-hidden />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-5 font-display text-[2.25rem] leading-[1.08] font-medium sm:text-[2.75rem] lg:text-5xl ${t.title}`}
      >
        {title}
      </h2>
      {children && <div className={`mt-5 text-base leading-relaxed sm:text-[1.0625rem] ${t.body}`}>{children}</div>}
    </div>
  )
}
