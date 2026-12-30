#!/usr/bin/env node
/**
 * scripts/validate.mjs
 * Zero-dependency validation for the "Jejak Sejarah Madinah" static guide.
 *
 *   node scripts/validate.mjs
 *
 * Exits 0 when every check passes, 1 otherwise.
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA_PATH = join(ROOT, 'data', 'places.json');

const REQUIRED_KEYS = ['meta', 'dedication', 'zones', 'categories', 'itineraries', 'budgetGuide', 'places'];
const EXPECTED_ZONES = 5;
const EXPECTED_ITINERARIES = 5;
const EXPECTED_PLACES = 28;
const LAT_RANGE = [24.35, 24.6];
const LNG_RANGE = [39.45, 39.75];

// Fabricated hadith numbering guardrail: verified collections only, never numbers.
const FABRICATED_HADITH = /no\.\s*\d+|#\d+|hadis\s*\d+/i;

const results = [];

function run(number, label, check) {
  const issues = [];
  try {
    check(issues);
  } catch (error) {
    issues.push(`exception: ${error?.message ?? error}`);
  }
  results.push({ number, label, ok: issues.length === 0, issues });
}

const isFilledString = (value) => typeof value === 'string' && value.trim().length > 0;
const isFilledArray = (value) => Array.isArray(value) && value.length > 0;
const isNumber = (value) => typeof value === 'number' && Number.isFinite(value);

function report(issues, message) {
  if (issues.length < 40) issues.push(message);
}

/* ---------- Load data (needed by checks 1-5 and 7) ---------- */

let data = null;
let dataError = null;

try {
  if (!existsSync(DATA_PATH)) {
    dataError = 'file tidak ditemukan';
  } else {
    data = JSON.parse(readFileSync(DATA_PATH, 'utf8'));
  }
} catch (error) {
  dataError = `JSON tidak valid: ${error.message}`;
}

const places = Array.isArray(data?.places) ? data.places : [];
const itineraries = Array.isArray(data?.itineraries) ? data.itineraries : [];
const zones = Array.isArray(data?.zones) ? data.zones : [];

/* ---------- 1. Parse & required top-level keys ---------- */

run(1, 'data/places.json ter-parse dan memuat semua kunci wajib', (issues) => {
  if (dataError) {
    issues.push(`data/places.json: ${dataError}`);
    return;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    issues.push('root JSON bukan objek');
    return;
  }
  for (const key of REQUIRED_KEYS) {
    if (!(key in data)) issues.push(`kunci "${key}" tidak ada`);
  }
});

/* ---------- 2. Zones, itineraries, places counts & identity ---------- */

run(2, 'Tepat 5 zona, 5 rute, 28 situs dengan id unik dan index "01".."28"', (issues) => {
  if (!data) {
    issues.push('dilewati: data tidak tersedia');
    return;
  }
  if (zones.length !== EXPECTED_ZONES) issues.push(`zona: ${zones.length}, seharusnya ${EXPECTED_ZONES}`);
  if (itineraries.length !== EXPECTED_ITINERARIES) {
    issues.push(`rute: ${itineraries.length}, seharusnya ${EXPECTED_ITINERARIES}`);
  }
  if (places.length !== EXPECTED_PLACES) {
    issues.push(`situs: ${places.length}, seharusnya ${EXPECTED_PLACES}`);
  }

  const ids = new Set();
  const indexes = new Set();

  places.forEach((place, i) => {
    const label = place?.id ?? `places[${i}]`;
    if (!isFilledString(place?.id)) issues.push(`${label}: id kosong`);
    else if (ids.has(place.id)) issues.push(`id duplikat: ${place.id}`);
    else ids.add(place.id);

    if (!isFilledString(place?.index)) issues.push(`${label}: index kosong`);
    else if (indexes.has(place.index)) issues.push(`index duplikat: ${place.index}`);
    else indexes.add(place.index);
  });

  const expected = Array.from({ length: EXPECTED_PLACES }, (_, i) => String(i + 1).padStart(2, '0'));
  const missing = expected.filter((index) => !indexes.has(index));
  if (missing.length) issues.push(`index tidak lengkap, tidak ada: ${missing.join(', ')}`);

  const extra = [...indexes].filter((index) => !expected.includes(index));
  if (extra.length) issues.push(`index di luar 01..28: ${extra.join(', ')}`);
});

