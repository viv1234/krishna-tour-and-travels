import { Link } from 'react-router-dom'
import { ArrowRight, Award, Phone, Quote, ShieldCheck, Star, Users } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import DestinationCard from '../components/DestinationCard'
import CTASection from '../components/CTASection'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { usePageMeta } from '../hooks/usePageMeta'
import { site, telLink, whatsappLink } from '../config/site'
import { services } from '../data/services'
import { destinations } from '../data/destinations'
import { stats, testimonials, vehicles, whyChooseUs } from '../data/content'
import { images, unsplash } from '../data/images'

const featuredDestinations = ['agra', 'varanasi', 'jaipur', 'haridwar-rishikesh', 'manali', 'mathura-vrindavan']
  .map((slug) => destinations.find((d) => d.slug === slug)!)

// Bento layout spans for the 6 featured destinations
const tileSpans = ['sm:col-span-2 lg:row-span-2', '', '', '', '', 'sm:col-span-2 lg:col-span-2']

export default function Home() {
  usePageMeta(
    '',
    'Krishna Tour and Travels offers trusted local, outstation and airport taxi services, family tours and pilgrimage trips to Agra, Varanasi, Ayodhya, Jaipur, Manali and more. Your Journey, Our Responsibility!',
  )

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32">
        <img
          src={unsplash(images.heroTaj, 2000)}
          srcSet={`${unsplash(images.heroTaj, 900)} 900w, ${unsplash(images.heroTaj, 1400)} 1400w, ${unsplash(images.heroTaj, 2000)} 2000w`}
          sizes="100vw"
          alt="The Taj Mahal reflected in its garden pools at sunrise"
          className="animate-hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-royal-950/90 via-royal-950/60 to-royal-950/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-royal-950/60 to-transparent" />

        <div className="container-x">
          <div className="max-w-3xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 backdrop-blur">
              <Award className="h-3.5 w-3.5" /> Trusted since {site.established}
            </span>
            <h1 className="animate-fade-up mt-6 text-5xl font-semibold leading-[1.05] !text-white [animation-delay:120ms] sm:text-6xl lg:text-7xl">
              Explore India,
              <br />
              <span className="italic text-gold-300">Travel with Comfort.</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-white/85 [animation-delay:240ms]">
              From sacred ghats to royal palaces and Himalayan valleys – private cabs, curated tours and
              experienced drivers for every journey. {site.tagline}
            </p>
            <div className="animate-fade-up mt-9 flex flex-col gap-3 [animation-delay:360ms] sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold !px-7 !py-4 text-base">
                <WhatsAppIcon /> Plan My Trip
              </a>
              <Link to="/destinations" className="btn-outline-light !px-7 !py-4 text-base">
                Explore Destinations <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
            <div className="animate-fade-up mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-white/80 [animation-delay:480ms]">
              <span className="flex items-center gap-2">
                <span className="flex text-gold-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                4.9 rated by travellers
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold-400" /> Verified drivers
              </span>
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gold-400" /> 25,000+ happy travellers
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="grid grid-cols-5 gap-4">
              <img
                src={unsplash(images.traveller, 700, 900)}
                alt="Traveller exploring a heritage lane"
                loading="lazy"
                className="col-span-3 aspect-[4/5] h-full w-full rounded-3xl object-cover shadow-lift"
              />
              <div className="col-span-2 flex flex-col gap-4 pt-10">
                <img
                  src={unsplash(images.suvRoad, 500, 500)}
                  alt="SUV on an open highway"
                  loading="lazy"
                  className="aspect-square w-full rounded-3xl object-cover shadow-card"
                />
                <div className="rounded-3xl bg-royal-800 p-5 text-white shadow-card">
                  <p className="font-display text-4xl font-semibold text-gold-300">12+</p>
                  <p className="mt-1 text-sm text-white/80">years of safe, happy journeys</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Welcome to Krishna Tour and Travels"
              title={<>Your trusted travel partner for journeys across India</>}
              text="We are a family-run travel company that believes every trip should feel safe, comfortable and memorable. Whether it’s an early airport drop, a weekend getaway to the hills or a once-in-a-lifetime pilgrimage, our team plans every detail with care."
            />
            <Reveal className="mt-8 grid grid-cols-2 gap-4" delay={100}>
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-slate-100 bg-sand p-5">
                  <p className="font-display text-3xl font-semibold text-royal-800">{s.value}</p>
                  <p className="mt-1 text-sm text-slate-600">{s.label}</p>
                </div>
              ))}
            </Reveal>
            <Reveal className="mt-8" delay={150}>
              <Link to="/about" className="btn-royal">
                More About Us <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Services overview */}
      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we offer"
            title="Travel services for every need"
            text="From quick city rides to multi-day tours, we provide dependable transport and thoughtful planning at honest prices."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={i * 60}>
                <ServiceCard service={s} variant="compact" />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/services" className="btn-outline">
              View All 10 Services <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. Popular destinations */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Popular destinations"
              title="Where would you like to go?"
              text="Handpicked journeys to India’s most loved heritage cities, spiritual centres and hill stations."
            />
            <Reveal>
              <Link to="/destinations" className="btn-outline shrink-0">
                All Destinations <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid auto-rows-[260px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDestinations.map((d, i) => (
              <DestinationCard key={d.slug} destination={d} className={`h-full ${tileSpans[i]}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Fleet */}
      <section className="section relative overflow-hidden bg-royal-950">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-royal-700/40 blur-3xl" />
        <div className="container-x relative">
          <SectionHeading
            light
            eyebrow="Our fleet"
            title="Clean, comfortable vehicles for every group size"
            text="Every vehicle is regularly serviced, sanitised before each trip and driven by an experienced, uniformed chauffeur."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vehicles.map((v, i) => (
              <Reveal key={v.name} delay={i * 80}>
                <div className="group h-full overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={v.image}
                      alt={v.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-semibold !text-white">{v.name}</h3>
                      <span className="shrink-0 rounded-full bg-gold-400/15 px-2.5 py-1 text-xs font-semibold text-gold-300">{v.seats}</span>
                    </div>
                    <p className="mt-2 text-sm text-white/60">{v.examples}</p>
                    <p className="mt-3 text-sm font-medium text-white/85">Ideal for: {v.ideal}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why choose us */}
      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Why choose us"
              title="Why travellers trust Krishna Tour and Travels"
              text="We are not a booking portal – we are a team of local travel experts who personally look after every customer, every trip."
            />
            <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row" delay={100}>
              <a href={telLink} className="btn-royal">
                <Phone className="h-4 w-4" /> Talk to an Expert
              </a>
            </Reveal>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {whyChooseUs.map((f, i) => (
              <Reveal key={f.title} delay={i * 60}>
                <div className="h-full rounded-3xl border border-slate-100 p-6 transition hover:border-gold-200 hover:shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-royal-950">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeading
            eyebrow="Testimonials"
            title="Stories from our travellers"
            text="Thousands of families, pilgrims and businesses travel with us again and again. Here is what a few of them say."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <figure className="relative h-full rounded-3xl bg-white p-7 shadow-card sm:p-8">
                  <Quote className="absolute right-6 top-6 h-10 w-10 text-gold-200" />
                  <div className="flex text-gold-400">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 font-display text-lg leading-relaxed text-royal-950 sm:text-xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-royal-800 font-semibold text-gold-300">
                      {t.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-semibold text-royal-950">{t.name}</span>
                      <span className="block text-sm text-slate-500">
                        {t.location} · {t.trip}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA */}
      <CTASection />
    </>
  )
}
