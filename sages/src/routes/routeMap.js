/**
 * Route map shared by the router, the navbar, the footer and the sitemap script.
 * Paths are relative to the language prefix (/en, /it, /sq).
 * Slugs stay in English in every language so links never break when switching.
 */
export const ROUTES = [
  { key: 'home', path: '', nav: false },
  { key: 'services', path: 'services', nav: true },
  { key: 'tourism', path: 'tourism', nav: true },
  { key: 'process', path: 'process', nav: true },
  { key: 'about', path: 'about', nav: true },
  { key: 'calculator', path: 'calculator', nav: false },
  { key: 'work', path: 'work', nav: true },
  { key: 'contact', path: 'contact', nav: false },
];

export const NAV_ROUTES = ROUTES.filter((r) => r.nav);
