// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Demo draait in een submap van de Sitefront-verzamelrepo (voorstel.sitefront.nl). Tweede voorstel, eigen link.
export default defineConfig({
  site: 'https://voorstel.sitefront.nl',
  base: '/dykesteel-staalwerk-goes',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
