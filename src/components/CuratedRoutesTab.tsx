import { BookmarkPlus, Clock, Navigation, Play, Sun, Wallet } from 'lucide-react';
import { CURATED_ROUTES } from '../data/routes';
import { SITE_BY_ID, ZONE_BY_ID } from '../data/sites';
import type { CuratedRoute, Site } from '../types';

interface CuratedRoutesTabProps {
  activeCuratedRouteId: string | null;
  onActivateRoute: (route: CuratedRoute) => void;
  onLoadToWishlist: (route: CuratedRoute) => void;
  onSelectSite: (site: Site) => void;
}

export function CuratedRoutesTab({
  activeCuratedRouteId,
  onActivateRoute,
  onLoadToWishlist,
  onSelectSite,
}: CuratedRoutesTabProps) {
  return (
    <div className="thin-scroll h-full space-y-3 overflow-y-auto p-3.5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
        Lima rute setengah hari yang dikelompokkan berdasarkan kedekatan geografis. Pilih rute untuk menganimasikan jalur jalan sebenarnya di peta dan memulai panduan berurutan.
      </p>

      {CURATED_ROUTES.map((route) => {
        const zone = ZONE_BY_ID[route.zoneId];
        const isActive = activeCuratedRouteId === route.id;
        const stops = route.stopIds.map((id) => SITE_BY_ID[id]).filter(Boolean);

        return (
          <article
            key={route.id}
            className={`overflow-hidden rounded-2xl border transition-all ${
              isActive
                ? 'border-emerald-500/70 bg-emerald-500/10 shadow-md dark:border-champagne-400/60 dark:bg-emerald-500/10'
                : 'border-stone-900/10 bg-white/70 dark:border-white/10 dark:bg-white/[0.03]'
            }`}
          >
            <div className="h-1.5 w-full" style={{ backgroundColor: zone.color }} />

            <div className="p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: zone.color }} />
                    {zone.code} · {stops.length} Titik
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold leading-snug">{route.title}</h3>
                </div>
                {isActive && (
                  <span className="shrink-0 rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-semibold text-white dark:bg-champagne-400 dark:text-obsidian-950">
                    Aktif
                  </span>
                )}
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-xs">
                <div className="flex items-start gap-1.5 rounded-xl bg-stone-900/5 p-2.5 dark:bg-white/5">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="leading-snug">{route.duration}</span>
                </div>
                <div className="flex items-start gap-1.5 rounded-xl bg-stone-900/5 p-2.5 dark:bg-white/5">
                  <Wallet className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-champagne-400" />
                  <span className="leading-snug">{route.cost}</span>
                </div>
                <div className="col-span-2 flex items-start gap-1.5 rounded-xl bg-stone-900/5 p-2.5 dark:bg-white/5">
                  <Sun className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-champagne-400" />
                  <span className="leading-snug">
                    <strong>Waktu terbaik:</strong> {route.bestTime}
                  </span>
                </div>
                <div className="col-span-2 flex items-start gap-1.5 rounded-xl bg-stone-900/5 p-2.5 dark:bg-white/5">
                  <Navigation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="leading-snug">{route.transport}</span>
                </div>
              </div>

              {/* Numbered Stop Chips (natural wrapping so full site names stay legible) */}
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {stops.map((stop, idx) => (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => onSelectSite(stop)}
                    className="inline-flex min-h-[36px] items-start gap-1.5 rounded-lg border border-stone-900/10 bg-white/80 px-2.5 py-1.5 text-left text-xs font-medium leading-snug transition-colors hover:border-emerald-500 dark:border-white/10 dark:bg-obsidian-950/60 dark:hover:border-champagne-400"
                  >
                    <span className="shrink-0 font-mono text-xs font-bold text-emerald-700 dark:text-champagne-400">
                      {idx + 1}.
                    </span>
                    <span className="line-clamp-2">{stop.nameId}</span>
                  </button>
                ))}
              </div>

              <p className="mt-2.5 border-l-2 border-emerald-600/40 pl-2.5 text-xs leading-relaxed text-stone-600 dark:border-champagne-400/40 dark:text-stone-300">
                {route.notes}
              </p>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onActivateRoute(route)}
                  className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-obsidian-950 dark:hover:bg-emerald-400 md:h-10 md:min-h-0"
                >
                  <Play className="h-3.5 w-3.5 shrink-0 fill-current" />
                  <span>Tampilkan Rute di Peta</span>
                </button>
                <button
                  type="button"
                  onClick={() => onLoadToWishlist(route)}
                  title="Muat ke Wishlist Saya untuk kustomisasi"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-stone-900/15 bg-white/70 px-3.5 text-xs font-semibold text-stone-800 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10 md:h-10 md:min-h-0"
                >
                  <BookmarkPlus className="h-4 w-4 shrink-0" />
                  <span>Muat ke Wishlist</span>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
