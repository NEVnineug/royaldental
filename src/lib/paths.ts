/**
 * The site can be built under a sub-path (e.g. a GitHub Pages preview at /royaldental/).
 * Internal links in the source stay root-relative ("/price/"); the build step
 * (see astro.config.mjs) prefixes them. These helpers work with the logical path.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path of the current page without the deployment base, e.g. "/price/". */
export const pagePath = (url: URL) => (base && url.pathname.startsWith(base) ? url.pathname.slice(base.length) || '/' : url.pathname);

/** True for preview builds served under a sub-path (not the production domain). */
export const isPreview = base !== '';
