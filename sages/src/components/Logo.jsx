/**
 * SAGES logo, "Ledger S": an S drawn from three ledger rows joined by two curves.
 * The teal middle row is the moment the paperwork lines up.
 * Colours follow the theme (currentColor + --accent).
 */
export function LogoMark({ size = 28, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true" focusable="false" className={className}>
      <path d="M29 7H13a5.5 5.5 0 0 0 0 11h10a5.5 5.5 0 0 1 0 11H7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M13 18h10" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ className, size = 28 }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5em' }}>
      <LogoMark size={size} />
      <span style={{ fontFamily: 'var(--font-display)', fontSize: `${size * 0.93}px`, lineHeight: 1, letterSpacing: '0.01em' }}>Sages</span>
    </span>
  );
}
