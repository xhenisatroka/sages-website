/**
 * Brand illustrations used where photos will eventually go.
 * Flat, geometric scenes drawn on a 480×360 canvas, coloured only with theme tokens
 * (--ill-1…3 surfaces, --accent, --text, --paper), so they work in light and dark mode.
 * They crop like a photo (preserveAspectRatio "slice") to fit any frame.
 */
const C = {
  s1: 'var(--ill-1)',
  s2: 'var(--ill-2)',
  s3: 'var(--ill-3)',
  ink: 'var(--ill-ink)',
  paper: 'var(--ill-paper)',
  acc: 'var(--accent)',
  line: 'var(--line-strong)',
};

const Ledger = ({ x, y, w, rows = 4, gap = 9, accentRow = 2 }) => (
  <g>
    {Array.from({ length: rows }).map((_, i) => (
      <rect key={i} x={x} y={y + i * gap} width={i === accentRow ? w * 0.6 : w} height="2.4" rx="1.2" fill={i === accentRow ? C.acc : C.ink} opacity={i === accentRow ? 1 : 0.35} />
    ))}
  </g>
);

const scenes = {
  office: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      {/* window with Mount Dajti */}
      <rect x="40" y="40" width="200" height="150" rx="6" fill={C.s2} />
      <path d="M40 160 L95 105 L130 130 L170 85 L240 150 V190 H40 Z" fill={C.s3} />
      <circle cx="200" cy="80" r="16" fill={C.acc} opacity=".85" />
      <rect x="40" y="112" width="200" height="4" fill={C.s1} />
      <rect x="138" y="40" width="4" height="150" fill={C.s1} />
      {/* shelf */}
      <rect x="290" y="70" width="150" height="6" rx="3" fill={C.s3} />
      <rect x="300" y="38" width="16" height="32" rx="2" fill={C.acc} />
      <rect x="320" y="44" width="12" height="26" rx="2" fill={C.s3} />
      <rect x="336" y="34" width="14" height="36" rx="2" fill={C.paper} />
      <circle cx="420" cy="56" r="14" fill={C.s3} />
      <path d="M420 42 c-8 -14 4 -22 6 -10 M420 42 c8 -16 16 -6 6 2" stroke={C.acc} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* desk */}
      <rect x="0" y="250" width="480" height="110" fill={C.s2} />
      <rect x="0" y="246" width="480" height="8" fill={C.s3} />
      {/* laptop */}
      <rect x="150" y="148" width="170" height="104" rx="8" fill={C.ink} />
      <rect x="160" y="158" width="150" height="84" rx="3" fill={C.paper} />
      <Ledger x={172} y={172} w={126} rows={6} gap={11} accentRow={3} />
      <path d="M130 252 H340 L330 262 H140 Z" fill={C.s3} />
      {/* papers */}
      <g transform="rotate(-8 400 230)">
        <rect x="350" y="196" width="96" height="60" rx="3" fill={C.paper} />
        <Ledger x={360} y={210} w={74} rows={4} gap={10} accentRow={9} />
      </g>
      <rect x="356" y="214" width="96" height="40" rx="3" fill={C.paper} opacity=".9" />
      <Ledger x={366} y={224} w={70} rows={3} gap={9} accentRow={1} />
      {/* mug */}
      <rect x="60" y="214" width="34" height="38" rx="5" fill={C.acc} />
      <path d="M94 222 h8 a8 8 0 0 1 0 16 h-8" stroke={C.acc} strokeWidth="5" fill="none" />
      <path d="M70 206 q4 -8 0 -14 M82 206 q4 -8 0 -14" stroke={C.line} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  ),

  tirana: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      <circle cx="360" cy="90" r="36" fill={C.acc} opacity=".8" />
      <path d="M0 210 L70 150 L120 175 L190 110 L260 160 L330 125 L400 170 L480 140 V260 H0 Z" fill={C.s2} />
      {/* clock tower */}
      <rect x="96" y="120" width="26" height="150" fill={C.s3} />
      <path d="M92 120 L109 96 L126 120 Z" fill={C.ink} />
      <circle cx="109" cy="140" r="7" fill={C.paper} />
      <path d="M109 140 v-4 M109 140 h3" stroke={C.ink} strokeWidth="1.5" />
      {/* colourful blocks, Tirana style */}
      <rect x="20" y="200" width="70" height="90" fill={C.paper} />
      <rect x="130" y="170" width="60" height="120" fill={C.acc} />
      <rect x="200" y="190" width="80" height="100" fill={C.s3} />
      <rect x="290" y="160" width="56" height="130" fill={C.paper} />
      <rect x="356" y="196" width="74" height="94" fill={C.acc} opacity=".7" />
      <rect x="438" y="180" width="42" height="110" fill={C.s3} />
      <g fill={C.ink} opacity=".55">
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => <rect key={`a${r}${c}`} x={30 + c * 20} y={212 + r * 18} width="10" height="9" />),
        )}
        {[0, 1, 2, 3, 4].map((r) => [0, 1].map((c) => <rect key={`b${r}${c}`} x={142 + c * 22} y={184 + r * 20} width="12" height="10" />))}
        {[0, 1, 2, 3, 4, 5].map((r) => [0, 1].map((c) => <rect key={`c${r}${c}`} x={300 + c * 20} y={172 + r * 18} width="10" height="9" />))}
      </g>
      <rect x="0" y="290" width="480" height="70" fill={C.s2} />
      <rect x="0" y="300" width="480" height="3" fill={C.line} />
      <rect x="40" y="322" width="60" height="3" fill={C.acc} />
      <rect x="160" y="322" width="60" height="3" fill={C.line} />
      <rect x="280" y="322" width="60" height="3" fill={C.line} />
      <rect x="400" y="322" width="60" height="3" fill={C.line} />
    </>
  ),

  coast: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      <circle cx="120" cy="96" r="40" fill={C.acc} opacity=".85" />
      <path d="M260 190 L330 110 L380 150 L430 100 L480 130 V200 H260 Z" fill={C.s3} />
      <path d="M0 196 L40 170 L90 188 L140 160 L200 196 Z" fill={C.s2} />
      <rect x="0" y="196" width="480" height="110" fill={C.s2} />
      {[214, 236, 258, 280].map((y, i) => (
        <path key={y} d={`M${20 + i * 18} ${y} q20 -8 40 0 t40 0 M${220 - i * 10} ${y + 6} q20 -8 40 0 t40 0 M${380 - i * 14} ${y} q16 -6 32 0`} stroke={C.paper} strokeWidth="2" fill="none" opacity=".45" strokeLinecap="round" />
      ))}
      {/* boat */}
      <path d="M300 236 h70 l-12 14 h-46 Z" fill={C.paper} />
      <path d="M334 236 V196 L362 230 Z" fill={C.acc} />
      {/* beach */}
      <path d="M0 300 Q240 270 480 300 V360 H0 Z" fill={C.s3} />
      {[70, 170, 380].map((x, i) => (
        <g key={x}>
          <rect x={x - 1.5} y={268} width="3" height="44" fill={C.ink} />
          <path d={`M${x - 32} 272 Q${x} 236 ${x + 32} 272 Z`} fill={i === 1 ? C.acc : C.paper} />
        </g>
      ))}
    </>
  ),

  meeting: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      <rect x="60" y="70" width="360" height="220" rx="110" fill={C.s2} />
      {/* laptops */}
      <rect x="110" y="120" width="90" height="60" rx="5" fill={C.ink} />
      <rect x="118" y="127" width="74" height="44" rx="2" fill={C.paper} />
      <Ledger x={126} y={136} w={58} rows={3} gap={9} accentRow={1} />
      <rect x="280" y="180" width="90" height="60" rx="5" fill={C.ink} />
      <rect x="288" y="187" width="74" height="44" rx="2" fill={C.paper} />
      <rect x="296" y="196" width="10" height="28" fill={C.acc} />
      <rect x="312" y="206" width="10" height="18" fill={C.s3} />
      <rect x="328" y="200" width="10" height="24" fill={C.s3} />
      <rect x="344" y="192" width="10" height="32" fill={C.acc} opacity=".6" />
      {/* notebook and papers */}
      <rect x="230" y="104" width="70" height="52" rx="3" fill={C.paper} transform="rotate(6 265 130)" />
      <Ledger x={240} y={116} w={50} rows={4} gap={8} accentRow={9} />
      <rect x="140" y="200" width="80" height="54" rx="3" fill={C.paper} transform="rotate(-5 180 227)" />
      <Ledger x={150} y={212} w={58} rows={4} gap={9} accentRow={0} />
      {/* cups */}
      {[[330, 120], [100, 236], [396, 238]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="15" fill={C.acc} />
          <circle cx={x} cy={y} r="9" fill={C.ink} opacity=".7" />
        </g>
      ))}
      {/* chairs */}
      {[[240, 46], [240, 314], [36, 180], [444, 180]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="20" fill={C.s3} />
      ))}
    </>
  ),

  documents: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={110 + i * 6} y={70 - i * 6} width="210" height="250" rx="6" fill={C.paper} opacity={0.5 + i * 0.16} transform={`rotate(${-6 + i * 3} 230 200)`} />
      ))}
      <rect x="140" y="60" width="210" height="250" rx="6" fill={C.paper} />
      <rect x="164" y="84" width="90" height="10" rx="3" fill={C.ink} opacity=".7" />
      <Ledger x={164} y={116} w={160} rows={9} gap={18} accentRow={4} />
      <rect x="250" y="280" width="74" height="3" fill={C.ink} />
      {/* stamp */}
      <g transform="rotate(-14 330 230)">
        <circle cx="330" cy="230" r="38" fill="none" stroke={C.acc} strokeWidth="4" />
        <circle cx="330" cy="230" r="29" fill="none" stroke={C.acc} strokeWidth="1.5" />
        <path d="M314 231 l11 11 21 -24" stroke={C.acc} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* pen */}
      <g transform="rotate(32 400 120)">
        <rect x="384" y="40" width="14" height="150" rx="7" fill={C.ink} />
        <path d="M384 190 l7 18 7 -18 Z" fill={C.acc} />
      </g>
      {/* calculator */}
      <rect x="40" y="220" width="80" height="110" rx="8" fill={C.s3} />
      <rect x="50" y="232" width="60" height="20" rx="3" fill={C.paper} />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={52 + c * 20} y={262 + r * 20} width="14" height="14" rx="3" fill={r === 2 && c === 2 ? C.acc : C.s2} />))}
    </>
  ),

  hotel: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      {/* key rack */}
      <rect x="250" y="50" width="190" height="130" rx="6" fill={C.s2} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <g key={`${r}${c}`}>
            <circle cx={278 + c * 34} cy={76 + r * 38} r="3" fill={C.ink} />
            {(r + c) % 3 !== 1 && <path d={`M${278 + c * 34} ${79 + r * 38} v12`} stroke={(r * 5 + c) % 4 === 0 ? C.acc : C.paper} strokeWidth="5" strokeLinecap="round" />}
          </g>
        )),
      )}
      {/* sign */}
      <rect x="50" y="60" width="150" height="40" rx="4" fill={C.ink} />
      <rect x="66" y="76" width="70" height="6" rx="3" fill={C.paper} />
      <circle cx="176" cy="79" r="6" fill={C.acc} />
      {/* plant */}
      <rect x="70" y="190" width="40" height="40" rx="4" fill={C.s3} />
      <path d="M90 190 c-30 -30 -10 -60 0 -30 c10 -40 34 -20 0 30 M90 190 c20 -20 40 -10 0 0" fill={C.acc} />
      {/* desk */}
      <rect x="0" y="230" width="480" height="130" fill={C.s3} />
      <rect x="0" y="222" width="480" height="14" fill={C.s2} />
      <rect x="40" y="260" width="400" height="3" fill={C.line} />
      {/* bell and book */}
      <path d="M300 222 a26 26 0 0 1 52 0 Z" fill={C.acc} />
      <rect x="296" y="218" width="60" height="6" rx="3" fill={C.ink} />
      <circle cx="326" cy="192" r="4" fill={C.ink} />
      <rect x="150" y="204" width="100" height="20" rx="3" fill={C.paper} transform="rotate(-4 200 214)" />
      <Ledger x={160} y={210} w={78} rows={2} gap={6} accentRow={1} />
    </>
  ),

  planning: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      <rect x="50" y="40" width="300" height="230" rx="8" fill={C.paper} />
      <rect x="50" y="40" width="300" height="34" rx="8" fill={C.ink} />
      <rect x="66" y="54" width="80" height="6" rx="3" fill={C.paper} />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2, 3, 4, 5, 6].map((c) => <rect key={`${r}${c}`} x={62 + c * 40} y={86 + r * 36} width="36" height="32" rx="3" fill={C.s1} opacity=".5" />),
      )}
      <rect x="62" y="122" width="116" height="14" rx="3" fill={C.acc} />
      <rect x="182" y="158" width="156" height="14" rx="3" fill={C.s3} />
      <rect x="102" y="194" width="76" height="14" rx="3" fill={C.acc} opacity=".7" />
      <rect x="222" y="230" width="116" height="14" rx="3" fill={C.acc} />
      {/* sticky notes */}
      <rect x="370" y="60" width="70" height="70" rx="3" fill={C.acc} transform="rotate(5 405 95)" />
      <Ledger x={382} y={80} w={44} rows={3} gap={10} accentRow={9} />
      <rect x="372" y="150" width="70" height="70" rx="3" fill={C.s3} transform="rotate(-4 407 185)" />
      {/* desk edge */}
      <rect x="0" y="300" width="480" height="60" fill={C.s2} />
      <rect x="80" y="286" width="120" height="16" rx="3" fill={C.s3} />
      <rect x="300" y="276" width="18" height="26" rx="3" fill={C.acc} />
    </>
  ),

  retail: (
    <>
      <rect width="480" height="360" fill={C.s1} />
      <rect x="60" y="80" width="360" height="220" fill={C.s2} />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${60 + i * 40} 80 h40 v34 a20 20 0 0 1 -40 0 Z`} fill={i % 2 ? C.paper : C.acc} />
      ))}
      <rect x="90" y="150" width="140" height="150" fill={C.ink} opacity=".85" />
      <rect x="250" y="150" width="140" height="100" fill={C.paper} />
      {[0, 1].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={262 + c * 42} y={162 + r * 42} width="34" height="32" rx="3" fill={(r + c) % 2 ? C.s3 : C.acc} opacity=".85" />))}
      <circle cx="210" cy="230" r="5" fill={C.paper} />
      <rect x="0" y="300" width="480" height="60" fill={C.s3} />
      {/* boxes */}
      <rect x="300" y="262" width="50" height="40" fill={C.s3} stroke={C.ink} strokeOpacity=".3" />
      <rect x="350" y="270" width="40" height="32" fill={C.paper} stroke={C.ink} strokeOpacity=".3" />
      <rect x="318" y="232" width="40" height="30" fill={C.acc} opacity=".8" />
    </>
  ),

  portrait: (
    <>
      <rect width="480" height="360" fill={C.s2} />
      <circle cx="240" cy="150" r="64" fill={C.s3} />
      <path d="M110 360 C120 260 180 230 240 230 C300 230 360 260 370 360 Z" fill={C.s3} />
      <path d="M200 236 L240 290 L280 236" fill={C.acc} />
      <circle cx="380" cy="80" r="20" fill={C.acc} opacity=".5" />
    </>
  ),
};

export const ILLUSTRATIONS = Object.keys(scenes);

export default function Illustration({ name, className, title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 480 360"
      preserveAspectRatio="xMidYMid slice"
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
      style={{ display: 'block', width: '100%', height: '100%' }}
    >
      {scenes[name] || scenes.documents}
    </svg>
  );
}
