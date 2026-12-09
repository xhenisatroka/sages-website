import styles from './SectionHead.module.css';

/** Section heading: small accent label, serif title, optional intro and a link on the right. */
export default function SectionHead({ id, index, label, title, intro, link, as: Tag = 'h2', className = '' }) {
  return (
    <div className={`${styles.head} ${className}`}>
      <div className={styles.text}>
        {(label || index) && (
          <p className={styles.label}>
            {index && <span className={styles.index}>{index}</span>}
            {label}
          </p>
        )}
        <Tag id={id} className={styles.title}>
          {title}
        </Tag>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      {link && <div className={styles.link}>{link}</div>}
    </div>
  );
}
