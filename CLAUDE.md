# Aarohan Estates — project memory for Claude Code

## What this is
A concept real estate landing page (fictional brand, Hyderabad) that **Smanv Info Tech** shows prospective clients as portfolio work. It must look and feel like a premium, market-ready agency site. Deployed as a static site on Vercel.

## Stack (already installed and building — do not swap)
- Astro 7 (static output) · Tailwind CSS 4 via `@tailwindcss/vite` · TypeScript
- GSAP 3 + ScrollTrigger and Lenis for motion (`src/scripts/motion.ts`)
- Self-hosted fonts: Fraunces Variable (display) + Manrope Variable (UI) via Fontsource
- Images: `astro:assets` `<Image>` from `src/assets/images/` (sharp)
- Tests: Playwright (`tests/`)
- No backend, database, login or payments. Do not add a framework (React/Vue) unless a component truly needs it; vanilla TS in `<script>` tags is preferred.

## Commands
- `npm install` · `npm run dev` (http://localhost:4321) · `npm run build` · `npm run preview`
- `npm run images` downloads photos listed in `src/data/images.json`
- `npm run test:install` once, then `npm test`

## Where things live
- `src/data/site.ts` — ALL copy, listings, FAQs etc. Never hard-code content in components.
- `src/data/images.json` — image manifest (Unsplash IDs → local file names)
- `src/styles/global.css` — design tokens in `@theme`. Use token classes (`bg-ivory`, `text-ink`, `text-brass-dark`, `rounded-card`, `font-display`); no raw hex in components.
- `src/components/` — one `.astro` component per section (see `docs/section-spec.md`)
- `src/layouts/Base.astro` — head, SEO, global script
- `docs/` — section spec, design benchmark (getsync.si), audit of the original draft
- `reference/original-draft/` — the ChatGPT version. Reference only; never import from it.

## Design direction
Benchmark: https://getsync.si (Framer site). Borrow its craft: floating glass pill nav, numbered eyebrows (`001 • Who we are`), oversized serif statements with word-by-word reveal, big rounded cards, bento grids, generous white space, smooth scroll, restrained motion. Do NOT copy its monochrome palette, 3D object, copy or assets. Palette here is warm: ivory, stone, ink, brass.

## Rules
1. **Honesty:** brand, listings, prices, stats and testimonials are illustrative. Keep visible labels ("Illustrative price", "Figures are illustrative", "Illustrative client stories", concept badge in hero and footer). Never invent RERA numbers, awards, press logos, or real developer names.
2. **Accessibility:** WCAG 2.1 AA. No text < 12px. Brass text on ivory uses `text-brass-dark`. Keyboard access and focus states everywhere. Respect `prefers-reduced-motion`.
3. **Performance:** Lighthouse mobile ≥ 90 on all four. Hero image eager + `fetchpriority="high"`, everything else lazy. No layout shift. Ship minimal JS.
4. **Images:** each photo used once on the page (QuickView galleries may reuse). Alt text from `images.json`.
5. **Verify before saying done:** run `npm run build` with zero errors/warnings, run `npm test`, and look at the page at 390px and 1440px.
6. **Git:** small commits per section with clear messages. Never commit `.env`.
