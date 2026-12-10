/**
 * SAGES logo: the "ledger S" (three ledger rows joined by two curves) set inside a teal tile.
 * The cream middle row is the moment the paperwork lines up.
 */
export function LogoMark({ size = 28, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true" focusable="false" className={className}>
      <rect width="36" height="36" rx="10" fill="var(--accent)" />
      <g transform="translate(18 18) scale(0.66) translate(-18 -18)">
        <path d="M29 7H13a5.5 5.5 0 0 0 0 11h10a5.5 5.5 0 0 1 0 11H7" fill="none" stroke="#0c1322" strokeWidth="4.4" strokeLinecap="round" />
        <path d="M13 18h10" stroke="#f3ede2" strokeWidth="4.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function Logo({ className, size = 30 }) {
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6em' }}>
      <LogoMark size={size} />
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: `${Math.round(size * 0.8)}px`,
          fontWeight: 500,
          lineHeight: 1,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          // The font leaves room for descenders below the capitals; this nudge centres the capitals on the tile
          transform: 'translateY(0.1em)',
        }}
      >
        Sages
      </span>
    </span>
  );
}
