import { useId } from 'react';

/**
 * The cord-and-tassel closure drawn on the cover: a cord from behind the book loops a
 * gold stud and drapes below the book with a tassel. It slips off just before the book opens.
 * Coordinates share the cover's units (cover = 100 x 140; the drape hangs to ~200).
 */

const DRAPE = 'M91 82.5 C93 105 95 128 89 146 C78 167 28 168 15 146 C14 144 13 142 12 140';
const STRAP = 'M101 80 L93.6 80';
const TASSEL_HANG = { x: 52.75, y: 162.1 };

function CordArt() {
  const id = useId().replace(/:/g, '');
  const gold = `stud-${id}`;
  const ribbon = `ribbon-${id}`;
  return (
    <svg className="closure__art" viewBox="0 -5 100 205" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={gold} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#fff2c0" />
          <stop offset="0.45" stopColor="#d4ac52" />
          <stop offset="1" stopColor="#6e4f14" />
        </radialGradient>
        <linearGradient id={ribbon} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#163a27" />
          <stop offset="0.5" stopColor="#2c6145" />
          <stop offset="1" stopColor="#14301f" />
        </linearGradient>
      </defs>

      {/* Ribbon bookmark slipping out over the top edge */}
      <g className="closure__ribbon">
        <path d="M77 -3 H84 V21 L80.5 17.6 L77 21 Z" fill={`url(#${ribbon})`} />
        <path d="M77.7 -3 V20.3 M83.3 -3 V20.3" stroke="#c9a24b" strokeWidth="0.35" opacity="0.8" />
      </g>

      {/* Cord: dark core plus a dashed highlight reads as twisted rope */}
      <g fill="none" strokeLinecap="round">
        <path d={`${STRAP} ${DRAPE}`} stroke="#1b0d06" strokeWidth="2.4" opacity="0.45" transform="translate(0.5 0.8)" />
        <path d={`${STRAP} ${DRAPE}`} stroke="#6b4a26" strokeWidth="1.7" />
        <path d={`${STRAP} ${DRAPE}`} stroke="#c49a5c" strokeWidth="1.1" strokeDasharray="1.1 1.1" />
      </g>

      {/* Gold stud the cord loops around */}
      <circle cx="91" cy="80" r="3.4" fill="none" stroke="#6b4a26" strokeWidth="1.3" />
      <circle cx="91" cy="80" r="2.5" fill={`url(#${gold})`} />

      {/* Tassel with beads and a small shell */}
      <g transform={`translate(${TASSEL_HANG.x} ${TASSEL_HANG.y})`} className="closure__tassel">
        <circle cy="2.2" r="1.5" fill="#b0702a" />
        <circle cy="5" r="1.2" fill="#e8d5b0" />
        <path d="M-1.6 6.5 Q0 5.6 1.6 6.5 L1.2 9.2 Q0 10 -1.2 9.2 Z" fill="#efe0c2" stroke="#9c8462" strokeWidth="0.25" />
        <path d="M-2.4 10 H2.4 L2 12.4 H-2 Z" fill={`url(#${gold})`} />
        {Array.from({ length: 9 }, (_, i) => {
          const x = -2.2 + i * 0.55;
          return <path key={i} d={`M${x} 12.2 Q${x + (i % 2 ? 0.25 : -0.25)} 18 ${x * 1.25} 23.5`} stroke="#8a2a32" strokeWidth="0.55" fill="none" />;
        })}
        <path d="M-2.6 13.4 H2.6" stroke="#c9a24b" strokeWidth="0.5" />
      </g>
    </svg>
  );
}

interface ClosureProps {
  /** Cord slips off and falls away, just before the book opens. */
  readonly released: boolean;
}

/** Decorative only: the mode choices live on the open book's pages. */
export function Closure({ released }: ClosureProps) {
  return (
    <div className={`closure ${released ? 'is-released' : ''}`} aria-hidden="true">
      <CordArt />
    </div>
  );
}
