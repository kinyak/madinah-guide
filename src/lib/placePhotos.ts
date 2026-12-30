import type { Site } from '../types';

const PHOTO_CACHE_KEY = 'madinah_place_photos_v1';
const CACHE_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

interface CachedPhotoEntry {
  url: string;
  ts: number;
}

type PhotoCacheStore = Record<string, CachedPhotoEntry>;

export function readPhotoCache(): Record<string, string> {
  try {
    const raw = localStorage.getItem(PHOTO_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as PhotoCacheStore;
    const now = Date.now();
    const valid: Record<string, string> = {};
    for (const [siteId, entry] of Object.entries(parsed)) {
      if (entry?.url && typeof entry.ts === 'number' && now - entry.ts < CACHE_TTL_MS) {
        valid[siteId] = entry.url;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function writePhotoCacheEntry(siteId: string, url: string): void {
  try {
    const raw = localStorage.getItem(PHOTO_CACHE_KEY);
    const parsed: PhotoCacheStore = raw ? (JSON.parse(raw) as PhotoCacheStore) : {};
    parsed[siteId] = { url, ts: Date.now() };
    localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Resolves a real high-resolution photo URL for a Madinah site via Google Places API (New).
 * Falls back cleanly to null if Places API (New) is disabled, denied, or returns no photo.
 */
export async function fetchSitePhotoFromPlaces(site: Site): Promise<string | null> {
  if (typeof window === 'undefined' || !window.google?.maps?.importLibrary) {
    return null;
  }

  try {
    const placesLib = (await window.google.maps.importLibrary('places')) as google.maps.PlacesLibrary;
    const PlaceCtor = placesLib.Place;
    if (!PlaceCtor || typeof PlaceCtor.searchByText !== 'function') {
      return null;
    }

    const queries = site.address
      ? [`${site.nameId}, ${site.address}`, `${site.arabic} المدينة المنورة`]
      : [`${site.arabic} المدينة المنورة`, `${site.nameId} Madinah`];

    for (const textQuery of queries) {
      const result = await PlaceCtor.searchByText({
        textQuery,
        fields: ['id', 'displayName', 'photos'],
        locationBias: {
          center: { lat: site.lat, lng: site.lng },
          radius: 450,
        },
        maxResultCount: 1,
      });

      const place = result.places?.[0];
      const photo = place?.photos?.[0];
      if (photo && typeof photo.getURI === 'function') {
        const uri = photo.getURI({ maxWidth: 640 });
        if (uri) {
          writePhotoCacheEntry(site.id, uri);
          return uri;
        }
      }
    }
  } catch {
    // Graceful fallback handled by caller
  }

  return null;
}
