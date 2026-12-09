import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import AnimatedNumber from '../components/AnimatedNumber.jsx';
import SectionHead from '../sections/SectionHead.jsx';
import ChaosToClarity from '../sections/about/ChaosToClarity.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import { useLang } from '../hooks/useLang.js';
import styles from './About.module.css';

/** /about: "wise people", the chaos-to-clarity story, five values and counters. */
export default function About() {
  const { t } = useTranslation();
  const { locale } = useLang();
  const body = t('about.wise.body', { returnObjects: true });
  const values = t('about.values.items', { returnObjects: true });
  const numbers = t('about.numbers.items', { returnObjects: true });

  return (
    <>
      <Seo title={t('about.meta.title')} description={t('about.meta.description')} />
      <PageHeader label={t('about.hero.label')} title={t('about.hero.title')} intro={t('about.hero.intro')} more={t('about.hero.more')} image="office" effect="split" />

      <section className={`container ${styles.wise}`} aria-labelledby="wise-title">
        <SectionHead id="wise-title" label={t('about.wise.label')} title={t('about.wise.title')} />
        <div className={styles.wiseBody}>
          {body.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>

      <ChaosToClarity />

      <section className={`container ${styles.values}`} aria-labelledby="values-title">
        <SectionHead id="values-title" label={t('about.values.label')} title={t('about.values.title')} />
        <ul className={styles.valueList}>
          {values.map((v) => (
            <li key={v.title}>
              <h3 className={styles.valueTitle}>{v.title}</h3>
              <p className="muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <CtaInline variant="about" image="meeting" flip />

      <section className={`container ${styles.numbers}`} aria-labelledby="numbers-title">
        <SectionHead id="numbers-title" label={t('about.numbers.label')} title={t('about.numbers.title')} />
        <p className={styles.note}>
          <span className="placeholder">{t('common.placeholder')}</span> {t('about.numbers.note')}
        </p>
        <dl className={styles.counters}>
          {numbers.map((n) => (
            <div key={n.label} className={styles.counter}>
              <dt className="muted">{n.label}</dt>
              <dd>
                <AnimatedNumber
                  mode="view"
                  duration={1.8}
                  value={n.value}
                  format={(v) =>
                    `${new Intl.NumberFormat(locale, {
                      minimumFractionDigits: n.decimals || 0,
                      maximumFractionDigits: n.decimals || 0,
                    }).format(v)}${n.suffix}`
                  }
                />
              </dd>
            </div>
          ))}
        </dl>
      </section>

    </>
  );
}
