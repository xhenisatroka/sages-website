import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useMediaQuery } from '../../hooks/usePointer.js';
import SectionHead from '../SectionHead.jsx';
import styles from './DailyWorkflow.module.css';

/**
 * Tourism signature: a sample day as a pinned, horizontally scrolling timeline.
 * Vertical scroll moves the day from 08:00 to 17:30; a clock hand tracks the time.
 * Small screens and reduced motion get a plain vertical list.
 */
export default function DailyWorkflow() {
  const { t } = useTranslation();
  const items = t('tourism.day.items', { returnObjects: true });
  const reduced = useReducedMotion();
  const wide = useMediaQuery('(min-width: 900px)');
  const pinned = wide && !reduced;

  return (
    <section className={styles.section} aria-labelledby="day-title">
      <div className="container">
        <SectionHead id="day-title" label={t('tourism.day.label')} title={t('tourism.day.title')} intro={t('tourism.day.intro')} />
      </div>
      {pinned ? <Pinned items={items} /> : <Stacked items={items} />}
    </section>
  );
}

function Pinned({ items }) {
  const outer = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 80));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [items.length]);

  return (
    <div ref={outer} className={styles.outer} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className={styles.sticky}>
        <div className={styles.clock} aria-hidden="true">
          <motion.span className={styles.clockFill} style={{ width: progress }} />
        </div>
        <motion.ol ref={track} className={styles.track} style={{ x }}>
          {items.map((it, i) => (
            <li key={it.time} className={styles.card}>
              <span className={styles.time}>{it.time}</span>
              <span className="mono muted">{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
              <h3 className={styles.title}>{it.title}</h3>
              <p className="muted">{it.text}</p>
            </li>
          ))}
        </motion.ol>
      </div>
    </div>
  );
}

function Stacked({ items }) {
  return (
    <ol className={`container ${styles.stack}`}>
      {items.map((it) => (
        <li key={it.time} className={styles.stackItem}>
          <span className={styles.time}>{it.time}</span>
          <div>
            <h3 className={styles.title}>{it.title}</h3>
            <p className="muted">{it.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
