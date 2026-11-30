import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import type { Destination } from '../data/destinations'
import { whatsappLink } from '../config/site'

interface DestinationCardProps {
  destination: Destination
  /**
   * 'tile'    – image card with overlaid title (home page grid)
   * 'feature' – magazine-style row with full details (destinations page)
   */
  variant?: 'tile' | 'feature'
  index?: number
  reverse?: boolean
  className?: string
}

const enquiry = (d: Destination) => whatsappLink(`Hello, I would like to plan a trip to ${d.name}. Please share details.`)

export default function DestinationCard({ destination: d, variant = 'tile', index = 0, reverse = false, className = '' }: DestinationCardProps) {
  if (variant === 'tile') {
    return (
      <Link
        to={`/destinations#${d.slug}`}
        className={`group relative isolate block overflow-hidden rounded-3xl shadow-card ${className}`}
      >
        <img
          src={d.image}
          alt={d.name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-royal-950/85 via-royal-950/20 to-transparent" />
        <div className="flex h-full flex-col justify-end p-6">
          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold-300">
            <MapPin className="h-3.5 w-3.5" /> {d.region}
          </span>
          <h3 className="mt-1 text-2xl font-semibold !text-white sm:text-3xl">{d.name}</h3>
          <p className="mt-1 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-16 group-hover:opacity-100">
            {d.tagline}
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white">
            Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    )
  }

  const number = String(index + 1).padStart(2, '0')

  return (
    <article id={d.slug} className="scroll-mt-40">
      <div className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-14 ${className}`}>
        <figure className={`relative lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[16/11]">
            <img
              src={d.image}
              alt={`${d.name} – ${d.attractions[0]}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105"
            />
            <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-royal-900 backdrop-blur">
              {d.region}
            </span>
          </div>
          {d.credit && <figcaption className="mt-2 text-[11px] text-slate-400">Photo: {d.credit}</figcaption>}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-10 hidden font-display text-[8rem] font-bold leading-none text-royal-100 lg:block ${
              reverse ? '-right-6' : '-left-6'
            } -z-10`}
          >
            {number}
          </span>
        </figure>

        <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
          <span className="eyebrow">
            <span className="font-display text-base italic text-gold-500">{number}</span>
            <span className="h-px w-8 bg-current" /> {d.tagline}
          </span>
          <h3 className="mt-3 text-4xl font-semibold sm:text-5xl">{d.name}</h3>
          <p className="mt-5 leading-relaxed text-slate-600">{d.description}</p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-royal-900">Popular attractions</p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {d.attractions.map((a) => (
                <li key={a} className="flex items-center gap-2 rounded-xl bg-sand px-3 py-2 text-sm font-medium text-royal-950">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-500" /> {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a href={enquiry(d)} target="_blank" rel="noopener noreferrer" className="btn-royal">
              <WhatsAppIcon className="h-4 w-4" /> Enquire Now
            </a>
            <span className="inline-flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays className="h-4 w-4 text-gold-500" /> Best time: <strong className="font-semibold text-royal-900">{d.bestTime}</strong>
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
