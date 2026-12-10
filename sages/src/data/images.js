/**
 * Photos. Every image slot on the site has a name. While a name maps to null, the slot shows
 * a brand illustration. A slot can hold:
 *   - a local file: put it in public/images/ (about 1600 px wide, under 250 KB) and set '/images/office.jpg'
 *   - an Unsplash photo: unsplash('photo-…') with the id from images.unsplash.com/<id>.
 *     Unsplash photos are free to use under the Unsplash License (https://unsplash.com/license).
 *     They are served from Unsplash's CDN, resized per screen with srcset.
 * Alt text lives in the translation files under images.<name>.
 */
const unsplash = (id, focus) => ({ unsplash: id, focus });

export const photos = {
  // Shared slots
  office: unsplash('photo-1522071820081-009f0129c71c'), // team working on laptops at a shared table
  tirana: unsplash('photo-1742500481926-f61a4be9abfe'), // Skanderbeg Square, Tirana
  coast: unsplash('photo-1648046143698-1204e59eb43b'), // Ksamil islands from above
  boat: unsplash('photo-1742243910186-c31c321abb53'), // turquoise bay with a boat, southern Albania
  meeting: unsplash('photo-1517245386807-bb43f82c33c4'), // meeting around a laptop
  documents: unsplash('photo-1554224155-6726b3ff858f'), // paperwork, pen and calculator
  accounting: unsplash('photo-1554224154-26032ffc0d07'), // tax documents, folder and phone
  hotel: unsplash('photo-1621293954908-907159247fc8'), // hotel lobby and reception
  planning: unsplash('photo-1586936893354-362ad6ae47ba'), // team planning with sticky notes
  workshop: unsplash('photo-1531403009284-440f080d1e12'), // process mapping on a board
  retail: unsplash('photo-1587293852726-70cdb56c2866'), // stock boxes on warehouse shelves
  reporting: unsplash('photo-1551288049-bebda4e38f71'), // analytics dashboard on a laptop
  systems: unsplash('photo-1460925895917-afdab827c52f'), // laptop with dashboards
  integrations: unsplash('photo-1551434678-e076c223a692'), // developer at a multi-screen desk
  team: unsplash('photo-1521737604893-d14cc237f11d'), // team at work around a table
  partnership: unsplash('photo-1521791136064-7986c2920216'), // handshake
  // Client portrait for the testimonial: stays an illustration until a real client photo is supplied
  portrait: null,
};

const WIDTHS = [480, 800, 1200, 1600, 2000];

/** Returns { src, srcSet } for a slot, or null when the slot shows an illustration. */
export function photoSource(name) {
  const p = photos[name];
  if (!p) return null;
  if (typeof p === 'string') return { src: p };
  const base = `https://images.unsplash.com/${p.unsplash}?auto=format&fit=crop&q=70`;
  const crop = p.focus ? `&crop=${p.focus}` : '';
  return {
    src: `${base}${crop}&w=1200`,
    srcSet: WIDTHS.map((w) => `${base}${crop}&w=${w} ${w}w`).join(', '),
  };
}
