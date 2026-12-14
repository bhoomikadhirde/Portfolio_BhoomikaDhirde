import { useId } from 'react';

/**
 * Original embossed-gold cover ornament, generated from a few curves:
 * double frame, gilded corner pieces, spine bands, a beaded oval medallion
 * in green leather, and mirrored floral vines. viewBox units: the cover is 100 x 140.
 */

interface Pt {
  readonly x: number;
  readonly y: number;
}

/** Horizontal centre of the board (the hinge strip takes the left edge). */
export const COVER_CX = 53.5;
const OVAL = { cx: COVER_CX, cy: 66, rx: 25, ry: 34 };

function bezier(p: readonly [Pt, Pt, Pt, Pt], t: number): { point: Pt; angle: number } {
  const [a, b, c, d] = p;
  const u = 1 - t;
  const point = {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  };
  const dx = 3 * u * u * (b.x - a.x) + 6 * u * t * (c.x - b.x) + 3 * t * t * (d.x - c.x);
  const dy = 3 * u * u * (b.y - a.y) + 6 * u * t * (c.y - b.y) + 3 * t * t * (d.y - c.y);
  return { point, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

const VINE: readonly [Pt, Pt, Pt, Pt] = [
  { x: COVER_CX - 2, y: 112 },
  { x: 14, y: 114 },
  { x: 11, y: 30 },
  { x: COVER_CX - 5, y: 21 },
];

const vinePath = `M${VINE[0].x} ${VINE[0].y} C${VINE[1].x} ${VINE[1].y} ${VINE[2].x} ${VINE[2].y} ${VINE[3].x} ${VINE[3].y}`;
const LEAF = 'M0 0 C1.4 -1.5 4.2 -1.6 6 0 C4.2 1.6 1.4 1.5 0 0 Z';

const leaves = Array.from({ length: 13 }, (_, i) => {
  const t = 0.05 + i * 0.07;
  const side = i % 2 === 0 ? 1 : -1;
  const { point, angle } = bezier(VINE, t);
  return { ...point, angle: angle + side * 55, scale: 0.75 + (i % 3) * 0.12 };
});

const rosettes = [0.27, 0.6, 0.9].map((t) => bezier(VINE, t).point);

/** Tiny spiral tendrils branching off the vine. */
const tendrils = [0.15, 0.45, 0.75].map((t) => {
  const { point, angle } = bezier(VINE, t);
  return { ...point, angle };
});

const beads = Array.from({ length: 46 }, (_, i) => {
  const a = (i / 46) * Math.PI * 2;
  return { x: OVAL.cx + (OVAL.rx + 2.4) * Math.cos(a), y: OVAL.cy + (OVAL.ry + 2.4) * Math.sin(a) };
});

const SPINE_BANDS = [16, 38, 70, 102, 124];

function Rosette({ x, y, r = 1.9 }: { readonly x: number; readonly y: number; readonly r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse key={deg} cx="0" cy={-r * 0.85} rx={r * 0.55} ry={r * 0.9} transform={`rotate(${deg})`} />
      ))}
      <circle r={r * 0.45} className="ornament__dark" />
    </g>
  );
}

