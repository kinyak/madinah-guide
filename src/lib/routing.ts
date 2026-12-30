import type { ComputedRoute, LatLngLiteral, RouteLegInfo, Site, TravelMode } from '../types';
import { getGoogleMapsConfig } from './googleMapsLoader';

const ROUTES_API_ENDPOINT = 'https://routes.googleapis.com/directions/v2:computeRoutes';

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
 * Decodes Google Encoded Polyline Algorithm format into LatLngLiteral[].
 * Uses native google.maps.geometry if available, otherwise pure-JS decoder.
 */
function decodeEncodedPolyline(encoded: string): LatLngLiteral[] {
  if (!encoded) return [];

  if (typeof window !== 'undefined' && window.google?.maps?.geometry?.encoding?.decodePath) {
    return window.google.maps.geometry.encoding
      .decodePath(encoded)
      .map((pt) => ({ lat: pt.lat(), lng: pt.lng() }));
  }

  const points: LatLngLiteral[] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte: number;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;

    shift = 0;
    result = 0;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);
    lng += result & 1 ? ~(result >> 1) : result >> 1;

    points.push({ lat: lat / 1e5, lng: lng / 1e5 });
  }

  return points;
}

function parseDurationSeconds(duration?: string): number {
  if (!duration) return 0;
  const match = duration.match(/^(\d+(?:\.\d+)?)s$/);
  return match ? Math.round(Number(match[1])) : 0;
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
  const speedMps = travelMode === 'WALKING' ? 1.25 : 8.8;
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
      'Estimasi jalur langsung digunakan sementara karena Google Routes API tidak merespons. Gunakan tombol Google Maps untuk navigasi belokan demi belokan.',
  };
}

interface RoutesApiWaypoint {
  location: {
    latLng: {
      latitude: number;
      longitude: number;
    };
  };
}

interface RoutesApiLeg {
  distanceMeters?: number;
  duration?: string;
  polyline?: {
    encodedPolyline?: string;
  };
}

interface RoutesApiResponse {
  routes?: {
    distanceMeters?: number;
    duration?: string;
    polyline?: {
      encodedPolyline?: string;
    };
    legs?: RoutesApiLeg[];
    optimizedIntermediateWaypointIndex?: number[];
  }[];
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
}

function toWaypoint(coord: LatLngLiteral): RoutesApiWaypoint {
  return {
    location: {
      latLng: {
        latitude: coord.lat,
        longitude: coord.lng,
      },
    },
  };
}

export interface ComputeRouteParams {
  stops: Site[];
  travelMode: TravelMode;
  originCoords?: LatLngLiteral | null;
  optimizeWaypoints?: boolean;
}

/**
 * Computes real street-snapped routes via Google Maps Platform Routes API v2
 * (replaces legacy DirectionsService). Supports WALK/DRIVE, intermediate waypoints,
 * waypoint optimization, per-leg polylines, and graceful geodesic fallback.
 */
