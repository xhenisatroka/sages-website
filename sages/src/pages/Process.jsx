import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ProcessTimeline from '../sections/process/ProcessTimeline.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import { Faq } from '../sections/services/Engagement.jsx';

/** /process: Discover → Set up → Operate → Report, with the self-drawing line. */
export default function Process() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('process.meta.title')} description={t('process.meta.description')} />
      <PageHeader label={t('process.hero.label')} title={t('process.hero.title')} intro={t('process.hero.intro')} more={t('process.hero.more')} image="planning" effect="scramble" />
      <ProcessTimeline />
      <CtaInline variant="process" image="workshop" />
      <Faq />
    </>
  );
}
