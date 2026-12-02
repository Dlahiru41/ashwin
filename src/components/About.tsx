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
            alt={`${site.legalName} crest`}
            loading="lazy"
            width={900}
            height={900}
            className="aspect-square w-full border border-line object-cover"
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
          <p className="eyebrow mt-10 border-t border-line pt-6 text-gold">{site.tagline}</p>
        </div>
      </div>
    </section>
  )
}
