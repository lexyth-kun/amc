import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://almuthi.id',
  output: 'static',
  // Keep even small page scripts external under script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
  build: { inlineStylesheets: 'never' },
});
