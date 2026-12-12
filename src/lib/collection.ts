// Listing filter logic. Pure so the Playwright tests and the browser share one definition.
import type { Listing } from '../data/site';

export interface Filters {
  type: string; // 'all' | villa | apartment | commercial
  budget: string; // 'all' | under1 | 1to3 | over3
  location: string; // 'all' | locationKey
  bhk: string; // 'all' | '2' | '3' ...
}

export const EMPTY_FILTERS: Filters = { type: 'all', budget: 'all', location: 'all', bhk: 'all' };

export function matches(l: Listing, f: Filters): boolean {
  if (f.type !== 'all' && l.type !== f.type) return false;
  if (f.budget !== 'all' && l.budget !== f.budget) return false;
  if (f.location !== 'all' && l.locationKey !== f.location) return false;
  if (f.bhk !== 'all' && String(l.bhk) !== f.bhk) return false;
  return true;
}

// Shared event bus: Hero search and "See homes" publish, Collection listens.
export const FILTER_EVENT = 'aarohan:filter';
export const INTEREST_EVENT = 'aarohan:interest';

export function publishFilter(partial: Partial<Filters>) {
  window.dispatchEvent(new CustomEvent<Partial<Filters>>(FILTER_EVENT, { detail: partial }));
}

export function publishInterest(name: string) {
  window.dispatchEvent(new CustomEvent<string>(INTEREST_EVENT, { detail: name }));
}
