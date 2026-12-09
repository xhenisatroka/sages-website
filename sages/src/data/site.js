/**
 * Site-wide settings and PLACEHOLDER contact details.
 * Replace every value marked PLACEHOLDER once the client supplies real ones.
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.sages.al').replace(/\/$/, '');

export const contact = {
  email: 'hello@sages.example', // PLACEHOLDER
  phone: '+355 00 000 0000', // PLACEHOLDER
  phoneHref: '+355000000000', // PLACEHOLDER
  street: 'Rruga Shembull 00', // PLACEHOLDER
  city: 'Tiranë 1001, Shqipëri', // PLACEHOLDER
  hours: 'Mon–Fri 08:30–17:30', // PLACEHOLDER (translated label lives in the JSON files)
};

export const socials = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // PLACEHOLDER URL
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' }, // PLACEHOLDER URL
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' }, // PLACEHOLDER URL
];