export async function computeStreetRoute({
  stops,
  travelMode,
  originCoords = null,
  optimizeWaypoints = false,
}: ComputeRouteParams): Promise<ComputedRoute | null> {
  const totalNodes = stops.length + (originCoords ? 1 : 0);
  if (totalNodes < 2) return null;

  const { apiKey } = getGoogleMapsConfig();
  if (!apiKey) {
    const fallbackStops = optimizeWaypoints
      ? optimizeStopsNearestNeighbor(stops, originCoords)
      : stops;
    return buildFallbackGeodesicRoute(fallbackStops, travelMode, originCoords);
  }

  try {
    const origin: LatLngLiteral = originCoords
      ? originCoords
      : { lat: stops[0].lat, lng: stops[0].lng };

    const destinationSite = stops[stops.length - 1];
    const destination: LatLngLiteral = { lat: destinationSite.lat, lng: destinationSite.lng };
    const middleSites = originCoords ? stops.slice(0, -1) : stops.slice(1, -1);

    const requestBody: Record<string, unknown> = {
      origin: toWaypoint(origin),
      destination: toWaypoint(destination),
      travelMode: travelMode === 'WALKING' ? 'WALK' : 'DRIVE',
      polylineQuality: 'HIGH_QUALITY',
      languageCode: 'id',
      units: 'METRIC',
    };

    if (middleSites.length > 0) {
      requestBody.intermediates = middleSites.map((s) => toWaypoint({ lat: s.lat, lng: s.lng }));
      if (optimizeWaypoints && middleSites.length > 1) {
        requestBody.optimizeWaypointOrder = true;
      }
    }

    const fieldMask = [
      'routes.distanceMeters',
      'routes.duration',
      'routes.polyline.encodedPolyline',
      'routes.legs.distanceMeters',
      'routes.legs.duration',
      'routes.legs.polyline.encodedPolyline',
      'routes.optimizedIntermediateWaypointIndex',
    ].join(',');

    const response = await fetch(ROUTES_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': fieldMask,
      },
      body: JSON.stringify(requestBody),
    });

    const json = (await response.json()) as RoutesApiResponse;
    if (!response.ok || !json.routes?.length) {
      throw new Error(json.error?.status || json.error?.message || `HTTP_${response.status}`);
    }

    const route = json.routes[0];
    const rawLegs = route.legs ?? [];

    // Reconstruct ordered stop IDs if Routes API optimized intermediate waypoints
    let orderedStops = [...stops];
    const optIndices = route.optimizedIntermediateWaypointIndex;
    if (
      optimizeWaypoints &&
      Array.isArray(optIndices) &&
      optIndices.length === middleSites.length &&
      optIndices.every((idx) => idx >= 0 && idx < middleSites.length)
    ) {
      const reorderedMiddle = optIndices.map((idx) => middleSites[idx]);
      orderedStops = originCoords
        ? [...reorderedMiddle, destinationSite]
        : [stops[0], ...reorderedMiddle, destinationSite];
    }

    const nodeList: { id: string; name: string; lat: number; lng: number }[] = originCoords
      ? [
          { id: 'user-gps', name: 'Lokasi Saya', lat: originCoords.lat, lng: originCoords.lng },
          ...orderedStops.map((s) => ({ id: s.id, name: s.nameId, lat: s.lat, lng: s.lng })),
        ]
      : orderedStops.map((s) => ({ id: s.id, name: s.nameId, lat: s.lat, lng: s.lng }));

    const legs: RouteLegInfo[] = [];
    const stitchedPath: LatLngLiteral[] = [];
    let sumDistance = 0;
    let sumDuration = 0;

    rawLegs.forEach((leg, idx) => {
      const fromNode = nodeList[idx] ?? { id: `stop-${idx}`, name: `Titik ${idx + 1}`, lat: origin.lat, lng: origin.lng };
      const toNode = nodeList[idx + 1] ?? { id: `stop-${idx + 1}`, name: `Titik ${idx + 2}`, lat: destination.lat, lng: destination.lng };

      const dist = leg.distanceMeters ?? Math.round(haversineMeters(fromNode, toNode));
      const dur = parseDurationSeconds(leg.duration);
      const legPath = leg.polyline?.encodedPolyline
        ? decodeEncodedPolyline(leg.polyline.encodedPolyline)
        : [
            { lat: fromNode.lat, lng: fromNode.lng },
            { lat: toNode.lat, lng: toNode.lng },
          ];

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

      if (stitchedPath.length > 0 && legPath.length > 0) {
        stitchedPath.push(...legPath.slice(1));
      } else {
        stitchedPath.push(...legPath);
      }

      sumDistance += dist;
      sumDuration += dur;
    });

    const fullPath =
      stitchedPath.length >= 2
        ? stitchedPath
        : decodeEncodedPolyline(route.polyline?.encodedPolyline ?? '');

    if (fullPath.length < 2) {
      throw new Error('EMPTY_POLYLINE');
    }

    return {
      mode: travelMode,
      totalDistanceMeters: route.distanceMeters ?? sumDistance,
      totalDurationSeconds: parseDurationSeconds(route.duration) || sumDuration,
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
      code.includes('RESOURCE_EXHAUSTED') || code.includes('429')
        ? 'Batas kuota Google Routes API tercapai sementara — menampilkan jalur estimasi.'
        : 'Google Routes API tidak merespons saat ini — menampilkan jalur estimasi. Buka Google Maps untuk navigasi langsung.';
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
