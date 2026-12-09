import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import styles from './ChaosToClarity.module.css';

// Scattered starting points, as % of the card's own size: [x, y, rotate]
const SCATTER = [
  [8, 60, -16],
  [52, 180, 11],
  [-4, 340, 7],
  [46, 470, -22],
  [14, 640, 18],
  [58, 760, -9],
  [-6, 900, -4],
  [40, 1040, 24],
];
const AMOUNTS = ['1,240.00', '3,900.00', '27.40', '—', '615.00', '8,210.55', '4,480.00', '—'];

/**
 * About signature, "From chaos to clarity": a messy inbox of paper slips that snap into
 * an ordered ledger, while a month calendar fills in with deadlines, all driven by scroll.
 * Reduced motion shows the finished, ordered state with the three captions as a list.
 */
export default function ChaosToClarity() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const steps = t('about.story.steps', { returnObjects: true });
  const cards = t('about.story.cards', { returnObjects: true });
  const head = t('about.story.ledgerHead', { returnObjects: true });

  const outer = useRef(null);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const done = useMotionValue(1);
  const p = reduced ? done : scrollYProgress;
  const [step, setStep] = useState(reduced ? 2 : 0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!reduced) setStep(v < 0.3 ? 0 : v < 0.62 ? 1 : 2);
  });

  const headOpacity = useTransform(p, [0.45, 0.65], [0, 1]);
  const calOpacity = useTransform(p, [0.6, 0.8], [0, 1]);
  const calY = useTransform(p, [0.6, 0.8], [30, 0]);

  return (
    <section ref={outer} className={reduced ? styles.static : styles.outer} aria-labelledby="story-title">
      <div className={styles.sticky}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.captions}>
            <h2 id="story-title" className="mono muted">
              {t('about.story.label')}
            </h2>
            <ol className={styles.capList}>
              {steps.map((s, i) => (
                <li key={s.title} data-active={i === step} aria-current={i === step ? 'step' : undefined}>
                  <span className="mono accent-text">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={styles.capTitle}>{s.title}</h3>
                  <p className={styles.capText}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.stage} aria-hidden="true">
            <motion.div className={styles.head} style={{ opacity: headOpacity }}>
              {head.map((h) => (
                <span key={h} className="mono">
                  {h}
                </span>
              ))}
            </motion.div>
            {cards.map((label, i) => (
              <Slip key={label} i={i} p={p} label={label} amount={AMOUNTS[i]} status={t('about.story.status')} />
            ))}
            <motion.div className={styles.calendar} style={{ opacity: calOpacity, y: calY }}>
              <p className="mono muted">{t('about.story.calendar')}</p>
              <div className={styles.cal}>
                {Array.from({ length: 35 }).map((_, d) => (
                  <span key={d} data-mark={[4, 11, 15, 22, 27, 30].includes(d) ? (d % 2 ? 'a' : 'b') : undefined} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Slip({ i, p, label, amount, status }) {
  const [sx, sy, sr] = SCATTER[i];
  // Each slip settles slightly after the previous one
  const start = 0.12 + i * 0.045;
  const end = start + 0.3;
  const x = useTransform(p, [start, end], [`${sx}%`, '0%']);
  const y = useTransform(p, [start, end], [`${sy}%`, `${(i + 1) * 118}%`]);
  const rotate = useTransform(p, [start, end], [sr, 0]);
  const statusOpacity = useTransform(p, [end - 0.05, end + 0.05], [0, 1]);
  const radius = useTransform(p, [start, end], [6, 0]);

  return (
    <motion.div className={styles.slip} style={{ x, y, rotate, borderRadius: radius }}>
      <span className={styles.slipLabel}>{label}</span>
      <motion.span className={`mono ${styles.slipStatus}`} style={{ opacity: statusOpacity }}>
        {status}
      </motion.span>
      <span className={`mono ${styles.slipAmt}`}>{amount}</span>
    </motion.div>
  );
}
