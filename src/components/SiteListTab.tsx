import { motion } from 'framer-motion';
import {
  Check,
  Coffee,
  Droplets,
  Footprints,
  Landmark,
  Mountain,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Building2,
} from 'lucide-react';
import { CATEGORIES, ZONE_BY_ID } from '../data/sites';
import type { CategoryId, Site } from '../types';

const CATEGORY_STYLE: Record<
  CategoryId,
  { icon: typeof Coffee; activeClass: string; idleAccent: string }
> = {
  mosque: {
    icon: Landmark,
    activeClass: 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-obsidian-950',
    idleAccent: 'text-emerald-700 dark:text-emerald-400',
  },
  well_oasis: {
    icon: Droplets,
    activeClass: 'bg-teal-600 text-white dark:bg-teal-400 dark:text-obsidian-950',
    idleAccent: 'text-teal-700 dark:text-teal-400',
  },
  sirah_battle: {
    icon: Mountain,
    activeClass: 'bg-amber-700 text-white dark:bg-champagne-400 dark:text-obsidian-950',
    idleAccent: 'text-amber-700 dark:text-champagne-400',
  },
  ottoman_museum: {
    icon: Building2,
    activeClass: 'bg-yellow-700 text-white dark:bg-amber-400 dark:text-obsidian-950',
    idleAccent: 'text-yellow-700 dark:text-amber-300',
  },
  cafe_culinary: {
    icon: Coffee,
    activeClass: 'bg-orange-700 text-white dark:bg-orange-400 dark:text-obsidian-950',
    idleAccent: 'text-orange-700 dark:text-orange-300',
  },
  shopping_souvenir: {
    icon: ShoppingBag,
    activeClass: 'bg-violet-700 text-white dark:bg-violet-400 dark:text-obsidian-950',
    idleAccent: 'text-violet-700 dark:text-violet-300',
  },
};

interface SiteListTabProps {
  sites: Site[];
  totalCount: number;
  photos: Record<string, string>;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  freeOnly: boolean;
  onToggleFree: () => void;
  walkingOnly: boolean;
  onToggleWalking: () => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  selectedSiteId: string | null;
  hoveredSiteId: string | null;
  onHoverSite: (id: string | null) => void;
  onSelectSite: (site: Site) => void;
  hasInWishlist: (id: string) => boolean;
  onToggleWishlist: (id: string) => void;
  isMobilePeek?: boolean;
}

const ACCESS_TONE: Record<Site['accessStatus'], string> = {
  open: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300',
  prayer_hours: 'bg-stone-500/15 text-stone-700 border-stone-500/25 dark:text-stone-300',
  exterior_only: 'bg-stone-500/15 text-stone-700 border-stone-500/25 dark:text-stone-300',
  restricted_exterior: 'bg-amber-500/15 text-amber-800 border-amber-500/30 dark:text-amber-300',
  temp_closed: 'bg-rose-500/15 text-rose-800 border-rose-500/30 dark:text-rose-300',
  booking_check: 'bg-amber-500/15 text-amber-800 border-amber-500/30 dark:text-amber-300',
};

