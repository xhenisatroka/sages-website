import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import AnimatedOutlet from './AnimatedOutlet.jsx';
import Cursor from './Cursor.jsx';
import { STORAGE_KEY } from '../i18n/languages.js';

/** Persistent chrome around every page: skip link, navbar, animated outlet, footer, cursor. */
export default function Layout() {
  const { lang } = useParams();
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  const [announcement, setAnnouncement] = useState('');

  // Keep i18next, localStorage and <html lang> in step with the URL (covers back/forward too).
  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, i18n]);

  // Announce the new page title to screen readers after each navigation.
  useEffect(() => {
    const id = setTimeout(() => setAnnouncement(t('a11y.navigated', { title: document.title })), 700);
    return () => clearTimeout(id);
  }, [pathname, t]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t('a11y.skip')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <AnimatedOutlet />
      </main>
      <Footer />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </>
  );
}
