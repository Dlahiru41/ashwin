import logo from '../assets/logo-emblem.webp'
import { navLinks } from '../config/navigation'
import { site } from '../config/site'
import { mailLink, telLink, whatsappLink } from '../lib/contact'

export function Footer() {
  const { phone, email, location } = site.contact
  const wa = whatsappLink()
  const tel = telLink()
  const mail = mailLink()
  const hasContact = Boolean(wa || tel || mail || location)

  return (
    <footer className="border-t border-line bg-ink-deep pt-16 pb-10 text-sm">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-xs">
            <img src={logo} alt={`${site.name} logo`} loading="lazy" width={358} height={400} className="h-20 w-auto" />
            <p className="mt-5 leading-relaxed text-muted">
              Premium vehicles in Sri Lanka. Rent, drive and relax, with elite service and a flawless ride.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-[0.6875rem] text-cream">Explore</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-[0.6875rem] text-cream">Get in touch</h2>
            {hasContact ? (
              <ul className="mt-5 space-y-3 text-muted">
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
                      WhatsApp
                    </a>
                  </li>
                )}
                {tel && (
                  <li>
                    <a href={tel} className="transition-colors hover:text-gold">
                      {phone}
                    </a>
                  </li>
                )}
                {mail && (
                  <li>
                    <a href={mail} className="break-all transition-colors hover:text-gold">
                      {email}
                    </a>
                  </li>
                )}
                {location && <li>{location}</li>}
              </ul>
            ) : (
              <p className="mt-5 text-muted italic">Contact details to be supplied.</p>
            )}
            {site.social.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-cream/80 transition-colors hover:text-gold">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="eyebrow text-[0.625rem]">{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
