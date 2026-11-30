import type { LucideIcon } from 'lucide-react'
import { ShieldCheck, Clock, BadgeIndianRupee, UserCheck, Sparkles, Headphones } from 'lucide-react'
import { images, unsplash } from './images'

export interface Feature {
  icon: LucideIcon
  title: string
  text: string
}

export const whyChooseUs: Feature[] = [
  { icon: UserCheck, title: 'Verified, Experienced Drivers', text: 'Police-verified chauffeurs with years of highway and hill-route experience.' },
  { icon: ShieldCheck, title: 'Safe & Well-Maintained Fleet', text: 'Regularly serviced, sanitised vehicles with valid permits and insurance.' },
  { icon: BadgeIndianRupee, title: 'Transparent Pricing', text: 'Clear quotes upfront – tolls, parking and driver allowance explained in advance.' },
  { icon: Clock, title: 'Always On Time', text: 'Punctual pickups for flights, trains and early-morning darshan.' },
  { icon: Sparkles, title: 'Tailor-Made Itineraries', text: 'Every trip is planned around your pace, budget and interests.' },
  { icon: Headphones, title: '24 × 7 Support', text: 'A real person on call throughout your journey – before, during and after.' },
]

export interface Vehicle {
  name: string
  examples: string
  seats: string
  image: string
  ideal: string
}

export const vehicles: Vehicle[] = [
  { name: 'Hatchback & Sedan', examples: 'Swift Dzire, Honda Amaze, Toyota Etios', seats: '4 seats', image: unsplash(images.hatchback, 700, 480), ideal: 'City rides & airport transfers' },
  { name: 'Premium SUV', examples: 'Innova Crysta, Ertiga, XUV700', seats: '6–7 seats', image: unsplash(images.suvSnow, 700, 480), ideal: 'Families & hill stations' },
  { name: 'Tempo Traveller', examples: 'Force Traveller 12, 17 & 20 seater', seats: '12–20 seats', image: unsplash(images.van, 700, 480), ideal: 'Group tours & pilgrimages' },
  { name: 'Luxury Coach', examples: '27, 35 & 45 seater AC coaches', seats: '27–45 seats', image: unsplash(images.coach, 700, 480), ideal: 'Weddings & large groups' },
]

export interface Testimonial {
  name: string
  location: string
  trip: string
  quote: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    name: 'Rahul Sharma',
    location: 'New Delhi',
    trip: 'Golden Triangle family tour',
    quote: 'Our Delhi–Agra–Jaipur trip was flawless. The Innova was spotless and our driver was patient with the kids and knew every good place to eat.',
    rating: 5,
  },
  {
    name: 'Priya Verma',
    location: 'Bengaluru',
    trip: 'Varanasi & Ayodhya pilgrimage',
    quote: 'We travelled with my elderly parents and everything was arranged so thoughtfully – darshan timings, rest stops and hotels. Truly a responsible team.',
    rating: 5,
  },
  {
    name: 'Anil Gupta',
    location: 'Lucknow',
    trip: 'Corporate airport transfers',
    quote: 'We have used Krishna Tour and Travels for our company guests for over two years. Always on time, professional drivers and clear billing.',
    rating: 5,
  },
  {
    name: 'Sneha & Karan',
    location: 'Mumbai',
    trip: 'Manali honeymoon',
    quote: 'Beautiful trip to Manali with a safe, careful driver on the mountain roads. They handled every detail and we could simply enjoy ourselves.',
    rating: 5,
  },
]

export const stats = [
  { value: '12+', label: 'Years of service' },
  { value: '25,000+', label: 'Happy travellers' },
  { value: '60+', label: 'Vehicles in fleet' },
  { value: '150+', label: 'Destinations covered' },
]
