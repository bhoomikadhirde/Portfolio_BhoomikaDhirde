import { useId, type CSSProperties } from 'react';
import type { Bloom } from '../beds';

/*
 * Original garden art drawn in code for this project (inspired by the garden mood boards; nothing traced).
 * Petals are drawn pointing up from the flower's centre and turned by CSS (--r), so a bud can unfurl.
 */

const petalStyle = (r: number): CSSProperties => ({ '--r': `${r}deg` }) as CSSProperties;

/** Back petals first, so the front ones overlap them. */
const LILY_PETALS = [-100, 100, -58, 58, -20, 20] as const;
const LILY_PETAL = 'M0 0 C-15 -12 -18 -38 -3 -57 Q0 -62 3 -57 C18 -38 15 -12 0 0 Z';
const SPECKLES = [
  [-4, -14],
  [3, -18],
  [-2, -24],
  [5, -27],
  [-5, -31],
] as const;

export function Lily({ bloom, className = '' }: { readonly bloom: Bloom; readonly className?: string }) {
  const id = useId();
  return (
    <svg className={`lily ${className}`} viewBox="0 0 120 210" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={bloom.deep} />
          <stop offset="0.55" stopColor={bloom.light} />
          <stop offset="1" stopColor="#fffaf3" />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8DB36F" />
          <stop offset="1" stopColor="#4F7A3E" />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor="#FFF1C9" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F2C879" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="lily__glow" cx="60" cy="62" r="50" fill={`url(#${id}g)`} />
      <path d="M60 210 C57 172 65 124 60 76" fill="none" stroke="#5F8A4B" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 182 C42 166 26 146 18 118 C36 136 50 152 61 166 Z" fill={`url(#${id}l)`} />
      <path d="M60 158 C76 144 92 126 100 100 C84 116 70 130 59 142 Z" fill={`url(#${id}l)`} />
      <g transform="translate(60 74)">
        {LILY_PETALS.map((r, i) => (
          <g key={r} className={`lily__petal ${i < 2 ? 'lily__petal--back' : ''}`} style={petalStyle(r)}>
            <path d={LILY_PETAL} fill={`url(#${id}p)`} />
            <path d="M0 -4 Q1 -30 0 -52" fill="none" stroke={bloom.deep} strokeWidth="1.2" opacity="0.45" />
            {SPECKLES.map(([x, y]) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r="1.1" fill={bloom.deep} opacity="0.75" />
            ))}
          </g>
        ))}
        <g className="lily__stamens">
          {[-46, -26, -9, 9, 26, 46].map((a) => {
            const rad = ((a - 90) * Math.PI) / 180;
            const x = Math.cos(rad) * 30;
            const y = Math.sin(rad) * 30;
            return (
              <g key={a}>
                <line x1="0" y1="0" x2={x} y2={y} stroke="#E9D9A6" strokeWidth="1.3" />
                <ellipse cx={x} cy={y} rx="2.8" ry="1.6" fill="#A4542A" transform={`rotate(${a} ${x} ${y})`} />
              </g>
            );
          })}
        </g>
        <ellipse cx="0" cy="3" rx="6" ry="7" fill="#6E9A55" />
      </g>
    </svg>
  );
}

const DAISY_PETALS = Array.from({ length: 14 }, (_, i) => Math.round(-180 + (i * 360) / 14));
const DAISY_PETAL = 'M0 0 C-7 -10 -7 -34 0 -41 C7 -34 7 -10 0 0 Z';
const INK = '#4A3D5C';

