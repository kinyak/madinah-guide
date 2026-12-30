import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, Car, Sparkles, Ticket, X } from 'lucide-react';
import { useEffect } from 'react';
import { COST_GUIDE } from '../data/costs';

interface CostGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function CostGuideModal({ open, onClose }: CostGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cost-modal-title"
            className="glass-panel flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 border-b border-stone-900/10 px-5 py-4 dark:border-white/10">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-emerald-700 dark:text-champagne-400">
                  <Banknote className="h-3.5 w-3.5" />
                  04 / Biaya &amp; Transportasi (SAR)
                </p>
                <h2 id="cost-modal-title" className="mt-1 text-lg font-bold tracking-tight">
                  Panduan Biaya Hemat di Madinah
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup panduan biaya"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-900/10 hover:bg-stone-900/5 dark:border-white/10 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="thin-scroll flex-1 space-y-6 overflow-y-auto px-5 py-5">
              <p className="rounded-2xl border border-emerald-600/25 bg-emerald-600/10 p-4 text-sm leading-relaxed text-stone-800 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-stone-200">
                {COST_GUIDE.intro}
              </p>

              {/* Entry Fees */}
              <section>
                <h3 className="mb-2.5 flex items-center gap-2 text-sm font-bold">
                  <Ticket className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Biaya Masuk Situs (SAR)
                </h3>
                <div className="overflow-hidden rounded-2xl border border-stone-900/10 dark:border-white/10">
                  <div className="divide-y divide-stone-900/10 dark:divide-white/10">
                    {COST_GUIDE.entryFees.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col gap-1 bg-white/50 px-4 py-3 dark:bg-white/[0.02] sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold">{item.label}</p>
                          <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">{item.note}</p>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {item.cost}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Transport Estimates */}
              <section>
                <h3 className="mb-2.5 flex items-center gap-2 text-sm font-bold">
                  <Car className="h-4 w-4 text-amber-700 dark:text-champagne-400" />
                  Estimasi Transportasi di Madinah (SAR)
                </h3>
                <div className="overflow-hidden rounded-2xl border border-stone-900/10 dark:border-white/10">
                  <div className="divide-y divide-stone-900/10 dark:divide-white/10">
                    {COST_GUIDE.transportEstimates.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col gap-1 bg-white/50 px-4 py-3 dark:bg-white/[0.02] sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold">{item.label}</p>
                          <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">{item.note}</p>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-semibold text-amber-700 dark:text-champagne-400">
                          {item.estimate}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Saving Tips */}
              <section>
                <h3 className="mb-2.5 flex items-center gap-2 text-sm font-bold">
                  <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Tips Hemat &amp; Anti-Surge
                </h3>
                <ol className="space-y-2">
                  {COST_GUIDE.savingTips.map((tip, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 rounded-2xl border border-stone-900/10 bg-white/50 p-3.5 text-sm leading-relaxed dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <span className="font-mono text-xs font-semibold text-amber-700 dark:text-champagne-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-stone-700 dark:text-stone-200">{tip}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
