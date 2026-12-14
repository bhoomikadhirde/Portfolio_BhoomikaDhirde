import { useId, type CSSProperties } from 'react';

/*
 * The wisteria-draped stone arch that opens Chapter 5. Original SVG drawn in code for this project:
 * the blossom clusters, curtain vines and stones are generated from a fixed seed, so they never change.
 */

function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const CX = 200;
const CY = 200;
const R_IN = 120;
const R_OUT = 180;

const BLOSSOM = ['#8E7CC3', '#9B8AC4', '#AE9DD8', '#C2B4E6', '#D6CBF0', '#E8E1F8'] as const;

interface Blossom {
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly c: string;
}

interface Raceme {
  readonly x: number;
  readonly y: number;
  readonly blossoms: readonly Blossom[];
  readonly leaves: readonly (readonly [number, number, number])[];
  readonly delay: number;
}

/** One hanging wisteria cluster: blossoms that taper and pale towards the tip. */
function raceme(rand: () => number, x: number, y: number, length: number, lean: number): Raceme {
  const steps = 8;
  const blossoms: Blossom[] = [];
  for (let k = 0; k <= steps; k++) {
    const t = k / steps;
    const cx = x + lean * length * t * t + Math.sin(t * 5 + x) * 1.5;
    const cy = y + length * t;
    const r = 5.6 * (1 - t * 0.6);
    const c = BLOSSOM[Math.min(BLOSSOM.length - 1, Math.floor(t * BLOSSOM.length))] ?? '#C2B4E6';
    blossoms.push({ x: cx - r * 0.85, y: cy + (rand() - 0.5) * 2, r: r * 0.9, c });
    blossoms.push({ x: cx + r * 0.85, y: cy + (rand() - 0.5) * 2, r: r * 0.9, c });
    if (k % 2 === 0) blossoms.push({ x: cx, y: cy + r * 0.5, r, c });
  }
  const leaves: [number, number, number][] = [
    [x - 7, y - 2, -35],
    [x + 7, y - 1, 35],
  ];
  return { x, y, blossoms, leaves, delay: rand() * 4 };
}

function buildWisteria(): readonly Raceme[] {
  const rand = seeded(5);
  const list: Raceme[] = [];
  // Along the top of the arch.
  for (let a = 192; a <= 348; a += 7.5) {
    const rad = (a * Math.PI) / 180;
    const radius = 150 + rand() * 30;
    const x = CX + Math.cos(rad) * radius;
    const y = CY + Math.sin(rad) * radius;
    const side = Math.abs(a - 270) / 78;
    const length = 34 + side * 58 + rand() * 26;
    list.push(raceme(rand, x, y, length, (rand() - 0.5) * 0.25));
  }
  // Draping down the outer sides of the pillars.
  for (const [x0, lean] of [
    [26, -0.15],
    [374, 0.15],
  ] as const) {
    for (let y = 214; y <= 300; y += 22) list.push(raceme(rand, x0 + (rand() - 0.5) * 12, y, 40 + rand() * 40, lean));
  }
  return list;
}

const WISTERIA = buildWisteria();

interface Strand {
  readonly d: string;
  readonly buds: readonly (readonly [number, number, number])[];
}

/** Vines hanging across the opening: they part like a curtain as the visitor arrives. */
function buildCurtain(): { readonly left: readonly Strand[]; readonly right: readonly Strand[] } {
  const rand = seeded(11);
  const left: Strand[] = [];
  const right: Strand[] = [];
  for (let i = 0; i < 12; i++) {
    const x = 88 + i * 20.5 + (rand() - 0.5) * 6;
    const top = CY - Math.sqrt(Math.max(0, R_IN * R_IN - (x - CX) * (x - CX))) - 4;
    const bottom = 300 + rand() * 120;
    const sway = (rand() - 0.5) * 14;
    const d = `M${x} ${top} C${x + sway} ${top + (bottom - top) * 0.35} ${x - sway} ${top + (bottom - top) * 0.7} ${x + sway * 0.4} ${bottom}`;
    const buds: [number, number, number][] = [];
    for (let y = top + 14; y < bottom; y += 13 + rand() * 9) {
      const t = (y - top) / (bottom - top);
      buds.push([x + Math.sin(t * Math.PI * 2) * sway * 0.35 + (rand() - 0.5) * 6, y, 2.2 + rand() * 2.4]);
    }
    (x < CX ? left : right).push({ d, buds });
  }
  return { left, right };
}

const CURTAIN = buildCurtain();

const swayStyle = (delay: number): CSSProperties => ({ '--sway-delay': `${-delay.toFixed(2)}s` }) as CSSProperties;

function polar(r: number, deg: number): string {
  const rad = (deg * Math.PI) / 180;
  return `${(CX + Math.cos(rad) * r).toFixed(1)} ${(CY + Math.sin(rad) * r).toFixed(1)}`;
}

