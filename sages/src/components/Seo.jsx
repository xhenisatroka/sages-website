import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { LANGUAGES, LANG_CODES } from '../i18n/languages.js';
import { useLang } from '../hooks/useLang.js';
import { SITE_URL } from '../data/site.js';

const OG_LOCALE = { en: 'en_GB', it: 'it_IT', sq: 'sq_AL' };

/**
 * Per-page head tags: title, description, canonical, hreflang alternates for every
 * language (plus x-default), Open Graph and Twitter tags, optional JSON-LD.
 */
export default function Seo({ title, description, jsonLd, noindex = false }) {
  const { code } = useLang();
  const { pathname } = useLocation();
  // Path without the language prefix, e.g. "/services/travel-tourism"
  const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, '');
  const url = (lang) => `${SITE_URL}/${lang}${rest}`;
  const fullTitle = title ? `${title} — SAGES` : 'SAGES';

  return (
    <Helmet htmlAttributes={{ lang: code }}>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={url(code)} />
      {LANG_CODES.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={url(l)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={url('en')} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="SAGES" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url(code)} />
      <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
      <meta property="og:locale" content={OG_LOCALE[code]} />
      {LANG_CODES.filter((l) => l !== code).map((l) => (
        <meta key={l} property="og:locale:alternate" content={OG_LOCALE[l]} />
      ))}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}

export { LANGUAGES };
