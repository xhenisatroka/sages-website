import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import AnimatedNumber from '../../components/AnimatedNumber.jsx';
import MagneticButton from '../../components/MagneticButton.jsx';
import SectionHead from '../SectionHead.jsx';
import { estimate } from '../calculator/useEstimate.js';
import { useFormatters, useLang } from '../../hooks/useLang.js';
import styles from './CalculatorTeaser.module.css';

const MONTHS = 12;
const MAX_HOURS = 400;

/**
 * One-slider estimator. The slider sets monthly admin hours; a 12-bar chart climbs
 * to show hours handed over month by month, and the totals update beside it.
 * Uses the language's default rate and the same 65% share as the full calculator.
 */
export default function CalculatorTeaser() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const { defaultRate } = useLang();
  const { number, money } = useFormatters();
  const [hours, setHours] = useState(80);
  const result = estimate({ monthlyHours: hours, hourlyRate: defaultRate, share: 0.65 });

  const monthlyFreed = hours * 0.65;
  const bars = Array.from({ length: MONTHS }, (_, i) => ((i + 1) / MONTHS) * monthlyFreed);
  const maxBar = MAX_HOURS * 0.65;

  return (
    <section className={`container ${styles.section}`} aria-labelledby="calc-title">
      <SectionHead id="calc-title" label={t('home.calc.label')} title={t('home.calc.title')} intro={t('home.calc.body')} />

      <div className={styles.card}>
        <div className={styles.control}>
          <label htmlFor="teaser-hours" className={styles.label}>
            {t('home.calc.hours')}
          </label>
          <output htmlFor="teaser-hours" className={styles.value}>
            {number(hours)}
          </output>
          <input
            id="teaser-hours"
            type="range"
            min="10"
            max={MAX_HOURS}
            step="10"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="range"
            style={{ '--fill': `${((hours - 10) / (MAX_HOURS - 10)) * 100}%` }}
          />
          <div className={styles.scale} aria-hidden="true">
            <span>10</span>
            <span>{number(MAX_HOURS)}</span>
          </div>
        </div>

        <div className={styles.chart} aria-hidden="true">
          {bars.map((v, i) => (
            <div key={i} className={styles.barCell}>
              <motion.span
                className={styles.bar}
                initial={false}
                animate={{ height: `${(v / maxBar) * 100}%` }}
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 22, delay: i * 0.02 }}
              />
            </div>
          ))}
        </div>

        <div className={styles.results}>
          <p aria-hidden="true">
            <AnimatedNumber value={result.hours} format={number} className={styles.big} />
            <span className={styles.unit}>{t('home.calc.resultHours')}</span>
          </p>
          <p aria-hidden="true">
            <AnimatedNumber value={result.money} format={money} className={styles.big} />
            <span className={styles.unit}>{t('home.calc.resultMoney')}</span>
          </p>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {number(result.hours)} {t('home.calc.resultHours')}, {money(result.money)} {t('home.calc.resultMoney')}
        </p>

        <div className={styles.cta}>
          <MagneticButton to="calculator" variant="ghost">
            {t('home.calc.cta')}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
