import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LocalLink from './LocalLink.jsx';
import LangSwitcher from './LangSwitcher.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import Logo from './Logo.jsx';
import Icon from './Icons.jsx';
import { ROUTES } from '../routes/routeMap.js';
import { services } from '../data/services.js';
import { contact, socials } from '../data/site.js';
import { useLocalizedPath } from '../hooks/useLang.js';
import styles from './Footer.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SOCIAL_ICON = { linkedin: 'linkedin', instagram: 'instagram', facebook: 'facebook' };

/**
 * Four columns: brand and socials, quick links, services, contact with icons.
 * A slim quick-request band sits above them; it hands the email and service to /contact.
 * A copyright bar with language and theme controls closes the footer.
 */
export default function Footer() {
  const { t } = useTranslation();
  const lp = useLocalizedPath();
  const navigate = useNavigate();
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(t('contact.form.errors.emailFormat'));
      return;
    }
    setError('');
    const q = new URLSearchParams({ email: email.trim(), ...(service ? { service } : {}) });
    navigate(`${lp('contact')}?${q.toString()}`);
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <form className={styles.request} onSubmit={submit} noValidate aria-labelledby="quick-title">
          <div className={styles.requestText}>
            <h2 id="quick-title" className={styles.requestTitle}>
              {t('footer.form.title')}
            </h2>
            <p className={styles.requestSub}>{t('footer.pitchLine1')}</p>
          </div>
          <div className={styles.requestFields}>
            <label className="visually-hidden" htmlFor="quick-email">
              {t('footer.form.email')}
            </label>
            <input
              id="quick-email"
              type="email"
              autoComplete="email"
              placeholder={t('footer.form.emailPlaceholder')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'quick-error' : 'quick-note'}
            />
            <label className="visually-hidden" htmlFor="quick-service">
              {t('footer.form.service')}
            </label>
            <select id="quick-service" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">{t('footer.form.servicePlaceholder')}</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {t(`services.items.${s.slug}.title`)}
                </option>
              ))}
            </select>
            <button type="submit" className={styles.requestBtn} data-btn="true">
              <span>{t('footer.form.submit')}</span>
              <Icon name="arrow" size={16} />
            </button>
          </div>
          {error ? (
            <p id="quick-error" className={styles.error} role="alert">
              {error}
            </p>
          ) : (
            <p id="quick-note" className={styles.note}>
              {t('footer.form.note')}
            </p>
          )}
        </form>

        <div className={styles.grid}>
          <div className={styles.brand}>
            <LocalLink to="" className={styles.logo} aria-label={t('nav.homeLabel')}>
              <Logo size={26} />
            </LocalLink>
            <p className={styles.blurb}>{t('home.meta.description')}</p>
            <ul className={styles.socials} aria-label={t('footer.social')}>
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noreferrer noopener" aria-label={s.label}>
                    <Icon name={SOCIAL_ICON[s.key]} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="f-pages">
            <h2 id="f-pages" className={styles.colTitle}>
              {t('footer.pages')}
            </h2>
            <ul className={styles.links}>
              {ROUTES.filter((r) => r.path).map((r) => (
                <li key={r.key}>
                  <LocalLink to={r.path}>{t(`nav.${r.key}`)}</LocalLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="f-services">
            <h2 id="f-services" className={styles.colTitle}>
              {t('footer.services')}
            </h2>
            <ul className={styles.links}>
              {services.map((s) => (
                <li key={s.slug}>
                  <LocalLink to={`services/${s.slug}`}>{t(`services.items.${s.slug}.title`)}</LocalLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.colTitle}>{t('footer.office')}</h2>
            <ul className={styles.contact}>
              <li>
                <Icon name="phone" size={18} />
                <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={18} />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <Icon name="pin" size={18} />
                <span>
                  {contact.street}
                  <br />
                  {contact.city}
                </span>
              </li>
            </ul>
            <p className={styles.sample}>{t('common.placeholderNote')}</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>{t('footer.legal', { year })}</p>
          <div className={styles.prefs}>
            <LangSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
