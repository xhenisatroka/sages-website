/**
 * Supported languages. To add a language:
 * 1. Add an entry here.
 * 2. Copy src/i18n/en.json to src/i18n/<code>.json and translate it.
 * 3. Add the code to LANGS in scripts/generate-sitemap.mjs.
 *
 * `locale` drives number and currency formatting.
 * `currency` and `defaultRate` drive the hours-saved calculator.
 */
export const LANGUAGES = {
  en: { code: 'en', label: 'EN', name: 'English', locale: 'en-GB', currency: 'EUR', defaultRate: 25, rateStep: 1, rateMax: 120 },
  it: { code: 'it', label: 'IT', name: 'Italiano', locale: 'it-IT', currency: 'EUR', defaultRate: 25, rateStep: 1, rateMax: 120 },
  sq: { code: 'sq', label: 'SQ', name: 'Shqip', locale: 'sq-AL', currency: 'ALL', defaultRate: 1500, rateStep: 50, rateMax: 10000 },
};

export const LANG_CODES = Object.keys(LANGUAGES);
export const DEFAULT_LANG = 'en';
export const STORAGE_KEY = 'sages-lang';

export const isLang = (value) => LANG_CODES.includes(value);

/** Saved choice, then the browser's preference, then English. */
export function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage can be blocked */
  }
  const prefs = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || [];
  for (const pref of prefs) {
    const base = String(pref).toLowerCase().split('-')[0];
    if (isLang(base)) return base;
  }
  return DEFAULT_LANG;
}

/** Language from the first URL segment, if it is one we support. */
export function langFromPath(pathname) {
  const seg = pathname.split('/')[1];
  return isLang(seg) ? seg : null;
}

/** Swap or add the language prefix on a path, keeping the rest. */
export function swapLangInPath(pathname, nextLang) {
  const parts = pathname.split('/');
  if (isLang(parts[1])) parts[1] = nextLang;
  else parts.splice(1, 0, nextLang);
  return parts.join('/') || `/${nextLang}`;
}
