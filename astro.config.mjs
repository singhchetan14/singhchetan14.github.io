import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL in the hosting build settings once the domain is confirmed.
// Canonical URL and social sharing image are only emitted when it is set.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  vite: {
    plugins: [tailwindcss()],
    // Keep scripts in files: the Content-Security-Policy in public/_headers blocks inline ones.
    build: { assetsInlineLimit: 0 },
  },
});
