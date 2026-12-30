import type { ComputedRoute, LatLngLiteral, RouteLegInfo, Site, TravelMode } from '../types';

export function haversineMeters(a: LatLngLiteral, b: LatLngLiteral): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return '0 m';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0 mnt';
  const totalMin = Math.max(1, Math.round(seconds / 60));
  if (totalMin < 60) return `${totalMin} mnt`;
  const hours = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  return mins > 0 ? `${hours} j ${mins} mnt` : `${hours} jam`;
}

/**
 * Nearest-neighbor heuristic for sorting stops into a shorter geographic path.
 */
export function optimizeStopsNearestNeighbor(
  stops: Site[],
  origin?: LatLngLiteral | null
): Site[] {
  if (stops.length <= 2) return [...stops];
  const remaining = [...stops];
  const ordered: Site[] = [];

  let current: LatLngLiteral;
  if (origin) {
    current = origin;
  } else {
    const first = remaining.shift()!;
    ordered.push(first);
    current = { lat: first.lat, lng: first.lng };
  }

  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i += 1) {
      const d = haversineMeters(current, { lat: remaining[i].lat, lng: remaining[i].lng });
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    const [next] = remaining.splice(bestIdx, 1);
    ordered.push(next);
    current = { lat: next.lat, lng: next.lng };
  }

  return ordered;
}

function interpolateSegment(a: LatLngLiteral, b: LatLngLiteral, steps = 16): LatLngLiteral[] {
  const pts: LatLngLiteral[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    pts.push({
      lat: a.lat + (b.lat - a.lat) * t,
      lng: a.lng + (b.lng - a.lng) * t,
    });
  }
  return pts;
}

function buildFallbackGeodesicRoute(
  stops: Site[],
  travelMode: TravelMode,
  originCoords?: LatLngLiteral | null,
  notice?: string
): ComputedRoute {
  const speedMps = travelMode === 'WALKING' ? 1.25 : 8.8; // ~4.5 km/h walk, ~31.7 km/h city drive
  const roadDetourFactor = 1.22;

  const points: { id: string; name: string; lat: number; lng: number }[] = [];
  if (originCoords) {
    points.push({ id: 'user-gps', name: 'Lokasi Saya', lat: originCoords.lat, lng: originCoords.lng });
  }
  stops.forEach((s) => points.push({ id: s.id, name: s.nameId, lat: s.lat, lng: s.lng }));

  const legs: RouteLegInfo[] = [];
  const fullPath: LatLngLiteral[] = [];
  let totalDistanceMeters = 0;
  let totalDurationSeconds = 0;

  for (let i = 0; i < points.length - 1; i += 1) {
    const from = points[i];
    const to = points[i + 1];
    const rawDist = haversineMeters(from, to);
    const estDist = Math.round(rawDist * roadDetourFactor);
    const estDur = Math.max(60, Math.round(estDist / speedMps));
    const segPath = interpolateSegment(from, to, 18);

    legs.push({
      fromId: from.id,
      toId: to.id,
      fromName: from.name,
      toName: to.name,
      distanceMeters: estDist,
      distanceText: formatDistance(estDist),
      durationSeconds: estDur,
      durationText: formatDuration(estDur),
      path: segPath,
    });

    if (fullPath.length > 0) segPath.shift();
    fullPath.push(...segPath);
    totalDistanceMeters += estDist;
    totalDurationSeconds += estDur;
  }

  return {
    mode: travelMode,
    totalDistanceMeters,
    totalDurationSeconds,
    legs,
    fullPath,
    stopOrderIds: stops.map((s) => s.id),
    isFallbackGeodesic: true,
    fallbackNotice:
      notice ??
      'Estimasi jalur langsung digunakan sementara karena Google Directions API tidak merespons. Gunakan tombol Google Maps untuk navigasi belokan demi belokan.',
  };
}

export interface ComputeRouteParams {
  stops: Site[];
  travelMode: TravelMode;
  originCoords?: LatLngLiteral | null;
  optimizeWaypoints?: boolean;
}

