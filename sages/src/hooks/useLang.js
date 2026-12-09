import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { DEFAULT_LANG, LANGUAGES, isLang } from '../i18n/languages.js';

/** Current language from the URL, plus its locale settings. */
export function useLang() {
  const { lang } = useParams();
  const code = isLang(lang) ? lang : DEFAULT_LANG;
  return LANGUAGES[code];
}

/** Returns a function that prefixes an app path with the current language. */
export function useLocalizedPath() {
  const { code } = useLang();
  return useCallback((path = '') => `/${code}${path ? `/${String(path).replace(/^\//, '')}` : ''}`, [code]);
}

/** Number formatter for the current language. */
export function useFormatters() {
  const { locale, currency } = useLang();
  const number = useCallback((n, opts) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0, ...opts }).format(n), [locale]);
  const money = useCallback(
    (n) => new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(n),
    [locale, currency],
  );
  return { number, money, currency };
}
