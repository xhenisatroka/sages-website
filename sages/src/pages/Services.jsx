import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ServiceList from '../sections/services/ServiceList.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import { Models, Faq } from '../sections/services/Engagement.jsx';

/** /services: every service as large rows, a call to action, then models and FAQ. */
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
        image="office"
        effect="split"
      />
      <ServiceList />
      <CtaInline variant="services" image="planning" flip secondary={false} />
      <Models />
      <Faq />
    </>
  );
}
