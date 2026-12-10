import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import AnimatedNumber from '../components/AnimatedNumber.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import CtaInline from '../sections/CtaInline.jsx';
import { estimate } from '../sections/calculator/useEstimate.js';
import { useFormatters, useLang } from '../hooks/useLang.js';
import styles from './Calculator.module.css';

/**
 * /calculator: signature idea is the 52-week strip that fills with the weeks you get back.
 * Maths lives in sections/calculator/useEstimate.js and is explained on the page.
 */
export default function Calculator() {
  const { t } = useTranslation();
  const lang = useLang();
  const { number, money, currency } = useFormatters();

  const [hours, setHours] = useState(120);
  const [rate, setRate] = useState(lang.defaultRate);
  const [share, setShare] = useState(65);
  // Reset the rate to the language default when the currency changes (EUR ↔ ALL)
  const [rateCurrency, setRateCurrency] = useState(currency);
  if (rateCurrency !== currency) {
    setRateCurrency(currency);
    setRate(lang.defaultRate);
  }

  const r = estimate({ monthlyHours: hours, hourlyRate: rate, share: share / 100 });
  const weeksRounded = Math.min(52, Math.round(r.weeks));
  const assumptions = t('calculator.assumptions.items', { returnObjects: true });
  const oneDecimal = (n) => number(n, { maximumFractionDigits: 1 });

  return (
    <>
      <Seo title={t('calculator.meta.title')} description={t('calculator.meta.description')} />
      <PageHeader label={t('calculator.hero.label')} title={t('calculator.hero.title')} intro={t('calculator.hero.intro')} more={t('calculator.hero.more')} image="planning" effect="scramble" />

      <section className={`container ${styles.layout}`} aria-label={t('calculator.results.title')}>
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend className="mono muted">{t('calculator.form.legend')}</legend>
            <Field
              id="calc-hours"
              label={t('calculator.form.hours')}
              help={t('calculator.form.hoursHelp')}
              value={hours}
              setValue={setHours}
              min={10}
              max={800}
              step={5}
              display={number(hours)}
            />
            <Field
              id="calc-rate"
              label={`${t('calculator.form.rate')} (${currency})`}
              help={t('calculator.form.rateHelp')}
              value={rate}
              setValue={setRate}
              min={lang.rateStep}
              max={lang.rateMax}
              step={lang.rateStep}
              display={money(rate)}
            />
            <Field
              id="calc-share"
              label={t('calculator.form.share')}
              help={t('calculator.form.shareHelp')}
              value={share}
              setValue={setShare}
              min={10}
              max={100}
              step={5}
              display={`${share}%`}
              noNumber
            />
          </fieldset>
        </form>

        <div className={styles.results}>
          <h2 className="mono muted">{t('calculator.results.title')}</h2>
          <p className="visually-hidden" aria-live="polite">
            {t('calculator.results.live', { hours: number(r.hours), money: money(r.money), weeks: oneDecimal(r.weeks) })}
          </p>
          <dl className={styles.outputs} aria-hidden="true">
            <div className={styles.out}>
              <dd>
                <AnimatedNumber value={r.hours} format={number} />
              </dd>
              <dt>{t('calculator.results.hours')}</dt>
            </div>
            <div className={`${styles.out} ${styles.money}`}>
              <dd>
                <AnimatedNumber value={r.money} format={money} />
              </dd>
              <dt>{t('calculator.results.money')}</dt>
            </div>
            <div className={styles.out}>
              <dd>
                <AnimatedNumber value={r.weeks} format={oneDecimal} />
              </dd>
              <dt>{t('calculator.results.weeks')}</dt>
            </div>
          </dl>

          {/* The year as 52 weeks; teal cells are the weeks returned */}
          <div className={styles.year} aria-hidden="true">
            {Array.from({ length: 52 }).map((_, i) => (
              <span key={i} className={styles.week} data-on={i < weeksRounded} style={{ transitionDelay: `${i * 8}ms` }} />
            ))}
          </div>
          <p className="mono muted">{t('calculator.note')}</p>
        </div>
      </section>

      <CtaInline variant="calculator" image="accounting" secondary={false} />

      <section className={`container ${styles.assumptions}`} aria-labelledby="assumptions-title">
        <h2 id="assumptions-title" className={styles.aTitle}>
          {t('calculator.assumptions.title')}
        </h2>
        <ol className={styles.aList}>
          {assumptions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ol>
        <MagneticButton to="contact" variant="primary">
          {t('calculator.cta')}
        </MagneticButton>
      </section>
    </>
  );
}

function Field({ id, label, help, value, setValue, min, max, step, display, noNumber }) {
  const clamp = (v) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));
  return (
    <div className={styles.field}>
      <div className={styles.fieldTop}>
        <label htmlFor={id}>{label}</label>
        <span className={styles.display} aria-hidden="true">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-describedby={`${id}-help`}
        aria-valuetext={display}
        onChange={(e) => setValue(Number(e.target.value))}
        style={{ '--fill': `${((value - min) / (max - min)) * 100}%` }}
      />
      <div className={styles.fieldBottom}>
        <p id={`${id}-help`} className={styles.help}>
          {help}
        </p>
        {!noNumber && (
          <input
            type="number"
            inputMode="numeric"
            className={styles.number}
            min={min}
            max={max}
            step={step}
            value={value}
            aria-label={label}
            onChange={(e) => setValue(clamp(Number(e.target.value)))}
          />
        )}
      </div>
    </div>
  );
}
