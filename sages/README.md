# SAGES — marketing website

A multi-page, multilingual (EN / IT / SQ) marketing site for **SAGES**, an Albanian company that provides outsourcing, administrative, accounting and operational support.

Built with React 18, Vite, React Router, Framer Motion, Lenis and react-i18next. Styling uses CSS Modules plus global CSS variables for the theme.

> **Placeholders:** every contact detail, number, client name, case study and testimonial is a placeholder, and photos are stock images until your own are added (see [Images and photos](#images-and-photos)). Each one is marked in the UI with a dashed **Placeholder** badge and in code with a `PLACEHOLDER` comment. Replace them before launch (see [Placeholders to replace](#placeholders-to-replace)).

---

## Setup

```bash
npm install
npm run dev        # http://localhost:5173 → redirects to /en (or your saved/browser language)
npm run build      # production build in dist/ + dist/sitemap.xml + dist/robots.txt
npm run preview    # serve the production build on http://localhost:4173
```

Requires Node 18 or later.

Copy `.env.example` to `.env` and set:

| Variable | Used for |
| --- | --- |
| `VITE_SITE_URL` | Canonical URLs, hreflang links, Open Graph URLs, JSON-LD and the sitemap. Default `https://www.sages.al` (placeholder domain). |
| `VITE_CONTACT_ENDPOINT` | Optional. If set, the contact form POSTs JSON here. If empty, submission is stubbed. |

---

## Route map

Every page exists in three languages under a prefix. Slugs stay in English in every language, so switching language never breaks a link.

| Path | Page | Signature idea |
| --- | --- | --- |
| `/` | Redirects to `/{saved or browser language}` | — |
| `/:lang` | Home | Split hero with a "Today's ledger" card whose rows settle into place; four promises (reply time, data, languages, start); why choose SAGES; services marquee; the services; inline CTA; industries; steps; testimonials with photos; closing "focus on your business" band |
| `/:lang/services` | Services | All services as large rows with everything included; call to action; ways to work together; FAQ |
| `/:lang/services/:slug` | Service detail (data-driven) | Image per service; deliverables; three-step line that draws itself; optional service-specific benefits and FAQ; inline CTA; related services |
| `/:lang/tourism` | Redirects to `/:lang/services/travel-tourism` | — |
| `/:lang/process` | Process | Scroll-drawn line, nodes that light up, sticky detail panel |
| `/:lang/about` | About | Name as a dictionary entry; three-step story with photos; before/after; team roles; five promises; counters |
| `/:lang/calculator` | Calculator | Three inputs, animated outputs, 52-week strip filling with weeks returned |
| `/:lang/work` | Work | Filterable placeholder case studies; draggable, auto-advancing testimonials |
| `/:lang/contact` | Contact | Validated form, drawn checkmark success state, map placeholder |
| `/:lang/*` | 404 | Filing drawer with one card pulled out, labelled 404 |

`:lang` is `en`, `it` or `sq`. A path without a language (`/services`) gets the detected prefix added (`/en/services`).

Service slugs: `accounting-back-office`, `travel-tourism`, `booking-systems-crm`, `accounting-finance-operations`, `staff-augmentation`. Old slugs (`data-entry`, `tourism-operations`, …) redirect to the service that now covers them (`LEGACY_SERVICES` in `src/data/services.js`).

---

## Folder structure

```
├── index.html               # fonts, theme bootstrap script (no flash), root element
├── vite.config.js
├── vercel.json / netlify.toml   # SPA rewrites + asset caching
├── public/                  # favicon.svg, og-image.png, robots.txt
├── scripts/
│   └── generate-sitemap.mjs # runs after vite build
└── src/
    ├── main.jsx             # providers: Helmet, Router, Theme, MotionConfig, Lenis
    ├── routes/
    │   ├── AppRoutes.jsx    # language-prefixed routes, redirects, React.lazy pages
    │   ├── pageLoaders.js   # page chunk loaders + hover/focus prefetch
    │   └── routeMap.js      # route list shared by nav, footer and sitemap
    ├── pages/               # one file per route (+ CSS module)
    ├── sections/            # page sections (home/, services/, process/, work/, calculator/)
    ├── components/          # shared UI: Navbar, Footer, AnimatedOutlet (page transitions), Cursor,
    │                        # Marquee, MagneticButton, TiltCard, ScrambleText, SplitHeadline,
    │                        # AnimatedNumber, Seo, LazySection, PageHeader, Icons, Logo …
    ├── hooks/               # useTheme, useLenis, useLang (+ formatters), usePointer
    ├── data/
    │   ├── services.js      # service structure (slugs, icons, related) — copy lives in i18n
    │   └── site.js          # site URL, PLACEHOLDER contact details and socials
    ├── i18n/
    │   ├── index.js         # i18next setup; each language is its own lazy chunk
    │   ├── languages.js     # language list, locale, currency, detection helpers
    │   └── en.json / it.json / sq.json
    ├── lib/
    │   └── submitContact.js # contact form submit (stubbed, ready for an API)
    └── styles/
        ├── tokens.css       # ALL colours, type, spacing, motion tokens
        └── base.css         # reset, utilities, focus, grain, range slider, reduced motion
```

---

## Colours and theme tokens

All colours live in `src/styles/tokens.css`:

- `:root` holds type, spacing, motion and the shared accent (`--accent: #4fb3a2`, a sea-glass teal) with `--on-accent` (text colour on accent fills).
- `[data-theme='dark']` and `[data-theme='light']` each define `--bg`, `--bg-elev`, `--bg-sunken`, `--text`, `--text-muted`, `--line`, `--line-strong`, `--accent-text`, `--glow`, `--paper`, `--shadow`.

To change the brand colour, edit `--accent` and then check `--accent-text` in both themes. `--accent-text` is a darker/lighter shade of the accent used for small text. A mid-tone colour cannot reach 4.5:1 contrast on both a light and a dark background, so the accent is used for fills, lines and large text, and `--accent-text` for small text. Current pairs (approximate contrast ratios):

| Pair | Ratio |
| --- | --- |
| `--on-accent` on `--accent` | 7.3:1 |
| light `--accent-text` (#1d6b5e) on light `--bg` | 5.8:1 |
| dark `--accent-text` (#86d6c7) on dark `--bg` | 10:1 |
| `--text-muted` on `--bg` (both themes) | ≥ 6:1 |

**How the theme works:** an inline script in `index.html` sets `data-theme` before first paint (saved choice → `prefers-color-scheme`). `useTheme` follows the OS until the visitor clicks the toggle, then remembers the choice in `localStorage` (`sages-theme`). The toggle uses the View Transitions API for a circular reveal from the button; browsers without it, or visitors with reduced motion, get a plain colour cross-fade.

Fonts (Google Fonts, loaded in `index.html`): **Newsreader** (display serif), **Schibsted Grotesk** (body), **IBM Plex Mono** (labels and numbers). All cover Albanian and Italian diacritics (ë, ç, è, à, ò, ù). Change them in `index.html` and the `--font-*` tokens.

---

## Editing copy and adding a language

All text is in `src/i18n/en.json`, `it.json` and `sq.json`. Components never hardcode text. Keys are identical across files. To check this after edits:

```bash
node -e 'const f=l=>JSON.parse(require("fs").readFileSync(`src/i18n/${l}.json`));const k=(o,p="")=>Object.entries(o).flatMap(([a,v])=>v&&typeof v==="object"&&!Array.isArray(v)?k(v,p+a+"."):[p+a]);const en=new Set(k(f("en")));for(const l of ["it","sq"]){const o=new Set(k(f(l)));console.log(l,[...en].filter(x=>!o.has(x)))}'
```

**Add a language** (example: German `de`):

1. `src/i18n/languages.js` → add `de: { code: 'de', label: 'DE', name: 'Deutsch', locale: 'de-DE', currency: 'EUR', defaultRate: 30, rateStep: 1, rateMax: 150 }`.
2. Copy `en.json` to `de.json` and translate it.
3. `src/i18n/index.js` → add `de: () => import('./de.json')` to `loaders`.
4. `scripts/generate-sitemap.mjs` → add `'de'` to `LANGS`.
5. `src/components/Seo.jsx` → add `de: 'de_DE'` to `OG_LOCALE`.

The language switcher, hreflang links and routes pick it up automatically.

Notes:
- The chosen language is saved in `localStorage` (`sages-lang`), and `<html lang>` is updated on every route change.
- The calculator formats money per language: EUR for EN and IT, Albanian lek (ALL) for SQ, with sensible default hourly rates. Change this in `languages.js`.
- The Albanian and Italian copy was written for this build. Have a native speaker review it before launch.

---

## Adding a service detail page

Service pages are generated from data, so there is no new page file to write.

1. `src/data/services.js` → add `{ slug: 'payroll', icon: 'ledger', related: ['accounting-back-office', 'travel-tourism'] }`, and a photo for it in `SERVICE_IMAGES`.
2. In each language file, add `services.items.payroll` with `title`, `short`, `preview`, `intro`, `deliverables` (array) and `steps` (array of `{ title, text }`).
3. Optional: add a new icon in `src/components/Icons.jsx`.

The page appears at `/:lang/services/payroll`, on the services page, on the home page, in the footer, in the contact form's service list and in the sitemap.

---

## Images and photos

Every image slot has a name (`office`, `tirana`, `coast`, `boat`, `meeting`, `documents`, `accounting`, `hotel`, `planning`, `workshop`, `retail`, `reporting`, `systems`, `integrations`, `team`, `partnership`, `portrait`), mapped in `src/data/images.js`.

- Slots currently use free stock photos from Unsplash (Unsplash License, no attribution required), served from Unsplash's CDN with a responsive `srcset`.
- `portrait` (testimonial) is left as an illustration: don't pair a stock face with a client quote. Use a real client photo.
- If a photo fails to load, the slot falls back to the brand illustration in `src/components/Illustration.jsx`.

To swap in your own photo:

1. Put the file in `public/images/`, for example `public/images/office.jpg` (about 1600 px wide, under 250 KB, WebP or JPEG).
2. Set it in `src/data/images.js`: `office: '/images/office.jpg'`, or `unsplash('photo-…')` for another Unsplash photo.
3. Update the alt text under `images.<name>` in `en.json`, `it.json` and `sq.json`.

The `Photo` component (`src/components/Photo.jsx`) crops with `object-fit: cover`, fades the photo in once it loads, and adds a light bottom shade so photos sit well in both themes (`shade` makes it stronger where chips sit on top).

## Footer quick request

In place of a large email address, the footer has a short form: email, service and **Continue**. It validates the email, then opens `/:lang/contact?email=…&service=…`, and the contact form starts pre-filled. No data is sent until the visitor submits the full contact form.

## Logo

The "Ledger S" mark lives in `src/components/Logo.jsx` (`LogoMark` for the mark alone) and `public/favicon.svg`. It is an S drawn from three ledger lines, with the middle line in the accent colour.

---

## Contact form

`src/lib/submitContact.js` is the single place to connect a backend. If `VITE_CONTACT_ENDPOINT` is set, it POSTs JSON. Otherwise it waits 900 ms and resolves, so the success state can be tested. The file includes TODO notes for Formspree, Netlify Forms and serverless email (Resend, Postmark, SendGrid). Validation covers a required name, a required and well-formed email, an optional phone format and a message of at least 10 characters. Errors are linked with `aria-describedby`, and focus moves to an error summary.

---

## Hosting

The app uses client-side routing, so the host must serve `index.html` for every route:

- **Vercel**: `vercel.json` (included) rewrites everything except static files to `/index.html`.
- **Netlify**: `netlify.toml` (included) has a `/* → /index.html 200` rule.
- **Nginx**: `location / { try_files $uri $uri/ /index.html; }`
- **Apache**: `FallbackResource /index.html`

Both config files also set long-lived caching for hashed files in `/assets/`.

---

## Accessibility and motion

- One `<h1>` per page. On navigation, focus moves to the new page's `h1`, and a polite live region announces the page title.
- A skip link, visible focus rings, and keyboard support for the menu (Esc, focus trap, focus restore), the carousel (arrow keys and buttons) and every control.
- **Reduced motion** (`prefers-reduced-motion: reduce`) turns off page transitions, Lenis smooth scrolling, the custom cursor, magnetic and tilt effects, the marquee (shown as a static list), text scramble, carousel auto-advance and scroll-driven storytelling (the ordered end state is shown). `MotionConfig reducedMotion="user"` covers the remaining Framer animations.
- Moving content can be paused: the marquee and the carousel have pause buttons, and the carousel also pauses on hover or focus.
- The "ledger dot" cursor (`components/Cursor.jsx`) never hides the system pointer. It appears only on devices with a fine pointer that can hover, never on touch. Behaviour: a small teal dot trails the pointer; over text links it stretches into a 2px line under the link; over buttons (`[data-btn]` or `<button>`) it shrinks into the button's arrow (`[data-dock]`) and fades out, so the button's own hover state takes over; over cards (`[data-cursor="card"]`) it stays a dot; over form fields it hides.

---

## Performance notes and simplified effects

- Every page is a `React.lazy` chunk, prefetched when a link is hovered or focused. Home's lower sections are lazy below-the-fold sections (`LazySection`).
- Each language file is its own chunk. Only the active language downloads.
- Vendor code is split into stable chunks (react, motion, i18n). Lenis is loaded dynamically and never loaded under reduced motion.
- Animations use transforms and opacity. Scroll effects use Framer's `useScroll`, which works with Lenis.

Decisions made to keep it fast:

| Effect | Decision |
| --- | --- |
| 3D hero (React Three Fiber) | **Not included.** The Home hero uses an image and a small DOM "ledger settling" animation instead, so mid-range phones are not loaded with three.js. R3F can be added later on Home only if wanted. |
| Images | Responsive photos via `srcset` from the Unsplash CDN; lazy-loaded except in page headers and the hero. SVG illustrations remain as fallback. |
| Grain texture | A single fixed, tiled SVG noise background, rather than an animated canvas. |
| Page transitions | One clip-path panel (0.25 s cover + 0.32 s reveal). No per-element exit choreography. |
| About sticky story | Transforms only, on 8 elements. On mobile the calendar is hidden and only the active caption shows. |
| Tourism day timeline | Pinned horizontal scroll on screens ≥ 900 px only. Smaller screens get a vertical list. |
| Theme reveal | Native View Transitions API, with no JS-driven full-page clip animation. |
| Map | Lightweight SVG placeholder. Use a click-to-load embed when the real map is added. |

For Lighthouse, run `npm run build && npm run preview` and test `/en` and `/en/services`. Self-hosting the fonts (for example with `@fontsource`) would remove the Google Fonts round trip if you want extra headroom.

**SEO:** each page sets a unique `<title>` and meta description per language, a canonical link, hreflang alternates for `en`, `it`, `sq` and `x-default`, plus Open Graph and Twitter tags (`react-helmet-async`). Home adds a JSON-LD `Organization` block. `npm run build` writes `dist/sitemap.xml` (every page × every language, with alternates) and `dist/robots.txt`. Because head tags are set on the client, social scrapers that don't run JavaScript see the defaults in `index.html`. Add prerendering (for example `vite-plugin-prerender` or your host's prerender feature) if per-page social previews matter.

---

## Placeholders to replace

- `src/data/site.js`: email, phone, address, opening hours, social profile URLs, production domain.
- `src/i18n/*.json`: `about.numbers` (counters), `work.cases` (case studies), `work.testimonials.items` (quotes and names), `footer.legal` (company registration).
- `public/og-image.png`: regenerate with the final logo.
- `src/data/images.js` and `public/images/`: replace stock photos with your own (office, team), and add a real client portrait.
- `src/pages/Contact.jsx` → `MapPlaceholder`: replace with a real map embed.
