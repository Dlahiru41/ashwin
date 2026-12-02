import { site } from '../config/site'
import { type Vehicle, vehicleName, vehicles } from '../config/vehicles'
import { enquiryHref, formatLKR } from '../lib/contact'
import { ButtonLink } from './Button'
import { SectionHeading } from './SectionHeading'

const periods = [
  { key: 'daily', label: 'Daily' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
] as const

function Rate({ amount }: { amount?: number }) {
  return amount ? (
    <span className="tabular font-medium text-navy">{formatLKR(amount)}</span>
  ) : (
    <span className="text-slate">Contact us for rates</span>
  )
}

function VehicleLabel({ vehicle }: { vehicle: Vehicle }) {
  return (
    <>
      <span className="font-display text-xl font-semibold text-navy">{vehicleName(vehicle)}</span>
      {vehicle.placeholder && <span className="eyebrow ml-3 text-[0.625rem] text-gold-dark">Placeholder</span>}
      {vehicle.conditions?.length ? (
        <span className="mt-1 block text-[0.8125rem] text-slate">{vehicle.conditions.join(' · ')}</span>
      ) : null}
    </>
  )
}

export function Rates() {
  const enquiry = enquiryHref('Hello SJ Exotic Rentals, could you share your rental rates and availability?')

  return (
    <section id="rates" aria-labelledby="rates-title" className="bg-ivory py-24 text-navy sm:py-28 lg:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Rental Rates" title="Clear, straightforward pricing." id="rates-title" tone="light">
          <p>All rates are listed in Sri Lankan Rupees (LKR). Where a rate isn't shown, get in touch and we'll quote you directly.</p>
        </SectionHeading>

        {/* Desktop / tablet: table */}
        <div className="mt-14 hidden md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Rental rates per vehicle in LKR</caption>
            <thead>
              <tr className="border-b border-navy/80">
                <th scope="col" className="eyebrow py-4 pr-6 font-medium text-slate">Vehicle</th>
                {periods.map((p) => (
                  <th key={p.key} scope="col" className="eyebrow py-4 pr-6 font-medium text-slate">
                    {p.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id} className="border-b border-ivory-line">
                  <th scope="row" className="py-6 pr-6 align-top font-normal">
                    <VehicleLabel vehicle={v} />
                  </th>
                  {periods.map((p) => (
                    <td key={p.key} className="py-6 pr-6 align-top text-[0.9375rem]">
                      <Rate amount={v.rates[p.key]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: stacked list */}
        <ul className="mt-12 border-t border-navy/80 md:hidden">
          {vehicles.map((v) => (
            <li key={v.id} className="border-b border-ivory-line py-6">
              <VehicleLabel vehicle={v} />
              <dl className="mt-4 space-y-2.5 text-[0.9375rem]">
                {periods.map((p) => (
                  <div key={p.key} className="flex items-baseline justify-between gap-4">
                    <dt className="text-slate">{p.label}</dt>
                    <dd className="text-right">
                      <Rate amount={v.rates[p.key]} />
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl text-[0.9375rem] leading-relaxed text-slate">
            <h3 className="eyebrow text-navy">Rental terms</h3>
            {site.rentalTerms.length > 0 ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                {site.rentalTerms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3">Deposits, mileage and any other conditions are confirmed with you when you enquire.</p>
            )}
          </div>
          <ButtonLink href={enquiry.href} external={enquiry.external} variant="outline-dark" size="lg" className="self-start">
            Request a quote
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
