import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LocalLink from './LocalLink.jsx';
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
// The footer lists the core services; the full list of nine is one click away
const FOOTER_SERVICES = services.map((s) => s.slug);

/**
 * A proposal request card (hands the email and service to /contact), then four columns:
 * brand and socials, pages, core services, office. A copyright bar closes it.
 */
export default function Footer() {
  const { t } = useTranslation();
  const lp = useLocalizedPath();
  // The contact page has the full form, so the quick request card is hidden there
  const onContact = useLocation().pathname.split('/').filter(Boolean).pop() === 'contact';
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

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className={styles.footer}>
      <div className="container">
        {!onContact && (
          <form className={styles.request} onSubmit={submit} noValidate aria-labelledby="quick-title">
            <div className={styles.requestText}>
              <p className={styles.requestKicker}>
                <Icon name="clock" size={16} />
                {t('footer.form.kicker')}
              </p>
              <h2 id="quick-title" className={styles.requestTitle}>
                {t('footer.form.title')}
              </h2>
              <p className={styles.requestSub}>{t('footer.form.sub')}</p>
            </div>
            <div className={styles.requestForm}>
              <div className={styles.requestFields}>
                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor="quick-email">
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
                </div>
                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor="quick-service">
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
                </div>
                <button type="submit" className={styles.requestBtn} data-btn="true">
                  <span>{t('footer.form.submit')}</span>
                  <span className={styles.requestBtnIcon}>
                    <Icon name="arrow" size={16} />
                  </span>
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
            </div>
          </form>
        )}

        <div className={styles.grid}>
          <div className={styles.brand}>
            <LocalLink to="" className={styles.logo} aria-label={t('nav.homeLabel')}>
              <Logo size={26} />
            </LocalLink>
            <p className={styles.blurb}>{t('home.meta.description')}</p>
            <p className={styles.tagline}>{t('footer.tagline')}</p>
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
              {ROUTES.filter((r) => r.path && r.key !== 'calculator').map((r) => (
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
              {FOOTER_SERVICES.map((slug) => (
                <li key={slug}>
                  <LocalLink to={`services/${slug}`}>{t(`services.items.${slug}.title`)}</LocalLink>
                </li>
              ))}
              <li>
                <LocalLink to="services" className={styles.allLink}>
                  {t('footer.allServices')} <Icon name="arrowUpRight" size={14} />
                </LocalLink>
              </li>
            </ul>
          </nav>

          <div className={styles.officeCard}>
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
                <span className={styles.addr}>
                  {contact.addressLines.map((line) => (
                    <span key={line} className={styles.addrLine}>
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li>
                <Icon name="clock" size={18} />
                <span>{t('footer.hours')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.legalWrap}>
            <p className={styles.legal}>{t('footer.legal', { year })}</p>
            <p className={styles.legal}>{t('footer.made')}</p>
          </div>
          <div className={styles.prefs}>
            <ThemeToggle />
            <button type="button" className={styles.top} onClick={toTop}>
              <Icon name="arrow" size={16} />
              <span className="visually-hidden">{t('footer.backToTop')}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
