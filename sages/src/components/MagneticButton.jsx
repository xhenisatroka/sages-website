import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import LocalLink from './LocalLink.jsx';
import Icon from './Icons.jsx';
import { usePointerEffects } from '../hooks/usePointer.js';
import styles from './MagneticButton.module.css';

/**
 * Pill button that leans toward the pointer. Renders a LocalLink when `to` is set,
 * an <a> when `href` is set, otherwise a <button>. Static on touch and reduced motion.
 */
export default function MagneticButton({
  to,
  href,
  children,
  variant = 'primary',
  size,
  icon = 'arrow',
  strength = 0.3,
  className = '',
  cursorLabel, // eslint-disable-line no-unused-vars
  ...rest
}) {
  const active = usePointerEffects();
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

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
    <motion.span ref={ref} className={styles.wrap} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset}>
      {el}
    </motion.span>
  );
}
