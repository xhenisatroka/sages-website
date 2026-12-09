import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import 'lenis/dist/lenis.css';

const LenisContext = createContext({ current: null });

/**
 * Smooth scrolling with Lenis. Never started when the visitor prefers reduced motion.
 * Lenis drives the native scroll position, so Framer Motion's useScroll keeps working.
 */
export function LenisProvider({ children }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [, force] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    let lenis;
    let raf;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
      ref.current = lenis;
      force((n) => n + 1);
      const loop = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
      ref.current = null;
    };
  }, [reduced]);

  return <LenisContext.Provider value={ref}>{children}</LenisContext.Provider>;
}

export const useLenis = () => useContext(LenisContext);

/** Jump to the top instantly, through Lenis when it is running. */
export function scrollToTop(lenisRef) {
  if (lenisRef?.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}
