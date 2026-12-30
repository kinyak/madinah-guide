# Jejak Sejarah Madinah — Spatial Umrah Companion

Full-viewport (`100vw × 100dvh`) interactive map application for exploring 34 curated Sirah, Sahabah, Ottoman-era, cafe, and shopping places in Medina across 5 proximity zones, 5 curated routes, custom wishlist routing, and a transparent SAR budget guide.

## Stack
- **React 18 + Vite 6 + TypeScript + Tailwind CSS + Framer Motion**
- **Google Maps Platform** (`v=weekly`, `libraries=marker,places,routes,geometry`)
  - Vector Map (`mapId` + native `ColorScheme.DARK` / `ColorScheme.LIGHT` + 45° 3D tilt)
  - `AdvancedMarkerElement` photo pins with zone rings, numbered route badges, permanent pill labels & smart collision handling
  - Real-time street-snapped routing (**Routes API v2** `computeRoutes`) with `WALKING` / `DRIVING` switcher, waypoint optimization, and animated directional path
  - **Places API (New)** high-res photo resolution with `localStorage` caching + architectural SVG fallback

## Local Development
1. Copy `.env.example` to `.env` and add your Google Maps Platform API key:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_api_key
   VITE_GOOGLE_MAPS_MAP_ID=DEMO_MAP_ID
   ```
   *(Local `.env` files using `google_maps_api=...` are also automatically supported by `vite.config.ts`.)*
2. Enable these APIs in Google Cloud Console:
   - **Maps JavaScript API**
   - **Places API (New)**
   - **Directions API** (or Routes API)
3. Install & run:
   ```bash
   npm install
   npm run validate
   npm run dev
   ```

## GitHub Pages Deployment
- Configured in `.github/workflows/deploy.yml` with `base: '/madinah-guide/'`.
- Store your API key as a GitHub Actions Repository Secret named `VITE_GOOGLE_MAPS_API_KEY` (never commit `.env`).
- **Recommended security**: Restrict your Google Maps API key in Google Cloud Console by **HTTP referrers** (`https://kinyak.github.io/madinah-guide/*` and `http://localhost:5173/*`).
