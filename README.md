# Sales Coach for Startups

Marketing site for **Sales Coach for Startups** by Glenn Donovan.

Built on Next.js 16 (App Router) + React 19 + Tailwind v4. Design system transplanted from XScribe AI with SCFS-specific tuning (heavier body weight, calmer CTA color).

## Stage 1 — Foundation

This is the scaffolding. You should see a dark page with the animated flame, the tagline in your voice, and a visible "Stage 1" note. Nav links 404 on purpose — pages get built in subsequent stages.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS v4
- **Fonts**: Outfit (headings) + DM Sans (body), via `next/font/google`
- **Domain**: salescoachforstartups.com
- **Booking**: Microsoft Bookings (URL in `data/content.ts`)
- **Payments**: Stripe (working session, wired in Stage 5)

## Project structure

```
app/
  layout.tsx          Root layout, fonts, metadata
  globals.css         Design system (transplanted + SCFS overrides)
  page.tsx            Homepage
  icon.png            Favicon (flame)
  [other routes]      Added in Stages 2–4
components/
  Nav.tsx             Sticky nav with flame + links + CTA
  Footer.tsx          Footer with links + XScribe link
data/
  content.ts          ★ Single source of truth for site content
lib/
  images.ts           Flame + logo as base64 data URIs
public/               Static assets
```

The single most important file for content edits is `data/content.ts` — site name, tagline, booking URL, the five phases, the three pillars, and engagement tier descriptions all live there. Change once, propagates everywhere.

## Build stages

- ✅ **Stage 1** — Foundation (scaffolding, design system, nav, footer, placeholder home)
- ⏳ **Stage 2** — Full homepage
- ⏳ **Stage 3** — /method, /power-positioning, /work-with-me
- ⏳ **Stage 4** — /about, /contact, /insights, /financial-services
- ⏳ **Stage 5** — Stripe checkout for working session, sitemap, OG image, polish

## Deployment

Will deploy to Vercel from `main` branch. Domain swap and DNS pointing happen at the end.