/* ---------- 3. Coordinate + required field integrity ---------- */

run(3, 'Koordinat Medina valid dan field wajib terisi di semua situs', (issues) => {
  if (!data) {
    issues.push('dilewati: data tidak tersedia');
    return;
  }

  places.forEach((place, i) => {
    const label = place?.id ?? `places[${i}]`;
    const lat = Number(place?.lat);
    const lng = Number(place?.lng);

    if (!(isNumber(place?.lat) || isNumber(lat))) {
      report(issues, `${label}: lat bukan angka (${JSON.stringify(place?.lat)})`);
    } else if (lat < LAT_RANGE[0] || lat > LAT_RANGE[1]) {
      report(issues, `${label}: lat ${lat} di luar ${LAT_RANGE[0]}..${LAT_RANGE[1]}`);
    }

    if (!(isNumber(place?.lng) || isNumber(lng))) {
      report(issues, `${label}: lng bukan angka (${JSON.stringify(place?.lng)})`);
    } else if (lng < LNG_RANGE[0] || lng > LNG_RANGE[1]) {
      report(issues, `${label}: lng ${lng} di luar ${LNG_RANGE[0]}..${LNG_RANGE[1]}`);
    }

    for (const field of ['arabic', 'transliteration', 'nameId']) {
      if (!isFilledString(place?.[field])) report(issues, `${label}: "${field}" kosong`);
    }

    if (!(isFilledString(place?.history) || isFilledArray(place?.history))) {
      report(issues, `${label}: "history" kosong`);
    }

    if (!isFilledArray(place?.adabNotes)) report(issues, `${label}: "adabNotes" kosong`);
    if (!isFilledArray(place?.sirahSources)) report(issues, `${label}: "sirahSources" kosong`);
  });
});

/* ---------- 4. Citation guardrail: no fabricated hadith numbers ---------- */

run(4, 'Guardrail sitasi: tidak ada nomor hadis karangan di hadithEvidence', (issues) => {
  if (!data) {
    issues.push('dilewati: data tidak tersedia');
    return;
  }

  places.forEach((place) => {
    const label = place?.id ?? 'unknown';
    const evidence = place?.hadithEvidence;

    if (evidence === undefined) {
      report(issues, `${label}: "hadithEvidence" tidak ada (gunakan [] bila kosong)`);
      return;
    }
    if (!Array.isArray(evidence)) {
      report(issues, `${label}: "hadithEvidence" bukan array`);
      return;
    }

    evidence.forEach((entry, index) => {
      const strings = [];
      if (typeof entry === 'string') {
        strings.push(['', entry]);
      } else if (entry && typeof entry === 'object') {
        for (const [key, value] of Object.entries(entry)) {
          if (typeof value === 'string') strings.push([`${key}`, value]);
        }
      } else {
        report(issues, `${label}: hadithEvidence[${index}] bukan string/objek`);
        return;
      }

      for (const [key, value] of strings) {
        const match = value.match(FABRICATED_HADITH);
        if (match) {
          report(
            issues,
            `${label}: hadithEvidence[${index}]${key ? `.${key}` : ''} memuat nomor karangan "${match[0]}"`
          );
        }
      }
    });
  });
});

/* ---------- 5. Itinerary stopIds reference existing places ---------- */

