import { useState, type FormEvent } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, Navigation } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { usePageMeta } from '../hooks/usePageMeta'
import { fullAddress, mailLink, mapDirectionsUrl, mapEmbedUrl, site, telLink, whatsappLink } from '../config/site'
import { services } from '../data/services'
import { images, unsplash } from '../data/images'

interface FormState {
  name: string
  mobile: string
  requirement: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

const empty: FormState = { name: '', mobile: '', requirement: '', message: '' }

const requirementOptions = [...services.map((s) => s.title), 'Custom Tour Package', 'Other']

function validate(v: FormState): Errors {
  const e: Errors = {}
  const name = v.name.trim()
  if (!name) e.name = 'Please enter your full name.'
  else if (name.length < 3) e.name = 'Name should be at least 3 characters.'
  else if (!/^[\p{L} .'-]+$/u.test(name)) e.name = 'Name can only contain letters and spaces.'

  const mobile = v.mobile.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '')
  if (!v.mobile.trim()) e.mobile = 'Please enter your mobile number.'
  else if (!/^[6-9]\d{9}$/.test(mobile)) e.mobile = 'Enter a valid 10-digit Indian mobile number.'

  if (!v.requirement) e.requirement = 'Please select your travel requirement.'

  const message = v.message.trim()
  if (!message) e.message = 'Please tell us a little about your trip.'
  else if (message.length < 10) e.message = 'Please add a few more details (at least 10 characters).'
  else if (message.length > 1000) e.message = 'Message is too long (max 1000 characters).'

  return e
}

function buildWhatsAppMessage(v: FormState) {
  return [
    `Hello ${site.name}, I would like to make an enquiry.`,
    '',
    `*Name:* ${v.name.trim()}`,
    `*Mobile:* ${v.mobile.trim()}`,
    `*Requirement:* ${v.requirement}`,
    `*Message:* ${v.message.trim()}`,
  ].join('\n')
}

export default function Contact() {
  usePageMeta(
    'Contact Us',
    `Contact ${site.name} for taxi bookings, tour packages and travel enquiries. Call ${site.phone}, WhatsApp us or send an enquiry online.`,
  )

  const [values, setValues] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({})
  const [submitted, setSubmitted] = useState<FormState | null>(null)

  const update = (field: keyof FormState, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) setErrors(validate(next))
  }

  const blur = (field: keyof FormState) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(values))
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, mobile: true, requirement: true, message: true })
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0]
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    window.open(whatsappLink(buildWhatsAppMessage(values)), '_blank', 'noopener,noreferrer')
    setSubmitted(values)
    setValues(empty)
    setTouched({})
  }

  const fieldClass = (field: keyof FormState) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-royal-950 placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-200 focus:border-royal-500 focus:ring-royal-100'
    }`

  const FieldError = ({ field }: { field: keyof FormState }) =>
    touched[field] && errors[field] ? (
      <p id={`error-${field}`} role="alert" className="mt-1.5 text-sm text-red-600">
        {errors[field]}
      </p>
    ) : null

  const contactCards = [
    { icon: Phone, label: 'Call us', value: site.phone, href: telLink, note: 'Tap to call' },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: site.phone, href: whatsappLink(), note: 'Quick replies', external: true },
    { icon: Mail, label: 'Email', value: site.email, href: mailLink, note: 'Reply within 24 hours' },
    { icon: MapPin, label: 'Visit us', value: `${site.address.line1}, ${site.address.line2}`, href: mapDirectionsUrl, note: 'Get directions', external: true },
  ]

  return (
    <>
      <PageHero
        crumb="Contact Us"
        title={<>Let’s plan your <span className="italic text-gold-300">next journey</span></>}
        subtitle="Call, WhatsApp or send us an enquiry – our travel experts usually respond within minutes."
        image={unsplash(images.mapPlanning, 2000, 1000)}
      />

      {/* Contact cards */}
      <section className="relative z-10 -mt-12 sm:-mt-16">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((c, i) => (
            <Reveal key={c.label} delay={i * 60}>
              <a
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full flex-col rounded-3xl bg-white p-6 shadow-lift transition hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-royal-50 text-royal-700 transition group-hover:bg-gold-400 group-hover:text-royal-950">
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="mt-4 text-xs font-semibold uppercase tracking-widest text-slate-500">{c.label}</span>
                <span className="mt-1 break-words font-semibold text-royal-950">{c.value}</span>
                <span className="mt-auto pt-3 text-sm font-medium text-gold-600">{c.note} →</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + details */}
      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <div className="rounded-[2rem] border border-slate-100 bg-sand p-6 shadow-card sm:p-10">
              <span className="eyebrow">
                <span className="h-px w-6 bg-current" /> Send an enquiry
              </span>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Tell us about your trip</h2>
              <p className="mt-3 text-slate-600">
                Fill in the details below. Your enquiry opens in WhatsApp so you can reach us instantly.
              </p>

              {submitted ? (
                <div role="status" className="mt-8 rounded-2xl border border-green-200 bg-white p-6 text-center sm:p-8">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-green-500" />
                  <h3 className="mt-4 text-2xl font-semibold">Thank you, {submitted.name.split(' ')[0]}!</h3>
                  <p className="mt-2 text-slate-600">
                    Your enquiry for <strong className="text-royal-900">{submitted.requirement}</strong> is ready in WhatsApp.
                    Just press send and our team will get back to you shortly.
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={whatsappLink(buildWhatsAppMessage(submitted))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp"
                    >
                      <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp again
                    </a>
                    <button type="button" onClick={() => setSubmitted(null)} className="btn-outline">
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="field-name" className="mb-1.5 block text-sm font-semibold text-royal-950">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="field-name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Rahul Sharma"
                      value={values.name}
                      onChange={(e) => update('name', e.target.value)}
                      onBlur={() => blur('name')}
                      aria-invalid={!!(touched.name && errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={fieldClass('name')}
                    />
                    <FieldError field="name" />
                  </div>
                  <div>
                    <label htmlFor="field-mobile" className="mb-1.5 block text-sm font-semibold text-royal-950">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="field-mobile"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      maxLength={16}
                      value={values.mobile}
                      onChange={(e) => update('mobile', e.target.value.replace(/[^\d+\s-]/g, ''))}
                      onBlur={() => blur('mobile')}
                      aria-invalid={!!(touched.mobile && errors.mobile)}
                      aria-describedby={errors.mobile ? 'error-mobile' : undefined}
                      className={fieldClass('mobile')}
                    />
                    <FieldError field="mobile" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="field-requirement" className="mb-1.5 block text-sm font-semibold text-royal-950">
                      Travel Requirement <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="field-requirement"
                      value={values.requirement}
                      onChange={(e) => update('requirement', e.target.value)}
                      onBlur={() => blur('requirement')}
                      aria-invalid={!!(touched.requirement && errors.requirement)}
                      aria-describedby={errors.requirement ? 'error-requirement' : undefined}
                      className={`${fieldClass('requirement')} ${values.requirement ? '' : 'text-slate-400'}`}
                    >
                      <option value="">Select a service</option>
                      {requirementOptions.map((o) => (
                        <option key={o} value={o} className="text-royal-950">
                          {o}
                        </option>
                      ))}
                    </select>
                    <FieldError field="requirement" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="field-message" className="mb-1.5 block text-sm font-semibold text-royal-950">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="field-message"
                      rows={5}
                      placeholder="Travel dates, pickup city, destination, number of travellers…"
                      value={values.message}
                      onChange={(e) => update('message', e.target.value)}
                      onBlur={() => blur('message')}
                      aria-invalid={!!(touched.message && errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`${fieldClass('message')} resize-y`}
                    />
                    <FieldError field="message" />
                  </div>
                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">We respect your privacy. Your details are only used to respond to your enquiry.</p>
                    <button type="submit" className="btn-royal shrink-0 !px-8 !py-3.5">
                      <Send className="h-4 w-4" /> Send Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal>
              <div className="rounded-[2rem] bg-royal-950 p-8 text-white">
                <h2 className="flex items-center gap-3 text-2xl font-semibold !text-white">
                  <Clock className="h-6 w-6 text-gold-400" /> Business Hours
                </h2>
                <dl className="mt-6 divide-y divide-white/10">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                      <dt className="text-white/70">{h.days}</dt>
                      <dd className="font-semibold text-gold-300">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="rounded-[2rem] border border-slate-100 p-8 shadow-card">
                <h2 className="flex items-center gap-3 text-2xl font-semibold">
                  <MapPin className="h-6 w-6 text-gold-500" /> Our Office
                </h2>
                <address className="mt-4 not-italic leading-relaxed text-slate-600">
                  <strong className="font-semibold text-royal-950">{site.name}</strong>
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.region}
                </address>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={telLink} className="btn-royal !px-5 !py-2.5">
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                  <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 !py-2.5">
                    <Navigation className="h-4 w-4" /> Directions
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <Reveal className="overflow-hidden rounded-[2rem] shadow-lift">
            <iframe
              title={`Map showing ${site.name} at ${fullAddress}`}
              src={mapEmbedUrl}
              className="block h-[360px] w-full border-0 sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
