// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://dominik-seo.pages.dev',
  trailingSlash: 'never',
  integrations: [sitemap()]
});