import type { LucideIcon } from 'lucide-react'
import {
  Car, Route, Plane, ArrowRight, Repeat, Users, Briefcase, Landmark, Heart, Bus,
} from 'lucide-react'
import { images, unsplash } from './images'

export interface Service {
  slug: string
  title: string
  short: string
  description: string
  image: string
  icon: LucideIcon
  highlights: string[]
}

export const services: Service[] = [
  {
    slug: 'local-taxi',
    title: 'Local Taxi Services',
    short: 'Hourly and full-day city rides with courteous local drivers.',
    description:
      'Shopping, sightseeing or business meetings across the city – book a clean, air-conditioned cab by the hour or for the full day with a driver who knows every lane.',
    image: unsplash(images.carInterior, 800, 560),
    icon: Car,
    highlights: ['4 hr / 8 hr packages', 'City sightseeing', 'Doorstep pickup'],
  },
  {
    slug: 'outstation-taxi',
    title: 'Outstation Taxi Services',
    short: 'Comfortable long-distance trips to any city across North India.',
    description:
      'Planning a trip beyond the city? Our experienced highway drivers and well-maintained sedans and SUVs make long journeys safe, relaxed and on schedule.',
    image: unsplash(images.suvRoad, 800, 560),
    icon: Route,
    highlights: ['Experienced highway drivers', 'Sedans & SUVs', 'Transparent per-km pricing'],
  },
  {
    slug: 'airport-transfers',
    title: 'Airport Transfers',
    short: 'On-time pickups and drops for every flight, day or night.',
    description:
      'We track your flight, wait at arrivals with a name board and help with luggage – so your journey starts and ends stress-free, 24 hours a day.',
    image: unsplash(images.airplane, 800, 560),
    icon: Plane,
    highlights: ['Flight tracking', '24 × 7 availability', 'Meet & greet'],
  },
  {
    slug: 'one-way-taxi',
    title: 'One-Way Taxi',
    short: 'Pay only for the distance you travel – no return fare.',
    description:
      'Going one way to another city? Our one-way drop service saves you the return charge while giving you the same comfortable, private ride.',
    image: unsplash(images.openRoad, 800, 560),
    icon: ArrowRight,
    highlights: ['No return fare', 'Inter-city drops', 'Fixed quotes'],
  },
  {
    slug: 'round-trip-taxi',
    title: 'Round-Trip Taxi',
    short: 'Keep the car and driver with you for the entire trip.',
    description:
      'For multi-day journeys and weekend getaways, keep a dedicated car and driver with you from start to finish and travel at your own pace.',
    image: unsplash(images.suvSnow, 800, 560),
    icon: Repeat,
    highlights: ['Dedicated driver', 'Flexible itinerary', 'Multi-day trips'],
  },
  {
    slug: 'family-tours',
    title: 'Family Tours',
    short: 'Thoughtfully planned holidays for every generation.',
    description:
      'From grandparents to toddlers, we plan relaxed itineraries, family-friendly hotels and spacious vehicles so everyone enjoys the holiday together.',
    image: unsplash(images.friendsSunset, 800, 560),
    icon: Users,
    highlights: ['Custom itineraries', 'Hotel assistance', 'Spacious vehicles'],
  },
  {
    slug: 'corporate-travel',
    title: 'Corporate Travel',
    short: 'Reliable transport for executives, teams and business guests.',
    description:
      'Monthly cab contracts, guest pickups, conference transport and executive travel – with professional chauffeurs, GST invoicing and dependable punctuality.',
    image: unsplash(images.office, 800, 560),
    icon: Briefcase,
    highlights: ['GST invoices', 'Monthly contracts', 'Executive sedans'],
  },
  {
    slug: 'pilgrimage-tours',
    title: 'Religious & Pilgrimage Tours',
    short: 'Peaceful, well-guided journeys to India’s sacred places.',
    description:
      'Char Dham, Kashi, Ayodhya, Mathura-Vrindavan and more – we handle routes, darshan timings and comfortable stays so you can focus on your yatra.',
    image: unsplash(images.kedarnath, 800, 560),
    icon: Landmark,
    highlights: ['Char Dham yatra', 'Darshan planning', 'Senior-friendly'],
  },
  {
    slug: 'wedding-transport',
    title: 'Wedding & Event Transportation',
    short: 'Elegant cars and coordinated fleets for your special day.',
    description:
      'Decorated cars for the couple, coaches for the baraat and shuttle services for guests – coordinated by one team so every arrival is right on time.',
    image: unsplash(images.wedding, 800, 560),
    icon: Heart,
    highlights: ['Decorated cars', 'Guest shuttles', 'Fleet coordination'],
  },
  {
    slug: 'group-travel',
    title: 'Group Travel',
    short: 'Tempo travellers and coaches for groups of every size.',
    description:
      'School trips, office outings, pilgrim groups and family reunions – travel together in clean, comfortable tempo travellers and luxury coaches.',
    image: unsplash(images.coach, 800, 560),
    icon: Bus,
    highlights: ['12–45 seaters', 'Pushback seats', 'Tour leader on request'],
  },
]
