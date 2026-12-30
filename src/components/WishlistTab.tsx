import { Reorder } from 'framer-motion';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Car,
  Check,
  Compass,
  ExternalLink,
  Footprints,
  GripVertical,
  Loader2,
  MapPin,
  Route,
  Share2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { ZONE_BY_ID } from '../data/sites';
import type { GeoStatus } from '../hooks/useGeolocation';
import { buildGoogleMapsExportUrl, formatDistance, formatDuration } from '../lib/routing';
import type { ComputedRoute, LatLngLiteral, Site, TravelMode } from '../types';

interface WishlistTabProps {
  stops: Site[];
  photos: Record<string, string>;
  travelMode: TravelMode;
  onChangeTravelMode: (mode: TravelMode) => void;
  useGpsOrigin: boolean;
  geoStatus: GeoStatus;
  geoError: string | null;
  userCoords: LatLngLiteral | null;
  onToggleGpsOrigin: () => void;
  computedRoute: ComputedRoute | null;
  isRouting: boolean;
  activeLegIndex: number | null;
  onSelectLeg: (idx: number) => void;
  onOptimize: () => void;
  onReorderIds: (nextIds: string[]) => void;
  onMoveStop: (from: number, to: number) => void;
  onRemoveStop: (id: string) => void;
  onClearWishlist: () => void;
  onSelectSite: (site: Site) => void;
  onGetShareUrl: () => string;
  onBrowseExplore: () => void;
  onBrowseCurated: () => void;
}

