/**
 * Business details — the single place to update contact information.
 *
 * Anything left as `null` (or an empty list) is treated as "not supplied yet":
 * the site shows a clearly marked placeholder instead of inventing a value.
 */

export interface SocialLink {
  label: string // e.g. "Instagram"
  href: string // full URL, e.g. "https://instagram.com/yourhandle"
}

export interface SiteConfig {
  name: string
  legalName: string
  tagline: string
  description: string
  /** Hero photograph in /public, e.g. "/images/hero.jpg". null = placeholder. */
  heroImage: string | null
  contact: {
    /** International format, digits only, no "+" or spaces. e.g. "94771234567" */
    whatsapp: string | null
    /** As it should be displayed, e.g. "+94 77 123 4567" */
    phone: string | null
    email: string | null
    location: string | null
  }
  social: SocialLink[]
  /** General rental conditions shown under the rates table (deposit, mileage, etc.). */
  rentalTerms: string[]
}

export const site: SiteConfig = {
  name: 'SJ Exotic Rentals',
  legalName: 'SJ Exotic (Pvt) Ltd',
  tagline: 'Premium Self-Drive Fleet · Sri Lanka',
  description:
    "Premium vehicles in Sri Lanka. No hassle, zero headaches. Rent, drive, and relax. We take full responsibility for your journey's comfort and safety.",

  // ───────────────────────────────────────────────────────────────────────────
  // DEMO DATA below: illustrative values for presentation only.
  // Replace with the real details (or set back to null) before launch.
  // ───────────────────────────────────────────────────────────────────────────

  heroImage: 'https://images.unsplash.com/photo-1618418721668-0d1f72aa4bab?auto=format&fit=crop&w=2200&q=70',

  contact: {
    whatsapp: '94770000000',
    phone: '+94 77 000 0000',
    email: 'reservations@sjexoticrentals.lk',
    location: 'Colombo, Sri Lanka',
  },

  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/sjexoticrentals' },
    { label: 'Facebook', href: 'https://www.facebook.com/sjexoticrentals' },
  ],

  rentalTerms: [
    'A refundable security deposit is collected at handover and returned when the vehicle is returned in the same condition.',
    'Self-drive rentals require a valid Sri Lankan driving licence or an International Driving Permit.',
    'Daily rates include 150 km per day. Additional kilometres are charged at a rate confirmed at booking.',
    'Chauffeur service and airport delivery are available on request.',
  ],
}
