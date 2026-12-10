import { useTranslation } from 'react-i18next';
import Seo from '../components/Seo.jsx';
import PageHeader from '../components/PageHeader.jsx';
import AnimatedNumber from '../components/AnimatedNumber.jsx';
import SectionHead from '../sections/SectionHead.jsx';
import Icon from '../components/Icons.jsx';
import Photo from '../components/Photo.jsx';
import { motion, useReducedMotion } from 'framer-motion';
import CtaInline from '../sections/CtaInline.jsx';
import { useLang } from '../hooks/useLang.js';
import styles from './About.module.css';

/** /about: the name, how the paperwork changes, before/after, the team, five promises and counters. */
const STORY_IMAGES = ['documents', 'accounting', 'planning'];
const STORY_ICONS = ['stack', 'check', 'calendar'];
const ROLE_ICONS = ['ledger', 'stack', 'compass', 'gear'];
const VALUE_ICONS = ['check', 'shield', 'gear', 'globe', 'calendar'];
const EASE = [0.22, 1, 0.36, 1];

export default function About() {
  const { t } = useTranslation();
  const { locale } = useLang();
  const reduced = useReducedMotion();
  const story = t('about.story.steps', { returnObjects: true });
  const chips = t('about.story.chips', { returnObjects: true });
  const before = t('about.compare.beforeItems', { returnObjects: true });
  const after = t('about.compare.afterItems', { returnObjects: true });
  const roles = t('about.team.roles', { returnObjects: true });
  const rise = (i) => ({
    initial: reduced ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
  });
  const body = t('about.wise.body', { returnObjects: true });
  const traits = t('about.wise.traits', { returnObjects: true });
  const values = t('about.values.items', { returnObjects: true });
  const numbers = t('about.numbers.items', { returnObjects: true });

  return (
    <>
      <Seo title={t('about.meta.title')} description={t('about.meta.description')} />
      <PageHeader label={t('about.hero.label')} title={t('about.hero.title')} intro={t('about.hero.intro')} more={t('about.hero.more')} image="team" effect="split" />

      {/* The name, set as a dictionary entry beside what it means for the team */}
      <section className={`container ${styles.wise}`} aria-labelledby="wise-title">
        <div className={styles.entry} aria-hidden="true">
          <p className={styles.word}>{t('about.wise.word')}</p>
          <p className={styles.phon}>
            <span className="mono">{t('about.wise.phonetic')}</span>
            <em>{t('about.wise.pos')}</em>
          </p>
          <p className={styles.meaning}>{t('about.wise.meaning')}</p>
          <ul className={styles.traits}>
            {traits.map((tr) => (
              <li key={tr}>
                <Icon name="check" size={14} />
                {tr}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.wiseText}>
          <SectionHead id="wise-title" label={t('about.wise.label')} title={t('about.wise.title')} className={styles.wiseHead} />
          <ol className={styles.wiseBody}>
            {body.map((p) => (
              <li key={p.slice(0, 20)}>{p}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* How the paperwork changes: three photo cards joined by arrows */}
      <section className={`container ${styles.story}`} aria-labelledby="story-title">
        <SectionHead id="story-title" label={t('about.story.label')} title={t('about.story.title')} />
        <ol className={styles.storyList}>
          {story.map((st, i) => (
            <motion.li key={st.title} className={styles.storyCard} {...rise(i)}>
              <div className={styles.storyMedia}>
                <Photo name={STORY_IMAGES[i]} fill round="none" shade sizes="(max-width: 860px) 100vw, 33vw" />
                <span className={styles.storyChip} data-step={i}>
                  <Icon name={STORY_ICONS[i]} size={14} />
                  {chips[i]}
                </span>
              </div>
              <div className={styles.storyBody}>
                <span className={styles.storyNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={styles.storyTitle}>{st.title}</h3>
                <p className={styles.storyText}>{st.text}</p>
              </div>
              {i < story.length - 1 && (
                <span className={styles.storyArrow} aria-hidden="true">
                  <Icon name="arrow" size={18} />
                </span>
              )}
            </motion.li>
          ))}
        </ol>
      </section>

      {/* Before and after */}
      <section className={styles.compareBand} aria-labelledby="compare-title">
        <div className="container">
          <SectionHead id="compare-title" label={t('about.compare.label')} title={t('about.compare.title')} />
          <div className={styles.compare}>
            <motion.div className={styles.before} {...rise(0)}>
              <h3 className={styles.compareHead}>{t('about.compare.before')}</h3>
              <ul>
                {before.map((b) => (
                  <li key={b}>
                    <span className={styles.cross} aria-hidden="true">
                      <Icon name="close" size={14} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
            <span className={styles.compareArrow} aria-hidden="true">
              <Icon name="arrow" size={22} />
            </span>
            <motion.div className={styles.after} {...rise(1)}>
              <h3 className={styles.compareHead}>{t('about.compare.after')}</h3>
              <ul>
                {after.map((a) => (
                  <li key={a}>
                    <span className={styles.tick} aria-hidden="true">
                      <Icon name="check" size={14} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The team: four kinds of expertise beside a photo */}
      <section className={`container ${styles.team}`} aria-labelledby="team-title">
        <div className={styles.teamMedia}>
          <Photo name="meeting" fill sizes="(max-width: 900px) 100vw, 40vw" />
        </div>
        <div className={styles.teamText}>
          <SectionHead id="team-title" label={t('about.team.label')} title={t('about.team.title')} />
          <p className={styles.teamIntro}>{t('about.team.intro')}</p>
          <ul className={styles.roles}>
            {roles.map((r, i) => (
              <motion.li key={r.title} className={styles.role} {...rise(i)}>
                <span className={styles.roleIcon}>
                  <Icon name={ROLE_ICONS[i]} size={20} />
                </span>
                <h3 className={styles.roleTitle}>{r.title}</h3>
                <p className={styles.roleText}>{r.text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Five promises as icon cards */}
      <section className={`container ${styles.values}`} aria-labelledby="values-title">
        <SectionHead id="values-title" label={t('about.values.label')} title={t('about.values.title')} />
        <ul className={styles.valueList}>
          {values.map((v, i) => (
            <motion.li key={v.title} className={styles.value} {...rise(i)}>
              <span className={styles.valueNum}>{String(i + 1).padStart(2, '0')}</span>
              <Icon name={VALUE_ICONS[i]} size={24} className={styles.valueIcon} />
              <h3 className={styles.valueTitle}>{v.title}</h3>
              <p className={styles.valueText}>{v.text}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      <CtaInline variant="about" image="partnership" flip />

      <section className={`container ${styles.numbers}`} aria-labelledby="numbers-title">
        <SectionHead id="numbers-title" label={t('about.numbers.label')} title={t('about.numbers.title')} />
        <p className={styles.note}>
          <span className="placeholder">{t('common.placeholder')}</span> {t('about.numbers.note')}
        </p>
        <dl className={styles.counters}>
          {numbers.map((n) => (
            <div key={n.label} className={styles.counter}>
              <dt className="muted">{n.label}</dt>
              <dd>
                <AnimatedNumber
                  mode="view"
                  duration={1.8}
                  value={n.value}
                  format={(v) =>
                    `${new Intl.NumberFormat(locale, {
                      minimumFractionDigits: n.decimals || 0,
                      maximumFractionDigits: n.decimals || 0,
                    }).format(v)}${n.suffix}`
                  }
                />
              </dd>
            </div>
          ))}
        </dl>
      </section>

    </>
  );
}
