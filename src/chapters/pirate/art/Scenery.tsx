/**
 * Reusable sea and sky layers, drawn in code (original SVG). Colours come from CSS variables
 * that the voyage updates as the time of day changes, so the same layers serve every scene.
 *
 * Strips are 300% of the screen wide with a repeating period, so they can scroll forever:
 * see `PERIOD_VW`, which the voyage uses to wrap their offsets.
 */

/** Width of one repeat of the wave strips, in screen-width percent. */
export const WAVE_PERIOD_VW = 10;
/** Width of one repeat of the cloud strip, in screen-width percent. */
export const CLOUD_PERIOD_VW = 100;

function wavePath(amplitude: number, height: number): string {
  // viewBox units: 3000 wide = 300vw, so a 100-unit period = 10vw.
  let d = `M0 ${amplitude}`;
  d += ` q25 ${-amplitude} 50 0`;
  for (let x = 50; x < 3000; x += 50) d += ' t50 0';
  return `${d} V${height} H0 Z`;
}

export function WaveStrip({ amplitude, className }: { readonly amplitude: number; readonly className: string }) {
  return (
    <svg className={`wave-strip ${className}`} viewBox="0 0 3000 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={wavePath(amplitude, 80)} />
      <path className="wave-strip__foam" d={wavePath(amplitude, 80).split(' V')[0]} fill="none" />
    </svg>
  );
}

const PUFFS = [
  { x: 60, y: 70, s: 1 },
  { x: 380, y: 40, s: 0.7 },
  { x: 640, y: 90, s: 1.25 },
  { x: 880, y: 55, s: 0.85 },
];

function Cloud({ x, y, s }: { readonly x: number; readonly y: number; readonly s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="60" cy="30" rx="60" ry="18" />
      <ellipse cx="40" cy="18" rx="28" ry="20" />
      <ellipse cx="78" cy="14" rx="32" ry="24" />
      <ellipse cx="108" cy="26" rx="26" ry="15" />
    </g>
  );
}

export function CloudStrip() {
  return (
    <svg className="cloud-strip" viewBox="0 0 3000 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {[0, 1000, 2000].map((offset) => (
        <g key={offset} transform={`translate(${offset} 0)`}>
          {PUFFS.map((p) => (
            <Cloud key={p.x} {...p} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Distant shores on the horizon: the harbour town at dawn, then far headlands. */
export function FarShore() {
  return (
    <svg className="far-shore" viewBox="0 0 3600 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {/* harbour town (left) */}
      <path d="M0 100 V64 H40 V48 L58 36 L76 48 V62 H110 V40 H118 V18 L124 8 L130 18 V40 H138 V58 H170 V46 L190 34 L210 46 V60 H250 V70 Q300 66 340 80 L380 100 Z" />
      {/* far headlands */}
      <path d="M760 100 Q860 52 980 70 Q1060 80 1120 100 Z" />
      <path d="M1500 100 Q1580 60 1700 66 Q1800 74 1840 100 Z" />
      <path d="M2350 100 Q2460 40 2600 62 Q2700 76 2760 100 Z" />
      <path d="M3050 100 Q3200 20 3400 30 Q3520 40 3600 70 V100 Z" />
    </svg>
  );
}

/** Deterministic scatter so stars do not jump between renders. */
const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  return { x: r(1) * 100, y: r(2) * 55, s: 0.4 + r(3) * 1.2 };
});

export function Stars() {
  return (
    <svg className="stars" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.s * 0.12} />
      ))}
    </svg>
  );
}

export function Gulls() {
  return (
    <div className="gulls" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <svg key={i} className={`gull gull--${i}`} viewBox="0 0 30 12" focusable="false">
          <path d="M1 8 Q8 0 15 7 Q22 0 29 8" fill="none" stroke="#3a3f4a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}

/** Rock frame of the treasure cave mouth, with stalactites. Covers the screen edges. */
export function CaveFrame() {
  return (
    <svg className="cave-frame" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        fillRule="evenodd"
        d="M0 0 H1000 V600 H0 Z M120 600 Q90 360 180 220 Q300 70 500 64 Q720 70 830 220 Q920 360 880 600 Z"
      />
      <g>
        <path d="M300 92 L312 170 L326 88 Z" />
        <path d="M420 66 L428 128 L440 66 Z" />
        <path d="M600 68 L612 150 L626 72 Z" />
        <path d="M720 110 L728 178 L742 118 Z" />
        <path d="M210 190 L222 250 L236 176 Z" />
      </g>
    </svg>
  );
}
