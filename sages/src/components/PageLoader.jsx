import styles from './PageLoader.module.css';

/** Quiet loading state: three ledger lines settling into place. */
export default function PageLoader({ full = false }) {
  return (
    <div className={full ? `${styles.loader} ${styles.full}` : styles.loader} role="status" aria-label="Loading">
      <span />
      <span />
      <span />
    </div>
  );
}
