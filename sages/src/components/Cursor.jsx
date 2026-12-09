import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePointerEffects } from '../hooks/usePointer.js';
import styles from './Cursor.module.css';

/**
 * "Ledger dot" cursor. The normal system pointer always stays visible; a small teal dot
 * trails it and reacts to what is underneath:
 * - text links: the dot stretches into a 2px teal line under the link (a ledger rule)
 * - buttons and pills ([data-btn], <button>): the dot shrinks into the button's arrow
 *   ([data-dock]) and disappears, so the button's own hover state does the talking
 * - cards ([data-cursor="card"], whole-card links): the dot stays a dot
 * - form fields: the dot hides
 * Not rendered on touch devices or with reduced motion.
 */
const DOT = 8;

export default function Cursor() {
  const enabled = usePointerEffects();
  const x = useSpring(useMotionValue(-50), { stiffness: 520, damping: 40, mass: 0.4 });
  const y = useSpring(useMotionValue(-50), { stiffness: 520, damping: 40, mass: 0.4 });
  const w = useSpring(useMotionValue(DOT), { stiffness: 420, damping: 34 });
  const h = useSpring(useMotionValue(DOT), { stiffness: 420, damping: 34 });
  const [visible, setVisible] = useState(false);
  const [shape, setShape] = useState('dot');
  const target = useRef(null);
  const pointer = useRef({ x: -50, y: -50 });

  useEffect(() => {
    if (!enabled) return undefined;

    const place = () => {
      const el = target.current;
      const mode = el?.mode || 'dot';
      setShape(mode);
      if (mode === 'line') {
        const r = el.node.getBoundingClientRect();
        x.set(r.left);
        y.set(r.bottom + 2);
        w.set(r.width);
        h.set(2);
      } else if (mode === 'dock') {
        const dock = el.node.querySelector('[data-dock]') || el.node;
        const r = dock.getBoundingClientRect();
        x.set(r.left + r.width / 2);
        y.set(r.top + r.height / 2);
        w.set(0);
        h.set(0);
      } else {
        x.set(pointer.current.x + 10);
        y.set(pointer.current.y + 12);
        w.set(mode === 'hide' ? 0 : DOT);
        h.set(mode === 'hide' ? 0 : DOT);
      }
    };

    const classify = (node) => {
      if (!node?.closest) return null;
      if (node.closest('input, textarea, select, label')) return { mode: 'hide', node };
      const btn = node.closest('[data-btn], button, [role="button"]');
      if (btn) return { mode: 'dock', node: btn };
      const card = node.closest('[data-cursor="card"], .stretched');
      if (card) return { mode: 'dot', node: card };
      const link = node.closest('a[href]');
      if (link) return { mode: 'line', node: link };
      return null;
    };

    const move = (e) => {
      pointer.current = { x: e.clientX, y: e.clientY };
      target.current = classify(e.target);
      setVisible(true);
      place();
    };
    const onScroll = () => {
      if (target.current) place();
    };
    const leave = () => setVisible(false);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [enabled, x, y, w, h]);

  if (!enabled) return null;

  return (
    <motion.div
      className={styles.dot}
      data-shape={shape}
      data-visible={visible}
      style={{ x, y, width: w, height: h }}
      aria-hidden="true"
    />
  );
}