export function CoverOrnament() {
  const id = useId().replace(/:/g, '');
  const gold = `gold-${id}`;
  const emboss = `emboss-${id}`;
  const green = `green-${id}`;
  const band = `band-${id}`;
  const mirror = `translate(${COVER_CX * 2} 0) scale(-1 1)`;

  return (
    <svg className="cover-ornament" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#f6e3a1" />
          <stop offset="0.32" stopColor="#d6b157" />
          <stop offset="0.58" stopColor="#9c7428" />
          <stop offset="0.82" stopColor="#e7c977" />
          <stop offset="1" stopColor="#8a6a22" />
        </linearGradient>
        <radialGradient id={green} cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stopColor="#2f5c3e" />
          <stop offset="0.65" stopColor="#1d3b28" />
          <stop offset="1" stopColor="#10241a" />
        </radialGradient>
        <linearGradient id={band} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8e3a44" />
          <stop offset="0.45" stopColor="#5b1a22" />
          <stop offset="1" stopColor="#2a080d" />
        </linearGradient>
        {/* Raised relief: a dark shadow below and a faint light edge above. */}
        <filter id={emboss} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="0.45" stdDeviation="0.18" floodColor="#1a0505" floodOpacity="0.9" />
          <feDropShadow dx="0" dy="-0.25" stdDeviation="0.08" floodColor="#fff1c2" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Hinge strip with raised spine bands */}
      <rect x="0" y="0" width="8" height="140" className="ornament__hinge" />
      {SPINE_BANDS.map((y) => (
        <g key={y}>
          <rect x="0" y={y - 1.6} width="8" height="3.2" rx="1" fill={`url(#${band})`} />
          <rect x="0" y={y - 2.4} width="8" height="0.35" fill={`url(#${gold})`} opacity="0.8" />
          <rect x="0" y={y + 2.05} width="8" height="0.35" fill={`url(#${gold})`} opacity="0.8" />
        </g>
      ))}
      <rect x="8.4" y="0" width="0.6" height="140" fill="#1c0508" opacity="0.7" />
      <rect x="9.1" y="0" width="0.3" height="140" fill="#c98a8f" opacity="0.18" />

      <g fill={`url(#${gold})`} stroke="none" filter={`url(#${emboss})`}>
        {/* Double frame */}
        <rect x="12" y="4.5" width="83.5" height="131" rx="1.2" fill="none" stroke={`url(#${gold})`} strokeWidth="0.9" />
        <rect x="14.2" y="6.7" width="79.1" height="126.6" rx="0.8" fill="none" stroke={`url(#${gold})`} strokeWidth="0.35" />

        {/* Gilded corner pieces (one drawn, three mirrored) */}
        {['', `translate(${12 + 95.5} 0) scale(-1 1)`, 'translate(0 140) scale(1 -1)', `translate(${12 + 95.5} 140) scale(-1 -1)`].map((transform) => (
          <g key={transform || 'tl'} transform={transform}>
            <path d="M12 4.5 H29 C24 6.5 21 8 19.5 12.5 C15 14 13.5 17 12 22 Z" />
            <path d="M29 4.5 C31 7 33 7.4 35 6.2" fill="none" stroke={`url(#${gold})`} strokeWidth="0.5" />
            <path d="M12 22 C14.5 24 14.9 26 13.7 28" fill="none" stroke={`url(#${gold})`} strokeWidth="0.5" />
            <Rosette x={16.6} y={9.2} r={1.5} />
          </g>
        ))}

        {/* Medallion */}
        <ellipse cx={OVAL.cx} cy={OVAL.cy} rx={OVAL.rx} ry={OVAL.ry} fill={`url(#${green})`} stroke={`url(#${gold})`} strokeWidth="1.5" />
        <ellipse cx={OVAL.cx} cy={OVAL.cy} rx={OVAL.rx - 2.2} ry={OVAL.ry - 2.2} fill="none" stroke={`url(#${gold})`} strokeWidth="0.3" />
        {beads.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r="0.55" />
        ))}

        {/* Floral vines, left side then mirrored */}
        {['', mirror].map((transform) => (
          <g key={transform || 'left'} transform={transform}>
            <path d={vinePath} fill="none" stroke={`url(#${gold})`} strokeWidth="0.7" strokeLinecap="round" />
            {leaves.map((leaf, i) => (
              <path key={i} d={LEAF} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.scale})`} />
            ))}
            {tendrils.map((t, i) => (
              <path
                key={i}
                d="M0 0 C2 -1 4 -0.5 4.6 1.2 C5 2.6 3.6 3.2 2.8 2.4"
                fill="none"
                stroke={`url(#${gold})`}
                strokeWidth="0.35"
                transform={`translate(${t.x} ${t.y}) rotate(${t.angle - 60})`}
              />
            ))}
            {rosettes.map((r, i) => (
              <Rosette key={i} x={r.x} y={r.y} r={i === 1 ? 2.3 : 1.9} />
            ))}
          </g>
        ))}

        {/* Crown flower above the oval and a fleuron below */}
        <g transform={`translate(${COVER_CX} 20)`}>
          <path d="M0 -6 C2.2 -3 2.2 -0.5 0 1.5 C-2.2 -0.5 -2.2 -3 0 -6 Z" />
          <path d="M0 1.5 C-2 -0.5 -5.5 -1.5 -7 -0.2 C-5 1.6 -2.4 2.2 0 1.5 Z" />
          <path d="M0 1.5 C2 -0.5 5.5 -1.5 7 -0.2 C5 1.6 2.4 2.2 0 1.5 Z" />
          <circle cy="2.6" r="0.8" />
        </g>
        <g transform={`translate(${COVER_CX} 112)`}>
          <path d="M0 -3 C1.6 -0.6 1.6 1.8 0 4.5 C-1.6 1.8 -1.6 -0.6 0 -3 Z" />
          <path d="M0 0 C-3 -1.5 -6 0 -6.5 2.4 C-4 1.4 -2 1.6 0 3 Z" />
          <path d="M0 0 C3 -1.5 6 0 6.5 2.4 C4 1.4 2 1.6 0 3 Z" />
        </g>
      </g>
    </svg>
  );
}
