import LocalLink from './LocalLink.jsx';
import Icon from './Icons.jsx';
import styles from './MagneticButton.module.css';

/**
 * Pill button. Renders a LocalLink when `to` is set, an <a> when `href` is set,
 * otherwise a <button>. It stays in place on hover; only its colours change.
 * (The file keeps its old name so imports across the site stay the same.)
 */
export default function MagneticButton({
  to,
  href,
  children,
  variant = 'primary',
  size,
  icon = 'arrow',
  strength, // eslint-disable-line no-unused-vars
  className = '',
  cursorLabel, // eslint-disable-line no-unused-vars
  ...rest
}) {
  const cls = `${styles.btn} ${styles[variant] || ''} ${size === 'small' ? styles.small : ''} ${!icon ? styles.noIcon : ''} ${className}`;
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && (
        <span className={styles.icon} data-dock="true">
          <Icon name={icon} size={18} />
        </span>
      )}
    </>
  );
  // The ledger-dot cursor docks into the arrow of any [data-btn]
  const cursorProps = { 'data-btn': 'true' };

  let el;
  if (to !== undefined) el = <LocalLink to={to} className={cls} {...cursorProps} {...rest}>{content}</LocalLink>;
  else if (href) el = <a href={href} className={cls} {...cursorProps} {...rest}>{content}</a>;
  else el = <button type="button" className={cls} {...cursorProps} {...rest}>{content}</button>;

  return (
    <span className={styles.wrap}>{el}</span>
  );
}
