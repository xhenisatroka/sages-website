import { useTranslation } from 'react-i18next';
import SectionHead from '../SectionHead.jsx';
import LocalLink from '../../components/LocalLink.jsx';
import Photo from '../../components/Photo.jsx';
import Icon from '../../components/Icons.jsx';
import MagneticButton from '../../components/MagneticButton.jsx';
import { contact } from '../../data/site.js';
import styles from './Engagement.module.css';

/** Ways to work together: three engagement models. */
export function Models() {
  const { t } = useTranslation();
  const items = t('services.models.items', { returnObjects: true });
  return (
    <section className={styles.band} aria-labelledby="models-title">
      <div className="container">
        <SectionHead id="models-title" label={t('services.models.label')} title={t('services.models.title')} />
        <ul className={styles.models}>
          {items.map((m, i) => (
            <li key={m.title} className={i === 1 ? styles.highlight : undefined}>
              <p className={styles.tag}>{m.tag}</p>
              <h3 className={styles.modelTitle}>{m.title}</h3>
              <p className={styles.text}>{m.text}</p>
              <p className={styles.best}>{m.best}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Frequently asked questions, as native disclosure widgets. */
/** FAQ: questions as numbered cards (one open at a time) beside a help card with a photo. */
/** FAQ with a help card. Defaults to the general services FAQ; a service page passes its own items and heading. */
export function Faq({ items: own, label, title }) {
  const { t } = useTranslation();
  const items = own || t('services.faq.items', { returnObjects: true });
  return (
    <section className={`container ${styles.faq}`} aria-labelledby="faq-title">
      <div className={styles.faqIntro}>
        <SectionHead id="faq-title" label={label || t('services.faq.label')} title={title || t('services.faq.title')} />
        <div className={styles.help}>
          <div className={styles.helpMedia}>
            <Photo name="meeting" fill round="none" sizes="(max-width: 960px) 100vw, 30vw" />
          </div>
          <div className={styles.helpBody}>
            <h3 className={styles.helpTitle}>{t('services.faq.cardTitle')}</h3>
            <p className={styles.text}>{t('services.faq.cardText')}</p>
            <div className={styles.helpActions}>
              <MagneticButton to="contact" variant="primary">
                {t('services.faq.cardCta')}
              </MagneticButton>
              <a className={styles.helpMail} href={`mailto:${contact.email}`}>
                <Icon name="mail" size={16} />
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.faqList}>
        {items.map((f, i) => (
          <details key={f.q} name="faq" open={i === 0} className={styles.faqItem}>
            <summary>
              <span className={styles.faqNum}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.faqQ}>{f.q}</span>
              <span className={styles.faqToggle} aria-hidden="true" />
            </summary>
            <p className={styles.faqA}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
