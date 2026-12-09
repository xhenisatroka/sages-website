/**
 * Page loaders. Each page is its own chunk (React.lazy in AppRoutes.jsx).
 * `prefetchRoute` warms a chunk on hover or focus so transitions rarely wait.
 */
export const pageLoaders = {
  home: () => import('../pages/Home.jsx'),
  services: () => import('../pages/Services.jsx'),
  serviceDetail: () => import('../pages/ServiceDetail.jsx'),
  tourism: () => import('../pages/Tourism.jsx'),
  process: () => import('../pages/Process.jsx'),
  about: () => import('../pages/About.jsx'),
  calculator: () => import('../pages/Calculator.jsx'),
  work: () => import('../pages/Work.jsx'),
  contact: () => import('../pages/Contact.jsx'),
  notFound: () => import('../pages/NotFound.jsx'),
};

export function prefetchRoute(path = '') {
  const [first, second] = String(path).replace(/^\//, '').split('/');
  const key = !first ? 'home' : first === 'services' && second ? 'serviceDetail' : first;
  pageLoaders[key]?.().catch(() => {});
}
