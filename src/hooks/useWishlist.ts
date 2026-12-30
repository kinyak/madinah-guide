import { useCallback, useEffect, useMemo, useState } from 'react';
import { SITE_BY_ID } from '../data/sites';
import { persistWishlistIds, readInitialWishlistIds } from '../lib/storage';
import type { Site } from '../types';

export function useWishlist() {
  const [stopIds, setStopIds] = useState<string[]>(() => readInitialWishlistIds());

  useEffect(() => {
    persistWishlistIds(stopIds);
  }, [stopIds]);

  const stopSet = useMemo(() => new Set(stopIds), [stopIds]);

  const stops: Site[] = useMemo(
    () => stopIds.map((id) => SITE_BY_ID[id]).filter((s): s is Site => Boolean(s)),
    [stopIds]
  );

  const hasStop = useCallback((id: string) => stopSet.has(id), [stopSet]);

  const addStop = useCallback((id: string) => {
    if (!SITE_BY_ID[id]) return;
    setStopIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removeStop = useCallback((id: string) => {
    setStopIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const toggleStop = useCallback((id: string) => {
    if (!SITE_BY_ID[id]) return;
    setStopIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const moveStop = useCallback((fromIndex: number, toIndex: number) => {
    setStopIds((prev) => {
      if (fromIndex < 0 || toIndex < 0 || fromIndex >= prev.length || toIndex >= prev.length) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }, []);

  const replaceStops = useCallback((nextIds: string[]) => {
    const valid = Array.from(new Set(nextIds.filter((id) => Boolean(SITE_BY_ID[id]))));
    setStopIds(valid);
  }, []);

  const clearWishlist = useCallback(() => {
    setStopIds([]);
  }, []);

  const getShareUrl = useCallback(() => {
    if (typeof window === 'undefined') return '';
    const base = `${window.location.origin}${window.location.pathname}`;
    return stopIds.length > 0 ? `${base}#route=${stopIds.join(',')}` : base;
  }, [stopIds]);

  return {
    stopIds,
    stops,
    hasStop,
    addStop,
    removeStop,
    toggleStop,
    moveStop,
    replaceStops,
    clearWishlist,
    getShareUrl,
  };
}
