// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

// SITE_URL drives canonicals, sitemap, Open Graph and schema.
// Live domain: www.bondcleaningbrisbaneco.com.au (also allow bondcleaningco.com).
const PRODUCTION_URLS = [
  'https://www.bondcleaningbrisbaneco.com.au',
  'https://bondcleaningbrisbaneco.com.au',
  'https://bondcleaningco.com',
  'https://www.bondcleaningco.com',
];
const DEFAULT_SITE = 'https://www.bondcleaningbrisbaneco.com.au';

/** Never put a *.vercel.app host into the production sitemap / canonicals. */
function resolveSiteUrl() {
  const raw = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '');
  const vercelEnv = process.env.VERCEL_ENV; // production | preview | development
  const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}`.replace(/\/$/, '') : '';
  const isVercelApp = (u) => {
    try {
      return /\.vercel\.app$/i.test(new URL(u).hostname);
    } catch {
      return false;
    }
  };

  // Production: always the live domain (Vercel otherwise injects the deployment subdomain).
  if (vercelEnv === 'production') {
    if (raw && !isVercelApp(raw)) return raw;
    return DEFAULT_SITE;
  }

  // Explicit SITE_URL for local / custom hosts (ignore vercel.app values).
  if (raw && !isVercelApp(raw)) return raw;

  // Preview / local without SITE_URL: deployment URL is fine (noindex).
  if (vercelEnv === 'preview' || vercelEnv === 'development') {
    return vercelUrl || DEFAULT_SITE;
  }

  return raw || vercelUrl || DEFAULT_SITE;
}

const SITE_URL = resolveSiteUrl().replace(/\/$/, '');

// Indexable only on a real production domain, never on Vercel preview/dev or when NOINDEX=true.
const INDEXABLE =
  PRODUCTION_URLS.includes(SITE_URL) &&
  process.env.NOINDEX !== 'true' &&
  process.env.VERCEL_ENV !== 'preview' &&
  process.env.VERCEL_ENV !== 'development';
process.env.PUBLIC_INDEXABLE = INDEXABLE ? 'true' : 'false';

/** Writes robots noindex meta support file; Vercel headers live in vercel.json. */
function previewNoindex() {
  return {
    name: 'preview-noindex',
    hooks: {
      'astro:build:done': ({ dir }) => {
        if (INDEXABLE) return;
        const file = new URL('_headers', dir);
        const existing = existsSync(file) ? readFileSync(file, 'utf8') : '';
        writeFileSync(file, existing + '/*\n  X-Robots-Tag: noindex, nofollow\n');
      },
    },
  };
}

const NOT_IN_SITEMAP = ['/thank-you/', '/styleguide/', '/404/'];

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !NOT_IN_SITEMAP.some((p) => page.endsWith(p)),
    }),
    previewNoindex(),
  ],
  vite: {
    define: { 'import.meta.env.PUBLIC_INDEXABLE': JSON.stringify(INDEXABLE ? 'true' : 'false') },
  },
});
