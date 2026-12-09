/**
 * Service data. Copy lives in the translation files under `services.items.<slug>`;
 * this file only holds structure, so it can be imported by the sitemap script too.
 *
 * To add a service detail page:
 * 1. Add an object here with a unique slug.
 * 2. Add `services.items.<slug>` to en.json, it.json and sq.json
 *    (title, short, preview, intro, deliverables[], steps[]).
 * 3. Optionally add an icon in src/components/Icons.jsx and a bento placement in BentoGrid.module.css.
 */
export const services = [
  { slug: 'data-entry', icon: 'data', related: ['accounting-records', 'reporting', 'digital-systems'] },
  { slug: 'accounting-records', icon: 'ledger', related: ['data-entry', 'back-office', 'reporting'] },
  { slug: 'tourism-operations', icon: 'compass', featured: true, related: ['integrations', 'back-office', 'partnerships'] },
  { slug: 'back-office', icon: 'stack', related: ['accounting-records', 'data-entry', 'consulting'] },
  { slug: 'reporting', icon: 'chart', related: ['data-entry', 'accounting-records', 'digital-systems'] },
  { slug: 'digital-systems', icon: 'gear', related: ['integrations', 'consulting', 'reporting'] },
  { slug: 'integrations', icon: 'link', related: ['digital-systems', 'tourism-operations', 'data-entry'] },
  { slug: 'consulting', icon: 'compassRose', related: ['digital-systems', 'back-office', 'integrations'] },
  { slug: 'partnerships', icon: 'handshake', related: ['tourism-operations', 'consulting', 'integrations'] },
];

export const serviceSlugs = services.map((s) => s.slug);

export const getService = (slug) => services.find((s) => s.slug === slug);

/** Two-digit index used in labels: 01, 02 … */
export const serviceIndex = (slug) => String(serviceSlugs.indexOf(slug) + 1).padStart(2, '0');