export async function computeStreetRoute({
  stops,
  travelMode,
  originCoords = null,
  optimizeWaypoints = false,
}: ComputeRouteParams): Promise<ComputedRoute | null> {
  const totalNodes = stops.length + (originCoords ? 1 : 0);
  if (totalNodes < 2) return null;

  if (typeof window === 'undefined' || !window.google?.maps?.DirectionsService) {
    const fallbackStops = optimizeWaypoints
      ? optimizeStopsNearestNeighbor(stops, originCoords)
      : stops;
    return buildFallbackGeodesicRoute(fallbackStops, travelMode, originCoords);
  }

  try {
    const service = new window.google.maps.DirectionsService();
    const origin: LatLngLiteral = originCoords
      ? originCoords
      : { lat: stops[0].lat, lng: stops[0].lng };

    const destinationSite = stops[stops.length - 1];
    const destination: LatLngLiteral = { lat: destinationSite.lat, lng: destinationSite.lng };

    const middleSites = originCoords ? stops.slice(0, -1) : stops.slice(1, -1);
    const waypoints: google.maps.DirectionsWaypoint[] = middleSites.map((s) => ({
      location: { lat: s.lat, lng: s.lng },
      stopover: true,
    }));

    const response = await new Promise<google.maps.DirectionsResult>((resolve, reject) => {
      service.route(
        {
          origin,
          destination,
          waypoints,
          optimizeWaypoints: optimizeWaypoints && waypoints.length > 1,
          travelMode:
            travelMode === 'WALKING'
              ? window.google!.maps.TravelMode.WALKING
              : window.google!.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === 'OK' && result) resolve(result);
          else reject(new Error(String(status)));
        }
      );
    });

    const route = response.routes[0];
    if (!route || !route.legs?.length) {
      throw new Error('EMPTY_ROUTE');
    }

    // Reconstruct ordered stop IDs if Google optimized waypoint_order
    let orderedStops = [...stops];
    if (optimizeWaypoints && route.waypoint_order && route.waypoint_order.length === middleSites.length) {
      const reorderedMiddle = route.waypoint_order.map((idx) => middleSites[idx]);
      orderedStops = originCoords
        ? [...reorderedMiddle, destinationSite]
        : [stops[0], ...reorderedMiddle, destinationSite];
    }

    const nodeList: { id: string; name: string }[] = originCoords
      ? [{ id: 'user-gps', name: 'Lokasi Saya' }, ...orderedStops.map((s) => ({ id: s.id, name: s.nameId }))]
      : orderedStops.map((s) => ({ id: s.id, name: s.nameId }));

    const legs: RouteLegInfo[] = [];
    const fullPath: LatLngLiteral[] = [];
    let totalDistanceMeters = 0;
    let totalDurationSeconds = 0;

    route.legs.forEach((leg, idx) => {
      const dist = leg.distance?.value ?? 0;
      const dur = leg.duration?.value ?? 0;
      const legPath: LatLngLiteral[] = [];

      leg.steps?.forEach((step) => {
        step.path?.forEach((pt) => {
          legPath.push({ lat: pt.lat(), lng: pt.lng() });
        });
      });

      if (legPath.length === 0 && leg.start_location && leg.end_location) {
        legPath.push(
          { lat: leg.start_location.lat(), lng: leg.start_location.lng() },
          { lat: leg.end_location.lat(), lng: leg.end_location.lng() }
        );
      }

      const fromNode = nodeList[idx] ?? { id: `stop-${idx}`, name: `Titik ${idx + 1}` };
      const toNode = nodeList[idx + 1] ?? { id: `stop-${idx + 1}`, name: `Titik ${idx + 2}` };

      legs.push({
        fromId: fromNode.id,
        toId: toNode.id,
        fromName: fromNode.name,
        toName: toNode.name,
        distanceMeters: dist,
        distanceText: formatDistance(dist),
        durationSeconds: dur,
        durationText: formatDuration(dur),
        path: legPath,
      });

      if (fullPath.length > 0 && legPath.length > 0) {
        fullPath.push(...legPath.slice(1));
      } else {
        fullPath.push(...legPath);
      }

      totalDistanceMeters += dist;
      totalDurationSeconds += dur;
    });

    return {
      mode: travelMode,
      totalDistanceMeters,
      totalDurationSeconds,
      legs,
      fullPath,
      stopOrderIds: orderedStops.map((s) => s.id),
      isFallbackGeodesic: false,
    };
  } catch (err) {
    const code = err instanceof Error ? err.message : 'ERROR';
    const fallbackStops = optimizeWaypoints
      ? optimizeStopsNearestNeighbor(stops, originCoords)
      : stops;
    const notice =
      code === 'OVER_QUERY_LIMIT'
        ? 'Batas permintaan Directions API tercapai sementara — menampilkan jalur estimasi.'
        : 'Google Directions API tidak aktif atau terbatas — menampilkan jalur estimasi. Buka Google Maps untuk navigasi langsung.';
    return buildFallbackGeodesicRoute(fallbackStops, travelMode, originCoords, notice);
  }
}

export function buildGoogleMapsExportUrl(
  stops: Site[],
  travelMode: TravelMode,
  originCoords?: LatLngLiteral | null
): string {
  if (stops.length === 0) return 'https://maps.google.com/?q=24.4672,39.6111';
  if (stops.length === 1 && !originCoords) {
    return `https://maps.google.com/?q=${stops[0].lat},${stops[0].lng}`;
  }

  const origin = originCoords
    ? `${originCoords.lat},${originCoords.lng}`
    : `${stops[0].lat},${stops[0].lng}`;
  const destination = `${stops[stops.length - 1].lat},${stops[stops.length - 1].lng}`;
  const middle = originCoords ? stops.slice(0, -1) : stops.slice(1, -1);

  const params = new URLSearchParams({
    api: '1',
    origin,
    destination,
    travelmode: travelMode === 'WALKING' ? 'walking' : 'driving',
  });

  if (middle.length > 0) {
    params.set('waypoints', middle.map((s) => `${s.lat},${s.lng}`).join('|'));
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
