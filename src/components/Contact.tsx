import type { ReactNode } from 'react'
import { site } from '../config/site'
import { mailLink, telLink, whatsappLink } from '../lib/contact'
import { ButtonLink } from './Button'
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from './Icons'

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-5 border-b border-line py-6">
      <span className="mt-0.5 text-gold">{icon}</span>
      <div>
        <dt className="eyebrow text-[0.6875rem] text-muted">{label}</dt>
        <dd className="mt-1.5 text-lg text-cream">{children}</dd>
      </div>
    </div>
  )
}

const Missing = () => <span className="text-base text-muted italic">Placeholder: to be supplied</span>

export function Contact() {
  const { phone, email, location, whatsapp } = site.contact
  const wa = whatsappLink()
  const tel = telLink()
  const mail = mailLink()

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-surface py-24 sm:py-28 lg:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-current" aria-hidden />
            Contact
          </p>
          <h2 id="contact-title" className="mt-5 font-display text-[2.25rem] leading-[1.08] font-medium text-cream sm:text-[2.75rem] lg:text-5xl">
            Ready when you are.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-[1.0625rem]">
            The quickest way to reach us is on WhatsApp. Tell us the vehicle, your dates and where you'll be, and we'll
            take it from there.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            {wa ? (
              <ButtonLink href={wa} external size="lg">
                <WhatsAppIcon width={20} height={20} />
                Enquire on WhatsApp
              </ButtonLink>
            ) : (
              <span
                className="inline-flex h-13 cursor-not-allowed items-center justify-center gap-2.5 rounded-[2px] border border-dashed border-gold/50 px-7 text-sm font-medium tracking-[0.08em] text-gold/70 uppercase"
                title="Add the WhatsApp number in src/config/site.ts"
              >
                <WhatsAppIcon width={20} height={20} />
                WhatsApp number to be supplied
              </span>
            )}
            {tel && (
              <ButtonLink href={tel} size="lg" variant="outline">
                <PhoneIcon width={18} height={18} />
                Call us
              </ButtonLink>
            )}
          </div>
        </div>

        <div>
          <dl className="border-t border-line">
            <Row icon={<WhatsAppIcon />} label="WhatsApp">
              {wa && whatsapp ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
                  {phone ?? `+${whatsapp}`}
                </a>
              ) : (
                <Missing />
              )}
            </Row>
            <Row icon={<PhoneIcon />} label="Telephone">
              {tel ? (
                <a href={tel} className="tabular transition-colors hover:text-gold">
                  {phone}
                </a>
              ) : (
                <Missing />
              )}
            </Row>
            <Row icon={<MailIcon />} label="Email">
              {mail ? (
                <a href={mail} className="break-all transition-colors hover:text-gold">
                  {email}
                </a>
              ) : (
                <Missing />
              )}
            </Row>
            <Row icon={<PinIcon />} label="Location">
              {location ?? <Missing />}
            </Row>
          </dl>

          {site.social.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eyebrow text-cream/80 transition-colors hover:text-gold"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
