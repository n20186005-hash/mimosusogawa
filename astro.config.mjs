import { defineConfig } from 'astro/config';

import { siteOrigin } from './site-origin.mjs';

export default defineConfig({
  site: siteOrigin,
  output: 'static',
  build: {
    format: 'directory'
  },
  vite: {
    build: {
      cssMinify: true
    }
  }
});