export function WishlistTab({
  stops,
  photos,
  travelMode,
  onChangeTravelMode,
  useGpsOrigin,
  geoStatus,
  geoError,
  userCoords,
  onToggleGpsOrigin,
  computedRoute,
  isRouting,
  activeLegIndex,
  onSelectLeg,
  onOptimize,
  onReorderIds,
  onMoveStop,
  onRemoveStop,
  onClearWishlist,
  onSelectSite,
  onGetShareUrl,
  onBrowseExplore,
  onBrowseCurated,
}: WishlistTabProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = onGetShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Salin tautan rute Anda:', url);
    }
  };

  const exportUrl = buildGoogleMapsExportUrl(stops, travelMode, useGpsOrigin ? userCoords : null);

  return (
    <div className="flex h-full flex-col">
      {/* Controls Header */}
      <div className="shrink-0 space-y-2.5 border-b border-stone-900/10 px-3.5 pb-3 pt-2 dark:border-white/10">
        {/* Travel Mode Switcher */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-stone-900/5 p-1 dark:bg-white/5">
          <button
            type="button"
            onClick={() => onChangeTravelMode('WALKING')}
            aria-pressed={travelMode === 'WALKING'}
            className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all md:min-h-0 md:h-9 ${
              travelMode === 'WALKING'
                ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-obsidian-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white'
            }`}
          >
            <Footprints className="h-3.5 w-3.5" />
            Jalan Kaki
          </button>
          <button
            type="button"
            onClick={() => onChangeTravelMode('DRIVING')}
            aria-pressed={travelMode === 'DRIVING'}
            className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-all md:min-h-0 md:h-9 ${
              travelMode === 'DRIVING'
                ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-obsidian-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white'
            }`}
          >
            <Car className="h-3.5 w-3.5" />
            Berkendara / Taksi
          </button>
        </div>

        {/* GPS Origin Toggle */}
        <button
          type="button"
          onClick={onToggleGpsOrigin}
          aria-pressed={useGpsOrigin}
          className={`flex min-h-[44px] w-full items-center justify-between rounded-xl border px-3 text-xs font-semibold transition-all md:min-h-0 md:h-10 ${
            useGpsOrigin
              ? 'border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-300'
              : 'border-stone-900/10 bg-white/50 text-stone-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-300'
          }`}
        >
          <span className="flex items-center gap-2">
            {geoStatus === 'loading' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Compass className="h-4 w-4" />
            )}
            Mulai dari Lokasi Saya (GPS)
          </span>
          <span className="font-mono text-xs uppercase">
            {useGpsOrigin ? (userCoords ? 'Aktif' : 'Mencari...') : 'Mati'}
          </span>
        </button>

        {geoError && (
          <p className="flex items-start gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-2.5 py-2 text-xs leading-snug text-amber-800 dark:text-amber-300">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{geoError}</span>
          </p>
        )}

        {/* Action Row */}
        {stops.length > 0 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={stops.length < 2 || isRouting}
              onClick={onOptimize}
              className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-amber-600/30 bg-amber-500/12 px-2.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-500/20 disabled:opacity-40 dark:border-champagne-400/30 dark:bg-champagne-400/15 dark:text-champagne-300 md:min-h-0 md:h-9"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Optimalkan Urutan
            </button>

            <button
              type="button"
              onClick={handleShare}
              title="Salin tautan rute"
              className="flex min-h-[44px] items-center gap-1 rounded-xl border border-stone-900/10 bg-white/60 px-3 text-xs font-semibold text-stone-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-200 md:min-h-0 md:h-9 md:px-2.5"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? 'Tersalin' : 'Bagikan'}
            </button>

            <button
              type="button"
              onClick={onClearWishlist}
              title="Kosongkan wishlist"
              aria-label="Kosongkan wishlist"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 dark:text-rose-300 md:h-9 md:w-9"
            >
              <Trash2 className="h-4 w-4 md:h-3.5 md:w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Scrollable Body */}
      <div className="thin-scroll flex-1 space-y-3 overflow-y-auto p-3.5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {stops.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-900/15 p-5 text-center dark:border-white/15">
            <Route className="mx-auto h-8 w-8 text-emerald-600/70 dark:text-champagne-400/80" />
            <h3 className="mt-2.5 text-sm font-bold">Rute Kustom Anda Masih Kosong</h3>
            <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
              Tambahkan situs dari tab <strong>Jelajah</strong> menggunakan tombol <strong>+</strong>, atau muat salah satu dari 5 rute kurasi untuk disesuaikan.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={onBrowseExplore}
                className="min-h-[44px] rounded-xl bg-emerald-600 text-xs font-semibold text-white dark:bg-emerald-500 dark:text-obsidian-950 md:h-10 md:min-h-0"
              >
                Pilih dari 34 Situs
              </button>
              <button
                type="button"
                onClick={onBrowseCurated}
                className="min-h-[44px] rounded-xl border border-stone-900/15 text-xs font-semibold dark:border-white/15 md:h-10 md:min-h-0"
              >
                Lihat 5 Rute Kurasi
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Live Route Summary Card */}
            {(computedRoute || isRouting) && (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 dark:border-emerald-400/25 dark:bg-emerald-500/10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Ringkasan Rute Real-Time
                  </span>
                  {isRouting && <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-500" />}
                </div>

                {computedRoute && (
                  <>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      <div className="rounded-xl bg-white/70 p-2 text-center dark:bg-obsidian-950/60">
                        <p className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                          {formatDistance(computedRoute.totalDistanceMeters)}
                        </p>
                        <p className="text-xs text-stone-600 dark:text-stone-400">Total Jarak</p>
                      </div>
                      <div className="rounded-xl bg-white/70 p-2 text-center dark:bg-obsidian-950/60">
                        <p className="font-mono text-sm font-bold text-amber-700 dark:text-champagne-400">
                          {formatDuration(computedRoute.totalDurationSeconds)}
                        </p>
                        <p className="text-xs text-stone-600 dark:text-stone-400">
                          {travelMode === 'WALKING' ? 'Jalan Kaki' : 'Berkendara'}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/70 p-2 text-center dark:bg-obsidian-950/60">
                        <p className="font-mono text-sm font-bold">{stops.length}</p>
                        <p className="text-xs text-stone-600 dark:text-stone-400">Titik Situs</p>
                      </div>
                    </div>

                    {computedRoute.isFallbackGeodesic && computedRoute.fallbackNotice && (
                      <p className="mt-2 rounded-lg bg-amber-500/15 px-2.5 py-1.5 text-xs leading-snug text-amber-800 dark:text-amber-300">
                        {computedRoute.fallbackNotice}
                      </p>
                    )}
                  </>
                )}

                <a
                  href={exportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-obsidian-950 dark:hover:bg-emerald-400 md:h-10 md:min-h-0"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Buka Navigasi di Google Maps
                </a>
              </div>
            )}

            {/* Reorderable Stops */}
            <div>
              <p className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                Urutan Kunjungan (Seret atau Panah)
              </p>

              <Reorder.Group
                axis="y"
                values={stops.map((s) => s.id)}
                onReorder={onReorderIds}
                className="space-y-2"
              >
                {stops.map((site, idx) => {
                  const zone = ZONE_BY_ID[site.zoneId];
                  return (
                    <Reorder.Item
                      key={site.id}
                      value={site.id}
                      className="flex items-center gap-2 rounded-2xl border border-stone-900/10 bg-white/75 p-2 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <div className="flex cursor-grab items-center text-stone-400 active:cursor-grabbing">
                        <GripVertical className="h-4 w-4" />
                      </div>

                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-champagne-400 to-champagne-500 font-mono text-xs font-bold text-obsidian-950">
                        {idx + 1}
                      </span>

                      <img
                        src={photos[site.id]}
                        alt={site.nameId}
                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => onSelectSite(site)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="line-clamp-2 text-xs font-bold leading-snug">{site.nameId}</p>
                        <p className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: zone.color }} />
                          <span className="font-mono text-xs">{zone.code}</span>
                          <span className="font-arabic truncate text-xs text-emerald-700 dark:text-champagne-300" lang="ar" dir="rtl">
                            {site.arabic}
                          </span>
                        </p>
                      </button>

                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onMoveStop(idx, idx - 1)}
                          aria-label={`Naikkan ${site.nameId}`}
                          className="flex h-10 w-8 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-900/5 disabled:opacity-30 dark:text-stone-400 dark:hover:bg-white/10 md:h-8 md:w-7"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === stops.length - 1}
                          onClick={() => onMoveStop(idx, idx + 1)}
                          aria-label={`Turunkan ${site.nameId}`}
                          className="flex h-10 w-8 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-900/5 disabled:opacity-30 dark:text-stone-400 dark:hover:bg-white/10 md:h-8 md:w-7"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveStop(site.id)}
                          aria-label={`Hapus ${site.nameId}`}
                          className="flex h-10 w-8 items-center justify-center rounded-lg text-rose-600 hover:bg-rose-500/10 dark:text-rose-400 md:h-8 md:w-7"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </Reorder.Item>
                  );
                })}
              </Reorder.Group>
            </div>

            {/* Per-Leg Breakdown */}
            {computedRoute && computedRoute.legs.length > 0 && (
              <div>
                <p className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                  Segmen Perjalanan (Ketuk untuk Sorot di Peta)
                </p>
                <div className="space-y-1.5">
                  {computedRoute.legs.map((leg, idx) => {
                    const active = activeLegIndex === idx;
                    return (
                      <button
                        key={`${leg.fromId}-${leg.toId}-${idx}`}
                        type="button"
                        onClick={() => onSelectLeg(idx)}
                        className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-all md:min-h-0 ${
                          active
                            ? 'border-champagne-400 bg-amber-500/15 dark:bg-champagne-400/15'
                            : 'border-stone-900/10 bg-white/55 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.07]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-1 truncate font-semibold">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span className="truncate">{leg.fromName}</span>
                            <span className="text-stone-400">→</span>
                            <span className="truncate">{leg.toName}</span>
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-semibold text-emerald-700 dark:text-champagne-300">
                          {leg.distanceText} · {leg.durationText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
