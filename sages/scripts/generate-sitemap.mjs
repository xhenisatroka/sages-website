/**
 * Generates dist/sitemap.xml and dist/robots.txt after `vite build`.
 * Every page is listed once per language, with hreflang alternates (en, it, sq, x-default).
 *
 * Set the production URL with VITE_SITE_URL (same variable the app uses), e.g.
 *   VITE_SITE_URL=https://www.sages.al npm run build
 */
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES } from '../src/routes/routeMap.js';
import { serviceSlugs } from '../src/data/services.js';

const LANGS = ['en', 'it', 'sq']; // keep in sync with src/i18n/languages.js
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'dist');
const SITE = (process.env.VITE_SITE_URL || 'https://www.sages.al').replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);

const paths = [...ROUTES.map((r) => r.path), ...serviceSlugs.map((s) => `services/${s}`)];
const url = (lang, path) => `${SITE}/${lang}${path ? `/${path}` : ''}`;

const entries = paths.flatMap((path) =>
  LANGS.map((lang) => {
    const alternates = [
      ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, path)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', path)}"/>`,
    ].join('\n');
    const priority = path === '' ? '1.0' : path.startsWith('services/') ? '0.7' : '0.8';
    return `  <url>
    <loc>${url(lang, path)}</loc>
${alternates}
    <lastmod>${today}</lastmod>
    <priority>${priority}</priority>
  </url>`;
  }),
);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, 'sitemap.xml'), xml);
writeFileSync(resolve(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`sitemap: ${entries.length} URLs written to dist/sitemap.xml (${SITE})`);
