import { site } from '../config/site'
import { ButtonLink } from './Button'
import { ArrowRightIcon } from './Icons'

export function Hero() {
  const image = site.heroImage

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-ink pt-28 pb-16 sm:pb-20 lg:min-h-[min(100svh,880px)] lg:items-center lg:pb-24"
    >
      {/* Background: real photograph, or a clearly labelled placeholder */}
      {image ? (
        <img
          src={image}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
        />
      ) : (
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_45%,var(--color-navy-deep)_0%,var(--color-ink)_62%)]">
          <p className="eyebrow absolute top-24 right-5 z-10 border border-line bg-ink/80 px-3 py-2 text-[0.625rem] text-muted lg:top-auto lg:right-8 lg:bottom-8">
            Placeholder: hero photograph to be supplied
          </p>
        </div>
      )}

      {/* Scrim keeps text legible over any photograph */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10 lg:bg-gradient-to-r lg:from-ink/95 lg:via-ink/55 lg:to-transparent"
      />

      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-current" aria-hidden />
            {site.name}
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-display text-[2.75rem] leading-[1.04] font-medium text-cream sm:text-6xl lg:text-[4.25rem]"
          >
            Experience Sri Lanka in Style.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg">
            Premium vehicles with no hassle and zero headaches. Rent, drive and relax. We look after your
            journey's comfort and safety.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="#fleet" size="lg">
              Explore Our Fleet
              <ArrowRightIcon width={18} height={18} />
            </ButtonLink>
            <ButtonLink href="#contact" size="lg" variant="outline">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
