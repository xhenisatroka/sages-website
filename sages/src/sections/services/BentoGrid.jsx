import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import TiltCard from '../../components/TiltCard.jsx';
import LocalLink from '../../components/LocalLink.jsx';
import Photo from '../../components/Photo.jsx';
import Icon from '../../components/Icons.jsx';
import { getService, serviceIndex } from '../../data/services.js';
import styles from './BentoGrid.module.css';

/**
 * Services bento in two parts, so a call to action can sit between them.
 * Part 1: featured back-office card (with image) + four core services.
 * Part 2: systems and advice. Placement per slug lives in the CSS module.
 */
const PARTS = {
  1: ['back-office', 'data-entry', 'accounting-records', 'reporting', 'tourism-operations'],
  2: ['digital-systems', 'integrations', 'consulting', 'partnerships'],
};

export default function BentoGrid({ part = 1 }) {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <ul className={`container ${styles.grid} ${part === 2 ? styles.grid2 : ''}`}>
      {PARTS[part].map((slug, i) => {
        const s = getService(slug);
        const featured = s.featured;
        const deliverables = t(`services.items.${slug}.deliverables`, { returnObjects: true }).slice(0, 3);
        return (
          <motion.li
            key={slug}
            className={`${styles.cell} ${styles[`b_${slug.replace(/-/g, '_')}`] || ''}`}
            initial={reduced ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className={featured ? `${styles.card} ${styles.featured}` : styles.card} max={featured ? 2 : 4}>
              {featured && (
                <div className={styles.featuredMedia}>
                  <Photo name="team" fill round="none" sizes="(max-width: 900px) 100vw, 66vw" />
                </div>
              )}
              <div className={styles.inner}>
                <div className={styles.top}>
                  <span className="mono">{serviceIndex(slug)}</span>
                  {featured ? <span className={`mono ${styles.badge}`}>{t('services.featured')}</span> : <span className={`mono ${styles.preview}`}>{t(`services.items.${slug}.preview`)}</span>}
                  <Icon name={s.icon} size={24} className={styles.icon} />
                </div>
                <h2 className={styles.title}>
                  <LocalLink to={`services/${slug}`} className="stretched">
                    {t(`services.items.${slug}.title`)}
                  </LocalLink>
                </h2>
                <p className={styles.short}>{featured ? t(`services.items.${slug}.intro`) : t(`services.items.${slug}.short`)}</p>
                <ul className={styles.list}>
                  {deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                {featured && (
                  <LocalLink to={`services/${slug}`} className={styles.secondary}>
                    {t('services.openDetail')}
                    <Icon name="arrowUpRight" size={16} />
                  </LocalLink>
                )}
              </div>
            </TiltCard>
          </motion.li>
        );
      })}
    </ul>
  );
}
