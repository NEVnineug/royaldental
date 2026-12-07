// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.royaldental.com.ua',
  // Original WordPress URLs end with a slash — keep them identical to preserve SEO.
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { responsiveStyles: false },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/kursy/tsyfrovi-protokoly'),
      i18n: undefined,
    }),
  ],
});
