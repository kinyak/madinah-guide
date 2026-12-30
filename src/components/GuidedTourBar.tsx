import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Navigation, X } from 'lucide-react';
import type { BottomSheetSnap, Site } from '../types';

interface GuidedTourBarProps {
  routeTitle: string;
  stops: Site[];
  currentIndex: number;
  sheetSnap: BottomSheetSnap;
  hasDetailOpen: boolean;
  onSelectIndex: (index: number) => void;
  onExit: () => void;
}

export function GuidedTourBar({
  routeTitle,
  stops,
  currentIndex,
  sheetSnap,
  hasDetailOpen,
  onSelectIndex,
  onExit,
}: GuidedTourBarProps) {
  const current = stops[currentIndex];
  const hideOnMobile = sheetSnap !== 'peek' || hasDetailOpen;

  return (
    <AnimatePresence>
      {stops.length > 0 && current && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className={`fixed bottom-[calc(24dvh+12px)] left-3 right-[68px] z-20 mx-auto max-w-lg transition-opacity duration-200 md:bottom-6 md:left-1/2 md:right-auto md:-translate-x-1/2 md:opacity-100 md:pointer-events-auto ${
            hideOnMobile ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
          }`}
        >
          <div className="glass-panel flex items-center gap-2 rounded-2xl px-2.5 py-2 md:px-3 md:py-2.5">
            <button
              type="button"
              disabled={currentIndex <= 0}
              onClick={() => onSelectIndex(Math.max(0, currentIndex - 1))}
              aria-label="Titik sebelumnya"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-900/10 disabled:opacity-35 hover:bg-stone-900/5 dark:border-white/10 dark:hover:bg-white/10 md:h-10 md:w-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="min-w-0 flex-1 text-center">
              <p className="flex items-center justify-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-champagne-400 md:text-[11px]">
                <Navigation className="h-3 w-3 shrink-0" />
                <span className="truncate">{routeTitle}</span>
                <span className="shrink-0">
                  · {currentIndex + 1}/{stops.length}
                </span>
              </p>
              <p className="truncate text-sm font-bold">{current.nameId}</p>
              <p className="font-arabic truncate text-xs text-emerald-700 dark:text-emerald-400" lang="ar" dir="rtl">
                {current.arabic}
              </p>
            </div>

            <button
              type="button"
              disabled={currentIndex >= stops.length - 1}
              onClick={() => onSelectIndex(Math.min(stops.length - 1, currentIndex + 1))}
              aria-label="Titik berikutnya"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-900/10 disabled:opacity-35 hover:bg-stone-900/5 dark:border-white/10 dark:hover:bg-white/10 md:h-10 md:w-10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={onExit}
              title="Tutup rute aktif"
              aria-label="Tutup rute aktif"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-stone-500 hover:bg-stone-900/5 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-white md:h-10 md:w-10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
