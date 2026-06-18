# Kintsugi Studio — Mended by Design. Built to Last.

A design studio website built with Next.js 14, grounded in the Japanese philosophy of Kintsugi — turning flaws into features, fragments into wholeness.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom design tokens
- **Animation:** Framer Motion + CSS animations
- **Fonts:** Fraunces (display) + Space Grotesk (body), self-hosted via `next/font`
- **Deployment:** Vercel (zero-config)

## Features

- Editorial Swiss typography meets quiet brutalism aesthetic
- Animated gold-crack (kintsugi seam) SVG motifs throughout
- Asymmetric, gallery-grade editorial layouts
- Working contact form (API route with validation)
- Fully responsive with mobile-first approach
- WCAG 2.1 AA accessible
- Custom 404 page with broken-and-mended motif
- Structured data (JSON-LD), Open Graph, Twitter Cards

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts   # Contact form handler
│   │   ├── subscribe/route.ts  # Newsletter subscription
│   │   └── health/route.ts     # Health check endpoint
│   ├── philosophy/page.tsx
│   ├── studio/page.tsx
│   ├── process/page.tsx
│   ├── journal/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── work/[slug]/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── Logo.tsx
│   ├── GoldSeam.tsx
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── MagneticButton.tsx
│   ├── ScrollReveal.tsx
│   ├── PhilosophyTeaser.tsx
│   ├── FeaturedWork.tsx
│   ├── ManifestoStrip.tsx
│   └── CTASection.tsx
└── lib/
    └── data.ts  # Content data (work, journal, process)
```

## Design Rationale

### Art Direction
Kintsugi Brutalism — editorial Swiss typography meets quiet brutalism meets Japanese craft. The aesthetic is intentionally warm, earthy, and tactile, rejecting the sterile gradients and glassmorphism that dominate AI-generated design.

### Color Palette
- **Bone white** (#F4F1EA) — primary background, warm but neutral
- **Ink black** (#14110E) — text and structural elements
- **Clay terracotta** (#C4623F) — primary accent
- **Gold** (#B8893B) — kintsugi seams, sparing metallic accent
- **Sage stone** (#8A9285) — secondary muted accent

### Typography
- **Fraunces** — variable serif for display headlines (weight variation, expressive)
- **Space Grotesk** — clean grotesque for body text

### Signature Motif
Thin animated gold crack lines (kintsugi seams) that draw themselves on scroll using SVG path animation, connecting sections like veins of gold across broken ceramic.

## Performance Targets

- Lighthouse: 95+ on all metrics
- LCP: < 2.5s
- CLS: 0
- INP: < 200ms

## Environment Variables

See `.env.example` for required variables. The site runs without any secrets.

## Deployment

Deploy to Vercel with zero configuration:

```bash
npx vercel --prod
```

## Build

```bash
npm run build
```

The project builds with zero errors and deploys to Vercel out of the box.