/** Hobbies: a daisy in an inked, pressed-flower style. */
export function Daisy({ bloom, className = '' }: { readonly bloom: Bloom; readonly className?: string }) {
  return (
    <svg className={`daisy ${className}`} viewBox="0 0 120 210" aria-hidden="true" focusable="false">
      <circle className="daisy__wash" cx="60" cy="70" r="46" fill={bloom.deep} opacity="0.22" />
      <path d="M60 210 C62 170 56 120 60 78" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M60 176 C44 168 34 150 34 134 C48 142 56 154 60 166" fill="#A8B88F" fillOpacity="0.75" stroke={INK} strokeWidth="1.1" />
      <path d="M60 150 C74 142 84 126 84 112 C72 120 64 130 60 140" fill="#A8B88F" fillOpacity="0.75" stroke={INK} strokeWidth="1.1" />
      <g transform="translate(60 70)">
        {DAISY_PETALS.map((r) => (
          <g key={r} className="daisy__petal" style={petalStyle(r)}>
            <path d={DAISY_PETAL} fill={bloom.light} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M0 -6 L0 -32" stroke={INK} strokeWidth="0.6" opacity="0.4" />
          </g>
        ))}
        <circle r="11" fill="#F2C879" stroke={INK} strokeWidth="1.2" />
        {[
          [-4, -3],
          [3, -5],
          [5, 2],
          [-2, 4],
          [0, 0],
          [-6, 2],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="0.9" fill={INK} />
        ))}
      </g>
    </svg>
  );
}

