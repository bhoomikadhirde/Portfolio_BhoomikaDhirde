/** Original props for the enchanted study (potions, cauldron, lectern, post owl, wand), drawn in code. */
import { useId } from 'react';
import type { PotionShape } from '../study';

interface BottleSpec {
  readonly glass: string;
  /** Where the liquid starts (y). */
  readonly fill: number;
  readonly neck: readonly [number, number];
}

const BOTTLES: Readonly<Record<PotionShape, BottleSpec>> = {
  flask: {
    glass: 'M32 22 V46 C14 54 8 68 8 82 C8 102 22 114 40 114 C58 114 72 102 72 82 C72 68 66 54 48 46 V22 Z',
    fill: 62,
    neck: [32, 16],
  },
  vial: {
    glass: 'M30 22 V104 C30 114 50 114 50 104 V22 Z',
    fill: 46,
    neck: [30, 20],
  },
  square: {
    glass: 'M30 22 V38 L14 46 V108 C14 112 18 114 22 114 H58 C62 114 66 112 66 108 V46 L50 38 V22 Z',
    fill: 58,
    neck: [30, 20],
  },
  drop: {
    glass: 'M34 22 V42 C18 60 12 76 14 90 C16 104 28 114 40 114 C52 114 64 104 66 90 C68 76 62 60 46 42 V22 Z',
    fill: 66,
    neck: [34, 12],
  },
  round: {
    glass: 'M34 24 V54 C14 58 6 72 8 88 C10 104 24 114 40 114 C56 114 70 104 72 88 C74 72 66 58 46 54 V24 Z',
    fill: 70,
    neck: [34, 12],
  },
};

