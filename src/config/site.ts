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

export interface TeamMember {
  name: string
  role: string
}

export interface SiteConfig {
  name: string
  legalName: string
  tagline: string
  description: string
  /** Hero photograph in /public, e.g. "/images/hero.jpg". null = placeholder. */
  heroImage: string | null
  contact: {
    /**
     * WhatsApp numbers as they should be displayed, e.g. "+94 77 123 4567".
     * The first one is used for every "Enquire" button.
     */
    whatsapp: string[]
    /** Telephone numbers as they should be displayed. The first is used for "Call us". */
    phones: string[]
    email: string | null
    location: string | null
  }
  social: SocialLink[]
  team: TeamMember[]
  /** General rental conditions shown under the rates table (deposit, mileage, etc.). */
  rentalTerms: string[]
}

export const site: SiteConfig = {
  name: 'SJ Exotic Rentals',
  legalName: 'SJ Exotic Rentals',
  tagline: 'Premium Self-Drive Fleet · Sri Lanka',
  description:
    "Premium vehicles in Sri Lanka. No hassle, zero headaches. Rent, drive, and relax. We take full responsibility for your journey's comfort and safety.",

  // Confirmed company details
  contact: {
    whatsapp: ['+94 76 330 3115', '+94 77 047 2058'],
    phones: ['+94 76 330 3115', '+94 77 047 2058'],
    email: null,
    location: 'Wattala, Sri Lanka',
  },

  social: [],

  team: [
    { name: 'Chelaka Stephen Jayalath', role: 'Co-Founder & Director' },
    { name: 'Ashwin Cantius', role: 'Managing Partner' },
  ],

  // ───────────────────────────────────────────────────────────────────────────
  // DEMO DATA below: illustrative values for presentation only.
  // Replace with the real details before launch.
  // ───────────────────────────────────────────────────────────────────────────

  heroImage: 'https://images.unsplash.com/photo-1618418721668-0d1f72aa4bab?auto=format&fit=crop&w=2200&q=70',

  rentalTerms: [
    'A refundable security deposit is collected at handover and returned when the vehicle is returned in the same condition.',
    'Self-drive rentals require a valid Sri Lankan driving licence or an International Driving Permit.',
    'Daily rates include 150 km per day. Additional kilometres are charged at a rate confirmed at booking.',
    'Chauffeur service and airport delivery are available on request.',
  ],
}
