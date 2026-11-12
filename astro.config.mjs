// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jhdreaming.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // The community page moved from /jhdreaming to /jhlife (Oct 2026).
  redirects: {
    '/jhdreaming': '/jhlife',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
