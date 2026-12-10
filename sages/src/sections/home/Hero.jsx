import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import SplitHeadline from '../../components/SplitHeadline.jsx';
import MagneticButton from '../../components/MagneticButton.jsx';
import Photo from '../../components/Photo.jsx';
import Icon from '../../components/Icons.jsx';
import styles from './Hero.module.css';

/**
 * Home hero: text on the left, a large image on the right with a "Today's ledger" card.
 * Signature moments: the ledger rows arrive askew and settle; the image drifts on scroll;
 * small chips float around the picture.
 */
const MESS = [
  [-6, -30, 14],
  [5, 24, -10],
  [-3, -18, 8],
];

const CHIP_POS = [
  { top: '6%', right: '-3%' },
  { top: '30%', left: '-4%' },
  { bottom: '-4%', right: '8%' },
];

export default function Hero() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const mediaRef = useRef(null);
  const bullets = t('home.hero.bullets', { returnObjects: true });
  const rows = t('home.hero.ledger.rows', { returnObjects: true });
  const chips = t('home.hero.chips', { returnObjects: true });

  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const fade = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className={`container ${styles.hero}`} aria-labelledby="home-title">
      <div className={styles.copy}>
        <motion.p className={styles.label} {...fade(0.05)}>
          {t('home.hero.label')}
        </motion.p>
        <SplitHeadline id="home-title" as="h1" text={t('home.hero.headline')} className={styles.title} delay={0.1} stagger={0.05} tabIndex={-1} />
        <motion.p className={styles.sub} {...fade(0.45)}>
          {t('home.hero.sub')}
        </motion.p>
        <motion.ul className={styles.bullets} {...fade(0.55)}>
          {bullets.map((b) => (
            <li key={b}>
              <Icon name="check" size={20} />
              <span>{b}</span>
            </li>
          ))}
        </motion.ul>
        <motion.div className={`${styles.ctas} btn-row`} {...fade(0.65)}>
          <MagneticButton to="contact" variant="primary">
            {t('home.hero.primary')}
          </MagneticButton>
          <MagneticButton to="services" variant="ghost" icon={null}>
            {t('home.hero.secondary')}
          </MagneticButton>
        </motion.div>
      </div>

      <div className={styles.media} ref={mediaRef}>
        <span className={styles.glow} aria-hidden="true" />
        <motion.div
          className={styles.frame}
          initial={reduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className={styles.parallax} style={reduced ? undefined : { y: imgY }}>
            <Photo name="office" ratio="1 / 1" priority shade />
          </motion.div>
        </motion.div>

        {chips.map((c, i) => (
          <motion.span
            key={c}
            className={styles.chip}
            style={CHIP_POS[i]}
            initial={reduced ? false : { opacity: 0, scale: 0.8 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 1.1 + i * 0.2 },
              scale: { duration: 0.6, delay: 1.1 + i * 0.2, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 5 + i, delay: 1.6 + i * 0.2, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            {c}
          </motion.span>
        ))}

        <aside className={styles.ledger} aria-label={t('home.hero.ledger.title')}>
          <p className={styles.ledgerHead}>
            <span>{t('home.hero.ledger.title')}</span>
            <span>{t('home.hero.ledger.sample')}</span>
          </p>
          <ul>
            {rows.map((r, i) => (
              <motion.li
                key={r.label}
                initial={reduced ? false : { rotate: MESS[i][0], x: MESS[i][1], y: MESS[i][2], opacity: 0 }}
                animate={{ rotate: 0, x: 0, y: 0, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.7 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>{r.label}</span>
                <span className={i === rows.length - 1 ? styles.ok : undefined}>{r.value}</span>
              </motion.li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
