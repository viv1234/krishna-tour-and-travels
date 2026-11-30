import { Compass, Eye, HeartHandshake, Target, CheckCircle2, Leaf, Clock, Smile, ShieldCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { usePageMeta } from '../hooks/usePageMeta'
import { site } from '../config/site'
import { stats, whyChooseUs } from '../data/content'
import { images, unsplash } from '../data/images'

const commitments = [
  'Clean, sanitised and well-maintained vehicles on every trip',
  'Police-verified, courteous and experienced drivers',
  'Honest, all-inclusive quotes with no hidden charges',
  'A dedicated coordinator reachable 24 × 7 during your journey',
  'Special care for senior citizens, children and solo women travellers',
  'Flexible plans that adapt to your pace and preferences',
]

const philosophy = [
  { icon: Smile, title: 'Hospitality first', text: 'We treat every traveller as a guest – “Atithi Devo Bhava” is how we work, not just a slogan.' },
  { icon: ShieldCheck, title: 'Safety without compromise', text: 'Rested drivers, safe speeds, fitness-certified vehicles and real-time trip monitoring.' },
  { icon: Clock, title: 'Respect for your time', text: 'Punctual pickups and realistic itineraries, so you enjoy the journey instead of rushing it.' },
  { icon: Leaf, title: 'Travel that gives back', text: 'We support local guides, eateries and artisans so your trip benefits the places you visit.' },
]

export default function About() {
  usePageMeta(
    'About Us',
    `Learn about ${site.name} – a trusted, family-run travel company offering safe taxi services and curated tours across India since ${site.established}.`,
  )

  return (
    <>
      <PageHero
        crumb="About Us"
        title={<>A journey built on <span className="italic text-gold-300">trust</span></>}
        subtitle="For over a decade, we have helped families, pilgrims and businesses discover India safely and comfortably."
        image={unsplash(images.himalaya, 2000, 1000)}
      />

      {/* About & story */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title={<>About {site.name}</>}
            />
            <Reveal className="mt-6 space-y-4 leading-relaxed text-slate-600" delay={80}>
              <p>
                {site.name} began in {site.established} with a single car and a simple promise – to treat every
                passenger like family. Word spread quickly among travellers visiting Agra, Mathura and Vrindavan, and
                our small service grew into a full-fledged travel company.
              </p>
              <p>
                Today, we operate a fleet of 60+ sedans, SUVs, tempo travellers and coaches, and plan journeys across
                Uttar Pradesh, Rajasthan, Uttarakhand, Himachal Pradesh and beyond. Yet our promise remains the same:{' '}
                <strong className="font-semibold text-royal-900">{site.tagline}</strong>
              </p>
            </Reveal>
            <Reveal className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4" delay={120}>
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-semibold text-royal-800">{s.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal className="relative">
            <img
              src={unsplash(images.mapPlanning, 900, 1000)}
              alt="Planning a travel route on a map"
              loading="lazy"
              className="aspect-[9/10] w-full rounded-[2rem] object-cover shadow-lift"
            />
            <div className="absolute -bottom-6 left-4 right-4 rounded-3xl bg-white p-5 shadow-lift sm:-left-8 sm:right-auto sm:max-w-xs">
              <p className="font-display text-lg text-royal-950">“Every journey we plan carries our name – so we make sure it’s right.”</p>
              <p className="mt-2 text-sm text-slate-500">— Founder, {site.name}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeading eyebrow="Purpose" title="Our mission & vision" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[2rem] bg-royal-900 p-8 text-white shadow-lift sm:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-400 text-royal-950">
                  <Target className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-3xl font-semibold !text-white">Our Mission</h3>
                <p className="mt-4 leading-relaxed text-white/80">
                  To make travel across India safe, comfortable and stress-free for everyone – by combining dependable
                  vehicles, experienced drivers and genuinely caring service at fair, transparent prices.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-[2rem] border border-royal-100 bg-white p-8 shadow-card sm:p-10">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-royal-800 text-gold-300">
                  <Eye className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-3xl font-semibold">Our Vision</h3>
                <p className="mt-4 leading-relaxed text-slate-600">
                  To be North India’s most trusted name in road travel and tourism – the first call families, pilgrims
                  and businesses make whenever they plan a journey, and the company they recommend to everyone they know.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 grid grid-cols-2 gap-4 lg:order-1">
            <img src={unsplash(images.friendsSunset, 600, 760)} alt="Group of travellers enjoying a sunset" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-card" />
            <img src={unsplash(images.van, 600, 760)} alt="Comfortable tour van" loading="lazy" className="mt-10 aspect-[4/5] w-full rounded-3xl object-cover shadow-card" />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Our commitment"
              title="What we promise every customer"
              text="Our reputation has been built one happy traveller at a time. These are the standards we hold ourselves to on every single trip."
            />
            <Reveal as="ul" className="mt-8 space-y-4" delay={100}>
              {commitments.map((c) => (
                <li key={c} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
                  <span className="text-slate-700">{c}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section relative overflow-hidden bg-royal-950">
        <img src={unsplash(images.mountainsClouds, 1800, 900)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="container-x relative">
          <SectionHeading
            light
            eyebrow="Our philosophy"
            title="The way we travel"
            text="Four simple principles guide how we plan routes, choose drivers and look after our guests."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="h-full rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm">
                  <p.icon className="h-8 w-8 text-gold-400" />
                  <h3 className="mt-5 text-xl font-semibold !text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why trust us"
            title="Reasons customers choose us again and again"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((f, i) => (
              <Reveal key={f.title} delay={i * 60}>
                <div className="flex h-full gap-4 rounded-3xl border border-slate-100 bg-sand/60 p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-800 text-gold-300">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold text-royal-900">
            <span className="flex items-center gap-2"><HeartHandshake className="h-5 w-5 text-gold-500" /> Family-run since {site.established}</span>
            <span className="flex items-center gap-2"><Compass className="h-5 w-5 text-gold-500" /> Registered tour operator</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-gold-500" /> All-India tourist permits</span>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Let’s plan a journey you’ll remember"
        text="Share your travel dates and destination – we will suggest the best vehicle, route and itinerary for you."
      />
    </>
  )
}
