import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import resourcesToBackend from 'i18next-resources-to-backend';
import { DEFAULT_LANG, LANG_CODES, detectLanguage, langFromPath } from './languages.js';

// One explicit loader per language so Vite emits a separate chunk for each file.
// Adding a language? Add its loader here as well.
const loaders = {
  en: () => import('./en.json'),
  it: () => import('./it.json'),
  sq: () => import('./sq.json'),
};

// The URL is the source of truth; fall back to saved/browser language for "/".
// The base path (e.g. /sages-website on GitHub Pages) is removed before reading the language.
const appPath = typeof window !== 'undefined' ? window.location.pathname.slice(import.meta.env.BASE_URL.length - 1) : '/';
const initial = langFromPath(appPath) || detectLanguage();

i18n
  .use(initReactI18next)
  // Each language file becomes its own chunk, loaded only when needed.
  .use(resourcesToBackend((lng) => (loaders[lng] || loaders[DEFAULT_LANG])()))
  .init({
    lng: initial,
    fallbackLng: DEFAULT_LANG,
    supportedLngs: LANG_CODES,
    interpolation: { escapeValue: false },
    returnObjects: true,
    react: { useSuspense: true },
  });

export default i18n;
