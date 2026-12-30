import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { Bookmark, ChevronLeft, ChevronRight, Compass, Map as MapIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { BottomSheetSnap, SidebarTab } from '../types';

interface ExplorerPanelProps {
  activeTab: SidebarTab;
  onChangeTab: (tab: SidebarTab) => void;
  exploreCount: number;
  wishlistCount: number;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  sheetSnap: BottomSheetSnap;
  onChangeSnap: (snap: BottomSheetSnap) => void;
  hasDetailOpen?: boolean;
  children: ReactNode;
}

const SNAP_HEIGHT: Record<BottomSheetSnap, string> = {
  peek: '24dvh',
  half: '52dvh',
  full: 'calc(100dvh - var(--header-h, 136px) - 12px)',
};

const TABS: { id: SidebarTab; label: string; icon: typeof Compass }[] = [
  { id: 'explore', label: 'Jelajah', icon: Compass },
  { id: 'wishlist', label: 'Wishlist', icon: Bookmark },
  { id: 'routes', label: '5 Rute', icon: MapIcon },
];

export function ExplorerPanel({
  activeTab,
  onChangeTab,
  exploreCount,
  wishlistCount,
  sidebarOpen,
  onToggleSidebar,
  sheetSnap,
  onChangeSnap,
  hasDetailOpen = false,
  children,
}: ExplorerPanelProps) {
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const offset = info.offset.y;
    const velocity = info.velocity.y;
    if (offset < -55 || velocity < -300) {
      if (sheetSnap === 'peek') onChangeSnap('half');
      else if (sheetSnap === 'half') onChangeSnap('full');
    } else if (offset > 55 || velocity > 300) {
      if (sheetSnap === 'full') onChangeSnap('half');
      else if (sheetSnap === 'half') onChangeSnap('peek');
    }
  };

  const cycleSnap = () => {
    if (sheetSnap === 'peek') onChangeSnap('half');
    else if (sheetSnap === 'half') onChangeSnap('full');
    else onChangeSnap('peek');
  };

  const renderTabs = (idPrefix: string) => (
    <div
      className="grid shrink-0 grid-cols-3 gap-1 border-b border-stone-900/10 px-3 py-2 dark:border-white/10"
      role="tablist"
      aria-label="Navigasi panel"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;
        const badge =
          tab.id === 'explore' ? exploreCount : tab.id === 'wishlist' ? wishlistCount : 5;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              onChangeTab(tab.id);
              if (sheetSnap === 'peek') onChangeSnap('half');
            }}
            className={`relative flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-colors md:min-h-0 md:h-10 ${
              active
                ? 'text-emerald-900 dark:text-obsidian-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-active-tab`}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl border border-emerald-500/40 bg-emerald-500/20 dark:border-transparent dark:bg-gradient-to-r dark:from-emerald-400 dark:to-emerald-500"
              />
            )}
            <Icon className="relative z-10 h-4 w-4 md:h-3.5 md:w-3.5" />
            <span className="relative z-10">{tab.label}</span>
            <span
              className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-xs font-bold md:text-[11px] ${
                active
                  ? 'bg-emerald-700/15 text-emerald-900 dark:bg-obsidian-950/20 dark:text-obsidian-950'
                  : 'bg-stone-900/10 text-stone-600 dark:bg-white/10 dark:text-stone-300'
              }`}
            >
              {badge}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Left Floating Sidebar */}
      <aside className="pointer-events-none fixed bottom-4 left-3 top-[128px] z-30 hidden xl:top-[76px] md:flex">
        <motion.div
          animate={{ x: sidebarOpen ? 0 : -404 }}
          transition={{ type: 'spring', stiffness: 340, damping: 32 }}
          className="pointer-events-auto relative flex h-full w-[388px] flex-col"
        >
          <div className="glass-panel flex h-full w-full flex-col overflow-hidden rounded-3xl">
            {renderTabs('desktop')}
            <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
          </div>

          {/* Edge Collapse / Expand Toggle */}
          <button
            type="button"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Sembunyikan panel kiri' : 'Tampilkan panel kiri'}
            aria-label={sidebarOpen ? 'Sembunyikan panel kiri' : 'Tampilkan panel kiri'}
            className="glass-panel absolute -right-12 top-5 flex h-11 w-10 items-center justify-center rounded-2xl text-stone-700 transition-colors hover:text-emerald-600 dark:text-stone-200 dark:hover:text-champagne-400"
          >
            {sidebarOpen ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        </motion.div>
      </aside>

      {/* Mobile Swipeable Bottom Sheet (Peek 24dvh / Half 52dvh / Full capped below header) */}
      <motion.section
        aria-label="Panel jelajah situs"
        initial={false}
        animate={{ height: SNAP_HEIGHT[sheetSnap] }}
        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
        className="glass-panel pointer-events-auto fixed bottom-0 left-0 right-0 z-30 flex max-h-[calc(100dvh-var(--header-h,136px)-12px)] flex-col overflow-hidden rounded-t-3xl border-b-0 md:hidden"
      >
        {/* Drag Handle */}
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          onClick={cycleSnap}
          aria-label="Geser atau ketuk untuk mengubah tinggi panel"
          className="flex shrink-0 cursor-grab flex-col items-center pb-1 pt-2.5 active:cursor-grabbing"
        >
          <span className="h-1.5 w-12 rounded-full bg-stone-400/65 dark:bg-white/30" />
        </motion.div>

        {renderTabs('mobile')}

        <div className="min-h-0 flex-1 overflow-hidden pb-[env(safe-area-inset-bottom)]">
          {children}
        </div>
      </motion.section>

      {/* Persistent 1-Tap Return to Live Map pill when sheet is half or full on mobile */}
      <AnimatePresence>
        {(sheetSnap === 'half' || sheetSnap === 'full') && !hasDetailOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={() => onChangeSnap('peek')}
            aria-label="Kembali ke peta interaktif"
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-[46] flex min-h-[44px] -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-400/40 bg-obsidian-950/92 px-5 py-2.5 text-xs font-bold text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl active:scale-95 dark:border-champagne-400/50 dark:bg-champagne-400 dark:text-obsidian-950 md:hidden"
          >
            <MapIcon className="h-4 w-4" />
            <span>Lihat Peta</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
