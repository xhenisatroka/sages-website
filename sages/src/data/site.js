/**
 * Site-wide settings and contact details (registered office, Tirana).
 * Values still marked PLACEHOLDER need real ones from the client.
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.sages.al').replace(/\/$/, '');

export const contact = {
  email: 'iskontabiliteti@gmail.com',
  phone: '+355 68 905 5025',
  phoneHref: '+355689055025',
  street: 'Rr. e Kavajës, Kompleksi Square 21, Shkalla 2, Kati 4',
  city: 'Tiranë, Shqipëri',
  // The same address broken into the lines it is shown on
  addressLines: ['Rr. e Kavajës, Kompleksi Square 21', 'Shkalla 2, Kati 4, Tiranë, Shqipëri'],
  hours: 'Mon–Fri 08:30–17:30', // PLACEHOLDER (translated label lives in the JSON files)
};

export const socials = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // PLACEHOLDER URL
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' }, // PLACEHOLDER URL
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' }, // PLACEHOLDER URL
];
