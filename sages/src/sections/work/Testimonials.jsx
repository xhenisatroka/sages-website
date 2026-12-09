import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from '../../components/Icons.jsx';
import SectionHead from '../SectionHead.jsx';
import styles from './Testimonials.module.css';

const AUTO_MS = 6500;

/**
 * Testimonials carousel: drag or swipe, arrow buttons, keyboard arrows, and auto-advance
 * that pauses on hover, focus, or with the pause button. No auto-advance with reduced motion.
 * Quotes are PLACEHOLDERS (3 per language) until clients approve real ones.
 */
export default function Testimonials() {
  const { t } = useTranslation();
  const items = t('work.testimonials.items', { returnObjects: true });
  const reduced = useReducedMotion();
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);

  const go = useCallback(
    (step) => setState(([i]) => [(i + step + items.length) % items.length, step]),
    [items.length],
  );

  useEffect(() => {
    if (reduced || paused || hold) return undefined;
    const id = setTimeout(() => go(1), AUTO_MS);
    return () => clearTimeout(id);
  }, [index, reduced, paused, hold, go]);

  const item = items[index];

  return (
    <section className={`container ${styles.section}`} aria-labelledby="quotes-title" aria-roledescription="carousel">
      <SectionHead id="quotes-title" label={t('work.testimonials.label')} title={t('work.testimonials.title')} />
      <div
        className={styles.frame}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        <span className={`placeholder ${styles.badge}`}>{t('common.placeholder')}</span>
        <div className={styles.viewport} data-cursor="card">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.figure
              key={index}
              className={styles.slide}
              custom={dir}
              aria-roledescription="slide"
              aria-label={t('work.testimonials.position', { current: index + 1, total: items.length })}
              initial={reduced ? { opacity: 0 } : { x: dir > 0 ? '30%' : '-30%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduced ? { opacity: 0 } : { x: dir > 0 ? '-30%' : '30%', opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              drag={reduced ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80 || info.velocity.x < -400) go(1);
                else if (info.offset.x > 80 || info.velocity.x > 400) go(-1);
              }}
            >
              <blockquote className={styles.quote}>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className={styles.who}>
                <span>{item.name}</span>
                <span className="muted">{item.role}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className={styles.controls}>
          <p className="mono muted" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
          <div className={styles.progress} aria-hidden="true">
            {items.map((_, i) => (
              <span key={i} data-on={i === index} />
            ))}
          </div>
          <div className={styles.buttons}>
            {!reduced && (
              <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
                <Icon name={paused ? 'play' : 'pause'} size={16} />
                <span className="visually-hidden">{paused ? t('work.testimonials.play') : t('work.testimonials.pause')}</span>
              </button>
            )}
            <button type="button" onClick={() => go(-1)}>
              <Icon name="arrowLeft" size={18} />
              <span className="visually-hidden">{t('work.testimonials.prev')}</span>
            </button>
            <button type="button" onClick={() => go(1)}>
              <Icon name="arrow" size={18} />
              <span className="visually-hidden">{t('work.testimonials.next')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
