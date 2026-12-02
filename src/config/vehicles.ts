/**
 * Fleet & rates — the single source of truth for both the "Our Fleet" and
 * "Rental Rates" sections.
 *
 * To add a real vehicle:
 *   1. Put its photo in /public/images/fleet/ (landscape, ideally 1600×1000, .webp or .jpg)
 *   2. Add an entry below with `image: '/images/fleet/your-file.webp'`
 *
 * Any field left out is simply not shown. Any rate left out displays
 * "Contact us for rates" — nothing is ever estimated.
 * Set `placeholder: true` on an entry to label it as a placeholder on the site.
 */

export interface VehicleRates {
  daily?: number // LKR
  weekly?: number // LKR
  monthly?: number // LKR
}

export interface Vehicle {
  id: string
  make: string
  model: string
  year?: number
  transmission?: 'Automatic' | 'Manual'
  fuel?: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric'
  seats?: number
  image?: string
  imageAlt?: string
  rates: VehicleRates
  /** Vehicle-specific conditions, e.g. "Chauffeur-driven only". */
  conditions?: string[]
  /** Marks sample entries so they are clearly labelled on the site. */
  placeholder?: boolean
}

/** Unsplash-hosted demo photo, cropped to the card's 16:10 frame. */
const demoPhoto = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=750&q=75`

// ─────────────────────────────────────────────────────────────────────────────
// DEMO DATA: illustrative vehicles, specs, rates and stock photos for
// presentation only. Replace every entry with the real fleet before launch.
// ─────────────────────────────────────────────────────────────────────────────
export const vehicles: Vehicle[] = [
  {
    id: 'mercedes-c200',
    make: 'Mercedes-Benz',
    model: 'C 200 AMG Line',
    year: 2020,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    image: demoPhoto('1551836989-b4622a17a792'),
    imageAlt: 'Silver Mercedes-Benz C-Class saloon parked beneath trees',
    rates: { daily: 35000, weekly: 225000, monthly: 820000 },
  },
  {
    id: 'bmw-520d',
    make: 'BMW',
    model: '520d M Sport',
    year: 2021,
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 5,
    image: demoPhoto('1769641241035-cb136ab256cb'),
    imageAlt: 'Grey BMW 5 Series in a softly lit garage',
    rates: { daily: 42000, weekly: 270000, monthly: 980000 },
  },
  {
    id: 'audi-a6',
    make: 'Audi',
    model: 'A6 Sport',
    year: 2021,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    image: demoPhoto('1622701579527-dcd1bb5fbb9b'),
    imageAlt: 'Front three-quarter detail of a dark grey Audi saloon',
    rates: { daily: 40000, weekly: 260000, monthly: 940000 },
  },
  {
    id: 'land-cruiser-prado',
    make: 'Toyota',
    model: 'Land Cruiser Prado',
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 7,
    image: demoPhoto('1603094543704-64cdce2d2532'),
    imageAlt: 'Silver Toyota Land Cruiser Prado on an open road at dusk',
    rates: { daily: 30000, weekly: 195000, monthly: 700000 },
  },
  {
    id: 'range-rover',
    make: 'Land Rover',
    model: 'Range Rover Autobiography',
    year: 2023,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    seats: 5,
    image: demoPhoto('1767274592417-c986b7619c8c'),
    imageAlt: 'White Range Rover parked on a paved driveway',
    rates: { daily: 85000, weekly: 540000 },
    conditions: ['Chauffeur-driven only'],
  },
  {
    id: 'toyota-alphard',
    make: 'Toyota',
    model: 'Alphard Executive Lounge',
    year: 2023,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    seats: 7,
    image: demoPhoto('1771248647341-9d8f567b051d'),
    imageAlt: 'Black Toyota Alphard in a dimly lit garage',
    rates: { daily: 55000, weekly: 350000, monthly: 1250000 },
    conditions: ['Ideal for airport transfers and family travel'],
  },
]

export const vehicleName = (v: Vehicle) => `${v.make} ${v.model}`
