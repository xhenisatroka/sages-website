/**
 * Service data. Copy lives in the translation files under `services.items.<slug>`;
 * this file only holds structure, so it can be imported by the sitemap script too.
 *
 * To add a service detail page:
 * 1. Add an object here with a unique slug.
 * 2. Add `services.items.<slug>` to en.json, it.json and sq.json
 *    (title, short, preview, intro, deliverables[], steps[]; optional benefits[{title,text}] and faq[{q,a}]).
 * 3. Pick a photo for it in SERVICE_IMAGES below (names from src/data/images.js).
 */
export const services = [
  { slug: 'accounting-back-office', icon: 'ledger', related: ['travel-tourism', 'booking-systems-crm'] },
  { slug: 'travel-tourism', icon: 'compass', related: ['booking-systems-crm', 'accounting-back-office'] },
  { slug: 'booking-systems-crm', icon: 'link', related: ['travel-tourism', 'accounting-back-office'] },
  { slug: 'accounting-finance-operations', icon: 'chart', related: ['accounting-back-office', 'staff-augmentation'] },
  { slug: 'staff-augmentation', icon: 'people', related: ['accounting-finance-operations', 'booking-systems-crm'] },
];

/** Photo shown for each service on the services page, its detail page and related cards. */
export const SERVICE_IMAGES = {
  'accounting-back-office': 'accounting',
  'travel-tourism': 'coast',
  'booking-systems-crm': 'systems',
  'accounting-finance-operations': 'reporting',
  'staff-augmentation': 'team',
};

/** Old service pages (before the three-service structure) and where they now live. */
export const LEGACY_SERVICES = {
  'data-entry': 'accounting-back-office',
  'accounting-records': 'accounting-back-office',
  'back-office': 'accounting-back-office',
  reporting: 'accounting-back-office',
  'tourism-operations': 'travel-tourism',
  partnerships: 'travel-tourism',
  'digital-systems': 'booking-systems-crm',
  integrations: 'booking-systems-crm',
  consulting: 'accounting-back-office',
};

export const serviceSlugs = services.map((s) => s.slug);

export const getService = (slug) => services.find((s) => s.slug === slug);

/** Two-digit index used in labels: 01, 02 … */
export const serviceIndex = (slug) => String(serviceSlugs.indexOf(slug) + 1).padStart(2, '0');
