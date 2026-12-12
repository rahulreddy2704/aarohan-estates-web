// All content for the page lives here so copy can change without touching components.
// EVERYTHING below is illustrative concept content for a fictional brand.
// Keep the `illustrative` labels visible on the page wherever prices, stats or quotes appear.

export const brand = {
  name: 'Aarohan Estates',
  monogram: 'AE',
  tagline: 'Property · Lifestyle · Legacy',
  city: 'Hyderabad',
  conceptNote: 'Concept website by Smanv Info Tech. Brand, listings, prices and quotes are illustrative.',
  agency: { name: 'Smanv Info Tech Private Limited', url: 'https://smanvit.com' },
};

export const contact = {
  // Placeholders: replace with a real client's details before any live use.
  whatsapp: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '910000000000',
  whatsappText: "Hello Aarohan Estates, I'd like to know more about a property.",
  phone: '+91 90000 00000',
  email: 'hello@aarohanestates.example',
  address: ['12, Example Avenue', 'Jubilee Hills, Hyderabad', 'Telangana, India'],
  hours: ['Monday – Saturday', '9:30 AM – 6:30 PM'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jubilee+Hills+Hyderabad',
};

export const nav = [
  { label: 'Collection', href: '#collection' },
  { label: 'Neighbourhoods', href: '#neighbourhoods' },
  { label: 'Process', href: '#process' },
  { label: 'EMI', href: '#emi' },
  { label: 'FAQ', href: '#faq' },
];

export const hero = {
  eyebrow: 'Find a place to call your own',
  title: ['Space to live.', 'Room to grow.'],
  body: 'Thoughtfully selected homes, investment properties and workspaces across Hyderabad, with clear guidance from first visit to keys in hand.',
  primaryCta: { label: 'Explore the collection', href: '#collection' },
  secondaryCta: { label: 'Book a site visit', href: '#enquire' },
};

// Section headings and microcopy. Components read these; nothing is typed into markup.
export const copy = {
  statement: { eyebrow: '001 • Who we are', note: 'Figures are illustrative.' },
  collection: {
    eyebrow: '002 • The collection',
    title: 'Homes worth a closer look',
    emptyTitle: 'No homes match these filters yet.',
    reset: 'Reset filters',
    illustrativePrice: 'Illustrative price',
    whatsapp: 'Enquire on WhatsApp',
    book: 'Book a visit',
    viewAll: 'Showing {n} of {total}',
  },
  services: { eyebrow: '003 • What we do', title: 'Support at every step of the deal' },
  neighbourhoods: { eyebrow: '004 • Neighbourhoods', title: 'Where you could live', seeHomes: 'See homes' },
  process: { eyebrow: '005 • How it works', title: 'Four steps from first call to keys' },
  emi: { eyebrow: '006 • Plan your budget', title: 'Work out the monthly commitment', note: 'Indicative only. Actual EMI depends on your lender.' },
  testimonials: { eyebrow: '007 • Client stories', title: 'What clients say', label: 'Illustrative client stories' },
  faq: { eyebrow: '008 • Questions', title: 'Questions, answered' },
  enquire: {
    eyebrow: '009 • Enquire',
    title: 'Tell us what you are looking for',
    body: 'Share a few details and a member of the team will reply within one working day. Or message us directly on WhatsApp.',
    consent: 'I agree that Aarohan Estates may contact me about this enquiry.',
    success: 'Thank you. We have your details and will be in touch shortly.',
    whatsappOpened: 'WhatsApp has opened with your details. Press send there to start the conversation.',
    error: 'Something went wrong sending your enquiry. Please try WhatsApp or call us instead.',
    sending: 'Sending…',
    submit: 'Send enquiry',
    general: 'General enquiry',
  },
  notFound: { eyebrow: '404', title: 'This page has moved, or never existed.', body: 'Head back to the homepage to browse the collection or plan a visit.', cta: 'Back to homepage' },
  footer: { credit: 'Website by', tagline: 'Concept project. Every listing, price, quote and figure on this site is illustrative.' },
};

export const statement =
  'We help families, professionals and investors find property in Hyderabad with local insight, careful curation and straightforward advice, so every decision feels considered.';

export const stats = [
  { value: 120, suffix: '+', label: 'Homes shortlisted each quarter' },
  { value: 14, suffix: '', label: 'Neighbourhoods covered' },
  { value: 48, suffix: 'h', label: 'Typical response to a site-visit request' },
]; // illustrative

export type PropertyType = 'villa' | 'apartment' | 'commercial';
export type Budget = 'under1' | '1to3' | 'over3';

export interface Listing {
  slug: string;
  name: string;
  type: PropertyType;
  location: string;
  locationKey: string;
  bhk: number | null; // null for commercial
  baths: number | null;
  areaSqft: number;
  priceLabel: string; // display string, e.g. '₹4.8 Cr'
  priceLakh: number; // numeric, for sorting and budget buckets
  budget: Budget;
  tag?: 'Featured' | 'New listing' | 'Ready to move' | 'Commercial';
  status: 'Ready to move' | 'Under construction';
  image: string; // file name in src/assets/images
  gallery: string[]; // extra images for quick-view
  highlights: string[];
}

export const listings: Listing[] = [
  { slug: 'olive-residence', name: 'The Olive Residence', type: 'villa', location: 'Jubilee Hills', locationKey: 'jubilee-hills', bhk: 4, baths: 5, areaSqft: 4200, priceLabel: '₹4.8 Cr', priceLakh: 480, budget: 'over3', tag: 'Featured', status: 'Ready to move', image: 'olive-residence.jpg', gallery: ['about-interior.jpg', 'gallery-kitchen.jpg'], highlights: ['Private garden', 'Home office', 'Two covered parking'] },
  { slug: 'skyline-residences', name: 'Skyline Residences', type: 'apartment', location: 'Kokapet', locationKey: 'kokapet', bhk: 3, baths: 3, areaSqft: 2150, priceLabel: '₹1.65 Cr', priceLakh: 165, budget: '1to3', tag: 'New listing', status: 'Under construction', image: 'skyline-residences.jpg', gallery: ['the-terrace.jpg'], highlights: ['High-floor views', 'Clubhouse & pool', 'ORR access'] },
  { slug: 'workhaus', name: 'The Workhaus', type: 'commercial', location: 'Gachibowli', locationKey: 'gachibowli', bhk: null, baths: null, areaSqft: 2800, priceLabel: '₹2.2 Cr', priceLakh: 220, budget: '1to3', tag: 'Commercial', status: 'Ready to move', image: 'workhaus.jpg', gallery: [], highlights: ['Grade A building', 'Plug-and-play fit-out', 'Metro nearby'] },
  { slug: 'banyan-court', name: 'Banyan Court', type: 'villa', location: 'Kokapet', locationKey: 'kokapet', bhk: 4, baths: 4, areaSqft: 3600, priceLabel: '₹3.4 Cr', priceLakh: 340, budget: 'over3', tag: 'New listing', status: 'Under construction', image: 'banyan-court.jpg', gallery: ['gallery-kitchen.jpg'], highlights: ['Gated villa community', 'Double-height living', 'Terrace deck'] },
  { slug: 'lumen-villa', name: 'Lumen Villa', type: 'villa', location: 'Banjara Hills', locationKey: 'banjara-hills', bhk: 5, baths: 6, areaSqft: 6100, priceLabel: '₹9.5 Cr', priceLakh: 950, budget: 'over3', tag: 'Featured', status: 'Ready to move', image: 'lumen-villa.jpg', gallery: ['about-interior.jpg'], highlights: ['Private pool', 'Home theatre', 'Staff quarters'] },
  { slug: 'aster-heights', name: 'Aster Heights', type: 'apartment', location: 'Kondapur', locationKey: 'kondapur', bhk: 2, baths: 2, areaSqft: 1280, priceLabel: '₹92 L', priceLakh: 92, budget: 'under1', status: 'Ready to move', tag: 'Ready to move', image: 'aster-heights.jpg', gallery: [], highlights: ['Close to IT corridor', 'East-facing', 'Covered parking'] },
  { slug: 'the-terrace', name: 'The Terrace', type: 'apartment', location: 'Financial District', locationKey: 'financial-district', bhk: 3, baths: 3, areaSqft: 1950, priceLabel: '₹1.9 Cr', priceLakh: 190, budget: '1to3', status: 'Under construction', image: 'the-terrace.jpg', gallery: ['gallery-kitchen.jpg'], highlights: ['Private sky terrace', 'Walk to offices', 'Smart-home ready'] },
  { slug: 'meridian-one', name: 'Meridian One', type: 'commercial', location: 'Financial District', locationKey: 'financial-district', bhk: null, baths: null, areaSqft: 5400, priceLabel: '₹4.1 Cr', priceLakh: 410, budget: 'over3', tag: 'Commercial', status: 'Ready to move', image: 'meridian-one.jpg', gallery: [], highlights: ['Full-floor office', 'Leased-asset option', 'Power backup'] },
  { slug: 'courtyard-house', name: 'Courtyard House', type: 'villa', location: 'Tellapur', locationKey: 'tellapur', bhk: 3, baths: 3, areaSqft: 2600, priceLabel: '₹1.45 Cr', priceLakh: 145, budget: '1to3', status: 'Ready to move', tag: 'Ready to move', image: 'courtyard-house.jpg', gallery: [], highlights: ['Central courtyard', 'Lake-side community', 'Solar-ready roof'] },
];

export const filters = {
  type: [
    { value: 'all', label: 'All' },
    { value: 'villa', label: 'Villas' },
    { value: 'apartment', label: 'Apartments' },
    { value: 'commercial', label: 'Commercial' },
  ],
  budget: [
    { value: 'all', label: 'Any budget' },
    { value: 'under1', label: 'Under ₹1 Cr' },
    { value: '1to3', label: '₹1 – 3 Cr' },
    { value: 'over3', label: 'Above ₹3 Cr' },
  ],
};

export const services = [
  { title: 'Buy', body: 'A shortlist built around how you live, not just a budget.', size: 'lg' },
  { title: 'Sell', body: 'Pricing guidance, presentation and qualified buyers.', size: 'sm' },
  { title: 'Lease', body: 'Homes and offices with clear terms and quick turnarounds.', size: 'sm' },
  { title: 'Invest', body: 'Rental-yield and growth corridors, explained plainly.', size: 'sm' },
  { title: 'NRI desk', body: 'Video walkthroughs, documentation support and one point of contact across time zones.', size: 'lg' },
];

export const neighbourhoods = [
  { name: 'Jubilee Hills', key: 'jubilee-hills', vibe: 'Established · Green · Prestigious', note: 'Quiet tree-lined roads close to the city’s best restaurants and clubs.', image: 'nbhd-jubilee-hills.jpg' },
  { name: 'Kokapet', key: 'kokapet', vibe: 'New homes · Growth', note: 'Fast-growing corridor with gated communities and quick ORR access.', image: 'nbhd-kokapet.jpg' },
  { name: 'Gachibowli', key: 'gachibowli', vibe: 'Work · Connectivity', note: 'At the heart of the IT corridor, with schools and hospitals nearby.', image: 'nbhd-gachibowli.jpg' },
  { name: 'Banjara Hills', key: 'banjara-hills', vibe: 'Central · Lifestyle', note: 'Hillside homes minutes from the city’s cultural and retail centres.', image: 'nbhd-banjara-hills.jpg' },
  { name: 'Financial District', key: 'financial-district', vibe: 'High-rise · Walk to work', note: 'Modern towers alongside the city’s largest office campuses.', image: 'nbhd-financial-district.jpg' },
];

export const process = [
  { step: '01', title: 'Discovery call', body: 'We understand your budget, timeline and how you want to live or invest.' },
  { step: '02', title: 'Curated shortlist & visits', body: 'A focused shortlist and accompanied site visits, scheduled around you.' },
  { step: '03', title: 'Legal & documentation check', body: 'Title, approvals and RERA registration reviewed with your legal advisor before you commit.' },
  { step: '04', title: 'Keys & beyond', body: 'Loan coordination, registration and handover, plus support after you move in.' },
];

export const emiDefaults = { amountLakh: 120, ratePct: 8.5, years: 20, minLakh: 20, maxLakh: 1000, minRate: 6, maxRate: 14, minYears: 5, maxYears: 30 };

export const testimonials = [
  { quote: 'They showed us six homes, not sixty. We knew which one was right by the third visit.', name: 'Illustrative client', role: 'Family home buyer, Kokapet' },
  { quote: 'As an NRI buyer I needed one person who answered on time. That is exactly what we got.', name: 'Illustrative client', role: 'NRI investor, Financial District' },
  { quote: 'Clear advice on the office space, clear paperwork, no surprises at registration.', name: 'Illustrative client', role: 'Founder, Gachibowli' },
]; // illustrative, not real reviews

export const faqs = [
  { q: 'Do you charge buyers a fee?', a: 'Fee structures vary by property and service. In a live deployment, the agency would state its brokerage terms here.' },
  { q: 'Can I visit properties on weekends?', a: 'Yes. Site visits can be scheduled Monday to Saturday, with Sunday visits on request.' },
  { q: 'Do you help with home loans?', a: 'We coordinate with partner banks and housing-finance companies so you can compare offers. Loan approval is always at the lender’s discretion.' },
  { q: 'How do you verify a property?', a: 'We review title documents, approvals and RERA registration where applicable, and recommend an independent legal check before you commit.' },
  { q: 'I live outside India. Can you still help?', a: 'Yes. Our NRI desk offers video walkthroughs, document coordination and a single point of contact.' },
];
