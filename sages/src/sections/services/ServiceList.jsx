import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import LocalLink from '../../components/LocalLink.jsx';
import MagneticButton from '../../components/MagneticButton.jsx';
import Photo from '../../components/Photo.jsx';
import Icon from '../../components/Icons.jsx';
import { services, serviceIndex, SERVICE_IMAGES } from '../../data/services.js';
import styles from './ServiceList.module.css';

const EASE = [0.22, 1, 0.36, 1];

/**
 * The three services as large alternating rows: photo, number, title, intro and the full list
 * of what's included, with links to the detail page and to a proposal for that service.
 */
export default function ServiceList() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <ol className={`container ${styles.list}`}>
      {services.map((s, i) => {
        const k = `services.items.${s.slug}`;
        const items = t(`${k}.deliverables`, { returnObjects: true });
        return (
          <motion.li
            key={s.slug}
            id={s.slug}
            className={`${styles.row} ${i % 2 ? styles.flip : ''}`}
            initial={reduced ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className={styles.media}>
              <Photo name={SERVICE_IMAGES[s.slug]} fill round="none" sizes="(max-width: 900px) 100vw, 45vw" />
              <span className={styles.badge}>
                <Icon name={s.icon} size={16} />
                {t(`${k}.preview`)}
              </span>
            </div>

            <div className={styles.body}>
              <span className={styles.num}>{serviceIndex(s.slug)}</span>
              <h2 className={styles.title}>
                <LocalLink to={`services/${s.slug}`}>{t(`${k}.title`)}</LocalLink>
              </h2>
              <p className={styles.intro}>{t(`${k}.intro`)}</p>

              <h3 className={styles.listLabel}>{t('services.included')}</h3>
              <ul className={styles.items}>
                {items.map((item) => (
                  <li key={item}>
                    <span className={styles.tick} aria-hidden="true">
                      <Icon name="check" size={12} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className={styles.actions}>
                <MagneticButton to={`contact?service=${s.slug}`} variant="primary" size="small">
                  {t('services.request')}
                </MagneticButton>
                <LocalLink to={`services/${s.slug}`} className={styles.more}>
                  {t('services.openDetail')}
                  <Icon name="arrowUpRight" size={16} />
                </LocalLink>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
