import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ApiKeyBanner } from './components/ApiKeyBanner';
import { CostGuideModal } from './components/CostGuideModal';
import { CuratedRoutesTab } from './components/CuratedRoutesTab';
import { ExplorerPanel } from './components/ExplorerPanel';
import { GuidedTourBar } from './components/GuidedTourBar';
import { MapCanvas, type MapCanvasHandle } from './components/MapCanvas';
import { MapControls } from './components/MapControls';
import { PlaceDetailSheet } from './components/PlaceDetailSheet';
import { SiteListTab } from './components/SiteListTab';
import { TopCommandBar } from './components/TopCommandBar';
import { WishlistTab } from './components/WishlistTab';
import { CURATED_ROUTES } from './data/routes';
import { SITE_BY_ID, SITES, ZONE_BY_ID } from './data/sites';
import { useGeolocation } from './hooks/useGeolocation';
import { usePlacePhotos } from './hooks/usePlacePhotos';
import { useTheme } from './hooks/useTheme';
import { useWishlist } from './hooks/useWishlist';
import {
  getGoogleMapsConfig,
  loadGoogleMaps,
  onGoogleMapsAuthFailure,
} from './lib/googleMapsLoader';
import { computeStreetRoute, optimizeStopsNearestNeighbor } from './lib/routing';
import type {
  BottomSheetSnap,
  CategoryId,
  ComputedRoute,
  CuratedRoute,
  SidebarTab,
  Site,
  TravelMode,
  ZoneId,
} from './types';

