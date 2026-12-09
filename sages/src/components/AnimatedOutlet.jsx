import { Suspense, useEffect, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { scrollToTop, useLenis } from '../hooks/useLenis.jsx';
import PageLoader from './PageLoader.jsx';
import styles from './AnimatedOutlet.module.css';

const EASE = [0.65, 0, 0.35, 1];
let isFirstPage = true;

/**
 * Route transitions: an ink panel wipes up to cover the old page (0.25s),
 * the scroll resets, then the panel lifts off the new page (0.32s).
 * Under reduced motion there is no panel and no movement.
 */
export default function AnimatedOutlet() {
  const location = useLocation();
  const lenis = useLenis();

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => scrollToTop(lenis)}>
      <Page key={location.pathname} />
    </AnimatePresence>
  );
}

function Page() {
  // Freeze the outlet so the exiting page keeps rendering its own content.
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  const reduced = useReducedMotion();

  // Move focus to the new page's heading so keyboard and screen reader users start at the top.
  useEffect(() => {
    if (isFirstPage) {
      isFirstPage = false;
      return undefined;
    }
    let tries = 0;
    const id = setInterval(() => {
      const h1 = document.querySelector('#main h1');
      if (h1 || tries > 20) {
        clearInterval(id);
        const target = h1 || document.getElementById('main');
        if (target) {
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      }
      tries += 1;
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      className={styles.page}
      initial={reduced ? false : { opacity: 0.6 }}
      animate={{ opacity: 1, transition: { duration: 0.32 } }}
      exit={{ opacity: 1, transition: { duration: reduced ? 0 : 0.25 } }}
    >
      {!reduced && (
        <motion.div
          className={styles.wipe}
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.32, ease: EASE } }}
          exit={{ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'], transition: { duration: 0.25, ease: EASE } }}
        >
          <span className={styles.mark}>SAGES</span>
        </motion.div>
      )}
      <Suspense fallback={<PageLoader />}>{frozen}</Suspense>
    </motion.div>
  );
}
