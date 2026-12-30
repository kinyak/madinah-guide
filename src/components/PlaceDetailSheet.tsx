import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Mountain,
  Plus,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { ZONE_BY_ID } from '../data/sites';
import { formatDistance, haversineMeters } from '../lib/routing';
import type { LatLngLiteral, Site } from '../types';

interface PlaceDetailSheetProps {
  site: Site | null;
  photoUrl: string;
  inWishlist: boolean;
  sidebarOpen: boolean;
  userCoords: LatLngLiteral | null;
  previousStop: Site | null;
  onToggleWishlist: (id: string) => void;
  onClose: () => void;
}

export function PlaceDetailSheet({
  site,
  photoUrl,
  inWishlist,
  sidebarOpen,
  userCoords,
  previousStop,
  onToggleWishlist,
  onClose,
}: PlaceDetailSheetProps) {
  useEffect(() => {
    if (!site) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [site, onClose]);

  const zone = site ? ZONE_BY_ID[site.zoneId] : null;
  const paragraphs = site
    ? site.history
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  const userDistLabel =
    site && userCoords
      ? `${formatDistance(haversineMeters(userCoords, { lat: site.lat, lng: site.lng }))} dari lokasi Anda`
      : null;

  const prevStopDistLabel =
    site && previousStop
      ? `${formatDistance(
          haversineMeters(
            { lat: previousStop.lat, lng: previousStop.lng },
            { lat: site.lat, lng: site.lng }
          )
        )} dari ${previousStop.nameId}`
      : null;

  const googleMapsUrl = site ? `https://maps.google.com/?q=${site.lat},${site.lng}` : '#';

  return (
    <AnimatePresence>
      {site && zone && (
        <>
          {/* Dismissible Mobile Backdrop Scrim (z-[44], tapping outside returns to live map) */}
          <motion.div
            key="detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-[44] bg-black/45 backdrop-blur-[2px] md:hidden"
          />

          <motion.aside
            key={site.id}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            aria-label={`Detail ${site.nameId}`}
            className={`glass-panel pointer-events-auto fixed bottom-0 left-0 right-0 z-[45] flex max-h-[88dvh] flex-col overflow-hidden rounded-t-3xl border-b-0 md:bottom-4 md:top-[128px] md:z-30 md:max-h-none md:w-[400px] md:rounded-3xl md:border-b xl:top-[76px] ${
              sidebarOpen ? 'md:left-[414px] md:right-auto' : 'md:left-16 md:right-auto'
            }`}
          >
            {/* Sticky Top Action Bar (Always reachable above header on mobile, 1-tap return to map) */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-stone-900/10 bg-parchment-50/95 px-3 py-2 backdrop-blur-xl dark:border-white/10 dark:bg-obsidian-900/95">
              <button
                type="button"
                onClick={onClose}
                className="flex min-h-[44px] items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-500/12 px-3.5 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-500/20 active:scale-95 dark:border-champagne-400/35 dark:bg-champagne-400/15 dark:text-champagne-300 md:min-h-[36px]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali ke Peta</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail situs"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-900/12 bg-white/70 text-stone-800 transition-colors hover:bg-stone-900/10 active:scale-95 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 md:h-9 md:w-9"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Hero Photo Header */}
            <div className="relative h-40 shrink-0 overflow-hidden bg-obsidian-950 sm:h-44">
              <img src={photoUrl} alt={site.nameId} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/92 via-obsidian-950/35 to-black/20" />

              <div className="absolute left-3.5 top-3 flex items-center gap-1.5">
                <span
                  className="rounded-lg px-2 py-0.5 font-mono text-xs font-bold text-white shadow"
                  style={{ backgroundColor: zone.color }}
                >
                  {zone.code} · {site.index}
                </span>
                <span
                  className={`rounded-lg px-2 py-0.5 font-mono text-xs font-semibold backdrop-blur-md ${
                    site.costType === 'free'
                      ? 'bg-emerald-500/85 text-obsidian-950'
                      : 'bg-champagne-400/90 text-obsidian-950'
                  }`}
                >
                  {site.costLabel}
                </span>
              </div>

              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <p className="font-arabic text-xl font-bold leading-snug text-champagne-300" lang="ar" dir="rtl">
                  {site.arabic}
                </p>
                <h2 className="text-lg font-bold leading-tight">{site.nameId}</h2>
                <p className="text-xs italic text-stone-300">{site.transliteration}</p>
              </div>
            </div>

          {/* Primary Action Bar */}
          <div className="grid shrink-0 grid-cols-2 gap-2 border-b border-stone-900/10 p-3 dark:border-white/10">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => onToggleWishlist(site.id)}
              className={`flex h-11 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                inWishlist
                  ? 'border-emerald-500 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-obsidian-950'
                  : 'border-stone-900/15 bg-white/75 text-stone-900 hover:border-emerald-500 dark:border-white/15 dark:bg-white/5 dark:text-stone-100 dark:hover:border-champagne-400'
              }`}
            >
              {inWishlist ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {inWishlist ? 'Di Wishlist' : 'Tambah Wishlist'}
            </motion.button>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-stone-900 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-champagne-400 dark:text-obsidian-950 dark:hover:bg-champagne-300"
            >
              <ExternalLink className="h-4 w-4" />
              Buka Google Maps
            </a>
          </div>

          {/* Scrollable Historical & Adab Details */}
          <div className="thin-scroll flex-1 space-y-4 overflow-y-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-sm">
            {/* Quick Metadata Strip */}
            <div className="space-y-1.5 rounded-2xl border border-stone-900/10 bg-stone-900/5 p-3 text-xs dark:border-white/10 dark:bg-white/[0.04]">
              <p className="flex items-center gap-2 font-medium">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{site.distanceFromHaram}</span>
              </p>
              {userDistLabel && (
                <p className="flex items-center gap-2 font-mono text-xs text-sky-700 dark:text-sky-300">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>{userDistLabel}</span>
                </p>
              )}
              {prevStopDistLabel && (
                <p className="flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-champagne-300">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>{prevStopDistLabel}</span>
                </p>
              )}
              <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                {site.era} · {site.accessBadge}
              </p>
              {site.address && (
                <p className="text-xs text-stone-600 dark:text-stone-400">
                  Alamat: {site.address}
                </p>
              )}
              {site.website && (
                <a
                  href={site.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 underline-offset-2 hover:underline dark:text-champagne-300"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>{site.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                </a>
              )}
            </div>

            <p className="font-medium leading-relaxed text-stone-800 dark:text-stone-100">
              {site.summary}
            </p>

            {/* Konteks Sejarah & Sirah */}
            <section className="space-y-2">
              <h3 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-champagne-400">
                <BookOpen className="h-3.5 w-3.5" />
                Konteks Sejarah &amp; Sirah
              </h3>
              <div className="space-y-2.5 text-[13.5px] leading-relaxed text-stone-700 dark:text-stone-200">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            {/* Dalil Hadis Shahih (Strict Separation) */}
            {site.hadithEvidence.length > 0 && (
              <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 dark:border-emerald-400/25 dark:bg-emerald-500/10">
                <h3 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Dalil Hadis Shahih
                </h3>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed">
                  {site.hadithEvidence.map((item, idx) => (
                    <li key={idx}>
                      <span className="block font-bold text-emerald-900 dark:text-emerald-200">
                        {item.source}
                      </span>
                      <span className="text-stone-700 dark:text-stone-200">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Rujukan Sirah & Sejarah */}
            {site.sirahSources.length > 0 && (
              <section className="rounded-2xl border border-amber-600/25 bg-amber-500/10 p-3.5 dark:border-champagne-400/25 dark:bg-champagne-400/10">
                <h3 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-champagne-300">
                  <ScrollText className="h-3.5 w-3.5" />
                  Rujukan Sirah &amp; Sejarah
                </h3>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed">
                  {site.sirahSources.map((item, idx) => (
                    <li key={idx}>
                      <span className="block font-bold text-amber-950 dark:text-champagne-200">
                        {item.source}
                      </span>
                      <span className="text-stone-700 dark:text-stone-200">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Jam Akses & Adab Kunjungan */}
            <section className="space-y-2.5 rounded-2xl border border-stone-900/10 bg-stone-900/5 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                Jam Akses &amp; Adab Kunjungan
              </h3>

              <div className="space-y-1.5 text-xs">
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    <strong>Jam akses:</strong> {site.hours}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Sun className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-champagne-400" />
                  <span>
                    <strong>Waktu terbaik:</strong> {site.bestTime}
                  </span>
                </p>
              </div>

              <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                {site.adabNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </section>

            {/* Optional Summit Experience Companion Spec (e.g., Puncak Jabal Uhud / Matal Uhud) */}
            {site.summitGuide && (
              <section className="space-y-3 rounded-2xl border border-amber-600/35 bg-gradient-to-b from-amber-500/12 to-emerald-500/8 p-3.5 dark:border-champagne-400/35 dark:from-champagne-400/12 dark:to-emerald-500/10">
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-champagne-300">
                    <Mountain className="h-4 w-4 shrink-0" />
                    Panduan Puncak Gunung
                  </p>
                  <h3 className="mt-1 text-base font-bold leading-snug">{site.summitGuide.title}</h3>
                  <p className="font-arabic text-sm text-emerald-700 dark:text-champagne-300" lang="ar" dir="rtl">
                    {site.summitGuide.arabic}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-700 dark:text-stone-200">
                    {site.summitGuide.subtitle}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {site.summitGuide.options.map((opt) => (
                    <div
                      key={opt.title}
                      className="rounded-xl border border-stone-900/10 bg-white/75 p-3 text-xs dark:border-white/10 dark:bg-obsidian-950/65"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="rounded-md bg-emerald-600/15 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                          {opt.badge}
                        </span>
                        <span className="font-mono text-xs font-bold text-amber-800 dark:text-champagne-300">
                          {opt.cost} · {opt.duration}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold">{opt.title}</p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-relaxed text-stone-700 dark:text-stone-300">
                        {opt.details.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-stone-900/10 bg-white/65 p-3 text-xs dark:border-white/10 dark:bg-obsidian-950/55">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Panorama 360° &amp; Fasilitas Puncak
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-relaxed text-stone-700 dark:text-stone-200">
                    {site.summitGuide.experience.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-3 text-xs dark:border-emerald-400/25">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Adab &amp; Koridor Manhaj Salaf di Puncak Uhud
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-relaxed text-stone-700 dark:text-stone-200">
                    {site.summitGuide.adabManhaj.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
