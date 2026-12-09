import { Suspense, useEffect, useRef, useState } from 'react';

/**
 * Mounts a lazily imported section only when it is about to scroll into view.
 * `minHeight` reserves space so the layout does not jump.
 */
export default function LazySection({ children, minHeight = 480, margin = '600px' }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setShow(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: `${margin} 0px` },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);

  return (
    <div ref={ref} style={show ? undefined : { minHeight }}>
      {show && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  );
}
