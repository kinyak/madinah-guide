import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function check(name, ok, detail = '') {
  if (ok) {
    passed += 1;
    console.log(`[PASS] ${name}`);
  } else {
    failed += 1;
    console.error(`[FAIL] ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

const sitesSrc = fs.readFileSync(path.join(root, 'src/data/sites.ts'), 'utf8');
const routesSrc = fs.readFileSync(path.join(root, 'src/data/routes.ts'), 'utf8');
const costsSrc = fs.readFileSync(path.join(root, 'src/data/costs.ts'), 'utf8');

// Extract JSON arrays/objects cleanly from generated TS exports
function extractJsonBlock(source, exportName) {
  const marker = `export const ${exportName}`;
  const idx = source.indexOf(marker);
  if (idx === -1) throw new Error(`Missing ${exportName}`);
  const eq = source.indexOf('=', idx);
  const start = source.indexOf('[', eq) !== -1 && (source.indexOf('{', eq) === -1 || source.indexOf('[', eq) < source.indexOf('{', eq))
    ? source.indexOf('[', eq)
    : source.indexOf('{', eq);
  const end = source.indexOf(';\n', start);
  return JSON.parse(source.slice(start, end));
}

const zones = extractJsonBlock(sitesSrc, 'ZONES');
const categories = extractJsonBlock(sitesSrc, 'CATEGORIES');
const sites = extractJsonBlock(sitesSrc, 'SITES');
const routes = extractJsonBlock(routesSrc, 'CURATED_ROUTES');
const costs = extractJsonBlock(costsSrc, 'COST_GUIDE');

check(
  '1. Exact data counts (34 sites, 5 zones, 6 categories, 5 curated routes)',
  sites.length === 34 && zones.length === 5 && categories.length === 6 && routes.length === 5,
  `sites=${sites.length}, zones=${zones.length}, categories=${categories.length}, routes=${routes.length}`
);

const badCoords = sites.filter(
  (s) =>
    typeof s.lat !== 'number' ||
    typeof s.lng !== 'number' ||
    s.lat < 24.35 ||
    s.lat > 24.6 ||
    s.lng < 39.45 ||
    s.lng > 39.75 ||
    !s.arabic ||
    !s.transliteration
);
check(
  '2. Valid Medina coordinates + Arabic script & transliteration on all 34 sites',
  badCoords.length === 0,
  badCoords.map((s) => s.id).join(', ')
);

const hadithViolations = [];
const numRe = /\bno\.\s*\d+|#\d+|\bHR\.\s*|\bhadis\s*\d+/i;
for (const s of sites) {
  for (const h of s.hadithEvidence ?? []) {
    if (numRe.test(`${h.source} ${h.note}`)) hadithViolations.push(s.id);
  }
}
check(
  '3. Citation guardrail: zero fabricated hadith numbers',
  hadithViolations.length === 0,
  hadithViolations.join(', ')
);

const siteIds = new Set(sites.map((s) => s.id));
const badStops = routes.flatMap((r) => r.stopIds.filter((id) => !siteIds.has(id)));
check(
  '4. All 5 curated route stopIds resolve to existing sites',
  badStops.length === 0,
  badStops.join(', ')
);

check(
  '5. SAR cost guide intact (69–74 SAR, 6 entry fees incl. Puncak Uhud, 8 transport estimates, 4 saving tips)',
  costs.intro.includes('69–74 SAR') &&
    costs.entryFees.length === 6 &&
    costs.entryFees.some((e) => e.label.includes('Puncak Jabal Uhud')) &&
    costs.transportEstimates.length === 8 &&
    costs.savingTips.length === 4
);

const forbidden = [
  /catatan\s+pribadi/i,
  /\[nama\s+sahabat\]/i,
  /\[nama\s+pengirim\]/i,
  /\bdedication\b/i,
  /kartu\s+supir/i,
  /driver-card/i,
  /personalTip/,
  /leaflet/i,
  /openstreetmap/i,
  /al-waqidi/i,
  /al-maghazi/i,
  /hormati pengunjung lain yang sedang berdoa/i,
  /tanah yang sama dengan yang dipijak/i,
];

const filesToScan = [path.join(root, 'index.html'), ...walkFiles(path.join(root, 'src'))];
const hits = [];
for (const file of filesToScan) {
  const content = fs.readFileSync(file, 'utf8');
  for (const re of forbidden) {
    if (re.test(content)) {
      hits.push(`${path.relative(root, file)} matches ${re}`);
    }
  }
}
check(
  '6. Strict removals & Manhaj Salaf hygiene: zero forbidden UI, Al-Waqidi, or bid\'ah/tabarruk phrases',
  hits.length === 0,
  hits.join('; ')
);

const uhud = sites.find((s) => s.id === 'uhud-rumat-shuhada');
check(
  '7. Jabal Uhud Summit Experience spec present on #20',
  Boolean(uhud?.summitGuide && uhud.summitGuide.options.length === 2)
);

const gitignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
check('8. .gitignore protects .env from git commits', /^\.env$/m.test(gitignore));

console.log('================================================================');
console.log(`${failed === 0 ? 'PASS' : 'FAIL'} ${passed}/${passed + failed} checks passed`);
process.exit(failed === 0 ? 0 : 1);
