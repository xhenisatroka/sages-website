import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './SplitHeadline.module.css';

/**
 * Headline whose words rise out of a mask one after another.
 * A "\n" in the text forces a line break. Words are real text, so assistive tech reads it normally.
 */
export default function SplitHeadline({ text, as = 'h1', className = '', delay = 0.1, stagger = 0.06, ...rest }) {
  const reduced = useReducedMotion();
  const Tag = as;
  const lines = String(text).split('\n');
  let index = 0;

  return (
    <Tag className={`${styles.headline} ${className}`} {...rest}>
      {lines.map((line, li) => (
        <span className={styles.line} key={li}>
          {line.split(' ').map((word, wi, arr) => {
            const i = index++;
            return (
              <Fragment key={wi}>
                <span className={styles.mask}>
                  <motion.span
                    className={styles.word}
                    initial={reduced ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wi < arr.length - 1 ? ' ' : null}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
