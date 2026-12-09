// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// bouw.mjs zet KIT_SLUG en KIT_UIT. Elke demo staat in een eigen submap van voorstel.sitefront.nl,
// dus base is /<slug>/ en alle links lopen via import.meta.env.BASE_URL.
const slug = process.env.KIT_SLUG || 'voorbeeld';
export default defineConfig({
  site: 'https://voorstel.sitefront.nl',
  base: `/${slug}/`,
  trailingSlash: 'always',
  outDir: process.env.KIT_UIT || './dist',
  devToolbar: { enabled: false },
  build: { assets: '_astro' },
  vite: { plugins: [tailwindcss()] },
});
