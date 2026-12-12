// Select options derived from the listings data, so no copy is hard-coded in components.
import { listings, filters } from '../data/site';

export const locationOptions = [...new Map(listings.map((l) => [l.locationKey, l.location])).entries()]
  .map(([value, label]) => ({ value, label }))
  .sort((a, b) => a.label.localeCompare(b.label));

export const bhkOptions = [...new Set(listings.map((l) => l.bhk).filter((n): n is number => n !== null))]
  .sort((a, b) => a - b)
  .map((n) => ({ value: String(n), label: `${n} BHK` }));

export const typeOptions = filters.type;
export const budgetOptions = filters.budget;
