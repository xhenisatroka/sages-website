/**
 * Custom line icons, drawn on a 24px grid with a 1.5 stroke.
 * All are decorative (aria-hidden); the text beside them carries the meaning.
 */
const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

const paths = {
  // Services
  data: (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="1" />
      <path d="M3.5 9h17M8.5 9v11M3.5 14.5h17" />
    </>
  ),
  ledger: (
    <>
      <path d="M6 3.5h11.5a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6" />
      <path d="M6 3.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2M6 3.5v17" />
      <path d="M10 8h5.5M10 11.5h5.5M10 15h3" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  stack: (
    <>
      <path d="m12 3.5 8.5 4.25L12 12 3.5 7.75 12 3.5Z" />
      <path d="m3.5 12 8.5 4.25L20.5 12M3.5 16.25 12 20.5l8.5-4.25" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M6.5 17v-5M11 17V7M15.5 17v-7.5M20 17V4" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
  link: (
    <>
      <rect x="3" y="8.5" width="8" height="7" rx="3.5" />
      <rect x="13" y="8.5" width="8" height="7" rx="3.5" />
      <path d="M8.5 12h7" />
    </>
  ),
  compassRose: (
    <>
      <path d="M12 3v18M3 12h18" />
      <path d="m12 6 2 6-2 6-2-6 2-6Z" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
      <circle cx="16.5" cy="9.5" r="2.5" />
      <path d="M16 14.6a4.5 4.5 0 0 1 4.5 4.9" />
    </>
  ),
  handshake: (
    <>
      <path d="M3 9.5 7 6l4 2.5L15 6l6 3.5" />
      <path d="m7 13 3.5 3.5a1.4 1.4 0 0 0 2 0L17 12" />
      <path d="M3 9.5V14l4 3M21 9.5V14l-4 3" />
    </>
  ),
  // UI
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  moon: <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="m8 5.5 11 6.5-11 6.5v-13Z" />,
  pin: (
    <>
      <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1" />
      <path d="m3.5 6.5 8.5 7 8.5-7" />
    </>
  ),
  phone: <path d="M5 4h4l1.5 4.5-2.25 1.5a11 11 0 0 0 5.75 5.75L15.5 13.5 20 15v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />,
  shield: (
    <>
      <path d="M12 3.5 5 6v5.5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-2.5Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5S9.7 5.9 12 3.5Z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3M7.5 13h2M11 13h2M14.5 13h2M7.5 16.5h2M11 16.5h2" />
    </>
  ),
  quote: (
    <>
      <path d="M10 7.5H6.5a1 1 0 0 0-1 1V12a1 1 0 0 0 1 1H9v.5A3.5 3.5 0 0 1 5.5 17M18.5 7.5H15a1 1 0 0 0-1 1V12a1 1 0 0 0 1 1h2.5v.5A3.5 3.5 0 0 1 14 17" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  // Social (simple monoline glyphs, not brand logos)
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M8 10.5V16M8 7.75v.01M11.5 16v-5.5M11.5 13a2.5 2.5 0 0 1 5 0v3" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7v.01" />
    </>
  ),
  facebook: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M15 8h-1.5A1.5 1.5 0 0 0 12 9.5V20.5M9.5 12.5h5" />
    </>
  ),
};

export default function Icon({ name, size = 24, className, ...rest }) {
  return (
    <svg {...base} width={size} height={size} className={className} {...rest}>
      {paths[name] || null}
    </svg>
  );
}
