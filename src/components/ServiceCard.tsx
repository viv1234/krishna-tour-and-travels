import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import type { Service } from '../data/services'
import { whatsappLink } from '../config/site'

interface ServiceCardProps {
  service: Service
  /** 'full' shows description, highlights and WhatsApp CTA; 'compact' is a teaser linking to the services page */
  variant?: 'full' | 'compact'
}

export default function ServiceCard({ service, variant = 'full' }: ServiceCardProps) {
  const Icon = service.icon

  if (variant === 'compact') {
    return (
      <Link
        to={`/services#${service.slug}`}
        className="group flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-gold-200 hover:shadow-lift"
      >
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-400 group-hover:text-royal-950">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.short}</p>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-royal-700">
          Learn more <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    )
  }

  return (
    <article
      id={service.slug}
      className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-950/50 to-transparent" />
        <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-royal-700 shadow-lg">
          <Icon className="h-6 w-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold sm:text-2xl">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {service.highlights.map((h) => (
            <li key={h} className="inline-flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1 text-xs font-medium text-royal-800">
              <Check className="h-3 w-3 text-gold-600" /> {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <a
            href={whatsappLink(`Hello, I would like to enquire about your ${service.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full"
          >
            <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
          </a>
        </div>
      </div>
    </article>
  )
}
