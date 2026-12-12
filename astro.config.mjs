// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output: Vercel serves dist/ directly, no adapter needed.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://aarohan-estates.vercel.app',
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
