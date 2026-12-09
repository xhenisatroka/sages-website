import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/**
 * Number that eases to its value.
 * - mode "change": animates from the previous value whenever `value` changes (calculator).
 * - mode "view": counts up from 0 the first time it scrolls into view (counters).
 * `format` turns the number into a string (locale and currency aware).
 */
export default function AnimatedNumber({ value, format = (n) => Math.round(n), mode = 'change', duration = 0.8, className }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const from = useRef(mode === 'view' ? 0 : value);
  const [display, setDisplay] = useState(reduced ? value : from.current);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return undefined;
    }
    if (mode === 'view' && !inView) return undefined;
    const controls = animate(from.current, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    from.current = value;
    return () => controls.stop();
  }, [value, inView, mode, duration, reduced]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {format(display)}
    </span>
  );
}