export function StoneArch() {
  const id = useId();
  const joints = Array.from({ length: 11 }, (_, i) => 180 + (i + 1) * 15).filter((a) => a < 264 || a > 276);
  const blocks = [236, 276, 316, 356, 396, 436, 476];
  return (
    <svg className="arch" viewBox="0 0 400 520" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#E6DECF" />
          <stop offset="0.6" stopColor="#CBC1AF" />
          <stop offset="1" stopColor="#A99E8A" />
        </linearGradient>
        <linearGradient id={`${id}k`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EFE8DA" />
          <stop offset="1" stopColor="#C8BDA9" />
        </linearGradient>
      </defs>

      {/* the curtain of vines hangs behind the stone */}
      {(['left', 'right'] as const).map((side) => (
        <g key={side} className={`arch__curtain arch__curtain--${side}`}>
          {CURTAIN[side].map((s, i) => (
            <g key={i}>
              <path d={s.d} fill="none" stroke="#6E7F4F" strokeWidth="1.6" />
              {s.buds.map(([x, y, r], k) => (
                <circle key={k} cx={x} cy={y} r={r} fill={BLOSSOM[(k + i) % BLOSSOM.length]} />
              ))}
            </g>
          ))}
        </g>
      ))}

      <path
        d={`M20 520 L20 ${CY} A${R_OUT} ${R_OUT} 0 0 1 380 ${CY} L380 520 Z M80 520 L80 ${CY} A${R_IN} ${R_IN} 0 0 1 320 ${CY} L320 520 Z`}
        fill={`url(#${id}s)`}
        fillRule="evenodd"
      />
      {/* inner shadow along the opening */}
      <path d={`M80 520 L80 ${CY} A${R_IN} ${R_IN} 0 0 1 320 ${CY} L320 520`} fill="none" stroke="#7E745F" strokeWidth="5" opacity="0.45" />
      <g stroke="#8F8470" strokeWidth="1.6" opacity="0.65">
        {joints.map((a) => (
          <path key={a} d={`M${polar(R_IN, a)} L${polar(R_OUT, a)}`} />
        ))}
        {blocks.map((y, i) => (
          <g key={y}>
            <path d={`M20 ${y} L80 ${y} M320 ${y} L380 ${y}`} />
            <path d={`M${i % 2 ? 50 : 40} ${y} L${i % 2 ? 50 : 40} ${y + 40} M${i % 2 ? 350 : 360} ${y} L${i % 2 ? 350 : 360} ${y + 40}`} />
          </g>
        ))}
      </g>
      {/* keystone, capitals and plinths */}
      <path d={`M${polar(R_IN - 6, 262)} L${polar(R_OUT + 8, 259)} L${polar(R_OUT + 8, 281)} L${polar(R_IN - 6, 278)} Z`} fill={`url(#${id}k)`} stroke="#8F8470" strokeWidth="1.5" />
      <rect x="12" y="194" width="76" height="14" rx="2" fill={`url(#${id}k)`} stroke="#8F8470" strokeWidth="1.2" />
      <rect x="312" y="194" width="76" height="14" rx="2" fill={`url(#${id}k)`} stroke="#8F8470" strokeWidth="1.2" />
      <rect x="10" y="494" width="80" height="26" rx="2" fill={`url(#${id}k)`} stroke="#8F8470" strokeWidth="1.2" />
      <rect x="310" y="494" width="80" height="26" rx="2" fill={`url(#${id}k)`} stroke="#8F8470" strokeWidth="1.2" />
      <g fill="#6F9A52" opacity="0.55">
        <path d="M20 470 C34 462 50 470 60 486 C44 482 30 484 20 494 Z" />
        <path d="M380 430 C366 424 352 434 346 448 C360 444 372 446 380 456 Z" />
        <path d={`M${polar(R_OUT, 214)} C${polar(R_OUT - 20, 220)} ${polar(R_OUT - 30, 230)} ${polar(R_IN + 6, 226)} Z`} />
      </g>

      {/* the woody vine along the top, then the hanging blossoms */}
      <path
        d={`M${polar(168, 186)} C${polar(185, 220)} ${polar(150, 250)} ${polar(172, 270)} S${polar(150, 320)} ${polar(170, 354)}`}
        fill="none"
        stroke="#6B5640"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {WISTERIA.map((w, i) => (
        <g key={i} className="arch__wisteria" style={swayStyle(w.delay)}>
          {w.leaves.map(([x, y, rot], k) => (
            <ellipse key={k} cx={x} cy={y} rx="8" ry="3.4" fill="#6E9A55" transform={`rotate(${rot} ${x} ${y})`} />
          ))}
          {w.blossoms.map((b, k) => (
            <circle key={k} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r={b.r.toFixed(1)} fill={b.c} />
          ))}
        </g>
      ))}
    </svg>
  );
}
