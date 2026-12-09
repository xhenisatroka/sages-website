import { useTranslation } from 'react-i18next';
import SectionHead from '../SectionHead.jsx';
import LocalLink from '../../components/LocalLink.jsx';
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
export function Faq() {
  const { t } = useTranslation();
  const items = t('services.faq.items', { returnObjects: true });
  return (
    <section className={`container ${styles.faq}`} aria-labelledby="faq-title">
      <div className={styles.faqIntro}>
        <SectionHead id="faq-title" label={t('services.faq.label')} title={t('services.faq.title')} />
        <p className={styles.text}>
          {t('services.faq.body')} <LocalLink to="contact">{t('services.faq.link')}</LocalLink>
        </p>
      </div>
      <div className={styles.faqList}>
        {items.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p className={styles.text}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
