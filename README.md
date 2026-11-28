# Daval Logistics — Website

A modern, responsive website for **Daval Logistics**, an executive transportation and logistics
business based at Benin Airport, Benin City, Edo State, Nigeria.

Built with **React**, **TypeScript**, **Tailwind CSS**, **React Router**, **Framer Motion** and
**Lucide icons**.

## Routes

| Path       | Description                                                               |
| ---------- | ------------------------------------------------------------------------- |
| `/`        | Homepage — photographic hero, about, services, fleet CTA, enquiry CTA, location |
| `/fleet`   | Vehicle cards with individual exterior and interior photo galleries       |
| `/enquiry` | Enquiry form with WhatsApp and telephone options                          |

## Getting Started

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # production build
npm run lint     # ESLint
npm run typecheck # TypeScript type checking
npm run preview  # preview the production build locally
```

## Project Structure

```
src/
  components/     # Reusable UI (Navbar, Footer, Layout, SectionHeading, etc.)
  sections/       # Homepage sections (Hero, About, Services, …)
  pages/          # Route-level pages (HomePage, FleetPage, EnquiryPage)
  lib/            # Constants, navigation config, enquiry submission service
  App.tsx         # Routes
  main.tsx        # App entry
  index.css       # Tailwind + design tokens
```

## Design System

| Token            | Value     |
| ---------------- | --------- |
| Deep Navy        | `#061D3A` |
| Primary Blue     | `#08428C` |
| Hover Blue       | `#0B56AA` |
| Cool Grey        | `#F1F4F8` |
| Charcoal         | `#202936` |
| Silver Blue      | `#AAB8C8` |

- **Headings:** Manrope
- **Body:** Inter

Configured in `tailwind.config.js` and `src/index.css`.

## Contact & Links

- Telephone / WhatsApp: **+234 803 493 9814**
- WhatsApp link uses the official `https://wa.me/2348034939814` format with prefilled messages.
- Telephone links use the `tel:` format.
- Contact constants live in `src/lib/constants.ts`.

## Enquiry Form

The enquiry form (`src/pages/EnquiryPage.tsx`) validates the visitor's details in the browser,
then opens a prefilled WhatsApp message for **+234 803 493 9814**. Visitors review the message and
press Send in WhatsApp to complete the enquiry. Form data is not submitted to or stored on a
server.

## Fleet Page

The Fleet page presents the Chevrolet Suburban, Lexus and Toyota Prado. Each vehicle has a
separate gallery of local exterior and interior photographs, passenger capacity, and enquiry and
WhatsApp actions. The homepage Fleet section directs visitors to the dedicated page or to request
a vehicle through WhatsApp.

## Google Maps

The Locate Us section embeds a Google Maps search for **Benin Airport, Benin City, Edo State** as
an initial reference. Replace the embed source in `src/sections/LocateUs.tsx` with the verified
business pin once supplied.

## Images & Performance

Original vehicle photographs remain in `public/` for full-size viewing. Responsive WebP variants
are served from `public/optimized/` in vehicle cards and galleries; the homepage hero uses
responsive WebP variants while retaining `Hero image.png` as the original. Keep gallery images
mapped to the correct vehicle folders and preserve the matching generated variants when replacing
or adding photographs.

## Deployment

The project builds with `npm run build` into `dist/`. `vercel.json` rewrites application routes to
the Vite entry point so `/fleet` and `/enquiry` work when opened directly. Page metadata is updated
for the home, fleet and enquiry routes; the About and Services navigation links target sections
on the home page. `public/robots.txt` and `public/sitemap.xml` expose the crawlable routes.

## Notes for Further Development

The codebase is structured for clean continuation in VS Code / Google Antigravity: modular
components, strong TypeScript typing, consistent naming, and no hidden coupling.
