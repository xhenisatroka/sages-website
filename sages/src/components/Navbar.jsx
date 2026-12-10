import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import LocalLink from './LocalLink.jsx';
import Logo from './Logo.jsx';
import LangSwitcher from './LangSwitcher.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import MagneticButton from './MagneticButton.jsx';
import Icon from './Icons.jsx';
import { NAV_ROUTES } from '../routes/routeMap.js';
import { useLocalizedPath } from '../hooks/useLang.js';
import { useLenis } from '../hooks/useLenis.jsx';
import { prefetchRoute } from '../routes/pageLoaders.js';
import { contact } from '../data/site.js';
import styles from './Navbar.module.css';

// Mobile menu rows: icon per page
const MENU = [
  { key: 'home', path: '', icon: 'compassRose' },
  ...NAV_ROUTES.map((r) => ({ ...r, icon: { services: 'stack', process: 'gear', about: 'handshake', work: 'chart' }[r.key] || 'arrow' })),
];
const EASE = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const { t } = useTranslation();
  const lp = useLocalizedPath();
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const menuBtn = useRef(null);
  const panel = useRef(null);

  // Shrink + blur once the page has scrolled a little
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24));

  // Close the menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // Mobile menu: lock scroll, Esc to close, keep Tab inside, restore focus on close
  useEffect(() => {
    if (!open) return undefined;
    lenis.current?.stop();
    document.body.style.overflow = 'hidden';
    const first = panel.current?.querySelector('a, button');
    first?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab' && panel.current) {
        const items = [...panel.current.querySelectorAll('a, button')];
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const btn = menuBtn.current;
    return () => {
      lenis.current?.start();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open, lenis]);

  return (
    <header className={styles.header} data-scrolled={scrolled} data-open={open}>
      <div className={styles.bar}>
        <LocalLink to="" className={styles.logo} aria-label={t('nav.homeLabel')}>
          <Logo />
        </LocalLink>

        <nav className={styles.links} aria-label={t('nav.main')}>
          <ul>
            {NAV_ROUTES.map((r) => (
              <li key={r.key}>
                <NavLink
                  to={lp(r.path)}
                  className={styles.link}
                  onMouseEnter={() => prefetchRoute(r.path)}
                  onFocus={() => prefetchRoute(r.path)}
                >
                  {t(`nav.${r.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.tools}>
          <LangSwitcher className={styles.hideSm} />
          <ThemeToggle />
          <MagneticButton to="contact" variant="primary" size="small" className={styles.cta} icon="arrowUpRight">
            {t('nav.contact')}
          </MagneticButton>
          <button
            ref={menuBtn}
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
            <span className="visually-hidden">{open ? t('nav.close') : t('nav.menu')}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panel}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            // Smooth scrolling is paused while the menu is open; this lets the menu itself scroll on short screens
            data-lenis-prevent=""
            initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
          >
            <nav aria-label={t('nav.main')}>
              <ul className={styles.panelList}>
                {MENU.map((r, i) => (
                  <motion.li
                    key={r.key}
                    initial={reduced ? false : { y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.45, ease: EASE }}
                  >
                    <NavLink to={lp(r.path)} end={r.path === ''} className={styles.panelLink}>
                      <span className={styles.panelIcon}>
                        <Icon name={r.icon} size={18} />
                      </span>
                      <span className={styles.panelText}>
                        <span className={styles.panelLabel}>{t(`nav.${r.key}`)}</span>
                        <span className={styles.panelDesc}>{t(`nav.desc.${r.key}`)}</span>
                      </span>
                      <Icon name="arrow" size={16} className={styles.panelArrow} />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className={styles.panelCta}
              initial={reduced ? false : { y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12 + MENU.length * 0.05, duration: 0.45, ease: EASE }}
            >
              <MagneticButton to="contact" variant="primary" className={styles.panelBtn}>
                {t('nav.proposal')}
              </MagneticButton>
              <p className={styles.panelReach}>{t('nav.reach')}</p>
              <div className={styles.panelContacts}>
                <a href={`tel:${contact.phoneHref}`}>
                  <Icon name="phone" size={16} />
                  {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`}>
                  <Icon name="mail" size={16} />
                  {contact.email}
                </a>
              </div>
            </motion.div>

            <div className={styles.panelFoot}>
              <span className={styles.panelFootLabel}>{t('nav.language')}</span>
              <LangSwitcher onSwitch={() => setOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
