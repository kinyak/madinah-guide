import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { SITE_META, SITES, ZONE_BY_ID } from '../data/sites';
import type { ComputedRoute, LatLngLiteral, RouteLegInfo, Site, ThemeMode, ZoneId } from '../types';

export interface MapCanvasHandle {
  flyToSite: (site: Site, zoom?: number) => void;
  fitZone: (zoneId: ZoneId | 'all', visibleSites: Site[]) => void;
  fitSites: (sites: Site[]) => void;
  fitPath: (path: LatLngLiteral[]) => void;
  fitLeg: (leg: RouteLegInfo) => void;
  flyToCoords: (coords: LatLngLiteral, zoom?: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
}

interface MapCanvasProps {
  mapsReady: boolean;
  mapId: string;
  theme: ThemeMode;
  visibleSites: Site[];
  photos: Record<string, string>;
  selectedSiteId: string | null;
  hoveredSiteId: string | null;
  activeRouteStopIds: string[];
  computedRoute: ComputedRoute | null;
  activeLegIndex: number | null;
  activeRouteColor: string;
  userCoords: LatLngLiteral | null;
  showLabels: boolean;
  is3D: boolean;
  sidebarOpen: boolean;
  onSelectSite: (site: Site) => void;
  onMapClickBackground: () => void;
}

interface PinRecord {
  marker: google.maps.marker.AdvancedMarkerElement;
  root: HTMLDivElement;
  img: HTMLImageElement;
  badge: HTMLSpanElement;
  site: Site;
}

const DEFAULT_CENTER: LatLngLiteral = {
  lat: SITE_META.referencePoint.lat,
  lng: SITE_META.referencePoint.lng,
};

export const MapCanvas = forwardRef<MapCanvasHandle, MapCanvasProps>(function MapCanvas(
  {
    mapsReady,
    mapId,
    theme,
    visibleSites,
    photos,
    selectedSiteId,
    hoveredSiteId,
    activeRouteStopIds,
    computedRoute,
    activeLegIndex,
    activeRouteColor,
    userCoords,
    showLabels,
    is3D,
    sidebarOpen,
    onSelectSite,
    onMapClickBackground,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const pinsRef = useRef<Map<string, PinRecord>>(new Map());
  const nabawiMarkerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(null);
  const userMarkerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(null);
  const haloPolylineRef = useRef<google.maps.Polyline | null>(null);
  const mainPolylineRef = useRef<google.maps.Polyline | null>(null);
  const activeLegPolylineRef = useRef<google.maps.Polyline | null>(null);
  const drawRafRef = useRef<number>(0);
  const pulseRafRef = useRef<number>(0);

  // Preserve camera across theme re-initializations
  const savedCameraRef = useRef<{
    center: LatLngLiteral;
    zoom: number;
    tilt: number;
    heading: number;
  }>({
    center: DEFAULT_CENTER,
    zoom: 12.6,
    tilt: is3D ? 45 : 0,
    heading: 0,
  });

  const onSelectSiteRef = useRef(onSelectSite);
  onSelectSiteRef.current = onSelectSite;
  const onMapClickBgRef = useRef(onMapClickBackground);
  onMapClickBgRef.current = onMapClickBackground;

  const getPadding = (): google.maps.Padding => {
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
    return {
      top: isDesktop ? 92 : 148,
      right: 68,
      bottom: isDesktop ? 64 : 210,
      left: isDesktop && sidebarOpen ? 420 : 28,
    };
  };

  useImperativeHandle(ref, () => ({
    flyToSite(site: Site, zoom = 16.5) {
      const map = mapRef.current;
      if (!map) return;
      const targetTilt = is3D ? 45 : 35;
      if (typeof map.moveCamera === 'function') {
        map.panTo({ lat: site.lat, lng: site.lng });
        map.setZoom(zoom);
        map.setTilt(targetTilt);
      } else {
        map.panTo({ lat: site.lat, lng: site.lng });
        map.setZoom(zoom);
      }
    },
    fitZone(zoneId: ZoneId | 'all', sites: Site[]) {
      const map = mapRef.current;
      if (!map || !window.google?.maps) return;
      const target = zoneId === 'all' ? sites : sites.filter((s) => s.zoneId === zoneId);
      if (target.length === 0) return;
      const bounds = new window.google.maps.LatLngBounds();
      target.forEach((s) => bounds.extend({ lat: s.lat, lng: s.lng }));
      if (zoneId === 'all') bounds.extend(DEFAULT_CENTER);
      map.fitBounds(bounds, getPadding());
    },
    fitSites(sites: Site[]) {
      const map = mapRef.current;
      if (!map || !window.google?.maps || sites.length === 0) return;
      const bounds = new window.google.maps.LatLngBounds();
      sites.forEach((s) => bounds.extend({ lat: s.lat, lng: s.lng }));
      bounds.extend(DEFAULT_CENTER);
      map.fitBounds(bounds, getPadding());
    },
    fitPath(path: LatLngLiteral[]) {
      const map = mapRef.current;
      if (!map || !window.google?.maps || path.length === 0) return;
      const bounds = new window.google.maps.LatLngBounds();
      path.forEach((p) => bounds.extend(p));
      map.fitBounds(bounds, getPadding());
    },
    fitLeg(leg: RouteLegInfo) {
      const map = mapRef.current;
      if (!map || !window.google?.maps || leg.path.length === 0) return;
      const bounds = new window.google.maps.LatLngBounds();
      leg.path.forEach((p) => bounds.extend(p));
      map.fitBounds(bounds, getPadding());
    },
    flyToCoords(coords: LatLngLiteral, zoom = 15.5) {
      const map = mapRef.current;
      if (!map) return;
      map.panTo(coords);
      map.setZoom(zoom);
    },
    zoomIn() {
      const map = mapRef.current;
      if (!map) return;
      map.setZoom((map.getZoom() ?? 13) + 1);
    },
    zoomOut() {
      const map = mapRef.current;
      if (!map) return;
      map.setZoom(Math.max(10, (map.getZoom() ?? 13) - 1));
    },
  }));

  // Initialize / Re-initialize Google Vector Map when mapsReady or theme changes
  useEffect(() => {
    if (!mapsReady || !containerRef.current || !window.google?.maps) return;
    let cancelled = false;

    const cleanupMap = () => {
      cancelAnimationFrame(drawRafRef.current);
      cancelAnimationFrame(pulseRafRef.current);

      if (mapRef.current) {
        const c = mapRef.current.getCenter();
        savedCameraRef.current = {
          center: c ? { lat: c.lat(), lng: c.lng() } : DEFAULT_CENTER,
          zoom: mapRef.current.getZoom() ?? 12.6,
          tilt: mapRef.current.getTilt() ?? 0,
          heading: mapRef.current.getHeading() ?? 0,
        };
      }

      pinsRef.current.forEach((rec) => {
        rec.marker.map = null;
      });
      pinsRef.current.clear();

      if (nabawiMarkerRef.current) {
        nabawiMarkerRef.current.map = null;
        nabawiMarkerRef.current = null;
      }
      if (userMarkerRef.current) {
        userMarkerRef.current.map = null;
        userMarkerRef.current = null;
      }
      haloPolylineRef.current?.setMap(null);
      mainPolylineRef.current?.setMap(null);
      activeLegPolylineRef.current?.setMap(null);
      haloPolylineRef.current = null;
      mainPolylineRef.current = null;
      activeLegPolylineRef.current = null;
      mapRef.current = null;
    };

    async function setup() {
      const [{ Map: GoogleMap }, { AdvancedMarkerElement }] = await Promise.all([
        window.google!.maps.importLibrary('maps') as Promise<google.maps.MapsLibrary>,
        window.google!.maps.importLibrary('marker') as Promise<google.maps.MarkerLibrary>,
      ]);

      if (cancelled || !containerRef.current) return;

      const cam = savedCameraRef.current;
      const mapOptions: google.maps.MapOptions & {
        colorScheme?: string;
        renderingType?: string;
      } = {
        center: cam.center,
        zoom: cam.zoom,
        tilt: cam.tilt,
        heading: cam.heading,
        mapId,
        renderingType: 'VECTOR',
        colorScheme: theme === 'dark' ? 'DARK' : 'LIGHT',
        disableDefaultUI: true,
        clickableIcons: false,
        gestureHandling: 'greedy',
        minZoom: 10,
        maxZoom: 20,
      };

      const map = new GoogleMap(containerRef.current, mapOptions);
      mapRef.current = map;

      map.addListener('click', () => {
        onMapClickBgRef.current();
      });

      // Masjid Nabawi Reference Marker
      const nabawiEl = document.createElement('div');
      nabawiEl.className = 'gmap-nabawi-pin';
      const nbBadge = document.createElement('div');
      nbBadge.className = 'gmap-nabawi-badge';
      nbBadge.textContent = 'NB';
      const nbLabel = document.createElement('span');
      nbLabel.className = 'gmap-nabawi-label';
      nbLabel.textContent = 'Masjid Nabawi';
      nabawiEl.append(nbBadge, nbLabel);

      nabawiMarkerRef.current = new AdvancedMarkerElement({
        map,
        position: DEFAULT_CENTER,
        content: nabawiEl,
        title: 'Masjid Nabawi (Titik Acuan)',
        zIndex: 40,
      });

      // Build 28 Custom Photo AdvancedMarkerElements
      const collisionOpt = window.google!.maps.CollisionBehavior?.OPTIONAL_AND_HIDES_LOWER_PRIORITY;

      SITES.forEach((site) => {
        const zone = ZONE_BY_ID[site.zoneId];

        const root = document.createElement('div');
        root.className = `gmap-site-pin${theme === 'light' ? ' is-light' : ''}`;
        root.style.setProperty('--pin-ring', zone.color);

        const avatar = document.createElement('div');
        avatar.className = 'gmap-pin-avatar';

        const pulse = document.createElement('span');
        pulse.className = 'gmap-pin-pulse';

        const img = document.createElement('img');
        img.className = 'gmap-pin-img';
        img.src = photos[site.id] ?? '';
        img.alt = site.nameId;
        img.decoding = 'async';

        const badge = document.createElement('span');
        badge.className = 'gmap-pin-route-badge';
        badge.style.display = 'none';

        avatar.append(pulse, img, badge);

        const label = document.createElement('span');
        label.className = 'gmap-pin-label';
        label.textContent = site.nameId;

        root.append(avatar, label);

        const marker = new AdvancedMarkerElement({
          map,
          position: { lat: site.lat, lng: site.lng },
          content: root,
          title: `${site.index} · ${site.nameId}`,
          collisionBehavior: collisionOpt,
          zIndex: 10,
        });

        marker.addListener('gmp-click', () => {
          onSelectSiteRef.current(site);
        });

        pinsRef.current.set(site.id, { marker, root, img, badge, site });
      });
    }

    void setup();

    return () => {
      cancelled = true;
      cleanupMap();
    };
    // Re-create only when mapsReady, mapId, or theme changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapsReady, mapId, theme]);

  // Sync Tilt (2D / 3D 45°)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.setTilt(is3D ? 45 : 0);
  }, [is3D]);

  // Sync Photos into Marker <img> tags when Google Places resolves them
  useEffect(() => {
    pinsRef.current.forEach((rec, id) => {
      const nextSrc = photos[id];
      if (nextSrc && rec.img.src !== nextSrc) {
        rec.img.src = nextSrc;
      }
    });
  }, [photos]);

  // Sync Marker visibility, route badges, compact labels, hover/selection & collision priority
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !window.google?.maps) return;

    const visibleSet = new Set(visibleSites.map((s) => s.id));
    const routeOrderMap = new Map<string, number>();
    activeRouteStopIds.forEach((id, idx) => routeOrderMap.set(id, idx + 1));

    const cbRequired = window.google.maps.CollisionBehavior?.REQUIRED;
    const cbOptional = window.google.maps.CollisionBehavior?.OPTIONAL_AND_HIDES_LOWER_PRIORITY;

    pinsRef.current.forEach((rec, id) => {
      const routeNum = routeOrderMap.get(id);
      const isRoute = routeNum !== undefined;
      const isSelected = selectedSiteId === id;
      const isHovered = hoveredSiteId === id;
      const shouldShow = activeRouteStopIds.length > 0 ? isRoute || isSelected : visibleSet.has(id) || isSelected;

      rec.marker.map = shouldShow ? map : null;

      rec.root.classList.toggle('is-light', theme === 'light');
      rec.root.classList.toggle('is-compact', !showLabels);
      rec.root.classList.toggle('is-selected', isSelected);
      rec.root.classList.toggle('is-hovered', isHovered);
      rec.root.classList.toggle('is-route', isRoute);

      if (isRoute) {
        rec.badge.style.display = 'flex';
        rec.badge.textContent = String(routeNum);
      } else {
        rec.badge.style.display = 'none';
      }

      if (isSelected) {
        rec.marker.zIndex = 200;
        if (cbRequired) rec.marker.collisionBehavior = cbRequired;
      } else if (isHovered) {
        rec.marker.zIndex = 160;
        if (cbRequired) rec.marker.collisionBehavior = cbRequired;
      } else if (isRoute) {
        rec.marker.zIndex = 120;
        if (cbRequired) rec.marker.collisionBehavior = cbRequired;
      } else {
        rec.marker.zIndex = 10;
        if (cbOptional) rec.marker.collisionBehavior = cbOptional;
      }
    });
  }, [
    mapsReady,
    theme,
    visibleSites,
    selectedSiteId,
    hoveredSiteId,
    activeRouteStopIds,
    showLabels,
  ]);

