import { images, unsplash } from './images'

export interface Destination {
  slug: string
  name: string
  region: string
  tagline: string
  description: string
  attractions: string[]
  image: string
  bestTime: string
  /** Credit line for photos that require attribution */
  credit?: string
}

export const destinations: Destination[] = [
  {
    slug: 'agra',
    name: 'Agra',
    region: 'Uttar Pradesh',
    tagline: 'The city of the eternal symbol of love',
    description:
      'Home to the Taj Mahal, Agra blends Mughal grandeur with vibrant bazaars and rich culinary traditions. Watch the marble glow at sunrise and wander through centuries of history.',
    attractions: ['Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Mehtab Bagh'],
    image: unsplash(images.agra, 1200, 900),
    bestTime: 'Oct – Mar',
  },
  {
    slug: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan',
    tagline: 'The Pink City of royal palaces',
    description:
      'Majestic forts, ornate palaces and colourful markets make Jaipur the jewel of Rajasthan. Experience royal heritage, handicrafts and legendary Rajasthani hospitality.',
    attractions: ['Hawa Mahal', 'Amber Fort', 'City Palace', 'Jantar Mantar'],
    image: unsplash(images.jaipur, 1200, 900),
    bestTime: 'Oct – Mar',
  },
  {
    slug: 'delhi',
    name: 'Delhi',
    region: 'National Capital',
    tagline: 'Where ancient history meets modern India',
    description:
      'India’s capital is a fascinating mix of Mughal monuments, colonial avenues and buzzing street-food lanes. Perfect for heritage walks, shopping and food trails.',
    attractions: ['India Gate', 'Qutub Minar', 'Red Fort', 'Akshardham'],
    image: unsplash(images.delhi, 1200, 900),
    bestTime: 'Oct – Mar',
  },
  {
    slug: 'lucknow',
    name: 'Lucknow',
    region: 'Uttar Pradesh',
    tagline: 'The city of Nawabs and Tehzeeb',
    description:
      'Graceful Awadhi architecture, world-famous kebabs and exquisite chikankari craft. Lucknow welcomes every traveller with its signature warmth and old-world charm.',
    attractions: ['Bara Imambara', 'Rumi Darwaza', 'Hazratganj', 'Ambedkar Park'],
    image: '/images/destinations/lucknow.jpg',
    bestTime: 'Oct – Mar',
    credit: 'Rumi Darwaza – Wikimedia Commons (CC BY-SA)',
  },
  {
    slug: 'varanasi',
    name: 'Varanasi',
    region: 'Uttar Pradesh',
    tagline: 'The spiritual heart of India',
    description:
      'One of the world’s oldest living cities, Varanasi enchants with its ghats, temple bells and the mesmerising Ganga Aarti. A soulful journey you will never forget.',
    attractions: ['Kashi Vishwanath', 'Dashashwamedh Ghat', 'Ganga Aarti', 'Sarnath'],
    image: '/images/destinations/varanasi.jpg',
    bestTime: 'Oct – Mar',
    credit: 'Dashashwamedh Ghat – Andres Larin, Wikimedia Commons (CC BY-SA)',
  },
  {
    slug: 'ayodhya',
    name: 'Ayodhya',
    region: 'Uttar Pradesh',
    tagline: 'The sacred birthplace of Lord Ram',
    description:
      'Ayodhya on the banks of the Sarayu is one of the holiest cities in India. Visit the grand Shri Ram Janmabhoomi Mandir and experience the glowing riverside ghats.',
    attractions: ['Ram Janmabhoomi Mandir', 'Hanuman Garhi', 'Ram ki Paidi', 'Kanak Bhawan'],
    image: '/images/destinations/ayodhya.jpg',
    bestTime: 'Oct – Apr',
    credit: 'Sarayu riverfront, Ayodhya – Wikimedia Commons (CC BY-SA)',
  },
  {
    slug: 'mathura-vrindavan',
    name: 'Mathura & Vrindavan',
    region: 'Uttar Pradesh',
    tagline: 'The divine land of Lord Krishna',
    description:
      'Immerse yourself in devotion in the land where Lord Krishna was born and spent his childhood. Temples, bhajans and festive colours fill every corner.',
    attractions: ['Krishna Janmabhoomi', 'Banke Bihari Temple', 'Prem Mandir', 'ISKCON Vrindavan'],
    image: '/images/destinations/mathura-vrindavan.jpg',
    bestTime: 'Oct – Mar, Holi & Janmashtami',
    credit: 'Prem Mandir, Vrindavan – Wikimedia Commons (CC BY-SA)',
  },
  {
    slug: 'haridwar-rishikesh',
    name: 'Haridwar & Rishikesh',
    region: 'Uttarakhand',
    tagline: 'Gateway to the Himalayas and the Ganga',
    description:
      'Take a holy dip at Har Ki Pauri, witness the evening aarti, then head to Rishikesh for yoga, river rafting and the iconic suspension bridges over the Ganga.',
    attractions: ['Har Ki Pauri', 'Lakshman Jhula', 'Triveni Ghat', 'River Rafting'],
    image: '/images/destinations/haridwar-rishikesh.jpg',
    bestTime: 'Sep – Jun',
    credit: 'Lakshman Jhula – Kaustubh Nayyar, Wikimedia Commons (CC BY-SA)',
  },
  {
    slug: 'nainital',
    name: 'Nainital',
    region: 'Uttarakhand',
    tagline: 'The lake district of India',
    description:
      'Set around an emerald lake in the Kumaon hills, Nainital is perfect for boating, cool mountain air, colonial charm and sweeping Himalayan views.',
    attractions: ['Naini Lake', 'Snow View Point', 'Mall Road', 'Naina Devi Temple'],
    image: '/images/destinations/nainital.jpg',
    bestTime: 'Mar – Jun, Oct – Dec',
    credit: 'Naini Lake – Wikimedia Commons (CC BY-SA)',
  },
  {
    slug: 'manali',
    name: 'Manali',
    region: 'Himachal Pradesh',
    tagline: 'Snow peaks, pine forests and adventure',
    description:
      'A favourite for honeymooners and adventure-lovers alike, Manali offers snowy passes, apple orchards, river valleys and charming mountain cafés.',
    attractions: ['Solang Valley', 'Atal Tunnel', 'Hadimba Temple', 'Old Manali'],
    image: unsplash(images.manali, 1200, 900),
    bestTime: 'Oct – Jun',
  },
]
