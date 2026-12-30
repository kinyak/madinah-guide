import { useCallback, useState } from 'react';
import type { LatLngLiteral } from '../types';

export type GeoStatus = 'idle' | 'loading' | 'active' | 'denied' | 'unavailable';

export function useGeolocation() {
  const [coords, setCoords] = useState<LatLngLiteral | null>(null);
  const [status, setStatus] = useState<GeoStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const locateMe = useCallback((): Promise<LatLngLiteral | null> => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatus('unavailable');
      setError('Peramban tidak mendukung layanan lokasi GPS.');
      return Promise.resolve(null);
    }

    setStatus('loading');
    setError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setCoords(next);
          setStatus('active');
          setError(null);
          resolve(next);
        },
        (err) => {
          if (err.code === err.PERMISSION_DENIED) {
            setStatus('denied');
            setError('Izin lokasi ditolak. Aktifkan izin lokasi browser untuk memulai dari posisi Anda.');
          } else {
            setStatus('unavailable');
            setError('Lokasi GPS belum dapat ditentukan saat ini.');
          }
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    });
  }, []);

  const clearLocation = useCallback(() => {
    setCoords(null);
    setStatus('idle');
    setError(null);
  }, []);

  return { coords, status, error, locateMe, clearLocation };
}