/** The stone birdbath at the heart of the garden, with a little bird on the rim. */
export function Birdbath() {
  const id = useId();
  return (
    <svg className="birdbath" viewBox="0 0 260 240" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E3DACB" />
          <stop offset="0.55" stopColor="#C9BEAC" />
          <stop offset="1" stopColor="#9E937F" />
        </linearGradient>
        <radialGradient id={`${id}w`} cx="0.45" cy="0.4">
          <stop offset="0" stopColor="#D9F0F2" />
          <stop offset="0.6" stopColor="#8CC3C9" />
          <stop offset="1" stopColor="#5E9AA3" />
        </radialGradient>
      </defs>
      <ellipse cx="130" cy="228" rx="86" ry="10" fill="#2f4a26" opacity="0.28" />
      <path d="M78 228 L182 228 L168 206 L92 206 Z" fill={`url(#${id}s)`} />
      <path d="M108 207 C118 172 102 142 113 114 L147 114 C158 142 142 172 152 207 Z" fill={`url(#${id}s)`} />
      <path d="M113 150 C124 146 136 146 147 150" fill="none" stroke="#8C8170" strokeWidth="2" opacity="0.6" />
      <path d="M16 100 C30 136 230 136 244 100 Z" fill={`url(#${id}s)`} />
      <ellipse cx="130" cy="100" rx="114" ry="26" fill="#D8CEBD" />
      <ellipse cx="130" cy="99" rx="98" ry="18" fill={`url(#${id}w)`} />
      <ellipse cx="104" cy="94" rx="34" ry="5" fill="#fff" opacity="0.45" />
      <g className="birdbath__ripples" fill="none" stroke="#fff">
        <ellipse className="birdbath__ripple" cx="140" cy="100" rx="22" ry="4.5" />
        <ellipse className="birdbath__ripple" cx="140" cy="100" rx="22" ry="4.5" />
        <ellipse className="birdbath__ripple" cx="140" cy="100" rx="22" ry="4.5" />
      </g>
      <path d="M28 108 C40 114 52 112 60 116 C46 118 34 116 28 108 Z" fill="#7FA35E" opacity="0.7" />
      <path d="M176 210 C186 204 196 206 204 212 C192 214 184 214 176 210 Z" fill="#7FA35E" opacity="0.7" />
      <g transform="translate(206 88)">
        <g className="birdbath__bird">
          <path d="M-2 -4 L-22 -10 L-18 -2 Z" fill="#6B4F3A" />
          <ellipse cx="0" cy="-6" rx="13" ry="9" fill="#8A6A4F" />
          <ellipse cx="3" cy="-3" rx="8" ry="6" fill="#E39A5B" />
          <g className="birdbath__head">
            <circle cx="11" cy="-14" r="6.5" fill="#8A6A4F" />
            <circle cx="13" cy="-15" r="1.3" fill="#1d1410" />
            <path d="M17 -14 L23 -12.5 L17 -11.5 Z" fill="#D9A441" />
          </g>
          <path d="M-2 2 L-3 8 M3 2 L4 8" stroke="#5a4030" strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
}

export function Butterfly({ wing, edge }: { readonly wing: string; readonly edge: string }) {
  return (
    <svg className="butterfly" viewBox="-20 -16 40 32" aria-hidden="true" focusable="false">
      <g className="butterfly__wing butterfly__wing--left">
        <path d="M-1 -1 C-8 -16 -20 -14 -17 -3 C-15 3 -6 2 -1 -1 Z" fill={wing} stroke={edge} strokeWidth="1" />
        <path d="M-1 1 C-10 4 -14 13 -7 13 C-3 13 -1 7 -1 1 Z" fill={wing} stroke={edge} strokeWidth="1" />
      </g>
      <g className="butterfly__wing butterfly__wing--right">
        <path d="M1 -1 C8 -16 20 -14 17 -3 C15 3 6 2 1 -1 Z" fill={wing} stroke={edge} strokeWidth="1" />
        <path d="M1 1 C10 4 14 13 7 13 C3 13 1 7 1 1 Z" fill={wing} stroke={edge} strokeWidth="1" />
      </g>
      <ellipse cx="0" cy="1" rx="1.4" ry="7" fill="#3b2f2a" />
      <path d="M0 -6 Q-3 -12 -5 -13 M0 -6 Q3 -12 5 -13" fill="none" stroke="#3b2f2a" strokeWidth="0.8" />
    </svg>
  );
}

export function Bee() {
  return (
    <svg className="bee" viewBox="-16 -12 32 24" aria-hidden="true" focusable="false">
      <ellipse className="bee__wing" cx="-2" cy="-7" rx="6" ry="4" fill="#fff" fillOpacity="0.75" stroke="#9fb3c8" strokeWidth="0.6" />
      <ellipse className="bee__wing" cx="4" cy="-7" rx="5" ry="3.5" fill="#fff" fillOpacity="0.75" stroke="#9fb3c8" strokeWidth="0.6" />
      <ellipse cx="0" cy="0" rx="10" ry="6.5" fill="#F2C24A" />
      <path d="M-4 -6 L-4 6 M1 -6.4 L1 6.4 M6 -5 L6 5" stroke="#2b2118" strokeWidth="2.2" />
      <circle cx="-10" cy="-1" r="4" fill="#2b2118" />
      <path d="M10 0 L14 0" stroke="#2b2118" strokeWidth="1.2" />
    </svg>
  );
}

/** A wrought-iron garden gate, one leaf ajar. */
export function GardenGate() {
  const bars = [0, 1, 2, 3, 4, 5];
  const leaf = (flip: boolean) => (
    <g transform={flip ? 'translate(320 0) scale(-1 1)' : undefined}>
      <path d="M40 250 L40 96 Q100 56 156 70 L156 250" fill="none" stroke="#2E2A33" strokeWidth="6" strokeLinejoin="round" />
      <path d="M40 200 L156 200 M40 150 L156 150" stroke="#2E2A33" strokeWidth="4" />
      {bars.map((b) => {
        const x = 56 + b * 18;
        const top = 92 - Math.sin(((x - 40) / 116) * Math.PI) * 18 + (x - 40) * -0.1;
        return (
          <g key={b}>
            <line x1={x} y1="250" x2={x} y2={top} stroke="#2E2A33" strokeWidth="3" />
            <path d={`M${x} ${top - 2} l-4 -8 l4 -6 l4 6 Z`} fill="#2E2A33" />
          </g>
        );
      })}
      <path
        d="M62 196 c0 -22 26 -22 26 -6 c0 10 -14 10 -14 2 M134 196 c0 -22 -26 -22 -26 -6 c0 10 14 10 14 2"
        fill="none"
        stroke="#2E2A33"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M62 146 c0 -22 26 -22 26 -6 c0 10 -14 10 -14 2 M134 146 c0 -22 -26 -22 -26 -6 c0 10 14 10 14 2"
        fill="none"
        stroke="#2E2A33"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
  return (
    <svg className="gate" viewBox="0 0 320 260" aria-hidden="true" focusable="false">
      <rect x="22" y="70" width="18" height="186" rx="3" fill="#B9AE9C" />
      <rect x="280" y="70" width="18" height="186" rx="3" fill="#B9AE9C" />
      <circle cx="31" cy="64" r="11" fill="#CFC6B8" />
      <circle cx="289" cy="64" r="11" fill="#CFC6B8" />
      {leaf(false)}
      <g className="gate__ajar">{leaf(true)}</g>
      <path d="M0 256 L320 256" stroke="#5F8A4B" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}
