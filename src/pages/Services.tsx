import { MessageCircle, Route, CarFront, Smile } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import CTASection from '../components/CTASection'
import { usePageMeta } from '../hooks/usePageMeta'
import { services } from '../data/services'
import { images, unsplash } from '../data/images'

const steps = [
  { icon: MessageCircle, title: 'Share your plan', text: 'Call or WhatsApp us with your dates, pickup point and destination.' },
  { icon: Route, title: 'Get a clear quote', text: 'We suggest the best vehicle and route with a transparent, all-inclusive price.' },
  { icon: CarFront, title: 'We pick you up', text: 'Your verified driver arrives on time with a clean, comfortable vehicle.' },
  { icon: Smile, title: 'Enjoy the journey', text: 'Relax – our team stays in touch throughout your trip until you are home.' },
]

export default function Services() {
  usePageMeta(
    'Our Services',
    'Local taxi, outstation cabs, airport transfers, one-way and round-trip taxis, family tours, corporate travel, pilgrimage tours, wedding transport and group travel.',
  )

  return (
    <>
      <PageHero
        crumb="Our Services"
        title={<>Travel services, <span className="italic text-gold-300">done right</span></>}
        subtitle="Ten ways we make travel across India simple – each backed by verified drivers, clean vehicles and honest pricing."
        image={unsplash(images.openRoad, 2000, 1000)}
      />

      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we do"
            title="Choose the service that fits your journey"
            text="Not sure which option is right for you? Send us a WhatsApp message and we will recommend the best fit."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 80}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Booking with us is easy" />
          <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px border-t-2 border-dashed border-royal-100 lg:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="relative text-center">
                <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full bg-royal-800 text-gold-300 ring-8 ring-white">
                  <s.icon className="h-6 w-6" />
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-xs font-bold text-royal-950">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTASection
        title="Need a custom travel plan?"
        text="Multi-city tours, large groups or special requirements – tell us what you need and we will create a plan just for you."
        image={unsplash(images.suvRoad, 1800, 900)}
      />
    </>
  )
}
