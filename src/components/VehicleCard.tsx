import { type Vehicle, vehicleName } from '../config/vehicles'
import { enquiryHref, formatLKR } from '../lib/contact'
import { ButtonLink } from './Button'
import { ArrowRightIcon } from './Icons'

function VehicleImage({ vehicle }: { vehicle: Vehicle }) {
  if (vehicle.image) {
    return (
      <img
        src={vehicle.image}
        alt={vehicle.imageAlt ?? `${vehicleName(vehicle)}${vehicle.year ? ` (${vehicle.year})` : ''}`}
        loading="lazy"
        decoding="async"
        width={1600}
        height={1000}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    )
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(160deg,var(--color-raised),var(--color-surface))] text-center">
      <span className="eyebrow text-[0.6875rem] text-muted">Vehicle photograph</span>
      <span className="text-xs text-muted/70">To be supplied</span>
    </div>
  )
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const name = vehicleName(vehicle)
  const enquiry = enquiryHref(`Hello SJ Exotic Rentals, I'd like to enquire about the ${name}.`)

  const specs = [
    vehicle.year && { label: 'Year', value: String(vehicle.year) },
    vehicle.transmission && { label: 'Transmission', value: vehicle.transmission },
    vehicle.fuel && { label: 'Fuel', value: vehicle.fuel },
    vehicle.seats && { label: 'Seats', value: String(vehicle.seats) },
  ].filter(Boolean) as { label: string; value: string }[]

  return (
    <article className="group flex flex-col border border-line bg-surface transition-colors duration-300 hover:border-gold/40">
      <div className="relative aspect-[16/10] overflow-hidden bg-raised">
        <VehicleImage vehicle={vehicle} />
        {vehicle.placeholder && (
          <span className="eyebrow absolute top-3 left-3 bg-ink/85 px-2.5 py-1.5 text-[0.625rem] text-gold">
            Placeholder
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="eyebrow text-[0.6875rem] text-muted">{vehicle.make}</p>
        <h3 className="mt-1.5 font-display text-[1.75rem] leading-tight font-medium text-cream">{vehicle.model}</h3>

        {specs.length > 0 ? (
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 text-sm">
            {specs.map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="mt-0.5 text-cream">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-5 border-t border-line pt-5 text-sm text-muted">Specifications to be added.</p>
        )}

        <div className="mt-auto flex items-end justify-between gap-4 pt-7">
          <div>
            <p className="text-xs text-muted">Daily rate</p>
            {vehicle.rates.daily ? (
              <p className="tabular mt-1 text-xl font-medium text-gold">
                {formatLKR(vehicle.rates.daily)}
                <span className="text-sm font-normal text-muted"> / day</span>
              </p>
            ) : (
              <p className="mt-1 text-[0.9375rem] text-cream">Contact us for rates</p>
            )}
          </div>
          <ButtonLink
            href={enquiry.href}
            external={enquiry.external}
            variant="outline"
            size="sm"
            aria-label={`Enquire about the ${name}`}
            className="shrink-0"
          >
            Enquire
            <ArrowRightIcon width={16} height={16} />
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
