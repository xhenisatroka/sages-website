import { lazy } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { detectLanguage, isLang } from '../i18n/languages.js';

import { pageLoaders } from './pageLoaders.js';

const Home = lazy(pageLoaders.home);
const Services = lazy(pageLoaders.services);
const ServiceDetail = lazy(pageLoaders.serviceDetail);
const Process = lazy(pageLoaders.process);
const About = lazy(pageLoaders.about);
const Calculator = lazy(pageLoaders.calculator);
const Work = lazy(pageLoaders.work);
const Contact = lazy(pageLoaders.contact);
const NotFound = lazy(pageLoaders.notFound);

/** "/" → "/<saved or detected language>" */
function RootRedirect() {
  return <Navigate to={`/${detectLanguage()}`} replace />;
}

/** A first segment that is not a language gets the detected prefix added: /services → /en/services */
function LangGuard() {
  const { lang } = useParams();
  const { pathname, search, hash } = useLocation();
  if (!isLang(lang)) return <Navigate to={`/${detectLanguage()}${pathname}${search}${hash}`} replace />;
  return <Layout />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/:lang" element={<LangGuard />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        {/* The old tourism page now lives on its service page */}
        <Route path="tourism" element={<Navigate to="../services/tourism-operations" replace />} />
        <Route path="process" element={<Process />} />
        <Route path="about" element={<About />} />
        <Route path="calculator" element={<Calculator />} />
        <Route path="work" element={<Work />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
