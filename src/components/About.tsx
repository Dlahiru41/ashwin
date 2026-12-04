import logo from '../assets/logo-full.webp'
import { site } from '../config/site'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-ink py-24 sm:py-28 lg:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <figure className="mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
          <img
            src={logo}
            alt={`${site.name} logo`}
            loading="lazy"
            width={800}
            height={800}
            className="mx-auto aspect-square w-full max-w-[26rem] rounded-[20px] border border-gold/40 object-cover"
          />
        </figure>

        <div>
          <SectionHeading eyebrow="About Us" title="Every journey should be as comfortable as the destination." id="about-title">
            <p>
              At SJ Exotic Rentals, we believe the way you travel matters. Our focus is on making premium vehicle rentals
              in Sri Lanka simple, reliable and effortless.
            </p>
            <p className="mt-4">
              Whether it's a business trip, a special occasion or time with family, we want you to step into a vehicle
              you're proud to drive and leave the details to us.
            </p>
          </SectionHeading>
          {site.team.length > 0 ? (
            <dl className="mt-10 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
              {site.team.map((m) => (
                <div key={m.name}>
                  <dt className="font-display text-xl font-medium text-cream">{m.name}</dt>
                  <dd className="eyebrow mt-1.5 text-[0.6875rem] text-gold">{m.role}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="eyebrow mt-10 border-t border-line pt-6 text-gold">{site.tagline}</p>
          )}
        </div>
      </div>
    </section>
  )
}
