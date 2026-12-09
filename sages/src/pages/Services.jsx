import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import BentoGrid from '../sections/services/BentoGrid.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import { Models, Faq } from '../sections/services/Engagement.jsx';

/** /services: bento grid in two parts with a call to action between, then models and FAQ. */
export default function Services() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('services.meta.title')} description={t('services.meta.description')} />
      <PageHeader
        label={t('nav.services')}
        title={t('services.hero.title')}
        intro={t('services.hero.intro')}
        more={t('services.hero.more')}
        image="documents"
        effect="split"
      />
      <BentoGrid part={1} />
      <CtaInline variant="services" image="planning" flip secondary={false} />
      <BentoGrid part={2} />
      <div style={{ height: 'var(--space-2xl)' }} />
      <Models />
      <Faq />
    </>
  );
}
