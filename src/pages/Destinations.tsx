import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import DestinationCard from '../components/DestinationCard'
import CTASection from '../components/CTASection'
import { usePageMeta } from '../hooks/usePageMeta'
import { destinations } from '../data/destinations'
import { images, unsplash } from '../data/images'

export default function Destinations() {
  usePageMeta(
    'Destinations',
    'Explore Agra, Jaipur, Delhi, Lucknow, Varanasi, Ayodhya, Mathura & Vrindavan, Haridwar & Rishikesh, Nainital and Manali with Krishna Tour and Travels.',
  )

  return (
    <>
      <PageHero
        crumb="Destinations"
        title={<>Stories waiting <span className="italic text-gold-300">to be lived</span></>}
        subtitle="Heritage cities, sacred ghats and Himalayan escapes – discover the places our travellers love most."
        image={unsplash(images.mountainsClouds, 2000, 1000)}
      />

      {/* Quick index */}
      <nav aria-label="Destinations index" className="sticky top-20 z-30 border-b border-slate-100 bg-white/90 backdrop-blur lg:top-24">
        <div className="container-x">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:mx-0 sm:px-0">
            {destinations.map((d) => (
              <li key={d.slug} className="shrink-0">
                <a
                  href={`#${d.slug}`}
                  className="block rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:border-royal-800 hover:bg-royal-800 hover:text-white"
                >
                  {d.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="The travel journal"
            title="Ten journeys across India"
            text="Every destination below can be combined into a custom tour. Tap “Enquire Now” and we’ll plan the route, stays and vehicle for you."
          />
          <div className="mt-16 space-y-20 sm:space-y-28">
            {destinations.map((d, i) => (
              <Reveal key={d.slug}>
                <DestinationCard destination={d} variant="feature" index={i} reverse={i % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Can’t decide where to go?"
        text="Tell us your interests, budget and number of days – we’ll suggest the perfect destination and itinerary."
        image={unsplash(images.himalaya, 1800, 900)}
      />
    </>
  )
}
