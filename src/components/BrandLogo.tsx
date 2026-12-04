import mark from '../assets/logo-mark.webp'
import { site } from '../config/site'

interface BrandLogoProps {
  /** Tile height/width in px-based Tailwind classes. */
  size?: 'sm' | 'md'
  /** Hide the wordmark below the `sm` breakpoint (used in the header). */
  wordmark?: 'always' | 'sm-up' | 'never'
  showTagline?: boolean
}

/** Official SJ mark in its rounded tile, with the serif wordmark — mirrors the brand lockup. */
export function BrandLogo({ size = 'md', wordmark = 'always', showTagline = false }: BrandLogoProps) {
  const tile = size === 'sm' ? 'h-11 w-11 rounded-[9px]' : 'h-16 w-16 rounded-[12px]'
  const text = size === 'sm' ? 'text-[1.0625rem]' : 'text-[1.375rem]'
  const wordmarkVisibility = wordmark === 'sm-up' ? 'hidden sm:block' : wordmark === 'never' ? 'hidden' : 'block'

  return (
    <span className="flex items-center gap-3.5">
      <img
        src={mark}
        alt={`${site.name} logo`}
        width={256}
        height={256}
        className={`${tile} shrink-0 border border-gold/60`}
      />
      <span className={wordmarkVisibility}>
        <span className={`block font-display leading-none font-medium tracking-[0.06em] text-cream uppercase ${text}`}>
          {site.name}
        </span>
        {showTagline && (
          <span className="mt-2 block text-[0.625rem] whitespace-nowrap font-medium tracking-[0.16em] text-gold uppercase">
            {site.tagline}
          </span>
        )}
      </span>
    </span>
  )
}
