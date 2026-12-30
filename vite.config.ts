import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiKey = (
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    env.VITE_GOOGLE_MAPS_API_KEY ||
    env.google_maps_api ||
    ''
  ).trim();
  const mapId = (
    process.env.VITE_GOOGLE_MAPS_MAP_ID ||
    env.VITE_GOOGLE_MAPS_MAP_ID ||
    env.google_maps_map_id ||
    'DEMO_MAP_ID'
  ).trim();

  return {
    base: '/madinah-guide/',
    plugins: [react()],
    define: {
      'import.meta.env.VITE_GOOGLE_MAPS_API_KEY': JSON.stringify(apiKey),
      'import.meta.env.VITE_GOOGLE_MAPS_MAP_ID': JSON.stringify(mapId),
    },
  };
});
