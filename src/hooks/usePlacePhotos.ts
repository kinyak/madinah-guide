import { useCallback, useEffect, useRef, useState } from 'react';
import { getFallbackPhoto } from '../data/fallbackPhotos';
import { SITES } from '../data/sites';
import { fetchSitePhotoFromPlaces, readPhotoCache } from '../lib/placePhotos';
import type { Site } from '../types';

/**
 * Provides immediate architectural SVG fallback photos and progressively resolves
 * real high-resolution photos via Google Places API (New) with localStorage caching.
 */
export function usePlacePhotos(mapsReady: boolean) {
  const [photos, setPhotos] = useState<Record<string, string>>(() => {
    const cached = readPhotoCache();
    const initial: Record<string, string> = {};
    for (const site of SITES) {
      initial[site.id] = cached[site.id] || getFallbackPhoto(site);
    }
    return initial;
  });

  const resolvedSetRef = useRef<Set<string>>(new Set(Object.keys(readPhotoCache())));
  const inFlightRef = useRef<Set<string>>(new Set());

  const resolveSingle = useCallback(async (site: Site) => {
    if (resolvedSetRef.current.has(site.id) || inFlightRef.current.has(site.id)) return;
    inFlightRef.current.add(site.id);
    const url = await fetchSitePhotoFromPlaces(site);
    inFlightRef.current.delete(site.id);
    if (url) {
      resolvedSetRef.current.add(site.id);
      setPhotos((prev) => ({ ...prev, [site.id]: url }));
    }
  }, []);

  // Progressive background resolution with concurrency limit = 3
  useEffect(() => {
    if (!mapsReady) return;
    let cancelled = false;

    const pending = SITES.filter((site) => !resolvedSetRef.current.has(site.id));
    if (pending.length === 0) return;

    let cursor = 0;
    const workers = Array.from({ length: 3 }, async () => {
      while (!cancelled && cursor < pending.length) {
        const site = pending[cursor];
        cursor += 1;
        await resolveSingle(site);
      }
    });

    void Promise.all(workers);
    return () => {
      cancelled = true;
    };
  }, [mapsReady, resolveSingle]);

  const prioritizePhoto = useCallback(
    (site: Site) => {
      if (!mapsReady) return;
      void resolveSingle(site);
    },
    [mapsReady, resolveSingle]
  );

  return { photos, prioritizePhoto };
}
