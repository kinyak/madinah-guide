import {
  Box,
  Compass,
  Crosshair,
  Loader2,
  Maximize2,
  Minus,
  Plus,
  Tag,
  Tags,
} from 'lucide-react';
import type { GeoStatus } from '../hooks/useGeolocation';
import type { BottomSheetSnap } from '../types';

interface MapControlsProps {
  geoStatus: GeoStatus;
  hasActiveRoute: boolean;
  showLabels: boolean;
  is3D: boolean;
  sheetSnap: BottomSheetSnap;
  hasDetailOpen: boolean;
  onLocateMe: () => void;
  onFitView: () => void;
  onToggleLabels: () => void;
  onToggle3D: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

export function MapControls({
  geoStatus,
  hasActiveRoute,
  showLabels,
  is3D,
  sheetSnap,
  hasDetailOpen,
  onLocateMe,
  onFitView,
  onToggleLabels,
  onToggle3D,
  onZoomIn,
  onZoomOut,
}: MapControlsProps) {
  const btnBase =
    'group relative flex h-11 w-11 items-center justify-center rounded-xl transition-all active:scale-95';

  // Hide controls cleanly on mobile whenever the bottom sheet expands beyond peek or detail sheet is open
  const hideOnMobile = sheetSnap !== 'peek' || hasDetailOpen;

  return (
    <div
      className={`fixed bottom-[calc(24dvh+12px)] right-3 z-20 flex flex-col gap-2 transition-all duration-200 md:bottom-6 md:right-5 md:translate-y-0 md:opacity-100 md:pointer-events-auto ${
        hideOnMobile
          ? 'pointer-events-none translate-y-2 opacity-0'
          : 'pointer-events-auto translate-y-0 opacity-100'
      }`}
      aria-label="Kontrol peta"
    >
      <div className="glass-panel flex flex-col gap-1 rounded-2xl p-1.5">
        <button
          type="button"
          onClick={onLocateMe}
          title="Lokasi Saya (GPS)"
          aria-label="Lokasi Saya (GPS)"
          className={`${btnBase} ${
            geoStatus === 'active'
              ? 'bg-sky-500/20 text-sky-500 dark:text-sky-400'
              : 'hover:bg-stone-900/5 dark:hover:bg-white/10'
          }`}
        >
          {geoStatus === 'loading' ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Crosshair className="h-5 w-5" />
          )}
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-obsidian-950/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
            Lokasi Saya (GPS)
          </span>
        </button>

        <button
          type="button"
          onClick={onFitView}
          title={hasActiveRoute ? 'Fokuskan Rute Aktif' : 'Tampilkan Semua Penanda'}
          aria-label={hasActiveRoute ? 'Fokuskan Rute Aktif' : 'Tampilkan Semua Penanda'}
          className={`${btnBase} hover:bg-stone-900/5 dark:hover:bg-white/10`}
        >
          <Maximize2 className="h-4 w-4" />
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-obsidian-950/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
            {hasActiveRoute ? 'Fokuskan Rute Aktif' : 'Fokuskan Semua Situs'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleLabels}
          title={showLabels ? 'Mode Pin Ringkas' : 'Tampilkan Label Nama'}
          aria-label={showLabels ? 'Mode Pin Ringkas' : 'Tampilkan Label Nama'}
          className={`${btnBase} ${
            showLabels
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
              : 'hover:bg-stone-900/5 dark:hover:bg-white/10'
          }`}
        >
          {showLabels ? <Tags className="h-4 w-4" /> : <Tag className="h-4 w-4" />}
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-obsidian-950/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
            {showLabels ? 'Label Penuh: Aktif' : 'Pin Ringkas: Aktif'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggle3D}
          title={is3D ? 'Beralih ke Tampilan 2D (0°)' : 'Beralih ke Tampilan 3D (45°)'}
          aria-label={is3D ? 'Tampilan 2D' : 'Tampilan 3D 45 derajat'}
          className={`${btnBase} ${
            is3D
              ? 'bg-amber-500/20 text-amber-700 dark:text-champagne-400'
              : 'hover:bg-stone-900/5 dark:hover:bg-white/10'
          }`}
        >
          {is3D ? <Box className="h-4 w-4" /> : <Compass className="h-4 w-4" />}
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-lg bg-obsidian-950/90 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
            {is3D ? 'Sudut 3D (45°)' : 'Sudut 2D (0°)'}
          </span>
        </button>
      </div>

      <div className="glass-panel flex flex-col overflow-hidden rounded-2xl p-1">
        <button
          type="button"
          onClick={onZoomIn}
          title="Perbesar"
          aria-label="Perbesar peta"
          className={`${btnBase} h-10 hover:bg-stone-900/5 dark:hover:bg-white/10`}
        >
          <Plus className="h-4 w-4" />
        </button>
        <div className="mx-2 h-px bg-stone-900/10 dark:bg-white/10" />
        <button
          type="button"
          onClick={onZoomOut}
          title="Perkecil"
          aria-label="Perkecil peta"
          className={`${btnBase} h-10 hover:bg-stone-900/5 dark:hover:bg-white/10`}
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
