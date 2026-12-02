import { useEffect, useState } from 'react'
import logo from '../assets/logo-emblem.webp'
import { navLinks } from '../config/navigation'
import { site } from '../config/site'
import { enquiryHref } from '../lib/contact'
import { ButtonLink } from './Button'
import { CloseIcon, MenuIcon } from './Icons'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const enquiry = enquiryHref()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? 'border-b border-line bg-ink/95 backdrop-blur-sm' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#home" className="flex shrink-0 items-center gap-3" aria-label={`${site.name}, back to top`}>
          <img src={logo} alt={`${site.name} logo`} width={358} height={400} className="h-12 w-auto lg:h-14" />
          <span className="hidden font-display text-xl leading-none font-semibold tracking-wide text-cream sm:block">
            SJ Exotic <span className="text-gold">Rentals</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[0.8125rem] tracking-[0.1em] text-cream/80 uppercase transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href={enquiry.href} external={enquiry.external} size="sm">
            Enquire Now
          </ButtonLink>
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex h-full flex-col py-8">
          <ul className="divide-y divide-line border-y border-line">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 font-display text-2xl text-cream transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink
            href={enquiry.href}
            external={enquiry.external}
            size="lg"
            className="mt-8 w-full"
            onClick={() => setOpen(false)}
          >
            Enquire Now
          </ButtonLink>
          <p className="eyebrow mt-auto pt-10 text-muted">{site.tagline}</p>
        </nav>
      </div>
    </header>
  )
}
