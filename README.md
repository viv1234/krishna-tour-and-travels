# Krishna Tour and Travels – Website

A 5-page informational website (Home, About Us, Our Services, Destinations, Contact Us) built with
React, TypeScript, Tailwind CSS v4, React Router and Lucide icons.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build
```

## Update business details

Everything company-specific lives in **`src/config/site.ts`**:

| Field | Used for |
| --- | --- |
| `phone`, `phoneRaw` | Displayed number and `tel:` call links |
| `whatsapp` | WhatsApp number (digits with country code, e.g. `919876543210`) for all wa.me links |
| `email` | Email links |
| `address`, `mapQuery` | Address blocks and the Google Maps embed / directions |
| `hours` | Business hours on the Contact page and footer |
| `logoUrl`, `logoUrlLarge` | Header logo (`/logo-header.webp`) and footer logo (`/logo.webp`) in `/public`. Favicons are `favicon.ico`, `favicon-32.png`, `icon-192.png`, `icon-512.png` and `apple-touch-icon.png` |
| `social` | Facebook / Instagram / YouTube links |

Content is kept in `src/data/`:

- `services.ts` – the 10 service cards
- `destinations.ts` – the 10 destinations (description, attractions, best time, image)
- `content.ts` – “Why choose us”, fleet, testimonials and stats
- `images.ts` – Unsplash photo IDs used across the site

## Structure

```
src/
  config/site.ts          business configuration
  components/             Header, Footer, Logo, FloatingContact (WhatsApp/call),
                          CTASection, ServiceCard, DestinationCard, PageHero,
                          SectionHeading, Reveal (scroll animation), Layout
  pages/                  Home, About, Services, Destinations, Contact, NotFound
  hooks/usePageMeta.ts    per-page SEO title + meta description
```

The contact form validates name, Indian mobile number, requirement and message, then opens WhatsApp
with the enquiry pre-filled and shows a confirmation message.

## Deploying

It is a static single-page app, so every path must fall back to `index.html` for direct links such
as `/contact` to work.

- **Cloudflare** (Workers / `npx wrangler deploy`): `wrangler.jsonc` serves `dist/` with
  `not_found_handling: "single-page-application"`. Build command `npm run build`.
- **Vercel**: `vercel.json` rewrites all paths to `index.html`.
- **Other hosts**: configure an equivalent fallback to `index.html`.

## Image credits

- General photography: [Unsplash](https://unsplash.com) (Unsplash License), loaded from the Unsplash CDN.
- Destination photos in `public/images/destinations/` are from Wikimedia Commons under CC BY-SA licences;
  credits are shown beneath each photo on the Destinations page. Replace them with the company’s own
  photos when available.

Sample phone number, email, address, testimonials and statistics are placeholders – replace them
with real details before going live.
