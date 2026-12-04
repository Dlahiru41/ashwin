import { site } from '../config/site'

const lkr = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** 25000 → "LKR 25,000" */
export const formatLKR = (amount: number) => `LKR ${lkr.format(amount)}`

export const DEFAULT_ENQUIRY = `Hello ${site.name}, I'd like to make an enquiry about renting a vehicle.`

const digits = (n: string) => n.replace(/\D/g, '')

/** wa.me link with a pre-filled message, or null if no WhatsApp number is configured. */
export function whatsappLink(message: string = DEFAULT_ENQUIRY, number = site.contact.whatsapp[0]): string | null {
  if (!number || !digits(number)) return null
  return `https://wa.me/${digits(number)}?text=${encodeURIComponent(message)}`
}

export function telLink(phone = site.contact.phones[0]): string | null {
  const clean = phone?.replace(/[^\d+]/g, '')
  return clean ? `tel:${clean}` : null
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
