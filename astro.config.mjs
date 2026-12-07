// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rebase from './scripts/rebase.mjs';

// SITE_BASE lets the same code be previewed under a sub-path, e.g. GitHub Pages: /royaldental
const base = process.env.SITE_BASE || '/';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.royaldental.com.ua',
  base,
  // Original WordPress URLs end with a slash — keep them identical to preserve SEO.
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { responsiveStyles: false },
  integrations: [
    rebase(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/kursy/tsyfrovi-protokoly'),
      i18n: undefined,
    }),
  ],
});
