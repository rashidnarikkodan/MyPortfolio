# Rashid Narikkodan — Immersive Engineering Portfolio

> **"I build systems, not just interfaces."**

Next.js App Router portfolio crafted in the **MONOLITH / Spatial Editorial** direction—combining a procedural GLSL shader field, GSAP ScrollTrigger choreography, Lenis smooth scrolling, a custom point-and-tail cursor, and a modular interactive portfolio terminal backed by Next.js Route Handlers, Zod, and Resend.

## Stack

- **Framework:** Next.js 16 (App Router, Cache Components)
- **Language:** TypeScript (strict)
- **Graphics & Motion:** WebGL GLSL, GSAP + ScrollTrigger, Motion, Lenis
- **Styling:** Tailwind CSS v4 (`Syne`, `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Backend & Email:** Next.js Route Handlers, Zod v4, Resend
- **Deployment:** Vercel

## Key Features

- **Minimal Header & Edge-Pinned Spatial Navigation:** Clean top-right terminal + `Index` triggers, right-edge vertical progress filament, and full-screen editorial curtain.
- **Interactive Portfolio Terminal (`rashid@portfolio:~$`):** Modular command parser, registry, history, and contextual autocomplete (`home`, `projects`, `washqueue`, `venicara`, `burj-al-khaleej`, `architecture`, `experience`, `skills`, `whoami`, `resume`, `email`, `github`, `linkedin`, `help`, `clear`, `exit`).
- **Dedicated Portrait Slot:** Renders your portrait automatically from `public/images/rashid.jpg` (or `NEXT_PUBLIC_PORTRAIT_URL`), falling back cleanly to a minimal architectural frame.
- **Cinematic Project Showcases & WashQueue Architecture Blueprint:** Interactive previews for **WashQueue**, **Venicara**, and **Burj Al Khaleej**, plus WashQueue's 4-subsystem interactive data-flow and schema explorer.
- **Validated Contact Endpoint (`POST /api/contact`):** Sliding-window rate limiting, honeypot & timing spam protection, Zod schema validation, and Resend delivery to `rashidnarikkodan20@gmail.com`.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `RESEND_API_KEY` — Resend API key for email delivery.
- `CONTACT_TO_EMAIL` — Destination email (`rashidnarikkodan20@gmail.com`).
- `CONTACT_FROM_EMAIL` — Verified sender address for Resend.
- `RATE_LIMIT_SALT` — Secret salt for hashing client IP addresses in rate limiting.
- `NEXT_PUBLIC_SITE_URL` — Canonical site URL for metadata, `sitemap.xml`, and `robots.txt`.
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_PORTRAIT_URL` — Public profile overrides.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```
