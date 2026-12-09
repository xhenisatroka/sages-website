import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import TiltCard from '../components/TiltCard.jsx';
import Icon from '../components/Icons.jsx';
import SectionHead from '../sections/SectionHead.jsx';
import DailyWorkflow from '../sections/tourism/DailyWorkflow.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import styles from './Tourism.module.css';

const AREA_ICONS = ['compass', 'ledger', 'data', 'handshake'];

/** /tourism: signature idea is the pinned horizontal "day in high season". */
export default function Tourism() {
  const { t } = useTranslation();
  const areas = t('tourism.areas.items', { returnObjects: true });

  return (
    <>
      <Seo title={t('tourism.meta.title')} description={t('tourism.meta.description')} />
      <PageHeader label={t('tourism.hero.label')} title={t('tourism.hero.title')} intro={t('tourism.hero.intro')} more={t('tourism.hero.more')} image="coast" effect="split" />


      <section className={`container ${styles.areas}`} aria-labelledby="areas-title">
        <SectionHead id="areas-title" label={t('tourism.areas.label')} title={t('tourism.areas.title')} />
        <ul className={styles.grid}>
          {areas.map((a, i) => (
            <li key={a.title}>
              <TiltCard className={styles.card}>
                <Icon name={AREA_ICONS[i]} size={28} className={styles.icon} />
                <h3 className={styles.cardTitle}>{a.title}</h3>
                <p className="muted">{a.text}</p>
              </TiltCard>
            </li>
          ))}
        </ul>
      </section>

      <CtaInline variant="tourism" image="hotel" />

      <DailyWorkflow />

      <section className={`container ${styles.systems}`} aria-labelledby="systems-title">
        <SectionHead id="systems-title" label={t('tourism.systems.label')} title={t('tourism.systems.title')} intro={t('tourism.systems.body')} />
      </section>

    </>
  );
}
