# VIP Fitness — Rewari

Premium gym website built with Next.js 14 (App Router), Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Structure

- `app/layout.js` — root layout, fonts, SEO metadata, JSON-LD schema
- `app/page.js` — assembles all sections
- `app/globals.css` — Tailwind + glassmorphism/utility classes
- `components/` — Navbar, Hero, Services, Trainers, Transformations, Pricing, Testimonials, ContactMap, Footer, WhatsAppButton

## Customize

- Update phone number / WhatsApp link in `components/WhatsAppButton.jsx` and `components/ContactMap.jsx`
- Replace Unsplash placeholder images with real gym/trainer/member photos in `public/` and update `src` paths
- Update Google Maps embed query in `components/ContactMap.jsx` if address changes
- Edit pricing in `components/Pricing.jsx`
- Wire the contact form in `components/ContactMap.jsx` to a real backend (e.g. Formspree, an API route, or email service)

## Theme

Dark black (#0a0a0a) + red (#e10600) brand palette, gold accents, glassmorphism cards, Anton display font + Inter body font.
