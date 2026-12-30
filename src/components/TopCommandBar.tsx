import { Banknote, Moon, Search, Sun, X } from 'lucide-react';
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
  return (
    <header className="pointer-events-none fixed left-3 right-3 top-3 z-30 flex flex-col gap-2">
      <div className="pointer-events-auto glass-panel flex flex-wrap items-center gap-2 rounded-2xl px-3 py-2 lg:flex-nowrap">
        {/* Compact Brand Mark */}
        <div className="flex shrink-0 items-center gap-2.5 pr-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-600/30 bg-emerald-600/15 text-emerald-700 dark:border-champagne-400/30 dark:bg-emerald-500/15 dark:text-champagne-400">
            <svg viewBox="0 0 36 42" className="h-6 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 39V20C6 11 15 5 18 3C21 5 30 11 30 20V39Z" />
              <path d="M18 13L23 18L18 23L13 18Z" />
            </svg>
          </div>
          <div className="leading-tight">
            <h1 className="text-sm font-bold tracking-tight sm:text-[15px]">Jejak Sejarah Madinah</h1>
            <p className="font-arabic text-xs text-emerald-700 dark:text-champagne-400" lang="ar" dir="rtl">
              المدينة المنورة
            </p>
          </div>
        </div>

        {/* Instant Search */}
        <div className="relative order-3 w-full flex-1 lg:order-none lg:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari situs, Arab, zona, atau kisah Sirah..."
            aria-label="Cari situs sejarah Madinah"
            className="h-10 w-full rounded-xl border border-stone-900/12 bg-white/75 pl-9 pr-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-white/10 dark:bg-obsidian-950/60 dark:text-stone-100 dark:placeholder:text-stone-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-500/15 hover:text-stone-700 dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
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
            className="flex h-10 items-center gap-1.5 rounded-xl border border-amber-700/25 bg-amber-500/10 px-3 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-500/20 dark:border-champagne-400/30 dark:bg-champagne-400/15 dark:text-champagne-300 dark:hover:bg-champagne-400/25"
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
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-900/12 bg-white/60 text-stone-800 transition-colors hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-champagne-300 dark:hover:bg-white/10"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Zone Jump Pills Strip (Mobile / Tablet / Compact Desktop) */}
      <div
        className="no-scrollbar pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-0.5 xl:hidden"
        role="group"
        aria-label="Lompat ke zona"
      >
        <button
          type="button"
          onClick={() => onSelectZone('all')}
          aria-pressed={selectedZone === 'all'}
          className={`h-8 shrink-0 rounded-full px-3 text-xs font-semibold shadow-md backdrop-blur-xl transition-all ${
            selectedZone === 'all'
              ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-obsidian-950'
              : 'glass-panel text-stone-700 dark:text-stone-200'
          }`}
        >
          Semua (28)
        </button>
        {ZONES.map((zone) => {
          const active = selectedZone === zone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => onSelectZone(zone.id)}
              aria-pressed={active}
              className={`flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 font-mono text-xs font-semibold shadow-md backdrop-blur-xl transition-all ${
                active
                  ? 'bg-stone-900 text-white dark:bg-champagne-400 dark:text-obsidian-950'
                  : 'glass-panel text-stone-700 dark:text-stone-200'
              }`}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: zone.color }} />
              {zone.code}
            </button>
          );
        })}
      </div>
    </header>
  );
}