export function SiteListTab({
  sites,
  totalCount,
  photos,
  selectedCategory,
  onSelectCategory,
  freeOnly,
  onToggleFree,
  walkingOnly,
  onToggleWalking,
  hasActiveFilters,
  onResetFilters,
  selectedSiteId,
  hoveredSiteId,
  onHoverSite,
  onSelectSite,
  hasInWishlist,
  onToggleWishlist,
  isMobilePeek = false,
}: SiteListTabProps) {
  return (
    <div className="flex h-full flex-col">
      {/* Compact Filter Strip (hidden on mobile while in peek state so the first card peeks cleanly) */}
      <div
        className={`shrink-0 space-y-2 border-b border-stone-900/10 px-3.5 pb-3 pt-2 dark:border-white/10 ${
          isMobilePeek ? 'hidden md:block' : 'block'
        }`}
      >
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pr-7 [mask-image:linear-gradient(to_right,black_88%,transparent)]">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`min-h-[44px] shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors md:min-h-0 md:h-8 md:px-3 ${
              selectedCategory === 'all'
                ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-obsidian-950'
                : 'border border-stone-900/10 bg-white/60 text-stone-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:bg-white/10'
            }`}
          >
            Semua
          </button>
          {CATEGORIES.map((cat) => {
            const style = CATEGORY_STYLE[cat.id];
            const Icon = style.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={active}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors md:min-h-0 md:h-8 md:px-3 ${
                  active
                    ? style.activeClass
                    : 'border border-stone-900/10 bg-white/60 text-stone-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:bg-white/10'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? '' : style.idleAccent}`} />
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleFree}
              aria-pressed={freeOnly}
              className={`flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all md:min-h-0 md:h-8 md:rounded-lg md:px-2.5 ${
                freeOnly
                  ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                  : 'border-stone-900/10 bg-white/50 text-stone-600 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-300'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Gratis Saja
            </button>
            <button
              type="button"
              onClick={onToggleWalking}
              aria-pressed={walkingOnly}
              className={`flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all md:min-h-0 md:h-8 md:rounded-lg md:px-2.5 ${
                walkingOnly
                  ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                  : 'border-stone-900/10 bg-white/50 text-stone-600 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-300'
              }`}
            >
              <Footprints className="h-3.5 w-3.5" />
              Jalan Kaki
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-stone-600 dark:text-stone-400">
              {sites.length}/{totalCount}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-amber-700 hover:bg-amber-500/10 dark:text-champagne-400 md:min-h-0 md:h-7 md:px-2"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Site Cards List */}
      <div className="thin-scroll flex-1 space-y-2.5 overflow-y-auto p-3.5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {sites.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-900/15 p-6 text-center text-sm text-stone-500 dark:border-white/15 dark:text-stone-400">
            Tidak ada situs yang cocok dengan filter ini.
            <div className="mt-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white dark:bg-emerald-500 dark:text-obsidian-950"
              >
                Reset Filter
              </button>
            </div>
          </div>
        ) : (
          sites.map((site, idx) => {
            const zone = ZONE_BY_ID[site.zoneId];
            const isSelected = selectedSiteId === site.id;
            const isHovered = hoveredSiteId === site.id;
            const inWishlist = hasInWishlist(site.id);

            return (
              <motion.article
                key={site.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.25) }}
                onMouseEnter={() => onHoverSite(site.id)}
                onMouseLeave={() => onHoverSite(null)}
                onClick={() => onSelectSite(site)}
                className={`group relative flex cursor-pointer gap-3 rounded-2xl border p-2.5 transition-all ${
                  isSelected
                    ? 'border-emerald-500/70 bg-emerald-500/10 shadow-md dark:border-champagne-400/60 dark:bg-emerald-500/12'
                    : isHovered
                      ? 'border-stone-900/20 bg-white/90 dark:border-white/20 dark:bg-white/[0.08]'
                      : 'border-stone-900/10 bg-white/65 hover:border-stone-900/20 hover:bg-white/90 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/20 dark:hover:bg-white/[0.07]'
                }`}
              >
                {/* Thumbnail */}
                <div className="relative h-[82px] w-[82px] shrink-0 overflow-hidden rounded-xl border border-stone-900/10 dark:border-white/10">
                  <img
                    src={photos[site.id]}
                    alt={site.nameId}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className="absolute left-1.5 top-1.5 rounded-md px-1.5 py-0.5 font-mono text-xs font-bold leading-none text-white shadow"
                    style={{ backgroundColor: zone.color }}
                  >
                    {site.index}
                  </span>
                </div>

                {/* Metadata */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="line-clamp-2 text-sm font-bold leading-snug">{site.nameId}</h3>
                      <p
                        className="font-arabic truncate text-sm text-emerald-700 dark:text-champagne-300"
                        lang="ar"
                        dir="rtl"
                      >
                        {site.arabic}
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.86 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(site.id);
                      }}
                      title={inWishlist ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist & Rute'}
                      aria-label={inWishlist ? `Hapus ${site.nameId} dari Wishlist` : `Tambah ${site.nameId} ke Wishlist`}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        inWishlist
                          ? 'border-emerald-500 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-obsidian-950'
                          : 'border-stone-900/15 bg-white/70 text-stone-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-stone-200 dark:hover:border-champagne-400 dark:hover:text-champagne-300'
                      }`}
                    >
                      {inWishlist ? <Check className="h-4 w-4 stroke-[2.5]" /> : <Plus className="h-5 w-5" />}
                    </motion.button>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md border border-stone-900/10 bg-stone-900/5 px-2 py-0.5 font-mono text-xs font-semibold dark:border-white/10 dark:bg-white/5">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: zone.color }} />
                      {zone.code}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${
                        site.costType === 'free'
                          ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                          : 'border-amber-500/30 bg-amber-500/15 text-amber-800 dark:text-champagne-300'
                      }`}
                    >
                      {site.costLabel}
                    </span>
                    <span className={`rounded-md border px-2 py-0.5 text-xs font-medium leading-snug ${ACCESS_TONE[site.accessStatus]}`}>
                      {site.accessBadge}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })
        )}
      </div>
    </div>
  );
}