export function PotionBottle({ shape, hue }: { readonly shape: PotionShape; readonly hue: readonly [string, string] }) {
  const id = useId().replace(/:/g, '');
  const b = BOTTLES[shape];
  const [nx, nw] = b.neck;
  const [deep, bright] = hue;
  return (
    <svg viewBox="0 0 80 120" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-in`}>
          <path d={b.glass} />
        </clipPath>
        <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={bright} />
          <stop offset="1" stopColor={deep} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.62" r="0.5">
          <stop offset="0" stopColor={bright} stopOpacity="0.9" />
          <stop offset="1" stopColor={bright} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="potion__aura" cx="40" cy="82" rx="40" ry="38" fill={`url(#${id}-glow)`} />
      <path d={b.glass} fill="#d9e4ff" fillOpacity="0.12" />
      <g clipPath={`url(#${id}-in)`}>
        <rect className="potion__liquid" x="0" y={b.fill} width="80" height={120 - b.fill} fill={`url(#${id}-liq)`} />
        <path d={`M0 ${b.fill} Q20 ${b.fill - 4} 40 ${b.fill} T80 ${b.fill}`} fill={bright} opacity="0.6" />
        <g fill="#fff">
          <circle cx="30" cy={b.fill + 16} r="1.2" opacity="0.9" />
          <circle cx="48" cy={b.fill + 26} r="0.9" opacity="0.8" />
          <circle cx="38" cy={b.fill + 36} r="1.4" opacity="0.7" />
          <circle cx="54" cy={b.fill + 12} r="0.8" opacity="0.8" />
        </g>
        <g className="potion__bubbles" fill="#fff" fillOpacity="0.7">
          <circle cx="34" cy="108" r="2.2" />
          <circle cx="44" cy="110" r="1.6" />
          <circle cx="40" cy="112" r="2.6" />
        </g>
      </g>
      <path d={b.glass} fill="none" stroke="#e9f0ff" strokeOpacity="0.7" strokeWidth="2" strokeLinejoin="round" />
      <path d={`M${nx + 4} 28 V${b.fill - 4}`} stroke="#fff" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" />
      <rect x={nx - 3} y="20" width={nw + 6} height="5" rx="2" fill="#e9f0ff" fillOpacity="0.55" />
      <path d={`M${nx - 1} 22 V8 Q${nx + nw / 2} 2 ${nx + nw + 1} 8 V22 Z`} fill="#a8774a" />
      <path d={`M${nx + 2} 10 H${nx + nw - 2} M${nx + 2} 16 H${nx + nw - 2}`} stroke="#7a5233" strokeWidth="1" />
    </svg>
  );
}

export function Cauldron({ color }: { readonly color: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 180 160" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-iron`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a1622" />
          <stop offset="0.4" stopColor="#3a3446" />
          <stop offset="1" stopColor="#14111a" />
        </linearGradient>
      </defs>
      <g className="cauldron__steam" fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round">
        <path d="M70 46 C60 34 78 26 68 12" />
        <path d="M96 44 C108 30 88 22 100 6" />
        <path d="M120 48 C112 38 126 30 118 18" />
      </g>
      <path d="M44 132 L34 156 M136 132 L146 156 M90 140 V158" stroke="#14111a" strokeWidth="8" strokeLinecap="round" />
      <path d="M18 64 C12 104 40 142 90 142 C140 142 168 104 162 64 Z" fill={`url(#${id}-iron)`} />
      <path d="M30 96 C50 112 130 112 150 96" fill="none" stroke="#4a4458" strokeWidth="2" opacity="0.6" />
      <ellipse cx="90" cy="62" rx="76" ry="16" fill="#2a2533" stroke="#4a4458" strokeWidth="3" />
      <ellipse className="cauldron__brew" cx="90" cy="62" rx="64" ry="10" fill={color} />
      <g className="cauldron__bubbles" fill={color}>
        <circle cx="66" cy="60" r="5" />
        <circle cx="102" cy="58" r="7" />
        <circle cx="124" cy="62" r="4" />
      </g>
      <path d="M8 64 q-6 -14 8 -14 M172 64 q6 -14 -8 -14" fill="none" stroke="#3a3446" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Lectern() {
  return (
    <svg viewBox="0 0 260 200" aria-hidden="true">
      <path d="M118 40 H142 V180 H118 Z" fill="#5a3820" />
      <path d="M124 44 V176" stroke="#7a5233" strokeWidth="2" />
      <path d="M70 196 Q130 172 190 196 Z" fill="#4a2e1a" />
      <path d="M86 186 Q130 168 174 186" fill="none" stroke="#7a5233" strokeWidth="2" />
      <path d="M10 26 L250 26 L232 52 L28 52 Z" fill="#7a5233" />
      <path d="M10 26 L250 26 L246 32 L14 32 Z" fill="#9b6a44" />
      <path d="M40 52 L120 52 L130 70 L140 52 L220 52" fill="none" stroke="#5a3820" strokeWidth="5" />
    </svg>
  );
}

export function PostOwl() {
  return (
    <svg viewBox="0 0 180 190" aria-hidden="true">
      <g className="post-owl">
        <path d="M58 168 l-4 14 M70 170 l0 14 M110 170 l0 14 M122 168 l4 14" stroke="#d9a441" strokeWidth="4" strokeLinecap="round" />
        <path d="M90 40 C56 40 46 80 48 116 C50 150 70 172 90 172 C110 172 130 150 132 116 C134 80 124 40 90 40 Z" fill="#b8b4c4" />
        <path d="M90 92 C72 92 66 116 68 136 C70 156 80 164 90 164 C100 164 110 156 112 136 C114 116 108 92 90 92 Z" fill="#ece8f2" />
        {[
          [80, 112],
          [100, 112],
          [90, 126],
          [78, 140],
          [102, 140],
        ].map(([x = 0, y = 0]) => (
          <path key={`${x}-${y}`} d={`M${x - 4} ${y} q4 4 8 0`} stroke="#9a96aa" strokeWidth="1.6" fill="none" />
        ))}
        <path d="M50 96 C36 112 38 146 58 162 C60 138 60 116 50 96 Z" fill="#8f8a9e" />
        <path d="M130 96 C144 112 142 146 122 162 C120 138 120 116 130 96 Z" fill="#8f8a9e" />
        <g className="post-owl__head">
          <path d="M90 14 C60 14 52 36 54 58 C56 80 72 90 90 90 C108 90 124 80 126 58 C128 36 120 14 90 14 Z" fill="#c8c4d4" />
          <path d="M58 26 l-6 -16 l16 8 z M122 26 l6 -16 l-16 8 z" fill="#9a96aa" />
          <circle cx="74" cy="52" r="15" fill="#f4f1f8" />
          <circle cx="106" cy="52" r="15" fill="#f4f1f8" />
          <circle cx="74" cy="52" r="9" fill="#e5b84b" />
          <circle cx="106" cy="52" r="9" fill="#e5b84b" />
          <circle cx="74" cy="52" r="5" fill="#1a1622" />
          <circle cx="106" cy="52" r="5" fill="#1a1622" />
          <circle cx="72" cy="49.5" r="1.8" fill="#fff" />
          <circle cx="104" cy="49.5" r="1.8" fill="#fff" />
          <path d="M90 60 l-5 6 l5 8 l5 -6 z" fill="#d9a441" />
        </g>
        {/* the letter in its beak, sealed with wax */}
        <g className="post-owl__letter">
          <rect x="66" y="66" width="56" height="36" rx="3" fill="#f3e6c8" stroke="#b89a6a" strokeWidth="1.5" transform="rotate(-8 94 84)" />
          <path d="M67 70 L94 88 L121 62" fill="none" stroke="#b89a6a" strokeWidth="1.5" transform="rotate(-8 94 84)" />
          <circle cx="95" cy="86" r="8" fill="#8f1d2c" />
          <path d="M95 81 l1.6 3.4 l3.6 0.4 l-2.7 2.4 l0.8 3.6 l-3.3 -1.9 l-3.3 1.9 l0.8 -3.6 l-2.7 -2.4 l3.6 -0.4 z" fill="#e5b84b" />
        </g>
      </g>
    </svg>
  );
}

export function Wand() {
  return (
    <svg viewBox="0 0 200 40" aria-hidden="true">
      <path d="M14 24 L176 16 L178 22 L16 30 Z" fill="#6e4a2e" />
      <path d="M14 24 L60 22 L60 30 L16 30 Z" fill="#4a2e1a" />
      <path d="M58 21 v10 M64 21 v9" stroke="#e5b84b" strokeWidth="2.4" />
      <path d="M20 26 H54" stroke="#8b5e3c" strokeWidth="1" />
      <g className="wand__spark">
        <path d="M184 18 l3 -10 l3 10 l10 3 l-10 3 l-3 10 l-3 -10 l-10 -3 z" fill="#ffe08a" />
        <circle cx="187" cy="21" r="10" fill="#ffe08a" opacity="0.25" />
      </g>
    </svg>
  );
}
