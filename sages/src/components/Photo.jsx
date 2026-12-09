import { useTranslation } from 'react-i18next';
import Illustration from './Illustration.jsx';
import { photos } from '../data/images.js';
import styles from './Photo.module.css';

/**
 * An image slot. Shows the real photo when one is set in src/data/images.js,
 * otherwise the matching brand illustration. `ratio` is a CSS aspect-ratio ("4 / 3").
 * Pass `fill` to cover a positioned parent instead of using a ratio.
 */
export default function Photo({ name, ratio = '4 / 3', fill = false, round = 'm', className = '', priority = false }) {
  const { t } = useTranslation();
  const src = photos[name];
  const alt = t(`images.${name}`);
  const cls = `${styles.photo} ${styles[`r_${round}`] || ''} ${fill ? styles.fill : ''} ${className}`;

  return (
    <figure className={cls} style={fill ? undefined : { aspectRatio: ratio }}>
      {src ? (
        <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <Illustration name={name} title={alt} />
      )}
    </figure>
  );
}
