import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePointerEffects } from '../hooks/usePointer.js';
import styles from './TiltCard.module.css';

/**
 * Card with a gentle 3D tilt and a spotlight that follows the pointer.
 * The spotlight position is passed to CSS as --mx / --my.
 * Make the whole card clickable by giving one inner link the class `stretched`.
 */
export default function TiltCard({ children, className = '', max = 6, as = 'article', ...rest }) {
  const active = usePointerEffects();
  const ref = useRef(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const Comp = motion[as] || motion.article;

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    if (!active) return;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Comp
      ref={ref}
      className={`${styles.card} ${className}`}
      style={active ? { rotateX: rx, rotateY: ry, transformPerspective: 1100 } : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="card"
      {...rest}
    >
      <span className={styles.spot} aria-hidden="true" />
      {children}
    </Comp>
  );
}
