export type ZoneId = 'zone-1' | 'zone-2' | 'zone-3' | 'zone-4' | 'zone-5';

export type CategoryId =
  | 'mosque'
  | 'well_oasis'
  | 'sirah_battle'
  | 'ottoman_museum'
  | 'cafe_culinary'
  | 'shopping_souvenir';

export type AccessStatus =
  | 'open'
  | 'prayer_hours'
  | 'exterior_only'
  | 'restricted_exterior'
  | 'temp_closed'
  | 'booking_check';

export type TravelMode = 'WALKING' | 'DRIVING';
export type ThemeMode = 'dark' | 'light';
export type SidebarTab = 'explore' | 'wishlist' | 'routes';
export type BottomSheetSnap = 'peek' | 'half' | 'full';

export interface LatLngLiteral {
  lat: number;
  lng: number;
}

export interface SiteMeta {
  title: string;
  arabicTitle: string;
  subtitle: string;
  lastVerified: string;
  currency: string;
  referencePoint: {
    name: string;
    arabic: string;
    lat: number;
    lng: number;
  };
}

export interface Zone {
  id: ZoneId;
  code: string;
  color: string;
  name: string;
  arabic: string;
  transportSummary: string;
  costBadge: string;
}

export interface Category {
  id: CategoryId;
  label: string;
}

export interface CitationItem {
  source: string;
  note: string;
}

export interface SummitGuide {
  title: string;
  arabic: string;
  subtitle: string;
  options: {
    badge: string;
    title: string;
    cost: string;
    duration: string;
    details: string[];
  }[];
  experience: string[];
  adabManhaj: string[];
}

export interface Site {
  id: string;
  index: string;
  zoneId: ZoneId;
  category: CategoryId;
  nameId: string;
  arabic: string;
  transliteration: string;
  era: string;
  lat: number;
  lng: number;
  distanceFromHaram: string;
  walkingFromHaram: boolean;
  costType: 'free' | 'paid';
  costLabel: string;
  costSar: number;
  accessStatus: AccessStatus;
  accessBadge: string;
  hours: string;
  bestTime: string;
  summary: string;
  history: string;
  hadithEvidence: CitationItem[];
  sirahSources: CitationItem[];
  adabNotes: string[];
  address?: string;
  website?: string;
  summitGuide?: SummitGuide;
}

export interface CuratedRoute {
  id: string;
  zoneId: ZoneId;
  title: string;
  duration: string;
  bestTime: string;
  transport: string;
  cost: string;
  stopIds: string[];
  notes: string;
}

export interface CostGuide {
  intro: string;
  entryFees: {
    label: string;
    cost: string;
    note: string;
  }[];
  transportEstimates: {
    label: string;
    estimate: string;
    note: string;
  }[];
  savingTips: string[];
}

export interface RouteLegInfo {
  fromId: string;
  toId: string;
  fromName: string;
  toName: string;
  distanceMeters: number;
  distanceText: string;
  durationSeconds: number;
  durationText: string;
  path: LatLngLiteral[];
}

export interface ComputedRoute {
  mode: TravelMode;
  totalDistanceMeters: number;
  totalDurationSeconds: number;
  legs: RouteLegInfo[];
  fullPath: LatLngLiteral[];
  stopOrderIds: string[];
  isFallbackGeodesic: boolean;
  fallbackNotice?: string;
}
