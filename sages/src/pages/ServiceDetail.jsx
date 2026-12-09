import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import TiltCard from '../components/TiltCard.jsx';
import LocalLink from '../components/LocalLink.jsx';
import Icon from '../components/Icons.jsx';
import SectionHead from '../sections/SectionHead.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import NotFound from './NotFound.jsx';
import { getService, serviceIndex, services } from '../data/services.js';
import styles from './ServiceDetail.module.css';

/**
 * /services/:slug: one data-driven template for every service.
 * Signature idea: the large service number, and a three-step line that draws itself.
 */
// Which illustration (or photo) heads each service page
const DETAIL_IMAGES = {
  'data-entry': 'documents',
  'accounting-records': 'documents',
  'tourism-operations': 'coast',
  'back-office': 'office',
  reporting: 'planning',
  'digital-systems': 'office',
  integrations: 'meeting',
  consulting: 'planning',
  partnerships: 'tirana',
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const service = getService(slug);
  if (!service) return <NotFound />;

  const k = `services.items.${slug}`;
  const deliverables = t(`${k}.deliverables`, { returnObjects: true });
  const steps = t(`${k}.steps`, { returnObjects: true });
  const idx = services.indexOf(service);
  const next = services[(idx + 1) % services.length];

  return (
    <>
      <Seo title={t(`${k}.title`)} description={t(`${k}.short`)} />
      <PageHeader
        index={serviceIndex(slug)}
        label={t('services.detail.label')}
        title={t(`${k}.title`)}
        intro={t(`${k}.intro`)}
        effect="split"
        image={DETAIL_IMAGES[slug] || 'documents'}
        aside={
          <LocalLink to="services" className={styles.back}>
            <Icon name="arrowLeft" size={16} />
            {t('services.detail.back')}
          </LocalLink>
        }
      />


      <section className={`container ${styles.section}`} aria-labelledby="deliverables">
        <SectionHead id="deliverables" label={t('services.detail.label')} title={t('services.detail.deliverables')} />
        <ul className={styles.deliverables}>
          {deliverables.map((d, i) => (
            <li key={d}>
              <span className="mono muted">{String.fromCharCode(97 + i)}.</span>
              <span>{d}</span>
              <Icon name="check" size={20} className={styles.check} />
            </li>
          ))}
        </ul>
      </section>

      <section className={`container ${styles.section}`} aria-labelledby="how">
        <SectionHead id="how" label={t(`${k}.title`)} title={t('services.detail.how')} />
        <MiniTimeline steps={steps} stepLabel={t('common.step')} />
      </section>

      <CtaInline variant="detail" image="meeting" />

      <section className={`container ${styles.section}`} aria-labelledby="related">
        <SectionHead id="related" label={t('services.detail.label')} title={t('services.detail.related')} />
        <ul className={styles.related}>
          {service.related.map((r) => {
            const rs = getService(r);
            return (
              <li key={r}>
                <TiltCard className={styles.relCard}>
                  <span className="mono muted">{serviceIndex(r)}</span>
                  <Icon name={rs.icon} size={26} className={styles.relIcon} />
                  <h3 className={styles.relTitle}>
                    <LocalLink to={`services/${r}`} className="stretched" data-cursor="card">
                      {t(`services.items.${r}.title`)}
                    </LocalLink>
                  </h3>
                  <p className="muted">{t(`services.items.${r}.short`)}</p>
                </TiltCard>
              </li>
            );
          })}
        </ul>
        <LocalLink to={`services/${next.slug}`} className={styles.next} data-cursor="card">
          <span className="mono muted">{t('services.detail.next')}</span>
          <span className={styles.nextTitle}>{t(`services.items.${next.slug}.title`)}</span>
          <Icon name="arrow" size={28} />
        </LocalLink>
      </section>

    </>
  );
}

/** Three steps on a line that draws itself when it scrolls into view. */
function MiniTimeline({ steps, stepLabel }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -25% 0px' });
  const reduced = useReducedMotion();
  const show = inView || reduced;

  return (
    <div ref={ref} className={styles.timeline}>
      <svg className={styles.track} viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true">
        <motion.line
          x1="0"
          y1="1"
          x2="100"
          y2="1"
          stroke="var(--accent)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={reduced ? false : { pathLength: 0 }}
          animate={show ? { pathLength: 1 } : undefined}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.3 + i * 0.4, duration: 0.6 }}
          >
            <span className={styles.node} aria-hidden="true" />
            <span className="mono accent-text">
              {stepLabel} {i + 1}
            </span>
            <h3 className={styles.stepTitle}>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
