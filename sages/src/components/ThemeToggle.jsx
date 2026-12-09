import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme.jsx';
import Icon from './Icons.jsx';
import styles from './ThemeToggle.module.css';

/** Light/dark toggle. The reveal animation lives in useTheme (circular clip-path from this button). */
export default function ThemeToggle({ className = '' }) {
  const { t } = useTranslation();
  const { theme, toggle } = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      className={`${styles.toggle} ${className}`}
      onClick={toggle}
      aria-label={next === 'light' ? t('nav.themeToLight') : t('nav.themeToDark')}
    >
      <span className={styles.icons} data-theme-icon={theme}>
        <Icon name="sun" size={18} className={styles.sun} />
        <Icon name="moon" size={18} className={styles.moon} />
      </span>
    </button>
  );
}
