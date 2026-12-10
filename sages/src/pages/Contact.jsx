import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import Icon from '../components/Icons.jsx';
import { services } from '../data/services.js';
import { contact } from '../data/site.js';
import { submitContact } from '../lib/submitContact.js';
import styles from './Contact.module.css';

const EMPTY = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s().-]{5,}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'name';
  if (!v.email.trim()) e.email = 'email';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'emailFormat';
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'phone';
  if (v.message.trim().length < 10) e.message = 'message';
  return e;
}

/** /contact: office status, direct contact cards, form card with next steps, office map. */
export default function Contact() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  // The footer's quick request passes ?email=…&service=… so the form starts pre-filled
  const [params] = useSearchParams();
  const [values, setValues] = useState(() => {
    const service = params.get('service') || '';
    return {
      ...EMPTY,
      email: params.get('email') || '',
      service: services.some((s) => s.slug === service) ? service : '',
    };
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [sentName, setSentName] = useState('');
  const summaryRef = useRef(null);
  const successRef = useRef(null);

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k) => () => {
    setTouched((s) => ({ ...s, [k]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.keys(found).length) {
      // Move focus to the error summary so the problem is announced
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus('sending');
    try {
      await submitContact(values);
      setSentName(values.name.trim().split(' ')[0]);
      setStatus('success');
      setValues(EMPTY);
      setTouched({});
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus('error');
    }
  };

  const errorCount = Object.keys(errors).length;
  const showSummary = errorCount > 0 && Object.keys(touched).length >= 4;

  const field = (k, { type = 'text', optional, autoComplete, as } = {}) => {
    const err = touched[k] && errors[k];
    const Input = as || 'input';
    return (
      <div className={styles.field} data-invalid={Boolean(err)}>
        <label htmlFor={`f-${k}`}>
          {t(`contact.form.${k}`)}
          {optional && <span className="muted"> ({t('contact.form.optional')})</span>}
        </label>
        <Input
          id={`f-${k}`}
          name={k}
          type={as ? undefined : type}
          value={values[k]}
          onChange={set(k)}
          onBlur={blur(k)}
          autoComplete={autoComplete}
          required={!optional}
          aria-invalid={Boolean(err)}
          aria-describedby={[err ? `e-${k}` : null, k === 'message' ? 'hint-message' : null].filter(Boolean).join(' ') || undefined}
          rows={as === 'textarea' ? 6 : undefined}
        />
        {k === 'message' && (
          <p id="hint-message" className={styles.hint}>
            {t('contact.form.messageHint')}
          </p>
        )}
        <AnimatePresence>
          {err && (
            <motion.p
              id={`e-${k}`}
              className={styles.error}
              initial={reduced ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {t(`contact.form.errors.${errors[k]}`)}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const officeOpen = useOfficeOpen();
  const steps = t('contact.next.steps', { returnObjects: true });
  const mapQuery = encodeURIComponent(`${contact.street}, ${contact.city}`);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  const quick = [
    {
      key: 'call',
      icon: 'phone',
      value: contact.phone,
      href: `tel:${contact.phoneHref}`,
      action: t('contact.quick.callAction'),
    },
    {
      key: 'email',
      icon: 'mail',
      value: contact.email,
      href: `mailto:${contact.email}`,
      action: t('contact.quick.emailAction'),
    },
    {
      key: 'visit',
      icon: 'pin',
      value: contact.addressLines,
      href: directions,
      external: true,
      action: t('contact.quick.visitAction'),
    },
  ];

  return (
    <>
      <Seo title={t('contact.meta.title')} description={t('contact.meta.description')} />
      <PageHeader
        label={t('contact.hero.label')}
        title={t('contact.hero.title')}
        intro={t('contact.hero.intro')}
        effect="scramble"
        side={
          // Direct ways to reach the office
          <ul className={styles.quick} aria-label={t('contact.quick.title')}>
            {quick.map((q, i) => (
              <motion.li
                key={q.key}
                className={styles.quickCard}
                initial={reduced ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.quickIcon}>
                  <Icon name={q.icon} size={20} />
                </span>
                <span className={styles.quickLabel}>{t(`contact.quick.${q.key}`)}</span>
                <a
                  className={styles.quickValue}
                  href={q.href}
                  data-cursor="card"
                  {...(q.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {Array.isArray(q.value) ? q.value.map((line) => <span key={line} className={styles.addrLine}>{line}</span>) : q.value}
                </a>
                <span className={styles.quickAction} aria-hidden="true">
                  {q.action} <Icon name="arrow" size={14} />
                </span>
              </motion.li>
            ))}
          </ul>
        }
      >
        <div className={styles.status}>
          <span className={styles.statusPill} data-open={officeOpen}>
            <span className={styles.statusDot} aria-hidden="true" />
            {officeOpen ? t('contact.status.open') : t('contact.status.closed')}
          </span>
          <span className={styles.statusPill}>
            <Icon name="clock" size={14} />
            {t('contact.status.reply')}
          </span>
        </div>
      </PageHeader>

      {/* Form card: what happens next on the left, the form on the right */}
      <section className={`container ${styles.main}`} aria-labelledby="form-title">
        <div className={styles.card}>
          <aside className={styles.next} aria-labelledby="next-title">
            <h2 id="next-title" className={styles.nextTitle}>
              {t('contact.next.title')}
            </h2>
            <ol className={styles.nextSteps}>
              {steps.map((st, i) => (
                <li key={st.title}>
                  <span className={styles.nextNum} aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className={styles.nextStepTitle}>{st.title}</h3>
                    <p className={styles.nextStepText}>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.langs}>
              <span className={styles.langsLabel}>{t('contact.next.languages')}</span>
              <span className={styles.langChips}>
                <span>EN</span>
                <span>IT</span>
                <span>SQ</span>
              </span>
            </div>
          </aside>

          <div className={styles.formWrap}>
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="ok"
                  ref={successRef}
                  tabIndex={-1}
                  className={styles.success}
                  role="status"
                  initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <svg className={styles.tick} viewBox="0 0 80 80" aria-hidden="true">
                    <motion.circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2"
                      initial={reduced ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, ease: 'easeInOut' }}
                    />
                    <motion.path
                      d="M25 41 L36 52 L56 30"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={reduced ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.6,
                        ease: 'easeOut',
                      }}
                    />
                  </svg>
                  <h2 className={styles.successTitle}>{t('contact.form.success.title')}</h2>
                  <p className="muted">{t('contact.form.success.body', { name: sentName })}</p>
                  <MagneticButton variant="ghost" icon="arrow" onClick={() => setStatus('idle')}>
                    {t('contact.form.success.again')}
                  </MagneticButton>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={onSubmit}
                  noValidate
                  aria-labelledby="form-title"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className={styles.formHead}>
                    <h2 id="form-title" className={styles.formTitle}>
                      {t('contact.formTitle')}
                    </h2>
                    <p className={styles.hint}>{t('contact.formSub')}</p>
                  </div>
                  {showSummary && (
                    <p ref={summaryRef} tabIndex={-1} className={styles.summary} role="alert">
                      {t('contact.form.errorSummary', { count: errorCount })}
                    </p>
                  )}

                  {/* Service as selectable chips */}
                  <fieldset className={styles.chipsField}>
                    <legend>
                      {t('contact.form.service')} <span className="muted">({t('contact.form.optional')})</span>
                    </legend>
                    <div className={styles.chips}>
                      {[...services.map((sv) => sv.slug), 'other'].map((slug) => (
                        <label key={slug} className={styles.chip}>
                          <input
                            type="radio"
                            name="service"
                            value={slug}
                            checked={values.service === slug}
                            onChange={set('service')}
                            onClick={() => values.service === slug && setValues((v) => ({ ...v, service: '' }))}
                          />
                          <span>{slug === 'other' ? t('contact.form.serviceOther') : t(`services.items.${slug}.title`)}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className={styles.row}>
                    {field('name', { autoComplete: 'name' })}
                    {field('company', {
                      optional: true,
                      autoComplete: 'organization',
                    })}
                  </div>
                  <div className={styles.row}>
                    {field('email', { type: 'email', autoComplete: 'email' })}
                    {field('phone', {
                      type: 'tel',
                      optional: true,
                      autoComplete: 'tel',
                    })}
                  </div>
                  {field('message', { as: 'textarea' })}

                  {status === 'error' && (
                    <p className={styles.error} role="alert">
                      {t('contact.form.errors.submit')}
                    </p>
                  )}
                  <div className={styles.submit}>
                    <MagneticButton type="submit" variant="primary" icon="arrow" disabled={status === 'sending'}>
                      {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                    </MagneticButton>
                    <p className={styles.hint}>
                      <Icon name="shield" size={14} /> {t('contact.form.privacy')}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className={`container ${styles.mapSection}`} aria-labelledby="map-title">
        <OfficeMap query={mapQuery} directions={directions} />
      </section>
    </>
  );
}

/** True while the Tirana office is open (Mon–Fri 08:30–17:30, Europe/Tirane). Re-checks every minute. */
function useOfficeOpen() {
  const check = () => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Tirane',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value;
    const mins = Number(get('hour')) * 60 + Number(get('minute'));
    const weekday = !['Sat', 'Sun'].includes(get('weekday'));
    return weekday && mins >= 8 * 60 + 30 && mins < 17 * 60 + 30;
  };
  const [open, setOpen] = useState(check);
  useEffect(() => {
    const id = setInterval(() => setOpen(check()), 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}

/**
 * Drawn street map with the office card on top. Google Maps only loads when the visitor asks for it,
 * so no third-party cookies are set before that.
 */
function OfficeMap({ query, directions }) {
  const { t } = useTranslation();
  const [live, setLive] = useState(false);

  return (
    <div className={styles.mapBox} data-live={live}>
      {live ? (
        <iframe
          className={styles.mapFrame}
          title={t('contact.map.frameTitle')}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <svg
          className={styles.mapArt}
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={t('contact.map.label')}
        >
          <rect width="1200" height="420" fill="var(--bg-sunken)" />
          <g stroke="var(--line)" strokeWidth="1">
            {Array.from({ length: 31 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="420" />
            ))}
            {Array.from({ length: 11 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 40} x2="1200" y2={i * 40} />
            ))}
          </g>
          <g stroke="var(--line-strong)" strokeWidth="2" fill="none">
            <path d="M0 120 L1200 70 M0 300 L1200 260 M180 0 L230 420 M470 0 L440 420 M980 0 L1010 420" />
            <path d="M560 0 C 600 140, 620 260, 700 420" />
          </g>
          {/* Main road toward the office */}
          <path
            d="M0 400 C 260 330, 480 300, 760 210 S 1100 120, 1200 110"
            stroke="var(--accent)"
            strokeWidth="3"
            fill="none"
            opacity="0.75"
          />
          <g transform="translate(760 205)">
            <circle r="46" fill="var(--glow)">
              <animate attributeName="r" values="30;52;30" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0.2;0.9" dur="3s" repeatCount="indefinite" />
            </circle>
            <path d="M0 18 C -16 2 -20 -8 -20 -16 a20 20 0 0 1 40 0 c 0 8 -4 18 -20 34 Z" fill="var(--accent)" />
            <circle cy="-16" r="7" fill="var(--on-accent)" />
          </g>
        </svg>
      )}

      <div className={styles.mapCard}>
        <h2 id="map-title" className={styles.mapTitle}>
          {t('contact.map.title')}
        </h2>
        <p className={styles.mapAddr}>
          {contact.addressLines.map((line) => (
            <span key={line} className={styles.addrLine}>
              {line}
            </span>
          ))}
        </p>
        <p className={styles.mapHours}>
          <Icon name="clock" size={14} /> {t('contact.office.hoursValue')}
        </p>
        <div className={styles.mapActions}>
          <MagneticButton href={directions} target="_blank" rel="noopener noreferrer" variant="primary" size="small">
            {t('contact.quick.visitAction')}
          </MagneticButton>
          {!live && (
            <button type="button" className={styles.mapLoad} onClick={() => setLive(true)}>
              {t('contact.map.load')}
            </button>
          )}
        </div>
        {!live && <p className={styles.mapNote}>{t('contact.map.note')}</p>}
      </div>
    </div>
  );
}
