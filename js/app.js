/* =============================================================================
   Jejak Sejarah Madinah — js/app.js
   Vanilla ES module. All content is rendered from ./data/places.json.
   No framework, no build step, no runtime dependency besides Leaflet + fonts.
   ============================================================================= */

const DATA_URL = './data/places.json';

const REF_FALLBACK = {
  name: 'Masjid Nabawi',
  arabic: 'المسجد النبوي',
  lat: 24.4672,
  lng: 39.6111,
};

const ACCESS_CLASS = {
  open: 'open',
  prayer_hours: 'neutral',
  exterior_only: 'neutral',
  restricted_exterior: 'warn',
  temp_closed: 'warn',
  booking_check: 'warn',
};

const state = {
  data: null,
  query: '',
  zoneId: 'all',
  category: 'all',
  freeOnly: false,
  walkingOnly: false,
  routeId: null,
};

const dom = {};
const expandedIds = new Set();

let map = null;
let L = null;
let markers = new Map();
let routeLine = null;
let refPoint = { ...REF_FALLBACK };
let mapReady = false;

/* ---------- Small helpers ---------- */

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));

const text = (value, fallback = '') => (value === undefined || value === null ? fallback : String(value));

const mapsUrl = (place) => `https://maps.google.com/?q=${place.lat},${place.lng}`;

