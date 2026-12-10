import { useTranslation } from 'react-i18next';
import MagneticButton from '../components/MagneticButton.jsx';
import Photo from '../components/Photo.jsx';
import styles from './CtaInline.module.css';

/**
 * Call to action placed BETWEEN content sections, with an image beside it.
 * `variant` picks its copy from cta.<variant> in the translation files.
 */
export default function CtaInline({ variant = 'inline', image = 'meeting', flip = false, secondary = true }) {
  const { t } = useTranslation();
  const k = `cta.${variant}`;
  return (
    <section className="container" aria-labelledby={`cta-${variant}`}>
      <div className={`${styles.card} ${flip ? styles.flip : ''}`}>
        <div className={styles.media}>
          <Photo name={image} fill round="none" />
        </div>
        <div className={styles.body}>
          <p className={styles.label}>{t(`${k}.label`)}</p>
          <h2 id={`cta-${variant}`} className={styles.title}>
            {t(`${k}.title`)}
          </h2>
          <p className={styles.text}>{t(`${k}.body`)}</p>
          <div className={`${styles.actions} btn-row`}>
            <MagneticButton to="contact" variant="primary">
              {t(`${k}.primary`)}
            </MagneticButton>
            {secondary && (
              <MagneticButton to="calculator" variant="ghost" icon={null}>
                {t('cta.secondary')}
              </MagneticButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
