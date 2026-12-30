import type { CuratedRoute } from '../types';

export const CURATED_ROUTES: CuratedRoute[] = [
  {
    "id": "itin-nabawi-ottoman",
    "zoneId": "zone-1",
    "title": "Jalan Pagi Nabawi & Jejak Utsmaniyah",
    "duration": "2,5–3,5 jam",
    "bestTime": "Bakda Subuh (06.00–09.30)",
    "transport": "100% Jalan Kaki (~4,5 km memutar)",
    "cost": "0 SAR",
    "stopIds": [
      "jannat-al-baqi",
      "masjid-al-ijabah",
      "masjid-al-sajdah",
      "saqifah-bani-saidah",
      "masjid-al-ghamamah",
      "masjid-al-anbariyah",
      "hejaz-railway-station",
      "masjid-al-suqya"
    ],
    "notes": "Mulai dari Baqi' saat gerbang pagi baru dibuka, lanjut ke utara (Al-Ijabah & Al-Sajdah), lalu turun menyusuri sisi barat Nabawi ke Saqifah, Al-Ghamamah, dan akhiri di klaster batu Utsmaniyah Al-Anbariyah–Al-Suqya."
  },
  {
    "id": "itin-quba-oasis",
    "zoneId": "zone-2",
    "title": "Koridor Oase Quba & Kebun Sahabat",
    "duration": "3–4 jam",
    "bestTime": "Pagi (06.00–10.00) atau Sore (16.00–20.00)",
    "transport": "Jalan kaki via Jaddat Quba atau Golf Cart 10–12 SAR + jalan/Uber singkat di Al-Awali",
    "cost": "0–35 SAR (opsional tiket Mustazil ~19 SAR)",
    "stopIds": [
      "jaddat-quba",
      "masjid-quba",
      "bir-al-khatim",
      "masjid-bani-unayf",
      "bir-athq-mustazil",
      "masjid-al-fadikh",
      "bir-ghars",
      "salman-al-farsi-farm",
      "masjid-al-jumah"
    ],
    "notes": "Wudhu dari hotel sebelum berangkat. Setelah shalat di Masjid Quba dan melihat titik Bir Aris, jelajahi sisi barat daya (Bani Unayf & Mustazil) lalu sisi timur Al-Awali (Al-Fadikh, Bir Ghars, Kebun Salman), dan tutup perjalanan pulang di Masjid Al-Jum'ah."
  },
  {
    "id": "itin-uhud-chronological",
    "zoneId": "zone-3",
    "title": "Jejak Kronologis Perang Uhud",
    "duration": "2,5–3 jam",
    "bestTime": "Bakda Subuh (06.00–09.00) sebelum panas & bus wisata",
    "transport": "Uber/Careem 25–40 SAR ke Al-Dir' + jalan kaki menyusuri Jl. Sayyid al-Syuhada",
    "cost": "50–80 SAR (PP Uber/Careem, bisa dibagi bila berdua)",
    "stopIds": [
      "masjid-al-dir",
      "masjid-al-mustarah",
      "uhud-rumat-shuhada",
      "masjid-al-fash"
    ],
    "notes": "Dirancang berurutan persis mengikuti gerak pasukan Madinah di Syawal 3 H: inspeksi pasukan di Al-Dir' → titik istirahat Al-Mustarah → medan tempur Jabal Rumat & Syuhada → titik berlindung & shalat duduk Nabi ﷺ di Masjid Al-Fas'h."
  },
  {
    "id": "itin-northwest-loop",
    "zoneId": "zone-4",
    "title": "Lingkar Barat Laut: Qiblatain, Wakaf & Mushaf",
    "duration": "3,5–4,5 jam",
    "bestTime": "Ahad–Kamis Pagi (07.30–12.00) agar pas sesi Percetakan Al-Qur'an",
    "transport": "Uber/Careem antar klaster (atau Bus Madinah 404 ke Mujamma' Malik Fahd)",
    "cost": "60–110 SAR (transport PP, semua situs gratis)",
    "stopIds": [
      "mujamma-malik-fahd",
      "bir-uthman",
      "masjid-al-qiblatain",
      "cave-of-bani-haram",
      "urwah-palace-aqiq"
    ],
    "notes": "Mulai dari titik terjauh (Kompleks Raja Fahd) di pagi hari sesuai jam sesi, lalu bergerak kembali mendekati kota lewat Sumur Utsman, Masjid Al-Qiblatain, Gua Bani Haram di lereng Jabal Sala', dan tutup di Istana Urwah tepi Wadi Al-Aqiq saat mulai teduh."
  },
  {
    "id": "itin-museums-siang",
    "zoneId": "zone-5",
    "title": "Museum Sejarah Madinah (Anti Terik Siang)",
    "duration": "2,5–3,5 jam",
    "bestTime": "Sabtu–Kamis Siang (11.30–15.30) saat di luar terik",
    "transport": "Uber/Careem ke Dar Al-Madinah + jalan kaki ke As-Safiyyah",
    "cost": "50–55 SAR (2 tiket museum) + Uber PP ~50–75 SAR",
    "stopIds": [
      "dar-al-madinah-museum",
      "as-safiyyah-museum"
    ],
    "notes": "Strategi cerdas memanfaatkan siang hari yang panas: kunjungi Dar Al-Madinah (tutup Jumat!) untuk memetakan tata kota Madinah Nabawiyah secara utuh, lalu nikmati sore/malam di Taman & Museum As-Safiyyah hanya 5 menit jalan kaki dari Masjid Nabawi."
  }
];
