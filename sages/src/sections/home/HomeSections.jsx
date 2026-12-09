import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import SectionHead from '../SectionHead.jsx';
import Photo from '../../components/Photo.jsx';
import TiltCard from '../../components/TiltCard.jsx';
import LocalLink from '../../components/LocalLink.jsx';
import MagneticButton from '../../components/MagneticButton.jsx';
import AnimatedNumber from '../../components/AnimatedNumber.jsx';
import Icon from '../../components/Icons.jsx';
import { getService } from '../../data/services.js';
import styles from './HomeSections.module.css';

const EASE = [0.22, 1, 0.36, 1];

/** Fade and rise into view once, with an optional delay for staggering. */
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.85, delay, ease: EASE },
});

/** Splits "24 h" into a counted number and its suffix. Non-numeric values stay as text. */
function splitFigure(value) {
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  return m ? { n: parseFloat(m[1]), suffix: m[2] } : null;
}

/** Four key figures: numbers count up when the strip scrolls into view. */
export function KeyFigures() {
  const { t } = useTranslation();
  const items = t('home.figures.items', { returnObjects: true });
  return (
    <section className={styles.figures} aria-label={t('home.figures.label')}>
      <dl className={`container ${styles.figGrid}`}>
        {items.map((f, i) => {
          const parsed = splitFigure(f.value);
          return (
            <motion.div key={f.text} className={styles.figCell} {...reveal(i * 0.1)}>
              <dt className={styles.figText}>{f.text}</dt>
              <dd className={styles.figValue}>
                {parsed ? (
                  <AnimatedNumber
                    value={parsed.n}
                    mode="view"
                    duration={1.4}
                    format={(n) => `${Math.round(n)}${parsed.suffix}`}
                  />
                ) : (
                  f.value
                )}
              </dd>
            </motion.div>
          );
        })}
      </dl>
    </section>
  );
}

