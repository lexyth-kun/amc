import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://amc.web.id',
  output: 'static',
  build: { inlineStylesheets: 'never' },
});
