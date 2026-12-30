import { SITE_BY_ID } from '../data/sites';

const WISHLIST_STORAGE_KEY = 'madinah_wishlist_v1';

export function readInitialWishlistIds(): string[] {
  // Prefer shareable URL hash (#route=id1,id2,...) when present
  if (typeof window !== 'undefined') {
    const hash = window.location.hash;
    const match = hash.match(/route=([a-z0-9,-]+)/i);
    if (match?.[1]) {
      const parsed = match[1]
        .split(',')
        .map((id) => id.trim())
        .filter((id) => Boolean(SITE_BY_ID[id]));
      if (parsed.length > 0) {
        return Array.from(new Set(parsed));
      }
    }
  }

  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as unknown;
    if (!Array.isArray(arr)) return [];
    return Array.from(new Set(arr.filter((id): id is string => typeof id === 'string' && Boolean(SITE_BY_ID[id]))));
  } catch {
    return [];
  }
}

export function persistWishlistIds(ids: string[]): void {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }

  if (typeof window !== 'undefined') {
    const base = `${window.location.pathname}${window.location.search}`;
    if (ids.length > 0) {
      window.history.replaceState(null, '', `${base}#route=${ids.join(',')}`);
    } else if (window.location.hash.includes('route=')) {
      window.history.replaceState(null, '', base);
    }
  }
}
