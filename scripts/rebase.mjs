/**
 * Astro integration: when the site is built under a sub-path (base ≠ "/"), prefix every
 * root-relative URL in the generated HTML ("/price/" → "/royaldental/price/").
 * Assets Astro generates itself (/_astro/…) already carry the base and are left alone.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

export default function rebase() {
  let base = '';
  return {
    name: 'rebase-links',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.replace(/\/$/, '');
      },
      'astro:build:done': async ({ dir, logger }) => {
        if (!base) return;
        const fix = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(base + '/') ? base + url : url);
        let n = 0;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const html = await readFile(file, 'utf8');
          const out = html
            .replace(/\b(href|src|action|poster)="([^"]*)"/g, (_, a, v) => `${a}="${fix(v)}"`)
            .replace(/\bsrcset="([^"]*)"/g, (_, v) => `srcset="${v.split(',').map((s) => s.trim().replace(/^\S+/, fix)).join(', ')}"`);
          if (out !== html) {
            await writeFile(file, out);
            n++;
          }
        }
        logger.info(`prefixed links with ${base} in ${n} pages`);
      },
    },
  };
}
