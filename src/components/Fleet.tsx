import { vehicles } from '../config/vehicles'
import { SectionHeading } from './SectionHeading'
import { VehicleCard } from './VehicleCard'

export function Fleet() {
  return (
    <section id="fleet" aria-labelledby="fleet-title" className="bg-ink py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Our Fleet" title="Chosen for comfort, presence and a refined drive." id="fleet-title" />
          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-muted lg:text-right">
            Every vehicle is available to enquire about directly. Rates are shown in Sri Lankan Rupees.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7">
          {vehicles.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      </div>
    </section>
  )
}
