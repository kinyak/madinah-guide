import { Banknote, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ZONES } from '../data/sites';
import type { ThemeMode, ZoneId } from '../types';

interface TopCommandBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedZone: ZoneId | 'all';
  onSelectZone: (zone: ZoneId | 'all') => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCostModal: () => void;
}

export function TopCommandBar({
  searchQuery,
  onSearchChange,
  selectedZone,
  onSelectZone,
  theme,
  onToggleTheme,
  onOpenCostModal,
}: TopCommandBarProps) {
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const updateHeight = () => {
      const rect = el.getBoundingClientRect();
      // Total occupied vertical space from top of viewport to bottom of header
      const totalBottom = Math.ceil(rect.bottom);
      document.documentElement.style.setProperty('--header-h', `${totalBottom}px`);
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    window.addEventListener('resize', updateHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed left-3 right-3 top-[max(0.75rem,env(safe-area-inset-top))] z-40 flex flex-col gap-1.5 sm:gap-2"
    >
      <div className="pointer-events-auto glass-panel flex flex-wrap items-center gap-1.5 rounded-2xl px-2.5 py-1.5 sm:gap-2 sm:px-3 sm:py-2 lg:flex-nowrap">
        {/* Compact Brand Mark */}
        <div className="flex shrink-0 items-center gap-2 pr-1 sm:gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-600/30 bg-emerald-600/15 text-emerald-700 dark:border-champagne-400/30 dark:bg-emerald-500/15 dark:text-champagne-400 sm:h-10 sm:w-10">
            <svg viewBox="0 0 36 42" className="h-5 w-4 sm:h-6 sm:w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 39V20C6 11 15 5 18 3C21 5 30 11 30 20V39Z" />
              <path d="M18 13L23 18L18 23L13 18Z" />
            </svg>
          </div>
          <div className="leading-tight">
            <h1 className="text-sm font-bold tracking-tight sm:text-[15px]">Jejak Sejarah Madinah</h1>
            <p className="font-arabic hidden text-xs text-emerald-700 dark:text-champagne-400 sm:block" lang="ar" dir="rtl">
              المدينة المنورة
            </p>
          </div>
        </div>

        {/* Instant Search (16px on mobile to prevent iOS Safari auto-zoom) */}
        <div className="relative order-3 w-full flex-1 lg:order-none lg:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari situs, Arab, zona, atau kisah Sirah..."
            aria-label="Cari situs sejarah Madinah"
            className="h-11 w-full rounded-xl border border-stone-900/15 bg-white/75 pl-9 pr-10 text-base text-stone-900 placeholder:text-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-white/10 dark:bg-obsidian-950/60 dark:text-stone-100 dark:placeholder:text-stone-500 sm:h-10 sm:text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-500/15 hover:text-stone-700 dark:hover:text-white sm:h-7 sm:w-7"
            >
              <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
          )}
        </div>

        {/* Zone Jump Pills (Desktop inline) */}
        <div className="no-scrollbar hidden items-center gap-1.5 overflow-x-auto xl:flex" role="group" aria-label="Lompat ke zona">
          <button
            type="button"
            onClick={() => onSelectZone('all')}
            aria-pressed={selectedZone === 'all'}
            className={`h-9 shrink-0 rounded-xl px-3 text-xs font-semibold transition-all ${
              selectedZone === 'all'
                ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-obsidian-950'
                : 'border border-stone-900/10 bg-white/50 text-stone-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:bg-white/10'
            }`}
          >
            Semua
          </button>
          {ZONES.map((zone) => {
            const active = selectedZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onSelectZone(zone.id)}
                aria-pressed={active}
                title={zone.name}
                className={`flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-2.5 font-mono text-xs font-semibold transition-all ${
                  active
                    ? 'bg-stone-900 text-white shadow-sm dark:bg-champagne-400 dark:text-obsidian-950'
                    : 'border border-stone-900/10 bg-white/50 text-stone-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:bg-white/10'
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: zone.color }} />
                {zone.code}
              </button>
            );
          })}
        </div>

        {/* Right Actions: Biaya & Tips + Theme Toggle */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCostModal}
            className="flex h-11 items-center gap-1.5 rounded-xl border border-amber-700/25 bg-amber-500/10 px-3 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-500/20 dark:border-champagne-400/30 dark:bg-champagne-400/15 dark:text-champagne-300 dark:hover:bg-champagne-400/25 sm:h-10"
          >
            <Banknote className="h-4 w-4" />
            <span className="hidden sm:inline">Biaya &amp; Tips</span>
            <span className="sm:hidden">SAR</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap Emerald'}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-900/15 bg-white/60 text-stone-800 transition-colors hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-champagne-300 dark:hover:bg-white/10 sm:h-10 sm:w-10"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Zone Jump Pills Strip (Mobile / Tablet / Compact Desktop) */}
      <div
        className="no-scrollbar pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-0.5 pr-7 [mask-image:linear-gradient(to_right,black_88%,transparent)] xl:hidden"
        role="group"
        aria-label="Lompat ke zona"
      >
        <button
          type="button"
          onClick={() => onSelectZone('all')}
          aria-pressed={selectedZone === 'all'}
          className={`min-h-[44px] shrink-0 rounded-full px-3.5 text-xs font-semibold shadow-md backdrop-blur-xl transition-all md:min-h-0 md:h-9 ${
            selectedZone === 'all'
              ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-obsidian-950'
              : 'glass-panel text-stone-700 dark:text-stone-200'
          }`}
        >
          Semua (34)
        </button>
        {ZONES.map((zone) => {
          const active = selectedZone === zone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => onSelectZone(zone.id)}
              aria-pressed={active}
              className={`flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-semibold shadow-md backdrop-blur-xl transition-all md:min-h-0 md:h-9 ${
                active
                  ? 'bg-stone-900 text-white dark:bg-champagne-400 dark:text-obsidian-950'
                  : 'glass-panel text-stone-700 dark:text-stone-200'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: zone.color }} />
              {zone.code}
            </button>
          );
        })}
      </div>
    </header>
  );
}
