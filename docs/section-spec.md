# Section spec — Aarohan Estates

Build order top to bottom. One component per row in `src/components/`. Content comes from `src/data/site.ts`.

| # | Component | What it must do |
|---|-----------|-----------------|
| — | `Nav.astro` | Floating glass pill, centred, fixed. Monogram · links · "Book a site visit" button. Shrinks slightly after 80px scroll. Mobile: pill with Menu button that opens a full-screen ivory overlay with large serif links; Esc and link-click close it; focus is trapped while open. |
| 000 | `Hero.astro` | Full-viewport hero image (`hero-residence.jpg`) with slow scale-in (1.08 → 1) and a dark gradient for legibility. Headline lines reveal upward on load. Below it a **search pill**: Type · Location · Budget selects + "Search" button that applies filters in the Collection and scrolls there. Small "Concept project" badge bottom-left. |
| 001 | `Statement.astro` | Eyebrow `001 • Who we are`. Large serif statement with word-by-word scroll reveal (`data-reveal-words`). Three stat cards with counters, caption "Figures are illustrative". |
| 002 | `Collection.astro` + `ListingCard.astro` + `QuickView.astro` | Eyebrow `002 • The collection`. Filter chips (type, budget) + location select + BHK select, synced with hero search. Grid of 9 cards (3/2/1 columns). Card: image with slow zoom on hover, tag pill, location, name, BHK · baths · sq.ft, price with "illustrative" micro-label, arrow button. Animated filtering (fade/scale, no layout jump). Empty state with "Reset filters". Clicking a card opens **QuickView**: dialog with image carousel (main image + gallery), specs, highlights, status, WhatsApp enquiry pre-filled with property name, and "Book a visit" that scrolls to the form with the property preselected. Use `<dialog>`; Esc closes; scroll locked. |
| 003 | `Services.astro` | Eyebrow `003 • What we do`. Bento grid: two large + three small cards (from `services`). Subtle hover lift. |
| 004 | `Neighbourhoods.astro` | Eyebrow `004 • Neighbourhoods`. Horizontal-scroll strip pinned with GSAP on desktop (native horizontal scroll with snap on mobile). Each card: image, name, vibe line, note, "See homes" → filters Collection by that location. |
| 005 | `Process.astro` | Eyebrow `005 • How it works`. Four numbered steps; a brass line that draws as you scroll. |
| 006 | `EmiCalculator.astro` | Eyebrow `006 • Plan your budget`. Sliders + number inputs for loan amount (₹ lakh), interest %, tenure (years). Live monthly EMI, total interest, total payable, and a simple principal-vs-interest bar. Formula: EMI = P·r·(1+r)^n / ((1+r)^n − 1), r = annual%/12/100, n = years·12. Format in Indian numbering (₹1,23,456). Note: "Indicative only. Actual EMI depends on your lender." |
| 007 | `Testimonials.astro` | Eyebrow `007 • Client stories`. Large serif quote carousel (auto-advance paused on hover/focus, prev/next buttons). Label clearly "Illustrative client stories". |
| 008 | `Faq.astro` | Eyebrow `008 • Questions`. Numbered accordion using `<details>`, smooth height animation, one open at a time. |
| 009 | `Enquiry.astro` | Eyebrow `009 • Enquire`. Split panel over `cta-dusk.jpg`: left copy + WhatsApp + call + map link; right form (name, phone with +91, email, interest select prefilled from QuickView, preferred visit date, message, consent checkbox). Client-side validation with inline errors. Submits via `fetch` to `PUBLIC_FORM_ENDPOINT` if set; if not set, opens WhatsApp with the form contents. Success and error states. |
| — | `Footer.astro` | Large serif "Aarohan Estates" wordmark, nav links, contact, concept note, "Website by Smanv Info Tech" link, © year. |

## Global quality bar
- Mobile first; test at 360, 390, 768, 1024, 1280, 1440 wide
- No text under 12px; body 16px+; AA contrast (use `brass-dark` for brass text on ivory)
- Every image via `astro:assets` `<Image>` with width/height, `alt`, lazy below the fold, hero `loading="eager"` + `fetchpriority="high"`
- Keyboard-usable everything; visible focus; `aria-*` on dialog, accordion, carousel, menu
- Motion: meaningful, smooth, never blocks reading; all off under reduced motion
- Lighthouse mobile ≥ 90 in all four categories
