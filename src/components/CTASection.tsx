import { Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import Reveal from './Reveal'
import { site, telLink, whatsappLink } from '../config/site'
import { images, unsplash } from '../data/images'

interface CTASectionProps {
  title?: string
  text?: string
  image?: string
}

/** Reusable call-to-action banner with phone and WhatsApp buttons. */
export default function CTASection({
  title = 'Ready to plan your next journey?',
  text = 'Tell us where you want to go. Our travel experts will share the best route, vehicle and a transparent quote within minutes.',
  image = unsplash(images.tajArch, 1800, 900),
}: CTASectionProps) {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] px-6 py-14 shadow-lift sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <img src={image} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-royal-950/95 via-royal-900/85 to-royal-800/50" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="eyebrow !text-gold-300">
                <span className="h-px w-6 bg-current" /> {site.tagline}
              </span>
              <h2 className="mt-3 text-3xl font-semibold leading-tight !text-white sm:text-4xl lg:text-5xl">{title}</h2>
              <p className="mt-4 max-w-xl text-white/80 sm:text-lg">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !py-4 text-base">
                <WhatsAppIcon /> Enquire on WhatsApp
              </a>
              <a href={telLink} className="btn-gold !py-4 text-base">
                <Phone className="h-5 w-5" /> Call {site.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
