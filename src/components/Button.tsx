import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'outline-dark'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-gold text-ink hover:bg-gold-light',
  outline: 'border border-cream/40 text-cream hover:border-gold hover:text-gold',
  'outline-dark': 'border border-navy/35 text-navy hover:border-navy hover:bg-navy hover:text-cream',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-xs',
  md: 'h-11 px-5 text-[0.8125rem]',
  lg: 'h-13 px-7 text-sm',
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  size?: Size
  external?: boolean
  children: ReactNode
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  external,
  className = '',
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2.5 rounded-[2px] font-medium tracking-[0.08em] uppercase whitespace-nowrap transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}
