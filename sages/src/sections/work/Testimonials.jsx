import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from '../../components/Icons.jsx';
import Photo from '../../components/Photo.jsx';
import SectionHead from '../SectionHead.jsx';
import styles from './Testimonials.module.css';

const AUTO_MS = 7000;
const EASE = [0.22, 1, 0.36, 1];
// A photo of each client's kind of business (not of the person), in the order of the quotes
const IMAGES = ['retail', 'boat', 'tirana'];

const initials = (name) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/**
 * Testimonials: a split card (business photo with the client's result on top, quote on the right)
 * and a row of tabs to jump between clients. Arrows, keyboard and swipe also work.
 * Auto-advance pauses on hover, focus, with the pause button, and never runs under reduced motion.
 * Quotes are PLACEHOLDERS until clients approve real ones.
 */
export default function Testimonials() {
  const { t } = useTranslation();
  const items = t('work.testimonials.items', { returnObjects: true });
  const reduced = useReducedMotion();
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);

  const go = useCallback((step) => setState(([i]) => [(i + step + items.length) % items.length, step]), [items.length]);
  const jump = (i) => setState(([cur]) => [i, i >= cur ? 1 : -1]);

  useEffect(() => {
    if (reduced || paused || hold) return undefined;
    const id = setTimeout(() => go(1), AUTO_MS);
    return () => clearTimeout(id);
  }, [index, reduced, paused, hold, go]);

  const item = items[index];
  const running = !reduced && !paused && !hold;

  return (
    <section className={`container ${styles.section}`} aria-labelledby="quotes-title" aria-roledescription="carousel">
      <SectionHead
        id="quotes-title"
        label={t('work.testimonials.label')}
        title={t('work.testimonials.title')}
        link={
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
        }
      />

      <div
        className={styles.card}
        data-cursor="card"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1);
          if (e.key === 'ArrowLeft') go(-1);
        }}
      >
        <div className={styles.media}>
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className={styles.mediaInner}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <Photo name={IMAGES[index % IMAGES.length]} fill round="none" shade sizes="(max-width: 900px) 100vw, 45vw" />
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              className={styles.result}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: EASE }}
            >
              <span className={styles.resultValue}>{item.result}</span>
              <span className={styles.resultLabel}>{item.resultLabel}</span>
            </motion.div>
          </AnimatePresence>
          <span className={`placeholder ${styles.badge}`}>{t('common.placeholder')}</span>
        </div>

        <div className={styles.body}>
          <Icon name="quote" size={40} className={styles.mark} />
          <div className={styles.viewport}>
            <AnimatePresence initial={false} custom={dir} mode="wait">
              <motion.figure
                key={index}
                className={styles.slide}
                aria-roledescription="slide"
                aria-label={t('work.testimonials.position', { current: index + 1, total: items.length })}
                initial={reduced ? { opacity: 0 } : { x: dir > 0 ? 40 : -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { x: dir > 0 ? -40 : 40, opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                drag={reduced ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70 || info.velocity.x < -400) go(1);
                  else if (info.offset.x > 70 || info.velocity.x > 400) go(-1);
                }}
              >
                <blockquote className={styles.quote}>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className={styles.who}>
                  <span className={styles.avatar} aria-hidden="true">
                    {initials(item.name)}
                  </span>
                  <span>
                    <span className={styles.name}>{item.name}</span>
                    <span className={styles.role}>{item.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <ul className={styles.tabs} aria-label={t('work.testimonials.label')}>
            {items.map((it, i) => (
              <li key={it.role}>
                <button type="button" className={styles.tab} aria-current={i === index ? 'true' : undefined} onClick={() => jump(i)}>
                  <span className={styles.tabThumb} aria-hidden="true">
                    <Photo name={IMAGES[i % IMAGES.length]} fill round="none" sizes="48px" />
                  </span>
                  <span className={styles.tabText}>{it.role}</span>
                  <span className={styles.tabBar} aria-hidden="true">
                    {i === index && (
                      <motion.span
                        key={`${index}-${running}`}
                        className={styles.tabFill}
                        initial={{ scaleX: running ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: running ? AUTO_MS / 1000 : 0, ease: 'linear' }}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
