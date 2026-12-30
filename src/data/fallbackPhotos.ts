import type { Site } from '../types';
import { ZONE_BY_ID } from './sites';

const CATEGORY_GLYPH: Record<Site['category'], string> = {
  mosque:
    '<path d="M24 38V27c0-6 5-10 8-12 3 2 8 6 8 12v11M18 38h28M32 15v-3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  well_oasis:
    '<path d="M32 39V22m0 0c-4-4-9-4-11-1m11 1c4-4 9-4 11-1m-11-1c-3-6-8-7-10-5m10 5c3-6 8-7 10-5M22 39h20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  sirah_battle:
    '<path d="M16 38l10-15 6 8 5-7 11 14H16z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  ottoman_museum:
    '<path d="M20 38V25c0-6 5.5-10.5 12-12 6.5 1.5 12 6 12 12v13M26 38V28a6 6 0 0 1 12 0v10M16 38h32" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  cafe_culinary:
    '<path d="M20 24h18v9a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7v-9zm18 2h3a3 3 0 0 1 0 6h-3M25 18v3m6-3v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  shopping_souvenir:
    '<path d="M21 24h22l-2 15H23l-2-15zm5 0v-3a6 6 0 0 1 12 0v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
};

const svgCache = new Map<string, string>();

/**
 * Generates a high-craft Hijazi architectural SVG data URI so no card or marker
 * ever renders a broken image while Google Places photos load or if quota is exceeded.
 */
export function getFallbackPhoto(site: Site): string {
  const cached = svgCache.get(site.id);
  if (cached) return cached;

  const zone = ZONE_BY_ID[site.zoneId];
  const accent = zone?.color ?? '#1C5C47';
  const glyph = CATEGORY_GLYPH[site.category];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0D1916"/>
        <stop offset="55%" stop-color="${accent}"/>
        <stop offset="100%" stop-color="#1A2B26"/>
      </linearGradient>
      <pattern id="p" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M12 0L24 12L12 24L0 12Z" fill="none" stroke="rgba(212,175,106,0.14)" stroke-width="0.7"/>
      </pattern>
    </defs>
    <rect width="320" height="200" fill="url(#g)"/>
    <rect width="320" height="200" fill="url(#p)"/>
    <path d="M96 196V96c0-36 42-62 64-72 22 10 64 36 64 72v100" fill="rgba(11,18,16,0.34)" stroke="rgba(212,175,106,0.55)" stroke-width="1.5"/>
    <g transform="translate(128,74)" color="#E8CFA0">${glyph}</g>
    <text x="160" y="156" text-anchor="middle" fill="rgba(247,244,237,0.85)" font-family="monospace" font-size="12" letter-spacing="2">${zone?.code ?? 'Z-01'} · ${site.index}</text>
  </svg>`;

  const uri = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  svgCache.set(site.id, uri);
  return uri;
}
