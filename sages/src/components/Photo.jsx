import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Illustration from './Illustration.jsx';
import { photoSource } from '../data/images.js';
import styles from './Photo.module.css';

/**
 * An image slot. Shows the real photo when one is set in src/data/images.js,
 * otherwise (or if the photo fails to load) the matching brand illustration.
 * `ratio` is a CSS aspect-ratio ("4 / 3"). Pass `fill` to cover a positioned parent instead.
 * `sizes` tells the browser how wide the slot is, so it picks the right file from srcset.
 */
export default function Photo({
  name,
  ratio = '4 / 3',
  fill = false,
  round = 'm',
  className = '',
  priority = false,
  sizes = '(max-width: 900px) 100vw, 50vw',
  shade = false,
}) {
  const { t } = useTranslation();
  const source = photoSource(name);
  const alt = t(`images.${name}`);
  const [state, setState] = useState('loading');
  const cls = [
    styles.photo,
    styles[`r_${round}`] || '',
    fill ? styles.fill : '',
    source && state !== 'error' ? styles.hasImg : '',
    state === 'loaded' ? styles.loaded : '',
    shade ? styles.shade : '',
    className,
  ].join(' ');

  return (
    <figure className={cls} style={fill ? undefined : { aspectRatio: ratio }}>
      {source && state !== 'error' ? (
        <img
          src={source.src}
          srcSet={source.srcSet}
          sizes={source.srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          ref={(el) => {
            // Cached images can finish before React attaches onLoad
            if (el && el.complete && el.naturalWidth && state === 'loading') setState('loaded');
          }}
        />
      ) : (
        <Illustration name={name} title={alt} />
      )}
    </figure>
  );
}
