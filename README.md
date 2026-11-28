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

## Enquiry Form & Future Automation

The enquiry form (`src/pages/EnquiryPage.tsx`) submits via a clean service in
`src/lib/enquiryService.ts`. The intended future workflow is:

1. Customer completes the form.
2. Frontend validates the data.
3. Enquiry is submitted to a backend endpoint.
4. Enquiry is saved in a database (e.g. Supabase).
5. n8n receives the enquiry.
6. The business owner receives a WhatsApp notification.

To enable real submissions, set an environment variable:

```bash
VITE_ENQUIRY_API_ENDPOINT=https://your-backend-endpoint
```

Set this variable in the local development environment or the Vercel project's environment
settings, then rebuild/redeploy. Vite `VITE_` variables are included in browser code; do not put
secrets in them. During development, the form displays a simulated-development response if no
endpoint is configured. In production, it reports that online submissions are unavailable and
provides a WhatsApp/telephone fallback rather than claiming the enquiry was sent.

## Fleet Page

The Fleet page presents the Chevrolet Suburban, Lexus and Toyota Prado. Each vehicle has a
separate gallery of local exterior and interior photographs, passenger capacity, and enquiry and
WhatsApp actions. The homepage Fleet section directs visitors to the dedicated page or to request
a vehicle through WhatsApp.

## Google Maps

The Locate Us section embeds a Google Maps search for **Benin Airport, Benin City, Edo State** as
an initial reference. Replace the embed source in `src/sections/LocateUs.tsx` with the verified
business pin once supplied.

## Images

Vehicle photographs are served from `public/`; the homepage hero uses the local `Hero image.png`
asset. Keep vehicle galleries mapped to the correct vehicle folders and use public asset paths.

## Deployment

The project builds with `npm run build` into `dist/`. `vercel.json` rewrites application routes to
the Vite entry point so `/fleet` and `/enquiry` work when opened directly. Configure
`VITE_ENQUIRY_API_ENDPOINT` in Vercel before launch if online form submissions should reach a
backend. No environment files or backend credentials are included in the repository.

## Notes for Further Development

The codebase is structured for clean continuation in VS Code / Google Antigravity: modular
components, strong TypeScript typing, consistent naming, and no hidden coupling.
