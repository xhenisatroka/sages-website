import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import Seo from '../components/Seo.jsx';
import ScrambleText from '../components/ScrambleText.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import styles from './NotFound.module.css';

/**
 * 404: a filing drawer of index cards. Every card sits in its slot except one,
 * which is pulled out, crooked, and labelled 404.
 */
export default function NotFound() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const cards = Array.from({ length: 9 });

  return (
    <>
      <Seo title={t('notFound.meta.title')} description={t('notFound.meta.description')} noindex />
      <section className={`container ${styles.wrap}`}>
        <div className={styles.copy}>
          <p className="mono accent-text">{t('notFound.label')}</p>
          <ScrambleText as="h1" text={t('notFound.title')} className={styles.title} tabIndex={-1} duration={1100} />
          <p className={styles.body}>{t('notFound.body')}</p>
          <div className={`${styles.actions} btn-row`}>
            <MagneticButton to="" variant="primary">
              {t('notFound.home')}
            </MagneticButton>
            <MagneticButton to="services" variant="ghost">
              {t('notFound.services')}
            </MagneticButton>
          </div>
        </div>

        <div className={styles.drawer} aria-hidden="true">
          {cards.map((_, i) => {
            const lost = i === 5;
            return (
              <motion.div
                key={i}
                className={lost ? `${styles.card} ${styles.lost}` : styles.card}
                style={{ zIndex: lost ? 20 : i }}
                initial={reduced ? false : { y: 40, opacity: 0 }}
                animate={
                  lost
                    ? { y: -120, x: 46, rotate: 9, opacity: 1 }
                    : { y: 0, opacity: 1 }
                }
                transition={{ duration: lost ? 1.1 : 0.6, delay: lost ? 0.8 : 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="mono">{lost ? '404' : `${String(i + 1).padStart(3, '0')}`}</span>
              </motion.div>
            );
          })}
          <div className={styles.front}>
            <span className={styles.handle} />
          </div>
        </div>
      </section>
    </>
  );
}
