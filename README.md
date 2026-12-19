# Rashid Narikkodan — Immersive Engineering Portfolio

> **"I build systems, not just interfaces."**

Static Next.js App Router portfolio (`output: "export"`) crafted in the **MONOLITH / Spatial Editorial** direction—combining a procedural GLSL shader field, GSAP ScrollTrigger choreography, Lenis smooth scrolling, a custom point-and-tail cursor, and a modular interactive portfolio terminal with zero runtime server dependencies.

## Stack

- **Framework:** Next.js 16 (App Router, Static Export `out/`)
- **Language:** TypeScript (strict)
- **Graphics & Motion:** WebGL GLSL, GSAP + ScrollTrigger, Motion, Lenis
- **Styling:** Tailwind CSS v4 (`Syne`, `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **SEO & Indexing:** Canonical metadata, dynamic `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `llms.txt`, generated Open Graph cards, and JSON-LD structured data
- **Deployment:** Vercel Static Edge CDN (or any static host)

## Key Features

- **Minimal Header & Edge-Pinned Spatial Navigation:** Clean top-right terminal + `Index` triggers, right-edge vertical progress filament, and full-screen editorial curtain.
- **Interactive Portfolio Terminal (`rashid@portfolio/\n❯`):** Modular command parser, registry, history, and contextual autocomplete (`home`, `projects`, `washqueue`, `venicara`, `bookmyvenue`, `aadhaarlens`, `campfire`, `recipesearcher`, `burj-al-khaleej`, `architecture`, `experience`, `skills`, `whoami`, `resume`, `email`, `github`, `linkedin`, `help`, `clear`, `exit`).
- **Dedicated Portrait Slot:** Renders your portrait automatically from `public/images/rashid.jpg` (or `NEXT_PUBLIC_PORTRAIT_URL`), falling back cleanly to the typography-first hero layout.
- **Cinematic Project Showcases & WashQueue Architecture Blueprint:** Interactive previews and case studies across 7 projects plus WashQueue's 4-subsystem interactive data-flow and schema explorer.
- **Direct Static Contact Channels:** Direct `mailto:`, clipboard copy, phone, GitHub, LinkedIn, LeetCode, and resume PDF download without requiring a backend server.

## Environment Variables (Optional)

Copy `.env.example` to `.env.local` only if you want to override public defaults:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL for metadata, `sitemap.xml`, `robots.txt`, and Open Graph URLs.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` — Optional search console verification meta tokens.
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_LEETCODE_URL`, `NEXT_PUBLIC_PORTRAIT_URL` — Public profile overrides.

## Verification

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```
