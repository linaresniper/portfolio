// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://rodrigo-linares.vercel.app',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
