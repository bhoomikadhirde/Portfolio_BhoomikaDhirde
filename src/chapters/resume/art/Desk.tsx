/*
 * Props for the Royal Scroll, drawn in code for this project: a brass candlestick, a stack of
 * leather books, a brass ink pot with a feather quill, the golden quill keepsake, a red wax seal
 * stamped "BD" and the wooden scroll rollers. All decorative (aria-hidden).
 */

export function Candle() {
  return (
    <svg className="prop prop--candle" viewBox="0 0 120 260" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="candle-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="candle-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a6424" />
          <stop offset="0.45" stopColor="#e3c27a" />
          <stop offset="1" stopColor="#7a561c" />
        </linearGradient>
        <linearGradient id="candle-wax" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9dcc0" />
          <stop offset="0.5" stopColor="#fff8e6" />
          <stop offset="1" stopColor="#d9c8a4" />
        </linearGradient>
      </defs>
      <circle className="desk-candle__glow" cx="60" cy="44" r="56" fill="url(#candle-glow)" />
      <g className="desk-candle__flame">
        <path d="M60 20 C52 34 52 46 60 52 C68 46 68 34 60 20 Z" fill="#ffcf6b" />
        <path d="M60 32 C56 40 56 46 60 50 C64 46 64 40 60 32 Z" fill="#fff5d0" />
      </g>
      <path d="M60 50 V58" stroke="#3b2416" strokeWidth="2" />
      <path d="M44 58 H76 V170 H44 Z" fill="url(#candle-wax)" />
      <path d="M44 58 Q50 70 52 86 Q54 76 56 62" fill="#fffaf0" opacity="0.8" />
      <rect x="34" y="168" width="52" height="10" rx="4" fill="url(#candle-brass)" />
      <path d="M50 178 H70 L74 226 H46 Z" fill="url(#candle-brass)" />
      <ellipse cx="60" cy="236" rx="48" ry="12" fill="url(#candle-brass)" />
      <ellipse cx="60" cy="232" rx="40" ry="8" fill="#f1d796" opacity="0.5" />
      <path d="M100 222 Q118 214 108 202" fill="none" stroke="url(#candle-brass)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

const BOOKS = [
  { w: 168, h: 30, c: '#5b1a22', band: '#c9a24b', x: 0, tilt: -2 },
  { w: 150, h: 26, c: '#2f4a3a', band: '#c9a24b', x: 10, tilt: 3 },
  { w: 160, h: 32, c: '#3b2a4a', band: '#d8b866', x: 2, tilt: -1 },
  { w: 140, h: 24, c: '#7a4a24', band: '#e6c98a', x: 14, tilt: 2 },
] as const;

/** Each book sits on the one below it. */
const STACK = BOOKS.reduce<{ readonly book: (typeof BOOKS)[number]; readonly y: number }[]>((acc, book) => {
  const below = acc.at(-1)?.y ?? 150;
  return [...acc, { book, y: below - book.h - 2 }];
}, []);

export function Books() {
  return (
    <svg className="prop prop--books" viewBox="0 0 190 170" aria-hidden="true" focusable="false">
      {STACK.map(({ book: b, y }, i) => (
        <g key={i} transform={`rotate(${b.tilt} ${b.x + b.w / 2} ${y + b.h / 2})`}>
          <rect x={b.x + 8} y={y} width={b.w} height={b.h} rx="3" fill="#f1e4c4" />
          <path d={`M${b.x + 8} ${y + 4} H${b.x + b.w + 4}`} stroke="#d8c7a0" strokeWidth="1" />
          <rect x={b.x} y={y} width={b.w} height={b.h} rx="4" fill={b.c} />
          <rect x={b.x + 18} y={y} width="6" height={b.h} fill={b.band} opacity="0.85" />
          <rect x={b.x + b.w - 30} y={y} width="6" height={b.h} fill={b.band} opacity="0.85" />
          <rect x={b.x + 40} y={y + b.h / 2 - 4} width={b.w - 90} height="8" rx="2" fill={b.band} opacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

export function InkPot() {
  return (
    <svg className="prop prop--inkpot" viewBox="0 0 160 230" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ink-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#141019" />
          <stop offset="0.4" stopColor="#2e2638" />
          <stop offset="1" stopColor="#0d0a12" />
        </linearGradient>
        <linearGradient id="ink-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a6424" />
          <stop offset="0.5" stopColor="#e3c27a" />
          <stop offset="1" stopColor="#7a561c" />
        </linearGradient>
      </defs>
      {/* the feather quill, standing in the pot */}
      <g transform="rotate(16 70 150)">
        <path d="M70 150 L74 10" stroke="#d9c8a4" strokeWidth="2.5" />
        <path d="M74 12 C96 34 98 80 76 128 C70 96 66 52 74 12 Z" fill="#f4eadb" />
        <path d="M74 12 C56 40 54 84 74 124 C76 90 78 50 74 12 Z" fill="#e2d4bd" />
        {[30, 46, 62, 78, 94, 108].map((yy) => (
          <path key={yy} d={`M75 ${yy} L${88 - yy / 20} ${yy + 10}`} stroke="#cdbb9c" strokeWidth="1" />
        ))}
      </g>
      <ellipse cx="80" cy="212" rx="62" ry="12" fill="#000" opacity="0.25" />
      <path d="M30 150 Q24 200 40 210 H120 Q136 200 130 150 Z" fill="url(#ink-glass)" />
      <path d="M40 156 Q36 190 46 202" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.18" fill="none" />
      <rect x="44" y="134" width="72" height="20" rx="6" fill="url(#ink-brass)" />
      <ellipse cx="80" cy="134" rx="36" ry="8" fill="#e3c27a" />
      <ellipse cx="80" cy="134" rx="22" ry="5" fill="#120e16" />
    </svg>
  );
}

/** The keepsake: a small golden quill. */
export function GoldenQuill() {
  return (
    <svg className="golden-quill__art" viewBox="0 0 40 150" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="golden-quill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b8" />
          <stop offset="0.5" stopColor="#e3b84f" />
          <stop offset="1" stopColor="#a8781e" />
        </linearGradient>
      </defs>
      <path d="M20 148 L22 8" stroke="#b8892c" strokeWidth="2" />
      <path d="M22 8 C38 30 38 74 22 118 C16 86 14 44 22 8 Z" fill="url(#golden-quill)" />
      <path d="M22 8 C8 34 8 74 22 112 C22 80 24 42 22 8 Z" fill="#f6d77e" />
      <path d="M18 140 L20 148 L22 140 Z" fill="#7a561c" />
    </svg>
  );
}

/** The burgundy-red wax seal stamped with her monogram. Cracking splits it into two halves. */
export function BdSeal() {
  const blob =
    'M60 6 C74 4 82 14 94 14 C108 18 112 32 114 44 C120 58 112 70 114 82 C112 98 98 104 90 112 C78 118 66 112 56 116 C42 116 32 106 22 100 C10 90 10 76 6 64 C4 50 10 38 16 28 C26 14 44 10 60 6 Z';
  const half = (side: 'left' | 'right') => (
    <g className={`bd-seal__half bd-seal__half--${side}`} clipPath={`url(#bd-seal-${side})`}>
      <path d={blob} fill="#7a1f2b" />
      <circle cx="60" cy="60" r="40" fill="#8e2533" />
      <circle cx="60" cy="60" r="40" fill="none" stroke="#5b1a22" strokeWidth="3" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="#a83a48" strokeWidth="1.5" strokeDasharray="2 3" />
      <text x="60" y="71" textAnchor="middle" fontFamily="'Cinzel Decorative', 'Cinzel', serif" fontSize="30" fontWeight="700" fill="#5b1a22">
        BD
      </text>
      <text x="59" y="70" textAnchor="middle" fontFamily="'Cinzel Decorative', 'Cinzel', serif" fontSize="30" fontWeight="700" fill="#c0505e" opacity="0.6">
        BD
      </text>
      <path d="M34 30 Q46 20 62 22" stroke="#d06a76" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
    </g>
  );
  return (
    <svg className="bd-seal" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="bd-seal-left">
          <path d="M0 0 H62 L54 30 L66 52 L52 76 L62 98 L56 120 H0 Z" />
        </clipPath>
        <clipPath id="bd-seal-right">
          <path d="M62 0 H120 V120 H56 L62 98 L52 76 L66 52 L54 30 Z" />
        </clipPath>
      </defs>
      {half('left')}
      {half('right')}
    </svg>
  );
}

/** One wooden roller with its turned handles, drawn across the full width of the scroll. */
export function Roller({ side }: { readonly side: 'top' | 'bottom' }) {
  return (
    <svg className={`roller roller--${side}`} viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`roll-paper-${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdb48a" />
          <stop offset="0.35" stopColor="#f4e6c6" />
          <stop offset="0.7" stopColor="#e4cfa4" />
          <stop offset="1" stopColor="#b89a6a" />
        </linearGradient>
        <linearGradient id={`roll-wood-${side}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a170d" />
          <stop offset="0.4" stopColor="#6b4426" />
          <stop offset="1" stopColor="#24130a" />
        </linearGradient>
      </defs>
      <rect x="40" y="8" width="920" height="44" rx="10" fill={`url(#roll-paper-${side})`} />
      <rect x="0" y="16" width="44" height="28" rx="10" fill={`url(#roll-wood-${side})`} />
      <rect x="956" y="16" width="44" height="28" rx="10" fill={`url(#roll-wood-${side})`} />
      <rect x="30" y="10" width="14" height="40" rx="4" fill={`url(#roll-wood-${side})`} />
      <rect x="956" y="10" width="14" height="40" rx="4" fill={`url(#roll-wood-${side})`} />
    </svg>
  );
}