/** Why Albania, why SAGES: a photo collage and four reasons that reveal in turn. */
export function WhyAlbania() {
  const { t } = useTranslation();
  const reasons = t('home.why.reasons', { returnObjects: true });
  return (
    <section className={`container ${styles.why}`} aria-labelledby="why-title">
      <div className={styles.collage}>
        <motion.div {...reveal(0)}>
          <Photo name="tirana" ratio="3 / 2" />
        </motion.div>
        <div className={styles.collageRow}>
          <motion.div {...reveal(0.12)}>
            <Photo name="meeting" ratio="1 / 1" />
          </motion.div>
          <motion.div {...reveal(0.24)}>
            <Photo name="documents" ratio="1 / 1" />
          </motion.div>
        </div>
      </div>
      <div className={styles.whyText}>
        <SectionHead id="why-title" label={t('home.why.label')} title={t('home.why.title')} intro={t('home.why.body')} className={styles.tightHead} />
        <ol className={styles.reasons}>
          {reasons.map((r, i) => (
            <motion.li key={r.title} {...reveal(i * 0.08)}>
              <span className={styles.reasonIdx}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={styles.reasonTitle}>{r.title}</h3>
                <p className={styles.reasonText}>{r.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const SIX = ['data-entry', 'accounting-records', 'tourism-operations', 'back-office', 'reporting', 'integrations'];

/** Six services as tilting cards that rise in with a stagger. */
export function ServicesGrid() {
  const { t } = useTranslation();
  return (
    <section className={styles.band} aria-labelledby="svc-title">
      <div className="container">
        <SectionHead
          id="svc-title"
          label={t('home.services.label')}
          title={t('home.services.title')}
          intro={t('home.services.body')}
          link={<LocalLink to="services">{t('home.services.all')}</LocalLink>}
        />
        <ul className={styles.svcGrid}>
          {SIX.map((slug, i) => {
            const deliverables = t(`services.items.${slug}.deliverables`, { returnObjects: true }).slice(0, 3);
            return (
              <motion.li key={slug} {...reveal((i % 3) * 0.1)}>
                <TiltCard className={styles.svcCard} max={3}>
                  <span className={styles.svcNum} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.svcIcon}>
                    <Icon name={getService(slug).icon} size={22} />
                  </span>
                  <h3 className={styles.svcTitle}>
                    <LocalLink to={`services/${slug}`} className="stretched">
                      {t(`services.items.${slug}.title`)}
                    </LocalLink>
                  </h3>
                  <p className={styles.svcText}>{t(`services.items.${slug}.short`)}</p>
                  <ul className={styles.svcList}>
                    {deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <span className={styles.svcMore} aria-hidden="true">
                    {t('common.details')} →
                  </span>
                </TiltCard>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Tourism: a full-width image that drifts on scroll, with a text card that slides in. */
export function TourismBand() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const points = t('home.tourism.points', { returnObjects: true });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section ref={ref} className={styles.tourism} aria-labelledby="tour-title">
      <motion.div className={styles.tourismBg} style={reduced ? undefined : { y }}>
        <Photo name="coast" fill round="none" />
      </motion.div>
      <div className={`container ${styles.tourismInner}`}>
        <motion.div className={styles.tourismCard} initial={reduced ? false : { opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease: EASE }}>
          <p className={styles.kicker}>{t('home.tourism.label')}</p>
          <h2 id="tour-title" className={styles.cardTitle}>
            {t('home.tourism.title')}
          </h2>
          <p className={styles.cardText}>{t('home.tourism.body')}</p>
          <ul className={styles.points}>
            {points.map((p, i) => (
              <motion.li key={p} initial={reduced ? false : { opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}>
                {p}
              </motion.li>
            ))}
          </ul>
          <div>
            <MagneticButton to="tourism" variant="primary">
              {t('home.tourism.cta')}
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Who we work with: six industries as tiles with a numbered icon and a hover fill. */
export function Industries() {
  const { t } = useTranslation();
  const items = t('home.industries.items', { returnObjects: true });
  const icons = ['compass', 'handshake', 'stack', 'link', 'ledger', 'gear'];
  return (
    <section className={`container ${styles.section}`} aria-labelledby="ind-title">
      <SectionHead id="ind-title" label={t('home.industries.label')} title={t('home.industries.title')} />
      <ul className={styles.indGrid}>
        {items.map((i, idx) => (
          <motion.li key={i.name} className={styles.indTile} {...reveal((idx % 3) * 0.1)}>
            <span className={styles.indIdx}>{String(idx + 1).padStart(2, '0')}</span>
            <span className={styles.indIcon}>
              <Icon name={icons[idx]} size={24} />
            </span>
            <h3 className={styles.reasonTitle}>{i.name}</h3>
            <p className={styles.reasonText}>{i.text}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/** How it works: a line that draws across, nodes that light up, and each step's checkpoints. */
export function HowItWorks() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const steps = t('process.steps', { returnObjects: true });
  return (
    <section className={`container ${styles.section}`} aria-labelledby="how-title">
      <SectionHead
        id="how-title"
        label={t('home.how.label')}
        title={t('home.how.title')}
        link={<LocalLink to="process">{t('home.how.link')}</LocalLink>}
      />
      <div className={styles.timeline}>
        <motion.span
          className={styles.track}
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <motion.li key={s.name} {...reveal(0.2 + i * 0.15)}>
              <span className={styles.node} aria-hidden="true">
                <Icon name={['compass', 'gear', 'chart', 'handshake'][i]} size={18} />
              </span>
              <span className={styles.stepMeta}>
                {String(i + 1).padStart(2, '0')} · {s.duration}
              </span>
              <h3 className={styles.stepTitle}>{s.name}</h3>
              <p className={styles.reasonText}>{s.short}</p>
              <ul className={styles.checks}>
                {s.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={16} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** One client quote with a portrait card. */
export function Testimonial() {
  const { t } = useTranslation();
  const q = t('work.testimonials.items', { returnObjects: true })[1];
  return (
    <section className={styles.band} aria-label={t('work.testimonials.label')}>
      <div className={`container ${styles.quote}`}>
        <motion.div className={styles.portrait} {...reveal(0)}>
          <Photo name="portrait" ratio="4 / 5" round="m" />
        </motion.div>
        <motion.figure className={styles.quoteBody} {...reveal(0.15)}>
          <span className={styles.rule} aria-hidden="true" />
          <blockquote>
            <p>“{q.quote}”</p>
          </blockquote>
          <figcaption>
            <span>{q.name}</span>
            <span className="muted">{q.role}</span>
            <span className="placeholder">{t('common.placeholder')}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