export default function App() {
  const mapHandleRef = useRef<MapCanvasHandle | null>(null);
  const { apiKey, mapId } = useMemo(() => getGoogleMapsConfig(), []);

  const { theme, toggleTheme } = useTheme();
  const wishlist = useWishlist();
  const geo = useGeolocation();

  // Google Maps loading state
  const [mapsReady, setMapsReady] = useState(false);
  const [mapError, setMapError] = useState<'missing' | 'auth_failed' | 'script_error' | null>(
    apiKey ? null : 'missing'
  );

  // Filters & Navigation UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState<ZoneId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [freeOnly, setFreeOnly] = useState(false);
  const [walkingOnly, setWalkingOnly] = useState(false);

  const [activeTab, setActiveTab] = useState<SidebarTab>('explore');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sheetSnap, setSheetSnap] = useState<BottomSheetSnap>('peek');
  const [costModalOpen, setCostModalOpen] = useState(false);

  // Map visual controls
  const [showLabels, setShowLabels] = useState(true);
  const [is3D, setIs3D] = useState(true);

  // Site selection & hover sync
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [hoveredSiteId, setHoveredSiteId] = useState<string | null>(null);

  // Routing & Guided Tour state
  const [activeRouteSource, setActiveRouteSource] = useState<'none' | 'wishlist' | 'curated'>('none');
  const [activeCuratedRouteId, setActiveCuratedRouteId] = useState<string | null>(null);
  const [guidedStopIndex, setGuidedStopIndex] = useState<number>(0);
  const [travelMode, setTravelMode] = useState<TravelMode>('WALKING');
  const [useGpsOrigin, setUseGpsOrigin] = useState(false);
  const [computedRoute, setComputedRoute] = useState<ComputedRoute | null>(null);
  const [isRouting, setIsRouting] = useState(false);
  const [activeLegIndex, setActiveLegIndex] = useState<number | null>(null);

  const { photos, prioritizePhoto } = usePlacePhotos(mapsReady);

  // Load Google Maps Platform JS API
  useEffect(() => {
    if (!apiKey) {
      setMapError('missing');
      return;
    }

    const unsubAuth = onGoogleMapsAuthFailure(() => {
      setMapError('auth_failed');
    });

    loadGoogleMaps(apiKey)
      .then(() => {
        setMapsReady(true);
        setMapError(null);
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : '';
        setMapError(msg === 'MISSING_API_KEY' ? 'missing' : 'script_error');
      });

    return unsubAuth;
  }, [apiKey]);

  // If URL hash preloaded a shared wishlist route, open Wishlist tab and activate it
  useEffect(() => {
    if (window.location.hash.includes('route=') && wishlist.stopIds.length >= 2) {
      setActiveTab('wishlist');
      setActiveRouteSource('wishlist');
    }
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filtered sites for Explore tab + Map pins
  const filteredSites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SITES.filter((site) => {
      if (selectedZone !== 'all' && site.zoneId !== selectedZone) return false;
      if (selectedCategory !== 'all' && site.category !== selectedCategory) return false;
      if (freeOnly && site.costType !== 'free') return false;
      if (walkingOnly && !site.walkingFromHaram) return false;
      if (!q) return true;

      const zone = ZONE_BY_ID[site.zoneId];
      const hay = [
        site.nameId,
        site.arabic,
        site.transliteration,
        site.summary,
        site.history,
        site.era,
        zone.code,
        zone.name,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, selectedZone, selectedCategory, freeOnly, walkingOnly]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedZone !== 'all' ||
    selectedCategory !== 'all' ||
    freeOnly ||
    walkingOnly;

  const activeCuratedRoute = useMemo(
    () => CURATED_ROUTES.find((r) => r.id === activeCuratedRouteId) ?? null,
    [activeCuratedRouteId]
  );

  // Determine active route stop IDs & stops
  const activeRouteStopIds = useMemo(() => {
    if (activeRouteSource === 'curated' && activeCuratedRoute) {
      return activeCuratedRoute.stopIds;
    }
    if (activeRouteSource === 'wishlist' && wishlist.stopIds.length > 0) {
      return wishlist.stopIds;
    }
    return [];
  }, [activeRouteSource, activeCuratedRoute, wishlist.stopIds]);

  const activeRouteStops = useMemo(
    () => activeRouteStopIds.map((id) => SITE_BY_ID[id]).filter((s): s is Site => Boolean(s)),
    [activeRouteStopIds]
  );

  const activeRouteColor = useMemo(() => {
    if (activeRouteSource === 'curated' && activeCuratedRoute) {
      return ZONE_BY_ID[activeCuratedRoute.zoneId]?.color ?? '#10B981';
    }
    return '#10B981';
  }, [activeRouteSource, activeCuratedRoute]);

  // Automatically switch to wishlist route when user switches to Wishlist tab and has stops
  useEffect(() => {
    if (activeTab === 'wishlist' && wishlist.stopIds.length >= 2) {
      setActiveRouteSource('wishlist');
      setActiveCuratedRouteId(null);
    } else if (activeTab === 'wishlist' && wishlist.stopIds.length < 2 && !useGpsOrigin) {
      if (activeRouteSource === 'wishlist') {
        setComputedRoute(null);
        setActiveLegIndex(null);
      }
    }
  }, [activeTab, wishlist.stopIds.length, useGpsOrigin, activeRouteSource]);

  // Recompute real street-snapped route whenever active route stops, mode, or GPS origin change
  useEffect(() => {
    const origin = activeRouteSource === 'wishlist' && useGpsOrigin ? geo.coords : null;
    const nodeCount = activeRouteStops.length + (origin ? 1 : 0);

    if (activeRouteSource === 'none' || nodeCount < 2) {
      setComputedRoute(null);
      setActiveLegIndex(null);
      return;
    }

    let cancelled = false;
    setIsRouting(true);
    setActiveLegIndex(null);

    computeStreetRoute({
      stops: activeRouteStops,
      travelMode,
      originCoords: origin,
      optimizeWaypoints: false,
    })
      .then((res) => {
        if (cancelled) return;
        setComputedRoute(res);
        if (res?.fullPath.length) {
          mapHandleRef.current?.fitPath(res.fullPath);
        }
      })
      .finally(() => {
        if (!cancelled) setIsRouting(false);
      });

    return () => {
      cancelled = true;
    };
  }, [mapsReady, activeRouteSource, activeRouteStops, travelMode, useGpsOrigin, geo.coords]);

  // Handlers
  const handleSelectZone = useCallback(
    (zone: ZoneId | 'all') => {
      setSelectedZone(zone);
      setActiveRouteSource('none');
      setActiveCuratedRouteId(null);
      setActiveTab('explore');
      mapHandleRef.current?.fitZone(zone, SITES);
    },
    []
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedZone('all');
    setSelectedCategory('all');
    setFreeOnly(false);
    setWalkingOnly(false);
    mapHandleRef.current?.fitSites(SITES);
  }, []);

  const handleSelectSite = useCallback(
    (site: Site) => {
      setSelectedSiteId(site.id);
      prioritizePhoto(site);
      mapHandleRef.current?.flyToSite(site);
      if (window.innerWidth < 768) {
        setSheetSnap('peek');
      }
    },
    [prioritizePhoto]
  );

  const handleActivateCuratedRoute = useCallback(
    (route: CuratedRoute) => {
      setActiveCuratedRouteId(route.id);
      setActiveRouteSource('curated');
      setGuidedStopIndex(0);
      setSelectedSiteId(null);
      // Use driving for longer northern/west/museum loops, walking for Zone 1 & 2
      setTravelMode(route.zoneId === 'zone-1' || route.zoneId === 'zone-2' ? 'WALKING' : 'DRIVING');
      if (window.innerWidth < 768) {
        setSheetSnap('peek');
      }
    },
    []
  );

  const handleLoadCuratedToWishlist = useCallback(
    (route: CuratedRoute) => {
      wishlist.replaceStops(route.stopIds);
      setActiveCuratedRouteId(null);
      setActiveRouteSource('wishlist');
      setActiveTab('wishlist');
    },
    [wishlist]
  );

  const handleGuidedIndex = useCallback(
    (idx: number) => {
      setGuidedStopIndex(idx);
      const stop = activeRouteStops[idx];
      if (stop) {
        setSelectedSiteId(stop.id);
        prioritizePhoto(stop);
        mapHandleRef.current?.flyToSite(stop, 16.5);
      }
    },
    [activeRouteStops, prioritizePhoto]
  );

  const handleExitRoute = useCallback(() => {
    setActiveRouteSource('none');
    setActiveCuratedRouteId(null);
    setComputedRoute(null);
    setActiveLegIndex(null);
  }, []);

  const handleToggleGpsOrigin = useCallback(async () => {
    if (useGpsOrigin) {
      setUseGpsOrigin(false);
      return;
    }
    const found = geo.coords ?? (await geo.locateMe());
    if (found) {
      setUseGpsOrigin(true);
      setActiveRouteSource('wishlist');
    }
  }, [useGpsOrigin, geo]);

  const handleLocateMe = useCallback(async () => {
    const found = await geo.locateMe();
    if (found) {
      mapHandleRef.current?.flyToCoords(found, 15.5);
    }
  }, [geo]);

  const handleOptimizeWishlist = useCallback(async () => {
    if (wishlist.stops.length < 2) return;
    setIsRouting(true);
    const origin = useGpsOrigin ? geo.coords : null;
    const optimized = await computeStreetRoute({
      stops: wishlist.stops,
      travelMode,
      originCoords: origin,
      optimizeWaypoints: true,
    });

    if (optimized && !optimized.isFallbackGeodesic && optimized.stopOrderIds.length === wishlist.stops.length) {
      wishlist.replaceStops(optimized.stopOrderIds);
      setComputedRoute(optimized);
      if (optimized.fullPath.length) {
        mapHandleRef.current?.fitPath(optimized.fullPath);
      }
    } else {
      const localSorted = optimizeStopsNearestNeighbor(wishlist.stops, origin);
      wishlist.replaceStops(localSorted.map((s) => s.id));
    }
    setIsRouting(false);
  }, [wishlist, useGpsOrigin, geo.coords, travelMode]);

  const handleSelectLeg = useCallback(
    (idx: number) => {
      setActiveLegIndex(idx);
      const leg = computedRoute?.legs[idx];
      if (leg) {
        mapHandleRef.current?.fitLeg(leg);
        if (window.innerWidth < 768) {
          setSheetSnap('peek');
        }
      }
    },
    [computedRoute]
  );

  const handleFitView = useCallback(() => {
    if (computedRoute?.fullPath.length) {
      mapHandleRef.current?.fitPath(computedRoute.fullPath);
    } else {
      mapHandleRef.current?.fitSites(filteredSites.length > 0 ? filteredSites : SITES);
    }
  }, [computedRoute, filteredSites]);

  const selectedSite = selectedSiteId ? SITE_BY_ID[selectedSiteId] ?? null : null;

  // Previous stop in active route (for showing distance from previous stop in detail card)
  const previousStop = useMemo(() => {
    if (!selectedSite || activeRouteStops.length < 2) return null;
    const idx = activeRouteStops.findIndex((s) => s.id === selectedSite.id);
    return idx > 0 ? activeRouteStops[idx - 1] : null;
  }, [selectedSite, activeRouteStops]);

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-parchment-100 text-stone-900 dark:bg-obsidian-900 dark:text-stone-100">
      {/* Full-Bleed 100vw x 100dvh Interactive Google Vector Map */}
      <MapCanvas
        ref={mapHandleRef}
        mapsReady={mapsReady}
        mapId={mapId}
        theme={theme}
        visibleSites={filteredSites}
        photos={photos}
        selectedSiteId={selectedSiteId}
        hoveredSiteId={hoveredSiteId}
        activeRouteStopIds={activeRouteStopIds}
        computedRoute={computedRoute}
        activeLegIndex={activeLegIndex}
        activeRouteColor={activeRouteColor}
        userCoords={geo.coords}
        showLabels={showLabels}
        is3D={is3D}
        sidebarOpen={sidebarOpen}
        onSelectSite={handleSelectSite}
        onMapClickBackground={() => setSelectedSiteId(null)}
      />

      {/* Graceful Missing / Auth Error Banner */}
      {mapError && <ApiKeyBanner reason={mapError} />}

      {/* Top Floating Glassmorphic Command Bar */}
      <TopCommandBar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (activeTab !== 'explore') setActiveTab('explore');
        }}
        selectedZone={selectedZone}
        onSelectZone={handleSelectZone}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCostModal={() => setCostModalOpen(true)}
      />

      {/* Left Floating Sidebar (Desktop) / Swipeable Bottom Sheet (Mobile) */}
      <ExplorerPanel
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'explore' && activeRouteSource === 'curated') {
            // keep curated route visible unless user exits it
          }
        }}
        exploreCount={filteredSites.length}
        wishlistCount={wishlist.stopIds.length}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        sheetSnap={sheetSnap}
        onChangeSnap={setSheetSnap}
        hasDetailOpen={Boolean(selectedSite)}
      >
        {activeTab === 'explore' && (
          <SiteListTab
            sites={filteredSites}
            totalCount={SITES.length}
            photos={photos}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            freeOnly={freeOnly}
            onToggleFree={() => setFreeOnly((v) => !v)}
            walkingOnly={walkingOnly}
            onToggleWalking={() => setWalkingOnly((v) => !v)}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            selectedSiteId={selectedSiteId}
            hoveredSiteId={hoveredSiteId}
            onHoverSite={setHoveredSiteId}
            onSelectSite={handleSelectSite}
            hasInWishlist={wishlist.hasStop}
            onToggleWishlist={(id) => {
              wishlist.toggleStop(id);
            }}
            isMobilePeek={sheetSnap === 'peek'}
          />
        )}

        {activeTab === 'wishlist' && (
          <WishlistTab
            stops={wishlist.stops}
            photos={photos}
            travelMode={travelMode}
            onChangeTravelMode={setTravelMode}
            useGpsOrigin={useGpsOrigin}
            geoStatus={geo.status}
            geoError={geo.error}
            userCoords={geo.coords}
            onToggleGpsOrigin={handleToggleGpsOrigin}
            computedRoute={activeRouteSource === 'wishlist' ? computedRoute : null}
            isRouting={isRouting && activeRouteSource === 'wishlist'}
            activeLegIndex={activeLegIndex}
            onSelectLeg={handleSelectLeg}
            onOptimize={handleOptimizeWishlist}
            onReorderIds={(ids) => {
              wishlist.replaceStops(ids);
              setActiveRouteSource('wishlist');
            }}
            onMoveStop={(from, to) => {
              wishlist.moveStop(from, to);
              setActiveRouteSource('wishlist');
            }}
            onRemoveStop={wishlist.removeStop}
            onClearWishlist={() => {
              wishlist.clearWishlist();
              if (activeRouteSource === 'wishlist') handleExitRoute();
            }}
            onSelectSite={handleSelectSite}
            onGetShareUrl={wishlist.getShareUrl}
            onBrowseExplore={() => setActiveTab('explore')}
            onBrowseCurated={() => setActiveTab('routes')}
          />
        )}

        {activeTab === 'routes' && (
          <CuratedRoutesTab
            activeCuratedRouteId={activeCuratedRouteId}
            onActivateRoute={handleActivateCuratedRoute}
            onLoadToWishlist={handleLoadCuratedToWishlist}
            onSelectSite={handleSelectSite}
          />
        )}
      </ExplorerPanel>

      {/* Floating Glassmorphic Place Detail Card */}
      <PlaceDetailSheet
        site={selectedSite}
        photoUrl={selectedSite ? photos[selectedSite.id] : ''}
        inWishlist={selectedSite ? wishlist.hasStop(selectedSite.id) : false}
        sidebarOpen={sidebarOpen}
        userCoords={geo.coords}
        previousStop={previousStop}
        onToggleWishlist={wishlist.toggleStop}
        onClose={() => setSelectedSiteId(null)}
      />

      {/* Guided Tour Prev / Next Bar when Curated Route is active */}
      {activeRouteSource === 'curated' && activeCuratedRoute && (
        <GuidedTourBar
          routeTitle={activeCuratedRoute.title}
          stops={activeRouteStops}
          currentIndex={guidedStopIndex}
          sheetSnap={sheetSnap}
          hasDetailOpen={Boolean(selectedSite)}
          onSelectIndex={handleGuidedIndex}
          onExit={handleExitRoute}
        />
      )}

      {/* Floating Bottom-Right Map Navigation Controls */}
      <MapControls
        geoStatus={geo.status}
        hasActiveRoute={Boolean(computedRoute)}
        showLabels={showLabels}
        is3D={is3D}
        sheetSnap={sheetSnap}
        hasDetailOpen={Boolean(selectedSite)}
        onLocateMe={handleLocateMe}
        onFitView={handleFitView}
        onToggleLabels={() => setShowLabels((v) => !v)}
        onToggle3D={() => setIs3D((v) => !v)}
        onZoomIn={() => mapHandleRef.current?.zoomIn()}
        onZoomOut={() => mapHandleRef.current?.zoomOut()}
      />

      {/* Floating SAR Cost & Transport Guide Modal */}
      <CostGuideModal open={costModalOpen} onClose={() => setCostModalOpen(false)} />
    </div>
  );
}
