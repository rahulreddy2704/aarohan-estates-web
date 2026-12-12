# Design benchmark: getsync.si (viewed 12 Dec 2026)

GetSync is a monochrome Framer site for an AI automation agency. We borrow its **craft**, not its look. A real estate brand needs warmth and photography; a grey SaaS palette would feel wrong.

## What it does well (adopt)
| Pattern | On getsync | For Aarohan |
|---|---|---|
| Floating pill navigation | Centered glass pill: logo · Menu · primary CTA, stays on scroll | Same pattern, warm ivory glass, CTA "Book a site visit" |
| Numbered section eyebrows | `001 • WHO WE ARE`, `002 • VALUE` … `010 • FAQS` | `001 • COLLECTION`, `002 • NEIGHBOURHOODS` … |
| Oversized statement text | Large sans paragraph revealed word-by-word on scroll | Mission line revealed word-by-word |
| Stats with big numerals | 85% / 100+ / 99.4% with scrolling marquee behind | Counters labelled "illustrative" |
| Large rounded cards | ~32px radius, soft shadows, generous padding | Listing and value cards |
| Bento capability grid | Mixed-size cards with mini UI illustrations | Bento for services (buy, sell, lease, invest) |
| Process roadmap | 4 numbered steps, alternating layout | Visit → Shortlist → Legal check → Keys |
| Logo/partner marquee | Infinite horizontal loop | Developer/bank partner marquee (fictional names) |
| Pricing / FAQ / CTA endings | Two pricing cards, numbered accordion FAQ, repeated CTA | EMI calculator, accordion FAQ, enquiry form |
| Restraint | One accent, lots of white space, no clutter | One brass accent on ivory/ink |

## What not to copy
- Their 3D hero object, copy, names, logos or illustrations
- Monochrome palette
- "Made in Framer" style badges

## Aarohan design tokens (draft)
- Colours: ink `#1B1A17`, ivory `#F7F4EE`, stone `#E9E3D8`, brass `#B08D57`, muted `#6F685C`
- Type: display serif (Fraunces or Cormorant Garamond) for headlines; Inter Tight / Manrope for UI
- Scale: 14/16/20/28/40/64/96; labels never below 12px
- Radius: 12 (inputs) / 24 (cards) / 999 (pills)
- Motion: 600ms ease-out-expo reveals, 40ms stagger, all off under reduced motion
