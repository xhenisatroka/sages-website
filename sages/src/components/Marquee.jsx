import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import Icon from './Icons.jsx';
import styles from './Marquee.module.css';

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * Service keyword marquee. Drifts slowly, speeds up with scroll velocity,
 * and reverses direction when the visitor scrolls back up.
 * Pausable (WCAG 2.2.2); static under reduced motion.
 */
export default function Marquee({ speed = 2.2, className = '' }) {
  const { t } = useTranslation();
  const words = t('marquee.words', { returnObjects: true });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const hover = useRef(false);

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const direction = useRef(-1);
  const x = useTransform(baseX, (v) => `${wrap(-50, -25, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced || paused || hover.current) return;
    const f = factor.get();
    if (f < 0) direction.current = 1;
    else if (f > 0) direction.current = -1;
    let move = direction.current * speed * (delta / 1000);
    move += direction.current * Math.abs(move) * Math.abs(f);
    baseX.set(baseX.get() + move);
  });

  const Row = ({ hidden }) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className={styles.item}>
          <span>{w}</span>
          <svg className={styles.sep} viewBox="0 0 10 10" aria-hidden="true">
            <path d="M5 0 10 5 5 10 0 5Z" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <section className={`${styles.marquee} ${className}`} aria-label={t('marquee.label')}>
      <div
        className={styles.viewport}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
      >
        {reduced ? (
          <div className={styles.static}>
            <Row />
          </div>
        ) : (
          <motion.div className={styles.track} style={{ x }}>
            <Row />
            <Row hidden />
            <Row hidden />
            <Row hidden />
          </motion.div>
        )}
      </div>
      {!reduced && (
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
        >
          <Icon name={paused ? 'play' : 'pause'} size={14} />
          <span className="visually-hidden">{paused ? t('marquee.play') : t('marquee.pause')}</span>
        </button>
      )}
    </section>
  );
}