  // Sync Live GPS Blue Pulsing Dot
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !window.google?.maps) return;
    let cancelled = false;

    async function syncUserDot() {
      if (!userCoords) {
        if (userMarkerRef.current) {
          userMarkerRef.current.map = null;
          userMarkerRef.current = null;
        }
        return;
      }

      const { AdvancedMarkerElement } = (await window.google!.maps.importLibrary(
        'marker'
      )) as google.maps.MarkerLibrary;
      if (cancelled || !mapRef.current) return;

      if (!userMarkerRef.current) {
        const dot = document.createElement('div');
        dot.className = 'gmap-user-dot';
        userMarkerRef.current = new AdvancedMarkerElement({
          map: mapRef.current,
          position: userCoords,
          content: dot,
          title: 'Lokasi Saya (GPS)',
          zIndex: 180,
        });
      } else {
        userMarkerRef.current.position = userCoords;
        userMarkerRef.current.map = mapRef.current;
      }
    }

    void syncUserDot();
    return () => {
      cancelled = true;
    };
  }, [mapsReady, theme, userCoords]);

  // Render Animated Street-Snapped Route Polyline + Flowing Directional Arrow Pulse
  useEffect(() => {
    const map = mapRef.current;
    cancelAnimationFrame(drawRafRef.current);
    cancelAnimationFrame(pulseRafRef.current);

    haloPolylineRef.current?.setMap(null);
    mainPolylineRef.current?.setMap(null);
    haloPolylineRef.current = null;
    mainPolylineRef.current = null;

    if (!map || !window.google?.maps || !computedRoute || computedRoute.fullPath.length < 2) {
      return;
    }

    const fullPath = computedRoute.fullPath;
    const strokeColor = activeRouteColor || '#10B981';
    const isGeodesicFallback = computedRoute.isFallbackGeodesic;
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const arrowSymbol: google.maps.Symbol = {
      path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
      scale: 3.1,
      strokeColor: '#FFFDF9',
      strokeWeight: 1.4,
      fillColor: '#D4AF6A',
      fillOpacity: 1,
    };

    const halo = new window.google.maps.Polyline({
      map,
      path: reduceMotion ? fullPath : [fullPath[0]],
      geodesic: isGeodesicFallback,
      strokeColor,
      strokeOpacity: 0.24,
      strokeWeight: 11,
      zIndex: 25,
    });

    const main = new window.google.maps.Polyline({
      map,
      path: reduceMotion ? fullPath : [fullPath[0]],
      geodesic: isGeodesicFallback,
      strokeColor,
      strokeOpacity: isGeodesicFallback ? 0.75 : 0.95,
      strokeWeight: 4.5,
      zIndex: 30,
      icons: [
        {
          icon: arrowSymbol,
          offset: '0%',
          repeat: '95px',
        },
      ],
    });

    haloPolylineRef.current = halo;
    mainPolylineRef.current = main;

    // Progressive stroke draw-in (~650ms)
    const startDraw = () => {
      if (reduceMotion) return;
      const durationMs = 650;
      const t0 = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - t0) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const count = Math.max(2, Math.round(eased * fullPath.length));
        const slice = fullPath.slice(0, count);
        halo.setPath(slice);
        main.setPath(slice);
        if (progress < 1) {
          drawRafRef.current = requestAnimationFrame(step);
        }
      };

      drawRafRef.current = requestAnimationFrame(step);
    };

    // Continuous directional pulse flowing Start -> End
    const startPulse = () => {
      if (reduceMotion) return;
      let offsetPct = 0;
      let lastTime = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(60, now - lastTime);
        lastTime = now;
        offsetPct = (offsetPct + dt * 0.014) % 100;
        const icons = main.get('icons') as google.maps.IconSequence[] | undefined;
        if (icons && icons[0]) {
          icons[0].offset = `${offsetPct.toFixed(2)}%`;
          main.set('icons', icons);
        }
        pulseRafRef.current = requestAnimationFrame(tick);
      };

      pulseRafRef.current = requestAnimationFrame(tick);
    };

    startDraw();
    startPulse();

    return () => {
      cancelAnimationFrame(drawRafRef.current);
      cancelAnimationFrame(pulseRafRef.current);
      halo.setMap(null);
      main.setMap(null);
    };
  }, [mapsReady, theme, computedRoute, activeRouteColor]);

  // Highlight Active Leg Segment
  useEffect(() => {
    const map = mapRef.current;
    activeLegPolylineRef.current?.setMap(null);
    activeLegPolylineRef.current = null;

    if (
      !map ||
      !window.google?.maps ||
      !computedRoute ||
      activeLegIndex === null ||
      !computedRoute.legs[activeLegIndex]
    ) {
      return;
    }

    const leg = computedRoute.legs[activeLegIndex];
    if (leg.path.length < 2) return;

    const legLine = new window.google.maps.Polyline({
      map,
      path: leg.path,
      strokeColor: '#D4AF6A',
      strokeOpacity: 1,
      strokeWeight: 6.5,
      zIndex: 35,
    });
    activeLegPolylineRef.current = legLine;

    return () => {
      legLine.setMap(null);
    };
  }, [mapsReady, theme, computedRoute, activeLegIndex]);

  return (
    <div className="fixed inset-0 h-[100dvh] w-screen bg-obsidian-950">
      <div
        ref={containerRef}
        id="madinah-google-map"
        className="h-full w-full"
        aria-label="Peta interaktif Google Maps Madinah"
      />
      {!mapsReady && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-obsidian-900/80 backdrop-blur-sm">
          <div className="glass-panel rounded-2xl px-5 py-3 text-center">
            <p className="font-arabic text-lg text-champagne-400" lang="ar" dir="rtl">
              المدينة المنورة
            </p>
            <p className="mt-1 text-xs font-medium text-stone-300">
              Menyiapkan Google Vector Map...
            </p>
          </div>
        </div>
      )}
    </div>
  );
});
