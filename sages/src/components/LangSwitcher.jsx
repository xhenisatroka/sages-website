import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LANGUAGES, LANG_CODES, STORAGE_KEY, swapLangInPath } from '../i18n/languages.js';
import { useLang } from '../hooks/useLang.js';
import styles from './LangSwitcher.module.css';

/**
 * EN / IT / SQ switcher. Real links (crawlable, open-in-new-tab works), but on click
 * it loads the new language file first so the page never flashes the old language.
 */
export default function LangSwitcher({ className = '', onSwitch }) {
  const { t, i18n } = useTranslation();
  const { code } = useLang();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  const go = async (e, next) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (next === code) return;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    await i18n.changeLanguage(next);
    onSwitch?.();
    navigate(`${swapLangInPath(pathname, next)}${search}${hash}`);
  };

  return (
    <nav className={`${styles.switcher} ${className}`} aria-label={t('nav.language')}>
      {LANG_CODES.map((l) => (
        <Link
          key={l}
          to={`${swapLangInPath(pathname, l)}${search}`}
          hrefLang={l}
          lang={l}
          className={styles.option}
          aria-current={l === code ? 'true' : undefined}
          onClick={(e) => go(e, l)}
          data-btn="true"
        >
          <span aria-hidden="true">{LANGUAGES[l].label}</span>
          <span className="visually-hidden">{LANGUAGES[l].name}</span>
        </Link>
      ))}
    </nav>
  );
}
