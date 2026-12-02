import { SectionHeading } from './SectionHeading'

const promises = [
  {
    title: 'Hassle-free, from start to finish',
    body: 'No hassle, zero headaches. Tell us what you need, and renting a premium vehicle becomes simple.',
  },
  {
    title: 'Comfort and safety, taken seriously',
    body: "We take full responsibility for your journey's comfort and safety, so you can simply enjoy the drive.",
  },
  {
    title: 'A premium selection',
    body: 'A considered fleet of premium vehicles, chosen for a refined and comfortable ride.',
  },
  {
    title: 'Professional service',
    body: 'Clear answers, transparent rates and a team that treats every enquiry with care.',
  },
  {
    title: 'Support throughout your journey',
    body: 'Reliable assistance for as long as the vehicle is with you. If you need us, we are a message away.',
  },
]

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="bg-navy py-24 sm:py-28 lg:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow="Why SJ Exotic Rentals" title="Rent, drive and relax." id="why-title" tone="navy">
            <p>
              Elite service and a flawless ride. Everything about renting with us is designed to feel effortless, from
              the first message to the moment you hand back the keys.
            </p>
          </SectionHeading>
        </div>

        <ol className="border-t border-cream/15">
          {promises.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-cream/15 py-7 sm:grid-cols-[4rem_1fr] sm:py-8">
              <span className="tabular pt-1 font-display text-lg text-gold" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-2xl leading-snug font-medium text-cream">{p.title}</h3>
                <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-mist">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
