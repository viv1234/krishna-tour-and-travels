/**
 * Central business configuration.
 * Update these values to change contact details everywhere on the site.
 */
export const site = {
  name: 'Krishna Tour and Travels',
  shortName: 'Krishna Travels',
  tagline: 'Your Journey, Our Responsibility!',
  /** Logo images in /public: a compact one for the header and a larger one for the footer */
  logoUrl: '/logo-header.webp',
  logoUrlLarge: '/logo.webp',
  phone: '+91 98765 43210',
  /** Digits only, with country code, for tel: and wa.me links */
  phoneRaw: '+919876543210',
  whatsapp: '919876543210',
  email: 'info@krishnatourandtravels.com',
  address: {
    line1: 'Shop No. 12, Fatehabad Road',
    line2: 'Near Taj Ganj, Agra',
    region: 'Uttar Pradesh 282001, India',
  },
  /** Text used to place the pin on the embedded Google Map */
  mapQuery: 'Fatehabad Road, Taj Ganj, Agra, Uttar Pradesh 282001',
  hours: [
    { days: 'Monday – Saturday', time: '7:00 AM – 10:00 PM' },
    { days: 'Sunday', time: '8:00 AM – 8:00 PM' },
    { days: 'Airport & emergency trips', time: 'Available 24 × 7' },
  ],
  established: 2012,
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/',
  },
} as const

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.region}`

export const telLink = `tel:${site.phoneRaw}`
export const mailLink = `mailto:${site.email}`

export function whatsappLink(message = `Hello ${site.name}, I would like to enquire about a trip.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`
export const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/contact', label: 'Contact Us' },
] as const