const toParagraphs = (history) => {
  if (Array.isArray(history)) {
    return history.map((p) => String(p).trim()).filter(Boolean);
  }
  return String(history ?? '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
};

const pick = (obj, keys, fallback = '—') => {
  if (!obj) return fallback;
  for (const key of keys) {
    const value = obj[key];
    if (value !== undefined && value !== null && String(value).trim() !== '') return String(value);
  }
  return fallback;
};

const zoneById = (id) => (state.data?.zones ?? []).find((z) => z.id === id) ?? null;
const categoryById = (id) => (state.data?.categories ?? []).find((c) => c.id === id) ?? null;
const placeById = (id) => (state.data?.places ?? []).find((p) => p.id === id) ?? null;
const itineraryById = (id) => (state.data?.itineraries ?? []).find((it) => it.id === id) ?? null;

const sourceName = (entry) => text(entry?.source ?? entry?.label ?? entry?.name ?? '');
const sourceNote = (entry) => text(entry?.note ?? entry?.detail ?? entry?.text ?? entry?.description ?? '');

function scrollToEl(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

/* ---------- Boot ---------- */

async function boot() {
  cacheDom();
  wireEvents();
  setCounter('Memuat data situs...');

  try {
    const response = await fetch(DATA_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data || !Array.isArray(data.places)) throw new Error('Struktur data tidak valid');

    state.data = data;
    refPoint = data.meta?.referencePoint ?? { ...REF_FALLBACK };
    renderAll(data);
  } catch (error) {
    showLoadError(error);
  }
}

function cacheDom() {
  dom.title = document.getElementById('masthead-title');
  dom.arabic = document.getElementById('masthead-arabic');
  dom.tagline = document.getElementById('masthead-tagline');
  dom.lastVerified = document.getElementById('last-verified');
  dom.navCount = document.getElementById('nav-site-count');
  dom.dedication = document.getElementById('dedikasi');
  dom.zoneLegend = document.getElementById('zone-legend');
  dom.mapElement = document.getElementById('madinah-map');
  dom.fitMap = document.getElementById('btn-fit-map');
  dom.showAll = document.getElementById('btn-show-all');
  dom.routeChip = document.getElementById('route-chip');
  dom.routeChipLabel = document.getElementById('route-chip-label');
  dom.clearRoute = document.getElementById('btn-clear-route');
  dom.search = document.getElementById('search-input');
  dom.zoneFilters = document.getElementById('zone-filters');
  dom.categoryFilters = document.getElementById('category-filters');
  dom.freeToggle = document.getElementById('toggle-free');
  dom.walkingToggle = document.getElementById('toggle-walking');
  dom.counter = document.getElementById('result-count');
  dom.resetFilters = document.getElementById('btn-reset-filters');
  dom.toggleAll = document.getElementById('btn-toggle-all');
  dom.grid = document.getElementById('catalog-grid');
  dom.empty = document.getElementById('catalog-empty');
  dom.itineraries = document.getElementById('itinerary-list');
  dom.budgetIntro = document.getElementById('budget-intro');
  dom.budget = document.getElementById('budget-content');
  dom.driverDialog = document.getElementById('driver-card');
  dom.driverBody = document.getElementById('driver-card-body');
  dom.driverMaps = document.getElementById('driver-card-maps');
  dom.loadError = document.getElementById('load-error');
  dom.loadErrorBody = document.getElementById('load-error-body');
}

function renderAll(data) {
  renderMasthead(data.meta ?? {});
  renderDedication(data.dedication);
  renderLegend(data.zones ?? []);
  renderFilters(data.zones ?? [], data.categories ?? []);
  renderCatalog();
  renderItineraries(data.itineraries ?? []);
  renderBudget(data.budgetGuide ?? {});
  initMap(data);
  updateResetVisibility();
}

function setCounter(message) {
  if (dom.counter) dom.counter.textContent = message;
}

/* ---------- Masthead ---------- */

function renderMasthead(meta) {
  if (dom.title && meta.title) dom.title.textContent = meta.title;
  if (dom.arabic && meta.arabicTitle) dom.arabic.textContent = meta.arabicTitle;
  if (dom.tagline && meta.subtitle) dom.tagline.textContent = meta.subtitle;
  if (dom.lastVerified) dom.lastVerified.textContent = text(meta.lastVerified, '—');
  if (dom.title && meta.title) document.title = `${meta.title} — Panduan Umrah Mandiri`;
  if (dom.navCount && state.data) dom.navCount.textContent = `(${state.data.places.length})`;
}

/* ---------- Dedication ---------- */

function renderDedication(dedication) {
  if (!dom.dedication) return;
  if (!dedication || dedication.enabled === false) {
    dom.dedication.hidden = true;
    dom.dedication.innerHTML = '';
    return;
  }

  const recipient = text(dedication.recipientName, 'Sahabat');
  const sender = text(dedication.senderName, 'Pengirim');
  const heading = text(dedication.heading, `Untuk ${recipient}, semoga perjalanan ke Madinah penuh ketenangan`);
  const message = text(dedication.message);
  const eyebrow = text(dedication.eyebrow, 'Catatan Pribadi');

  dom.dedication.innerHTML = `
    <figure class="dedication">
      <svg class="dedication__arch" viewBox="0 0 200 40" width="200" height="40" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
        <path d="M4 40 L4 22 C4 9 60 1 100 1 C140 1 196 9 196 22 L196 40"/>
        <line x1="100" y1="1" x2="100" y2="9"/>
        <line x1="66" y1="10" x2="74" y2="22"/>
        <line x1="134" y1="10" x2="126" y2="22"/>
      </svg>
      <div class="dedication__inner">
        <p class="micro dedication__eyebrow">${escapeHtml(eyebrow)}</p>
        <h2 class="dedication__heading">${escapeHtml(heading)}</h2>
        ${message ? `<p class="dedication__message">${escapeHtml(message)}</p>` : ''}
        <figcaption class="dedication__sig">
          <span class="micro">Untuk: <strong>${escapeHtml(recipient)}</strong></span>
          <span class="stamp__sep" aria-hidden="true">/</span>
          <span class="micro">Dari: <strong>${escapeHtml(sender)}</strong></span>
        </figcaption>
      </div>
    </figure>`;
  dom.dedication.hidden = false;
}

/* ---------- Zone legend ---------- */

function renderLegend(zones) {
  if (!dom.zoneLegend) return;
  dom.zoneLegend.innerHTML = zones
    .map(
      (zone) => `
      <div class="zone-legend__item">
        <span class="zone-legend__dot" style="background-color:${escapeHtml(zone.color)}" aria-hidden="true"></span>
        <span>
          <span class="zone-legend__code">${escapeHtml(zone.code)}</span>
          <span class="zone-legend__name">${escapeHtml(zone.name)}</span>
          <span class="zone-legend__meta">${escapeHtml(zone.transportSummary ?? '')}</span>
        </span>
      </div>`
    )
    .join('');
}

/* ---------- Filters ---------- */

function renderFilters(zones, categories) {
  if (dom.zoneFilters) {
    const zonePills = zones
      .map(
        (zone) => `
        <button type="button" class="pill" data-zone="${escapeHtml(zone.id)}" aria-pressed="false">
          <span class="pill__dot" style="background-color:${escapeHtml(zone.color)}" aria-hidden="true"></span>
          ${escapeHtml(zone.code)}
        </button>`
      )
      .join('');
    dom.zoneFilters.innerHTML = `
      <button type="button" class="pill" data-zone="all" aria-pressed="true">Semua Zona</button>
      ${zonePills}`;
  }

  if (dom.categoryFilters) {
    const categoryPills = categories
      .map(
        (category) => `
        <button type="button" class="pill" data-category="${escapeHtml(category.id)}" aria-pressed="false">
          ${escapeHtml(category.label)}
        </button>`
      )
      .join('');
    dom.categoryFilters.innerHTML = `
      <button type="button" class="pill" data-category="all" aria-pressed="true">Semua Kategori</button>
      ${categoryPills}`;
  }
}

function syncPressed(container) {
  if (!container) return;
  container.querySelectorAll('button').forEach((btn) => {
    const zone = btn.dataset.zone;
    const category = btn.dataset.category;
    const pressed =
      (zone !== undefined && zone === state.zoneId) ||
      (category !== undefined && category === state.category);
    btn.setAttribute('aria-pressed', String(Boolean(pressed)));
  });
}

function filteredPlaces() {
  if (!state.data) return [];
  const query = state.query.trim().toLowerCase();

  return state.data.places.filter((place) => {
    if (state.zoneId !== 'all' && place.zoneId !== state.zoneId) return false;
    if (state.category !== 'all' && place.category !== state.category) return false;
    if (state.freeOnly && place.costType !== 'free') return false;
    if (state.walkingOnly && place.walkingFromHaram !== true) return false;
    if (!query) return true;

    const haystack = [
      place.nameId,
      place.arabic,
      place.transliteration,
      place.summary,
      Array.isArray(place.history) ? place.history.join(' ') : place.history,
      place.era,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

function hasActiveFilters() {
  return (
    state.query.trim() !== '' ||
    state.zoneId !== 'all' ||
    state.category !== 'all' ||
    state.freeOnly ||
    state.walkingOnly
  );
}

function updateResetVisibility() {
  if (!dom.resetFilters) return;
  dom.resetFilters.hidden = !hasActiveFilters();
}

function resetFilters(silent = false) {
  state.query = '';
  state.zoneId = 'all';
  state.category = 'all';
  state.freeOnly = false;
  state.walkingOnly = false;
  if (dom.search) dom.search.value = '';
  if (dom.freeToggle) dom.freeToggle.setAttribute('aria-pressed', 'false');
  if (dom.walkingToggle) dom.walkingToggle.setAttribute('aria-pressed', 'false');
  syncPressed(dom.zoneFilters);
  syncPressed(dom.categoryFilters);
  onFilterChange(silent);
}

function onFilterChange(silent = false) {
  if (state.routeId) {
    clearRoute();
  }
  renderCatalog();
  syncMapMarkers();
  updateResetVisibility();
  if (!silent) {
    // no-op: scrolling is left to the user
  }
}

/* ---------- Catalog ---------- */

function renderCatalog() {
  if (!dom.grid) return;
  const places = filteredPlaces();
  if (state.data) {
    setCounter(`Menampilkan ${places.length} dari ${state.data.places.length} situs`);
  }

  dom.grid.innerHTML = places.map(cardHtml).join('');
  if (dom.empty) dom.empty.hidden = places.length !== 0;

  // Restore expansion state after a re-render.
  expandedIds.forEach((id) => {
    const card = document.getElementById(`situs-${id}`);
    if (card) applyExpanded(card, id, true);
  });

  updateToggleAllLabel();
}

function updateToggleAllLabel() {
  if (!dom.toggleAll) return;
  const visible = filteredPlaces();
  const allOpen = visible.length > 0 && visible.every((p) => expandedIds.has(p.id));
  dom.toggleAll.textContent = allOpen ? 'Tutup Semua' : 'Buka Semua';
  dom.toggleAll.setAttribute('aria-pressed', String(allOpen));
}

function cardHtml(place) {
  const zone = zoneById(place.zoneId);
  const accessClass = ACCESS_CLASS[place.accessStatus] ?? 'neutral';
  const costClass = place.costType === 'paid' ? 'paid' : 'free';
  const isOpen = expandedIds.has(place.id);

  return `
  <article class="site-card" id="situs-${escapeHtml(place.id)}" data-place-id="${escapeHtml(place.id)}">
    <div class="site-card__meta">
      <span class="index-tag" aria-hidden="true">${escapeHtml(place.index)}</span>
      <span class="zone-chip">
        <span class="zone-chip__dot" style="background-color:${escapeHtml(zone?.color ?? '#1C5C47')}" aria-hidden="true"></span>
        ${escapeHtml(zone?.code ?? 'Z-00')}
      </span>
      <span class="badge badge--${costClass}">${escapeHtml(text(place.costLabel, place.costType === 'free' ? 'Gratis' : 'Berbayar'))}</span>
      <span class="badge badge--${accessClass}">${escapeHtml(text(place.accessBadge, 'Cek Status'))}</span>
    </div>

    <div class="site-card__title">
      <h3 class="site-card__name">${escapeHtml(place.nameId)}</h3>
      <p class="site-card__arabic arabic" lang="ar" dir="rtl">${escapeHtml(place.arabic)}</p>
      <p class="site-card__translit">${escapeHtml(place.transliteration)}</p>
      <p class="site-card__metaline">${escapeHtml(place.era)} · ${escapeHtml(place.distanceFromHaram)}</p>
    </div>

    <p class="site-card__summary">${escapeHtml(place.summary)}</p>

    <div class="card-actions">
      <a class="btn btn--primary" href="${escapeHtml(mapsUrl(place))}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
      <button type="button" class="btn" data-action="show-on-map" data-place-id="${escapeHtml(place.id)}">Peta</button>
      <button type="button" class="btn" data-action="driver-card" data-place-id="${escapeHtml(place.id)}">Kartu Supir</button>
      <button type="button" class="btn btn--ghost btn--wide" data-action="toggle-details" data-place-id="${escapeHtml(place.id)}" aria-expanded="${isOpen}" aria-controls="detail-${escapeHtml(place.id)}">
        ${isOpen ? 'Tutup Detail' : 'Detail Sejarah &amp; Adab'}
      </button>
    </div>

    <div class="card-details" id="detail-${escapeHtml(place.id)}" ${isOpen ? '' : 'hidden'}>
      ${detailsHtml(place)}
    </div>
  </article>`;
}

function detailsHtml(place) {
  const paragraphs = toParagraphs(place.history)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  const hadith = (place.hadithEvidence ?? []).filter((h) => sourceName(h) || sourceNote(h));
  const hadithBox = hadith.length
    ? `<div class="box box--hadith">
        <p class="detail-block__label detail-block__label--hadith micro">Dalil Hadis Shahih</p>
        <ul class="source-list">
          ${hadith
            .map(
              (h) => `<li>
                <span class="source-name">${escapeHtml(sourceName(h))}</span>
                ${sourceNote(h) ? `<span class="source-note">${escapeHtml(sourceNote(h))}</span>` : ''}
              </li>`
            )
            .join('')}
        </ul>
      </div>`
    : '';

  const sirah = (place.sirahSources ?? []).filter((s) => sourceName(s) || sourceNote(s));
  const sirahBox = sirah.length
    ? `<div class="box box--sirah">
        <p class="detail-block__label detail-block__label--sirah micro">Rujukan Sirah &amp; Sejarah</p>
        <ul class="source-list">
          ${sirah
            .map(
              (s) => `<li>
                <span class="source-name">${escapeHtml(sourceName(s))}</span>
                ${sourceNote(s) ? `<span class="source-note">${escapeHtml(sourceNote(s))}</span>` : ''}
              </li>`
            )
            .join('')}
        </ul>
      </div>`
    : '';

  const adab = (place.adabNotes ?? []).filter((note) => text(note).trim() !== '');
  const accessBox = `
    <div class="box box--access">
      <p class="detail-block__label detail-block__label--access micro">Jam Akses &amp; Adab Kunjungan</p>
      <div class="access-grid">
        <div class="access-grid__row">
          <span class="micro">Jam akses</span>
          <span class="access-grid__value">${escapeHtml(text(place.hours, '—'))}</span>
        </div>
        <div class="access-grid__row">
          <span class="micro">Waktu terbaik</span>
          <span class="access-grid__value">${escapeHtml(text(place.bestTime, '—'))}</span>
        </div>
      </div>
      ${adab.length ? `<ul class="adab-list">${adab.map((note) => `<li>${escapeHtml(note)}</li>`).join('')}</ul>` : ''}
    </div>`;

  const tip = text(place.personalTip).trim();
  const tipBox = tip
    ? `<div class="personal-tip">
        <p class="personal-tip__label micro">Catatan Pribadi</p>
        <p class="personal-tip__body">${escapeHtml(tip)}</p>
      </div>`
    : '';

  return `
    <div>
      <p class="detail-block__label micro">Konteks Sejarah &amp; Sirah</p>
      <div class="detail-history">${paragraphs || '<p>—</p>'}</div>
    </div>
    ${hadithBox}
    ${sirahBox}
    ${accessBox}
    ${tipBox}`;
}

function applyExpanded(card, id, open) {
  const panel = card.querySelector('.card-details');
  const button = card.querySelector('[data-action="toggle-details"]');
  if (!panel || !button) return;
  panel.hidden = !open;
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Tutup Detail' : 'Detail Sejarah & Adab';
  if (open) expandedIds.add(id);
  else expandedIds.delete(id);
}

function toggleDetails(id, force) {
  const card = document.getElementById(`situs-${id}`);
  if (!card) return;
  const panel = card.querySelector('.card-details');
  if (!panel) return;
  const open = typeof force === 'boolean' ? force : panel.hidden;
  applyExpanded(card, id, open);
  updateToggleAllLabel();
}

/* ---------- Map ---------- */

function initMap(data) {
  if (!dom.mapElement) return;
  if (typeof window.L === 'undefined') {
    dom.mapElement.innerHTML =
      '<p class="map-fallback">Peta tidak dapat dimuat karena pustaka Leaflet tidak tersedia. Daftar situs di bawah tetap lengkap, masing-masing dengan tautan Google Maps.</p>';
    if (dom.fitMap) dom.fitMap.disabled = true;
    if (dom.showAll) dom.showAll.disabled = true;
    return;
  }

  L = window.L;
  map = L.map(dom.mapElement, {
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: true,
  });
  map.setView([refPoint.lat, refPoint.lng], 14);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
  }).addTo(map);

  L.marker([refPoint.lat, refPoint.lng], {
    icon: L.divIcon({
      className: 'map-ref',
      html: '<span class="map-ref__mark">NB</span>',
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -12],
    }),
    title: text(refPoint.name, 'Masjid Nabawi'),
    zIndexOffset: 600,
  })
    .addTo(map)
    .bindPopup(
      `<div class="popup">
        <p class="micro">Titik acuan</p>
        <p class="popup__arabic arabic" lang="ar" dir="rtl">${escapeHtml(text(refPoint.arabic, 'المسجد النبوي'))}</p>
        <p class="popup__name">${escapeHtml(text(refPoint.name, 'Masjid Nabawi'))}</p>
        <p class="popup__translit">${refPoint.lat}, ${refPoint.lng}</p>
      </div>`
    );

  state.data.places.forEach((place) => {
    const zone = zoneById(place.zoneId);
    const marker = L.marker([place.lat, place.lng], {
      icon: L.divIcon({
        className: 'map-pin-wrap',
        html: `<span class="map-pin" style="--pin-color:${escapeHtml(zone?.color ?? '#1C5C47')}">${escapeHtml(place.index)}</span>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14],
      }),
      title: `${place.index} · ${place.nameId}`,
      riseOnHover: true,
    });
    marker.bindPopup(() => popupHtml(place), { maxWidth: 260, minWidth: 232, autoPanPadding: [18, 18] });
    markers.set(place.id, marker);
  });

  mapReady = true;
  syncMapMarkers();
  fitToVisible();
}

function popupHtml(place) {
  const zone = zoneById(place.zoneId);
  const accessClass = ACCESS_CLASS[place.accessStatus] ?? 'neutral';
  const costClass = place.costType === 'paid' ? 'paid' : 'free';

  return `<div class="popup">
    <div class="popup__top">
      <span class="popup__zone-dot" style="background-color:${escapeHtml(zone?.color ?? '#1C5C47')}" aria-hidden="true"></span>
      <span class="micro">${escapeHtml(zone?.code ?? 'Z-00')} · ${escapeHtml(zone?.name ?? 'Madinah')}</span>
    </div>
    <p class="popup__arabic arabic" lang="ar" dir="rtl">${escapeHtml(place.arabic)}</p>
    <p class="popup__name">${escapeHtml(place.nameId)}</p>
    <p class="popup__translit">${escapeHtml(place.transliteration)}</p>
    <div class="popup__badges">
      <span class="badge badge--${costClass}">${escapeHtml(text(place.costLabel, place.costType === 'free' ? 'Gratis' : 'Berbayar'))}</span>
      <span class="badge badge--${accessClass}">${escapeHtml(text(place.accessBadge, 'Cek Status'))}</span>
    </div>
    <div class="popup__actions">
      <button type="button" class="btn btn--primary" data-action="open-card" data-place-id="${escapeHtml(place.id)}">Lihat Detail</button>
      <a class="btn" href="${escapeHtml(mapsUrl(place))}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
    </div>
  </div>`;
}

function visiblePlaces() {
  if (!state.data) return [];
  if (state.routeId) {
    const itinerary = itineraryById(state.routeId);
    const ids = new Set(itinerary?.stopIds ?? []);
    return (state.data.places ?? []).filter((place) => ids.has(place.id));
  }
  return filteredPlaces();
}

function syncMapMarkers() {
  if (!mapReady) return;
  const visible = new Set(visiblePlaces().map((place) => place.id));
  markers.forEach((marker, id) => {
    const onMap = map.hasLayer(marker);
    if (visible.has(id) && !onMap) marker.addTo(map);
    else if (!visible.has(id) && onMap) map.removeLayer(marker);
  });
}

function fitToVisible() {
  if (!mapReady) return;
  const points = visiblePlaces().map((place) => [place.lat, place.lng]);
  points.push([refPoint.lat, refPoint.lng]);
  if (points.length === 0) return;
  if (points.length === 1) {
    map.setView(points[0], 15);
    return;
  }
  map.fitBounds(L.latLngBounds(points).pad(0.18), { maxZoom: 16 });
}

function focusPlaceOnMap(id) {
  const place = placeById(id);
  if (!place) return;
  if (!mapReady) {
    scrollToEl('#peta');
    return;
  }
  const marker = markers.get(id);
  if (marker && !map.hasLayer(marker)) marker.addTo(map);
  map.setView([place.lat, place.lng], 16);
  if (marker) marker.openPopup();
  scrollToEl('#peta');
}

function focusPlaceCard(id) {
  let card = document.getElementById(`situs-${id}`);
  if (!card && state.data) {
    resetFilters(true);
    card = document.getElementById(`situs-${id}`);
  }
  if (!card) return;

  toggleDetails(id, true);
  card.classList.add('is-target');
  scrollToEl(card);
  if (mapReady) map.closePopup();
  window.setTimeout(() => card.classList.remove('is-target'), 2400);
}

function showRoute(id) {
  const itinerary = itineraryById(id);
  if (!itinerary || !mapReady) return;

  clearRouteLine();
  state.routeId = id;
  syncMapMarkers();

  const stops = (itinerary.stopIds ?? []).map(placeById).filter(Boolean);
  const zone = zoneById(itinerary.zoneId);
  if (stops.length > 1) {
    routeLine = L.polyline(
      stops.map((place) => [place.lat, place.lng]),
      { color: zone?.color ?? '#171A18', weight: 2, dashArray: '7 7', opacity: 0.85 }
    ).addTo(map);
  }

  fitToVisible();

  if (dom.routeChip) dom.routeChip.hidden = false;
  if (dom.routeChipLabel) {
    dom.routeChipLabel.textContent = `${zone?.code ?? 'Rute'} · ${text(itinerary.title, 'Rute aktif')}`;
  }
  scrollToEl('#peta');
}

function clearRouteLine() {
  if (routeLine && map) {
    map.removeLayer(routeLine);
    routeLine = null;
  }
}

function clearRoute() {
  clearRouteLine();
  state.routeId = null;
  if (dom.routeChip) dom.routeChip.hidden = true;
  syncMapMarkers();
}

/* ---------- Itineraries ---------- */

function renderItineraries(itineraries) {
  if (!dom.itineraries) return;

  dom.itineraries.innerHTML = itineraries
    .map((itinerary) => {
      const zone = zoneById(itinerary.zoneId);
      const stops = (itinerary.stopIds ?? []).map(placeById).filter(Boolean);
      const meta = [
        ['Durasi', pick(itinerary, ['duration', 'durasi', 'length'])],
        ['Waktu Terbaik', pick(itinerary, ['bestTime', 'best_time', 'waktuTerbaik', 'window'])],
        ['Transportasi', pick(itinerary, ['transport', 'transportation', 'transportSummary', 'transportasi', 'mode'])],
        ['Estimasi Biaya', pick(itinerary, ['costEstimate', 'estimatedCost', 'cost', 'biaya', 'budget'])],
      ];

      const stopChips = stops
        .map(
          (place, index) => `
          <button type="button" class="stop-chip" data-action="open-card" data-place-id="${escapeHtml(place.id)}">
            <span class="stop-chip__num">${index + 1}.</span>
            <span>${escapeHtml(place.nameId)}</span>
          </button>
          ${index < stops.length - 1 ? '<span class="stop-arrow" aria-hidden="true">→</span>' : ''}`
        )
        .join('');

      return `
      <article class="itinerary" style="--it-color:${escapeHtml(zone?.color ?? '#1C5C47')}">
        <div class="itinerary__bar" aria-hidden="true"></div>
        <div class="itinerary__head">
          <p class="itinerary__code">
            <span class="itinerary__dot" style="background-color:${escapeHtml(zone?.color ?? '#1C5C47')}" aria-hidden="true"></span>
            ${escapeHtml(zone?.code ?? 'Z-00')}
          </p>
          <h3 class="itinerary__title">${escapeHtml(text(itinerary.title, 'Rute'))}</h3>
          ${itinerary.subtitle ? `<p class="itinerary__subtitle">${escapeHtml(itinerary.subtitle)}</p>` : ''}
        </div>

        <div class="itinerary__meta">
          ${meta
            .map(
              ([label, value]) => `
            <div class="itinerary__meta-cell">
              <p class="micro">${escapeHtml(label)}</p>
              <p class="itinerary__meta-value">${escapeHtml(value)}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="itinerary__body">
          <div class="itinerary__stops">${stopChips}</div>
          ${itinerary.notes ? `<p class="itinerary__notes">${escapeHtml(itinerary.notes)}</p>` : ''}
          <div class="itinerary__actions">
            <button type="button" class="btn btn--sm btn--primary" data-action="show-route" data-itinerary-id="${escapeHtml(itinerary.id)}">
              Tampilkan Rute di Peta
            </button>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

/* ---------- Budget ---------- */

const LABEL_KEYS = ['label', 'site', 'name', 'title', 'route', 'mode', 'item', 'place', 'category', 'description'];
const DETAIL_KEYS = ['price', 'cost', 'sar', 'fee', 'estimate', 'range', 'value', 'amount', 'detail'];
const NOTE_KEYS = ['note', 'notes'];

function entryCells(item) {
  if (typeof item === 'string' || typeof item === 'number') return [String(item), ''];
  if (!item || typeof item !== 'object') return ['', ''];

  let left = '';
  for (const key of LABEL_KEYS) {
    if (item[key] !== undefined && item[key] !== null) {
      left = String(item[key]);
      break;
    }
  }

  const detailParts = [];
  for (const key of DETAIL_KEYS) {
    const value = item[key];
    if (value !== undefined && value !== null && String(value).trim() !== '') detailParts.push(String(value));
  }

  if (!left) {
    const first = Object.values(item).find((value) => typeof value === 'string' || typeof value === 'number');
    left = first === undefined ? '' : String(first);
  }

  return [left, detailParts.join(' · ')];
}

function entryNote(item) {
  if (!item || typeof item !== 'object') return '';

  const noteParts = [];
  for (const key of NOTE_KEYS) {
    const value = item[key];
    if (value !== undefined && value !== null && String(value).trim() !== '') noteParts.push(String(value));
  }

  return noteParts.join(' · ');
}

function tipText(item) {
  if (typeof item === 'string') return item;
  if (!item || typeof item !== 'object') return '';
  const label = item.title ?? item.label ?? item.name ?? '';
  const body = item.detail ?? item.note ?? item.notes ?? item.text ?? item.description ?? '';
  if (label && body) return `${label} — ${body}`;
  return String(label || body || Object.values(item).join(' '));
}

function budgetTable(items, headers) {
  const rows = items
    .map((item) => {
      const [left, right] = entryCells(item);
      const note = entryNote(item);
      const price = right ? `<strong>${escapeHtml(right)}</strong>` : '—';
      const noteHtml = note ? `<span class="budget-note">${escapeHtml(note)}</span>` : '';
      return `<tr><td>${escapeHtml(left)}</td><td class="is-money">${price}${noteHtml}</td></tr>`;
    })
    .join('');

  return `<div class="table-scroll">
    <table class="budget-table">
      <thead><tr><th scope="col">${escapeHtml(headers[0])}</th><th scope="col">${escapeHtml(headers[1])}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;
}

function renderBudget(budget) {
  if (!dom.budget) return;
  if (dom.budgetIntro && budget.intro) dom.budgetIntro.textContent = budget.intro;

  const blocks = [];

  if (Array.isArray(budget.entryFees) && budget.entryFees.length) {
    blocks.push(`
      <div class="budget-block">
        <h3 class="budget-block__title">Biaya Masuk Situs (SAR)</h3>
        ${budgetTable(budget.entryFees, ['Situs / Tiket', 'Biaya'])}
      </div>`);
  }

  if (Array.isArray(budget.transportEstimates) && budget.transportEstimates.length) {
    blocks.push(`
      <div class="budget-block">
        <h3 class="budget-block__title">Estimasi Transportasi di Madinah (SAR)</h3>
        ${budgetTable(budget.transportEstimates, ['Rute / Moda', 'Estimasi'])}
      </div>`);
  }

  if (Array.isArray(budget.savingTips) && budget.savingTips.length) {
    blocks.push(`
      <div class="budget-block">
        <h3 class="budget-block__title">Tips Hemat &amp; Anti-Surge</h3>
        <ol class="tips-list">
          ${budget.savingTips.map((tip) => `<li><span>${escapeHtml(tipText(tip))}</span></li>`).join('')}
        </ol>
      </div>`);
  }

  dom.budget.innerHTML = blocks.join('');
}

/* ---------- Driver card ---------- */

function openDriverCard(id) {
  const place = placeById(id);
  if (!place || !dom.driverDialog) return;
  const zone = zoneById(place.zoneId);

  dom.driverBody.innerHTML = `
    <p class="driver-card__arabic arabic" lang="ar" dir="rtl">${escapeHtml(place.arabic)}</p>
    <p class="driver-card__translit">${escapeHtml(place.transliteration)}</p>
    <p class="driver-card__name">${escapeHtml(place.nameId)}</p>
    <div>
      <p class="driver-card__zone arabic" lang="ar" dir="rtl">${escapeHtml(text(zone?.arabic, 'المدينة المنورة'))}</p>
      <p class="driver-card__zone-id">${escapeHtml(text(zone?.code, 'Z-00'))} · ${escapeHtml(text(zone?.name, 'Madinah'))}</p>
    </div>
    <div class="driver-card__coords">
      <p class="micro">Koordinat</p>
      <p class="driver-card__coords-value">${escapeHtml(place.lat)}, ${escapeHtml(place.lng)}</p>
    </div>
    <p class="driver-card__hint">Tunjukkan layar ini kepada supir, atau tekan tombol di bawah untuk membuka navigasi.</p>`;

  if (dom.driverMaps) dom.driverMaps.href = mapsUrl(place);

  if (typeof dom.driverDialog.showModal === 'function') {
    if (!dom.driverDialog.open) dom.driverDialog.showModal();
  } else {
    dom.driverDialog.setAttribute('open', '');
  }
  dom.driverDialog.querySelector('.driver-card__x')?.focus();
}

function closeDriverCard() {
  if (!dom.driverDialog) return;
  if (typeof dom.driverDialog.close === 'function') dom.driverDialog.close();
  else dom.driverDialog.removeAttribute('open');
}

/* ---------- Load error ---------- */

function showLoadError(error) {
  setCounter('Data situs gagal dimuat');
  if (dom.loadError) dom.loadError.hidden = false;
  if (dom.loadErrorBody) {
    dom.loadErrorBody.innerHTML = `Kami tidak bisa membaca <code>${escapeHtml(DATA_URL)}</code> (${escapeHtml(
      error?.message ?? 'kesalahan tidak diketahui'
    )}). Pastikan file data tersedia, lalu muat ulang halaman. Jika Anda membuka file langsung dari disk, jalankan server statis sederhana (mis. <code>python -m http.server</code>) agar browser mengizinkan permintaan data.`;
  }
  if (dom.empty) {
    dom.empty.hidden = false;
    dom.empty.textContent = 'Data situs tidak tersedia. Periksa ./data/places.json lalu muat ulang halaman.';
  }
  if (dom.grid) dom.grid.innerHTML = '';
}

/* ---------- Events ---------- */

function wireEvents() {
  let debounceId = 0;
  dom.search?.addEventListener('input', (event) => {
    state.query = event.target.value;
    window.clearTimeout(debounceId);
    debounceId = window.setTimeout(() => onFilterChange(), 130);
  });

  dom.zoneFilters?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-zone]');
    if (!button) return;
    state.zoneId = button.dataset.zone;
    syncPressed(dom.zoneFilters);
    onFilterChange();
  });

  dom.categoryFilters?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.category = button.dataset.category;
    syncPressed(dom.categoryFilters);
    onFilterChange();
  });

  dom.freeToggle?.addEventListener('click', () => {
    state.freeOnly = !state.freeOnly;
    dom.freeToggle.setAttribute('aria-pressed', String(state.freeOnly));
    onFilterChange();
  });

  dom.walkingToggle?.addEventListener('click', () => {
    state.walkingOnly = !state.walkingOnly;
    dom.walkingToggle.setAttribute('aria-pressed', String(state.walkingOnly));
    onFilterChange();
  });

  dom.resetFilters?.addEventListener('click', () => resetFilters());

  dom.toggleAll?.addEventListener('click', () => {
    const visible = filteredPlaces();
    const allOpen = visible.length > 0 && visible.every((place) => expandedIds.has(place.id));
    visible.forEach((place) => {
      const card = document.getElementById(`situs-${place.id}`);
      if (card) applyExpanded(card, place.id, !allOpen);
    });
    updateToggleAllLabel();
  });

  dom.fitMap?.addEventListener('click', () => fitToVisible());
  dom.showAll?.addEventListener('click', () => {
    resetFilters();
    fitToVisible();
  });
  dom.clearRoute?.addEventListener('click', () => clearRoute());

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;
    const { action, placeId, itineraryId } = trigger.dataset;

    if (action === 'toggle-details' && placeId) {
      const card = document.getElementById(`situs-${placeId}`);
      const panel = card?.querySelector('.card-details');
      if (panel) toggleDetails(placeId, panel.hidden);
    } else if (action === 'driver-card' && placeId) {
      openDriverCard(placeId);
    } else if (action === 'show-on-map' && placeId) {
      focusPlaceOnMap(placeId);
    } else if (action === 'open-card' && placeId) {
      focusPlaceCard(placeId);
    } else if (action === 'show-route' && itineraryId) {
      showRoute(itineraryId);
    }
  });

  document.getElementById('driver-card-close')?.addEventListener('click', closeDriverCard);
  document.getElementById('driver-card-close-x')?.addEventListener('click', closeDriverCard);

  dom.driverDialog?.addEventListener('click', (event) => {
    if (event.target === dom.driverDialog) closeDriverCard();
  });

  dom.driverDialog?.addEventListener('cancel', () => {
    closeDriverCard();
  });
}

boot();
