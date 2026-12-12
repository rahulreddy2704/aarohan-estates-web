// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Static output: Vercel serves dist/ directly, no adapter needed.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://aarohan-estates.vercel.app',
  output: 'static',
  integrations: [sitemap()],
  // One stylesheet inlined into the page: no render-blocking CSS request.
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
