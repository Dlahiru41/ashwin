import { site } from '../config/site'

const lkr = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** 25000 → "LKR 25,000" */
export const formatLKR = (amount: number) => `LKR ${lkr.format(amount)}`

export const DEFAULT_ENQUIRY = `Hello ${site.name}, I'd like to make an enquiry about renting a vehicle.`

/** wa.me link with a pre-filled message, or null if no WhatsApp number is configured. */
export function whatsappLink(message: string = DEFAULT_ENQUIRY): string | null {
  const number = site.contact.whatsapp?.replace(/\D/g, '')
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function telLink(): string | null {
  const phone = site.contact.phone?.replace(/[^\d+]/g, '')
  return phone ? `tel:${phone}` : null
}

export function mailLink(subject = `Enquiry: ${site.name}`): string | null {
  const email = site.contact.email
  return email ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : null
}

/**
 * Best available enquiry channel: WhatsApp → phone → email → contact section.
 * Every "Enquire" button uses this, so it always leads somewhere real.
 */
export function enquiryHref(message?: string): { href: string; external: boolean } {
  const wa = whatsappLink(message)
  if (wa) return { href: wa, external: true }
  const tel = telLink()
  if (tel) return { href: tel, external: false }
  const mail = mailLink()
  if (mail) return { href: mail, external: false }
  return { href: '#contact', external: false }
}
