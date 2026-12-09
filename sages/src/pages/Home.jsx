import { lazy } from 'react';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import Marquee from '../components/Marquee.jsx';
import LazySection from '../components/LazySection.jsx';
import Hero from '../sections/home/Hero.jsx';
import { KeyFigures } from '../sections/home/HomeSections.jsx';
import { SITE_URL, contact, socials } from '../data/site.js';

// Below the fold: loaded only when the visitor scrolls near them
const pick = (name) => lazy(() => import('../sections/home/HomeSections.jsx').then((m) => ({ default: m[name] })));
const WhyAlbania = pick('WhyAlbania');
const ServicesGrid = pick('ServicesGrid');
const TourismBand = pick('TourismBand');
const Industries = pick('Industries');
const HowItWorks = pick('HowItWorks');
const Testimonial = pick('Testimonial');
const CtaInline = lazy(() => import('../sections/CtaInline.jsx'));


export default function Home() {
  const { t } = useTranslation();

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SAGES',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    description: t('home.meta.description'),
    email: contact.email, // PLACEHOLDER
    telephone: contact.phone, // PLACEHOLDER
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.street, // PLACEHOLDER
      addressLocality: 'Tirana',
      addressCountry: 'AL',
    },
    areaServed: ['AL', 'IT', 'EU'],
    knowsLanguage: ['en', 'it', 'sq'],
    sameAs: socials.map((s) => s.href),
  };

  return (
    <>
      <Seo title={t('home.meta.title')} description={t('home.meta.description')} jsonLd={organization} />
      <Hero />
      <KeyFigures />
      <LazySection minHeight={900}>
        <WhyAlbania />
      </LazySection>
      <Marquee />
      <LazySection minHeight={1000}>
        <ServicesGrid />
      </LazySection>
      <LazySection minHeight={420}>
        <CtaInline variant="inline" image="meeting" />
      </LazySection>
      <LazySection minHeight={560}>
        <TourismBand />
      </LazySection>
      <LazySection minHeight={500}>
        <Industries />
      </LazySection>
      <LazySection minHeight={420}>
        <HowItWorks />
      </LazySection>
      <LazySection minHeight={380}>
        <Testimonial />
      </LazySection>
    </>
  );
}
