import { forwardRef, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzëçèàò0123456789#%&/';

/**
 * Headline that resolves from scrambled glyphs, left to right, on mount.
 * Screen readers get the real text immediately; the scramble is aria-hidden.
 */
const ScrambleText = forwardRef(function ScrambleText({ text, as: Tag = 'h1', duration = 900, className, ...rest }, ref) {
  const reduced = useReducedMotion();
  const [out, setOut] = useState(reduced ? text : scramble(text, 0));

  useEffect(() => {
    if (reduced) {
      setOut(text);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setOut(scramble(text, p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, duration, reduced]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
});

function scramble(text, progress) {
  const settled = Math.floor(text.length * progress);
  let s = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (i < settled || ch === ' ' || ch === '\n' || /[.,!?—–-]/.test(ch)) s += ch;
    else s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }
  return s;
}

export default ScrambleText;
