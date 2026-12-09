import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import styles from './ProcessTimeline.module.css';

/**
 * Process signature: an SVG line that draws itself with scroll, numbered nodes that
 * light up as they are reached, and a sticky side panel describing the active step.
 * On small screens the panel is hidden and each step shows its own details inline.
 */
export default function ProcessTimeline() {
  const { t } = useTranslation();
  const steps = t('process.steps', { returnObjects: true });
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 70%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // The active step is the last one whose node has passed the middle of the viewport
  useMotionValueEvent(scrollYProgress, 'change', () => {
    const nodes = ref.current?.querySelectorAll('[data-step]');
    if (!nodes) return;
    const mid = window.innerHeight * 0.5;
    let next = 0;
    nodes.forEach((n, i) => {
      if (n.getBoundingClientRect().top < mid) next = i;
    });
    setActive(next);
  });

  const current = steps[active];

  return (
    <div ref={ref} className={`container ${styles.wrap}`}>
      <div className={styles.rail}>
        {/* The line "draws" by scaling from the top with scroll progress */}
        <div className={styles.line} aria-hidden="true">
          <motion.span className={styles.lineFill} style={{ scaleY: reduced ? 1 : draw }} />
        </div>

        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.name} className={styles.step} data-active={i <= active} data-step={i}>
              <span className={styles.node} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className={`mono ${styles.name}`}>{s.name}</p>
              <h2 className={styles.title}>{s.title}</h2>
              <p className={styles.short}>{s.short}</p>
              {/* Mobile-only details (the sticky panel covers this on wide screens) */}
              <div className={styles.inline}>
                <p>{s.body}</p>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mono muted">{s.duration}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <aside className={styles.panel} aria-label={t('process.panelLabel')}>
        <div className={styles.panelInner}>
          <div className={styles.panelHead}>
            <span className="mono muted">{t('process.panelLabel')}</span>
            <span className={styles.dots} aria-hidden="true">
              {steps.map((s, i) => (
                <span key={s.name} data-on={i <= active} />
              ))}
            </span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -18 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <p className={styles.panelNum}>{String(active + 1).padStart(2, '0')}</p>
              <h3 className={styles.panelTitle}>{current.name}</h3>
              <p className={styles.panelBody}>{current.body}</p>
              <ul className={styles.points}>
                {current.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mono accent-text">{current.duration}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </aside>
    </div>
  );
}
