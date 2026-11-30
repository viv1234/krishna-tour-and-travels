import { Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { telLink, whatsappLink } from '../config/site'

/** Floating WhatsApp button (all screens) plus a call button on mobile. */
export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <a
        href={telLink}
        className="grid h-12 w-12 place-items-center rounded-full bg-royal-800 text-white shadow-lift transition hover:bg-royal-700 sm:hidden"
        aria-label="Call us"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-lift transition hover:bg-[#1ebe5a] sm:pr-5"
        aria-label="Chat with us on WhatsApp"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden text-sm font-semibold sm:inline">Chat with us</span>
      </a>
    </div>
  )
}
