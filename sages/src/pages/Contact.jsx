import { useRef, useState } from 'react';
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

const EMPTY = { name: '', company: '', email: '', phone: '', service: '', message: '' };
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

/** /contact: validated form, animated success, map placeholder and PLACEHOLDER office details. */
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

  return (
    <>
      <Seo title={t('contact.meta.title')} description={t('contact.meta.description')} />
      <PageHeader label={t('contact.hero.label')} title={t('contact.hero.title')} intro={t('contact.hero.intro')} more={t('contact.hero.more')} image="tirana" effect="scramble" />

      <div className={`container ${styles.layout}`}>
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
                    transition={{ duration: 0.45, delay: 0.6, ease: 'easeOut' }}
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
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <fieldset>
                  <legend className="mono muted">{t('contact.form.legend')}</legend>
                  {showSummary && (
                    <p ref={summaryRef} tabIndex={-1} className={styles.summary} role="alert">
                      {t('contact.form.errorSummary', { count: errorCount })}
                    </p>
                  )}
                  <div className={styles.row}>
                    {field('name', { autoComplete: 'name' })}
                    {field('company', { optional: true, autoComplete: 'organization' })}
                  </div>
                  <div className={styles.row}>
                    {field('email', { type: 'email', autoComplete: 'email' })}
                    {field('phone', { type: 'tel', optional: true, autoComplete: 'tel' })}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="f-service">
                      {t('contact.form.service')} <span className="muted">({t('contact.form.optional')})</span>
                    </label>
                    <div className={styles.selectWrap}>
                      <select id="f-service" name="service" value={values.service} onChange={set('service')}>
                        <option value="">{t('contact.form.servicePlaceholder')}</option>
                        {services.map((s) => (
                          <option key={s.slug} value={s.slug}>
                            {t(`services.items.${s.slug}.title`)}
                          </option>
                        ))}
                        <option value="other">{t('contact.form.serviceOther')}</option>
                      </select>
                    </div>
                  </div>
                  {field('message', { as: 'textarea' })}
                </fieldset>
                {status === 'error' && (
                  <p className={styles.error} role="alert">
                    {t('contact.form.errors.submit')}
                  </p>
                )}
                <div className={styles.submit}>
                  <MagneticButton type="submit" variant="primary" icon="arrow" disabled={status === 'sending'}>
                    {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                  </MagneticButton>
                  <p className={styles.hint}>{t('contact.form.privacy')}</p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <aside className={styles.side}>
          <div className={styles.office}>
            <div className={styles.officeHead}>
              <h2 className={styles.officeTitle}>{t('contact.office.title')}</h2>
              <span className="placeholder">{t('common.placeholder')}</span>
            </div>
            <dl>
              <div>
                <dt className="mono muted">
                  <Icon name="pin" size={16} /> {t('contact.office.address')}
                </dt>
                <dd>
                  {contact.street}
                  <br />
                  {contact.city}
                </dd>
              </div>
              <div>
                <dt className="mono muted">
                  <Icon name="mail" size={16} /> {t('contact.office.email')}
                </dt>
                <dd>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </dd>
              </div>
              <div>
                <dt className="mono muted">
                  <Icon name="phone" size={16} /> {t('contact.office.phone')}
                </dt>
                <dd>
                  <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="mono muted">
                  <Icon name="clock" size={16} /> {t('contact.office.hours')}
                </dt>
                <dd>{t('contact.office.hoursValue')}</dd>
              </div>
            </dl>
          </div>
          <MapPlaceholder label={t('contact.map.label')} caption={t('contact.map.caption')} />
        </aside>
      </div>
    </>
  );
}

/** Abstract street grid with a pin. Swap for an embedded map when the address is final. */
function MapPlaceholder({ label, caption }) {
  return (
    <figure className={styles.map}>
      <svg viewBox="0 0 400 260" role="img" aria-label={label}>
        <rect width="400" height="260" fill="var(--bg-sunken)" />
        <g stroke="var(--line-strong)" strokeWidth="1" fill="none">
          <path d="M0 60 L400 40 M0 140 L400 120 M0 220 L400 210 M70 0 L90 260 M190 0 L170 260 M300 0 L320 260" />
          <path d="M0 250 C 120 180, 220 200, 400 90" stroke="var(--accent)" strokeWidth="2" opacity="0.7" />
        </g>
        <g stroke="var(--line)" strokeWidth="1">
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={i} x1={i * 20} y1="0" x2={i * 20} y2="260" />
          ))}
        </g>
        <g transform="translate(232 98)">
          <circle r="22" fill="var(--glow)" />
          <path d="M0 10 C -10 0 -12 -6 -12 -10 a12 12 0 0 1 24 0 c 0 4 -2 10 -12 20 Z" fill="var(--accent)" />
          <circle cy="-10" r="4" fill="var(--on-accent)" />
        </g>
      </svg>
      <figcaption className="mono muted">{caption}</figcaption>
    </figure>
  );
}
