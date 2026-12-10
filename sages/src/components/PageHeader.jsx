import ScrambleText from './ScrambleText.jsx';
import SplitHeadline from './SplitHeadline.jsx';
import Photo from './Photo.jsx';
import styles from './PageHeader.module.css';

/**
 * Shared page opening: label, headline, intro (and an optional second paragraph) on the left,
 * an image (or any `side` content) on the right. `effect` picks the headline entrance: "split" or "scramble".
 * The h1 is focusable (tabIndex -1) so route changes can move focus to it.
 */
export default function PageHeader({ index, label, title, intro, more, effect = 'split', image, ratio = '4 / 3', children, aside, side }) {
  const Headline = effect === 'scramble' ? ScrambleText : SplitHeadline;
  return (
    <header className={`container ${styles.header} ${image || side ? styles.withImage : ''}`}>
      <div className={styles.body}>
        <p className={styles.label}>
          {index && <span className={styles.index}>{index}</span>}
          {label}
        </p>
        <Headline as="h1" text={title} className={styles.title} tabIndex={-1} />
        {intro && <p className={styles.intro}>{intro}</p>}
        {more && <p className={styles.more}>{more}</p>}
        {children}
        {aside && <div className={styles.aside}>{aside}</div>}
      </div>
      {image && (
        <div className={styles.media}>
          <Photo name={image} ratio={ratio} priority />
        </div>
      )}
      {!image && side && <div className={styles.media}>{side}</div>}
    </header>
  );
}
