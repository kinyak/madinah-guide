declare global {
  interface Window {
    gm_authFailure?: () => void;
    google?: typeof google;
  }
}

export interface GoogleMapsConfig {
  apiKey: string;
  mapId: string;
}

export function getGoogleMapsConfig(): GoogleMapsConfig {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
  const mapId = (import.meta.env.VITE_GOOGLE_MAPS_MAP_ID ?? 'DEMO_MAP_ID').trim() || 'DEMO_MAP_ID';
  return { apiKey, mapId };
}

let loaderPromise: Promise<typeof google.maps> | null = null;
const authFailureListeners = new Set<() => void>();

export function onGoogleMapsAuthFailure(callback: () => void): () => void {
  authFailureListeners.add(callback);
  return () => {
    authFailureListeners.delete(callback);
  };
}

export function loadGoogleMaps(apiKey: string): Promise<typeof google.maps> {
  if (!apiKey) {
    return Promise.reject(new Error('MISSING_API_KEY'));
  }

  if (typeof window !== 'undefined' && typeof window.google?.maps?.importLibrary === 'function') {
    return Promise.resolve(window.google.maps);
  }

  if (loaderPromise) return loaderPromise;

  loaderPromise = new Promise((resolve, reject) => {
    const prevAuthFailure = window.gm_authFailure;
    window.gm_authFailure = () => {
      authFailureListeners.forEach((fn) => fn());
      if (typeof prevAuthFailure === 'function') prevAuthFailure();
    };

    const existing = document.querySelector<HTMLScriptElement>('script[data-google-maps-loader="true"]');
    if (existing) {
      existing.addEventListener('load', () => {
        if (window.google?.maps) resolve(window.google.maps);
        else reject(new Error('GOOGLE_MAPS_LOAD_FAILED'));
      });
      existing.addEventListener('error', () => reject(new Error('GOOGLE_MAPS_SCRIPT_ERROR')));
      return;
    }

    const script = document.createElement('script');
    script.dataset.googleMapsLoader = 'true';
    script.async = true;
    script.defer = true;
    const params = new URLSearchParams({
      key: apiKey,
      v: 'weekly',
      libraries: 'marker,places,routes,geometry',
      language: 'id',
      region: 'SA',
    });
    script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;

    script.onload = () => {
      if (window.google?.maps) {
        resolve(window.google.maps);
      } else {
        loaderPromise = null;
        reject(new Error('GOOGLE_MAPS_UNAVAILABLE'));
      }
    };

    script.onerror = () => {
      loaderPromise = null;
      reject(new Error('GOOGLE_MAPS_SCRIPT_ERROR'));
    };

    document.head.appendChild(script);
  });

  return loaderPromise;
}
