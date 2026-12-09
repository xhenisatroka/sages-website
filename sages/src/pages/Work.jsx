import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Testimonials from '../sections/work/Testimonials.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import Photo from '../components/Photo.jsx';
import styles from './Work.module.css';

const CASE_IMAGES = { tourism: 'coast', retail: 'retail', hospitality: 'hotel', foreign: 'tirana' };
const TAGS = ['all', 'tourism', 'retail', 'hospitality', 'foreign'];

/** /work: PLACEHOLDER case studies with industry filters, then the testimonials carousel. */
export default function Work() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [tag, setTag] = useState('all');
  const cases = t('work.cases', { returnObjects: true });
  const shown = cases.filter((c) => tag === 'all' || c.tag === tag);

  return (
    <>
      <Seo title={t('work.meta.title')} description={t('work.meta.description')} />
      <PageHeader label={t('work.hero.label')} title={t('work.hero.title')} intro={t('work.hero.intro')} more={t('work.hero.more')} image="meeting" effect="split" />

      <section className="container" aria-label={t('work.hero.label')}>
        <div className={styles.filters} role="group" aria-label={t('work.filters.label')}>
          {TAGS.map((k) => (
            <button key={k} type="button" className={styles.filter} aria-pressed={tag === k} onClick={() => setTag(k)}>
              {t(`work.filters.${k}`)}
            </button>
          ))}
        </div>

        <LayoutGroup>
          <motion.ul className={styles.grid} layout={!reduced}>
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((c, i) => (
                <motion.li
                  key={c.title}
                  layout={!reduced}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={(i === 0 || i === 3) && tag === 'all' ? styles.wide : undefined}
                >
                  <TiltCard className={styles.card} max={4}>
                    <div className={styles.media}>
                      <Photo name={CASE_IMAGES[c.tag]} fill round="none" />
                    </div>
                    <div className={styles.cardBody}>
                      <div className={styles.meta}>
                        <span className={`mono ${styles.tag}`}>{t(`work.filters.${c.tag}`)}</span>
                        <span className="placeholder">{t('common.placeholder')}</span>
                      </div>
                      <p className={`mono muted ${styles.client}`}>{c.client}</p>
                      <h2 className={styles.title}>{c.title}</h2>
                      <p className="muted">{c.summary}</p>
                      <p className={styles.metric}>
                        <span>{c.metric}</span>
                        <span className="mono muted">{c.metricLabel}</span>
                      </p>
                    </div>
                  </TiltCard>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </section>

      <CtaInline variant="work" image="documents" />
      <Testimonials />
    </>
  );
}
