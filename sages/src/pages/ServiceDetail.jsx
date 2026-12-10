import { useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import LocalLink from '../components/LocalLink.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icons.jsx';
import SectionHead from '../sections/SectionHead.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import { Faq } from '../sections/services/Engagement.jsx';
import NotFound from './NotFound.jsx';
import { getService, serviceIndex, services, SERVICE_IMAGES, LEGACY_SERVICES } from '../data/services.js';
import { useLocalizedPath } from '../hooks/useLang.js';
import styles from './ServiceDetail.module.css';

/**
 * /services/:slug: one data-driven template for every service.
 * Header with photo and a proposal button; what you get as cards beside a sticky "at a glance" panel;
 * three steps on a line that draws itself; why choose SAGES; related services with photos.
 * Old service slugs redirect to the service that now covers them.
 */
// Icons for the five "Why choose SAGES" reasons
const WHY_ICONS = ['compass', 'gear', 'stack', 'check', 'globe'];

const EASE = [0.22, 1, 0.36, 1];

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const lp = useLocalizedPath();
  const service = getService(slug);
  if (!service && LEGACY_SERVICES[slug]) return <Navigate to={lp(`services/${LEGACY_SERVICES[slug]}`)} replace />;
  if (!service) return <NotFound />;

  const k = `services.items.${slug}`;
  const d = 'services.detail';
  const deliverables = t(`${k}.deliverables`, { returnObjects: true });
  const steps = t(`${k}.steps`, { returnObjects: true });
  // A service can list its own benefits and FAQ; otherwise the page shows the general reasons and no FAQ
  const own = t(`${k}.benefits`, { returnObjects: true, defaultValue: null });
  const benefits = Array.isArray(own) ? own : null;
  const reasons = benefits || t('home.why.reasons', { returnObjects: true });
  const faqItems = t(`${k}.faq`, { returnObjects: true, defaultValue: null });
  const idx = services.indexOf(service);
  const next = services[(idx + 1) % services.length];
  const request = `contact?service=${slug}`;

  const glance = [
    { icon: service.icon, label: t(`${d}.focus`), value: t(`${k}.preview`) },
    { icon: 'globe', label: t(`${d}.languages`), value: t(`${d}.languagesValue`) },
    { icon: 'calendar', label: t(`${d}.start`), value: t(`${d}.startValue`) },
    { icon: 'shield', label: t(`${d}.quality`), value: t(`${d}.qualityValue`) },
  ];

  const rise = (i) => ({
    initial: reduced ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.6, delay: i * 0.06, ease: EASE },
  });

  return (
    <>
      <Seo title={t(`${k}.title`)} description={t(`${k}.short`)} />
      <PageHeader
        index={serviceIndex(slug)}
        label={t(`${d}.label`)}
        title={t(`${k}.title`)}
        intro={t(`${k}.intro`)}
        effect="split"
        image={SERVICE_IMAGES[slug] || 'documents'}
      >
        <div className={styles.heroActions}>
          <MagneticButton to={request} variant="primary">
            {t(`${d}.request`)}
          </MagneticButton>
          <LocalLink to="services" className={styles.back}>
            <Icon name="arrowLeft" size={16} />
            {t(`${d}.back`)}
          </LocalLink>
        </div>
      </PageHeader>

      {/* What you get + at a glance */}
      <section className={`container ${styles.section} ${styles.split}`} aria-labelledby="deliverables">
        <div>
          <SectionHead
            id="deliverables"
            label={t(`${d}.included`, { count: deliverables.length })}
            title={t(`${d}.deliverables`)}
            className={styles.head}
          />
          <ul className={styles.deliverables}>
            {deliverables.map((item, i) => (
              <motion.li key={item} className={styles.deliv} {...rise(i)}>
                <span className={styles.delivIcon}>
                  <Icon name="check" size={18} />
                </span>
                <span className={styles.delivNum}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.delivText}>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <aside className={styles.glance} aria-labelledby="glance-title">
          <h2 id="glance-title" className={styles.glanceTitle}>
            {t(`${d}.glance`)}
          </h2>
          <dl className={styles.glanceList}>
            {glance.map((g) => (
              <div key={g.label}>
                <dt>
                  <Icon name={g.icon} size={16} />
                  {g.label}
                </dt>
                <dd>{g.value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.glanceCta}>
            <MagneticButton to={request} variant="primary" size="small" className={styles.glanceBtn}>
              {t('footer.form.submit')}
            </MagneticButton>
          </div>
          <p className={styles.glanceNote}>{t(`${d}.requestNote`)}</p>
        </aside>
      </section>

      {/* How it works */}
      <section className={`container ${styles.section}`} aria-labelledby="how">
        <SectionHead id="how" label={t(`${k}.title`)} title={t(`${d}.how`)} className={styles.head} />
        <MiniTimeline steps={steps} stepLabel={t('common.step')} />
      </section>

      {/* Why choose SAGES: the service's own benefits, or the five general reasons */}
      <section className={styles.why} aria-labelledby="why">
        <div className="container">
          <h2 id="why" className={styles.whyTitle}>
            {benefits ? t(`${d}.benefits`) : t(`${d}.why`)}
          </h2>
          <ul className={`${styles.whyGrid} ${benefits ? styles.benefits : ''}`}>
            {reasons.map((p, i) => (
              <motion.li key={p.title} {...rise(i)}>
                <Icon name={benefits ? 'check' : WHY_ICONS[i] || 'check'} size={22} className={styles.whyIcon} />
                <h3 className={styles.whyItemTitle}>{p.title}</h3>
                <p>{p.text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {Array.isArray(faqItems) && <Faq items={faqItems} label={t(`${d}.faqLabel`)} title={t(`${d}.faq`)} />}

      <CtaInline variant="detail" image="meeting" />

      {/* Related services */}
      <section className={`container ${styles.section}`} aria-labelledby="related">
        <SectionHead id="related" label={t(`${d}.label`)} title={t(`${d}.related`)} className={styles.head} />
        <ul className={styles.related}>
          {service.related.map((r, i) => {
            const rs = getService(r);
            return (
              <motion.li key={r} className={styles.relCard} {...rise(i)}>
                <div className={styles.relMedia}>
                  <Photo name={SERVICE_IMAGES[r] || 'documents'} fill round="none" sizes="(max-width: 860px) 100vw, 33vw" />
                  <span className={styles.relBadge}>
                    <Icon name={rs.icon} size={18} />
                  </span>
                </div>
                <div className={styles.relBody}>
                  <span className="mono muted">{serviceIndex(r)}</span>
                  <h3 className={styles.relTitle}>
                    <LocalLink to={`services/${r}`} className="stretched" data-cursor="card">
                      {t(`services.items.${r}.title`)}
                    </LocalLink>
                  </h3>
                  <p className={styles.relText}>{t(`services.items.${r}.short`)}</p>
                  <span className={styles.relMore} aria-hidden="true">
                    {t('common.details')} <Icon name="arrow" size={14} />
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ul>
        <LocalLink to={`services/${next.slug}`} className={styles.next} data-cursor="card">
          <span className="mono muted">{t(`${d}.next`)}</span>
          <span className={styles.nextTitle}>{t(`services.items.${next.slug}.title`)}</span>
          <span className={styles.nextArrow}>
            <Icon name="arrow" size={22} />
          </span>
        </LocalLink>
      </section>
    </>
  );
}

/** Three steps as cards on a line that draws itself when it scrolls into view. */
function MiniTimeline({ steps, stepLabel }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  const reduced = useReducedMotion();
  const show = inView || reduced;

  return (
    <div ref={ref} className={styles.timeline}>
      <motion.span
        className={styles.track}
        aria-hidden="true"
        initial={reduced ? false : { scaleX: 0 }}
        animate={show ? { scaleX: 1 } : undefined}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            className={styles.step}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.2 + i * 0.25, duration: 0.6, ease: EASE }}
          >
            <span className={styles.node} aria-hidden="true">
              {i + 1}
            </span>
            <span className={styles.stepLabel}>
              {stepLabel} {i + 1}
            </span>
            <h3 className={styles.stepTitle}>{s.title}</h3>
            <p className={styles.stepText}>{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
