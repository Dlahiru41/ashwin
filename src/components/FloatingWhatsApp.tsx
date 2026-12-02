import { whatsappLink } from '../lib/contact'
import { WhatsAppIcon } from './Icons'

/** Small, always-reachable WhatsApp button on phones. Hidden until a number is configured. */
export function FloatingWhatsApp() {
  const wa = whatsappLink()
  if (!wa) return null
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 md:hidden"
    >
      <WhatsAppIcon width={28} height={28} />
    </a>
  )
}
