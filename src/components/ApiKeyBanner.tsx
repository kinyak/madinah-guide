import { AlertTriangle, KeyRound, X } from 'lucide-react';
import { useState } from 'react';

interface ApiKeyBannerProps {
  reason: 'missing' | 'auth_failed' | 'script_error';
}

export function ApiKeyBanner({ reason }: ApiKeyBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const title =
    reason === 'missing'
      ? 'Google Maps API Key Belum Dikonfigurasi'
      : reason === 'auth_failed'
        ? 'Autentikasi Google Maps API Gagal'
        : 'Gagal Memuat Google Maps Script';

  const message =
    reason === 'missing'
      ? 'Tambahkan VITE_GOOGLE_MAPS_API_KEY di file .env lokal atau GitHub Actions Secret. Katalog 34 tempat, rute kurasi, dan panduan biaya SAR tetap dapat diakses penuh.'
      : reason === 'auth_failed'
        ? 'Periksa apakah Maps JavaScript API, Places API (New), dan Directions API aktif di Google Cloud Console serta pembatasan HTTP referrer sudah mencakup domain ini.'
        : 'Periksa koneksi internet Anda lalu muat ulang halaman untuk memuat Google Vector Map.';

  return (
    <div className="fixed left-1/2 top-20 z-50 w-[min(520px,calc(100vw-24px))] -translate-x-1/2">
      <div className="glass-panel flex items-start gap-3 rounded-2xl border-amber-500/40 p-4">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
          {reason === 'missing' ? <KeyRound className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1 text-xs leading-relaxed">
          <p className="font-semibold text-amber-700 dark:text-amber-300">{title}</p>
          <p className="mt-1 text-stone-600 dark:text-stone-300">{message}</p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Tutup pemberitahuan"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-stone-400 hover:bg-stone-500/10 hover:text-stone-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