run(5, 'Setiap stopIds rute merujuk id situs yang ada', (issues) => {
  if (!data) {
    issues.push('dilewati: data tidak tersedia');
    return;
  }

  const ids = new Set(places.map((place) => place.id));
  const itinerariesRaw = data.itineraries;

  if (!Array.isArray(itinerariesRaw)) {
    issues.push('"itineraries" bukan array');
    return;
  }

  itinerariesRaw.forEach((itinerary, i) => {
    const label = itinerary?.id ?? `itineraries[${i}]`;
    if (!isFilledArray(itinerary?.stopIds)) {
      issues.push(`${label}: "stopIds" kosong atau bukan array`);
      return;
    }
    if (itinerary.stopIds.length < 2) {
      issues.push(`${label}: "stopIds" hanya berisi ${itinerary.stopIds.length} perhentian`);
    }
    for (const stopId of itinerary.stopIds) {
      if (!ids.has(stopId)) issues.push(`${label}: stopId "${stopId}" tidak ditemukan di places`);
    }
  });
});

/* ---------- 6. Front-end files & wiring ---------- */

run(6, 'index.html, css/styles.css, js/app.js ada dan index.html merujuk CSS/JS/Leaflet', (issues) => {
  const files = {
    'index.html': join(ROOT, 'index.html'),
    'css/styles.css': join(ROOT, 'css', 'styles.css'),
    'js/app.js': join(ROOT, 'js', 'app.js'),
  };

  for (const [label, path] of Object.entries(files)) {
    if (!existsSync(path)) issues.push(`file hilang: ${label}`);
  }

  if (!existsSync(files['index.html'])) return;

  const html = readFileSync(files['index.html'], 'utf8');
  const required = [
    ['./css/styles.css', 'stylesheet ./css/styles.css'],
    ['./js/app.js', 'skrip ./js/app.js'],
  ];

  for (const [needle, label] of required) {
    if (!html.includes(needle)) issues.push(`index.html tidak merujuk ${label}`);
  }

  const hasLeafletCss = /cdn\.jsdelivr\.net\/npm\/leaflet@[\d.]+\/dist\/leaflet\.css/.test(html);
  const hasLeafletJs = /cdn\.jsdelivr\.net\/npm\/leaflet@[\d.]+\/dist\/leaflet\.js/.test(html);

  if (!hasLeafletCss) issues.push('index.html tidak memuat Leaflet CSS dari CDN jsDelivr');
  if (!hasLeafletJs) issues.push('index.html tidak memuat Leaflet JS dari CDN jsDelivr');
  if (!hasLeafletCss || !hasLeafletJs) return;
  if (!html.includes('leaflet@1.9.4')) issues.push('versi Leaflet bukan 1.9.4');
});

/* ---------- 7. personalTip present on every place ---------- */

run(7, 'Field "personalTip" ada di semua 28 situs', (issues) => {
  if (!data) {
    issues.push('dilewati: data tidak tersedia');
    return;
  }

  places.forEach((place, i) => {
    const label = place?.id ?? `places[${i}]`;
    if (!place || typeof place !== 'object' || !('personalTip' in place)) {
      report(issues, `${label}: "personalTip" tidak ada (boleh string kosong)`);
    } else if (typeof place.personalTip !== 'string') {
      report(issues, `${label}: "personalTip" bukan string`);
    }
  });
});

/* ---------- Summary ---------- */

const total = results.length;
const passed = results.filter((result) => result.ok).length;
const failed = total - passed;
const relative = (path) => path.replace(ROOT, '.').replace(/\\/g, '/');

console.log('');
console.log('Jejak Sejarah Madinah — validasi situs & data');
console.log(`Root: ${ROOT}`);
console.log('='.repeat(64));

for (const result of results) {
  const status = result.ok ? 'PASS' : 'FAIL';
  console.log(`[${status}] ${result.number}. ${result.label}`);
  if (!result.ok) {
    const shown = result.issues.slice(0, 8);
    for (const issue of shown) console.log(`         - ${issue}`);
    if (result.issues.length > shown.length) {
      console.log(`         - ...dan ${result.issues.length - shown.length} masalah lain`);
    }
  }
}

console.log('='.repeat(64));
console.log(`${failed === 0 ? 'PASS' : 'FAIL'} ${passed}/${total} pemeriksaan lulus`);
if (dataError) console.log(`Catatan: ${relative(DATA_PATH)} — ${dataError}`);
console.log('');

process.exit(failed === 0 ? 0 : 1);
