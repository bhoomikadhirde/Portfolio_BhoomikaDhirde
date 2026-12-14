import { useId } from 'react';
import type { Vignette } from '../polaroids';

/*
 * The painted scenes on the polaroid fronts: soft, watercolour-like shapes drawn in code for this
 * project to sit beside the watercolour portrait. Each is 200 x 170.
 */

function Sky({ id, top, bottom }: { readonly id: string; readonly top: string; readonly bottom: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="200" height="170" fill={`url(#${id})`} />
    </>
  );
}

function Campus({ id }: { readonly id: string }) {
  return (
    <>
      <Sky id={id} top="#cfe3f3" bottom="#fbe7d6" />
      <circle cx="158" cy="38" r="16" fill="#fff1c9" opacity="0.9" />
      <ellipse cx="60" cy="40" rx="26" ry="8" fill="#fff" opacity="0.7" />
      <rect x="0" y="128" width="200" height="42" fill="#a9c48c" />
      <path d="M0 132 Q100 118 200 132 V170 H0 Z" fill="#94b878" opacity="0.8" />
      <g fill="#f6ead8" stroke="#b89f86" strokeWidth="1">
        <path d="M44 130 V84 H156 V130 Z" />
        <path d="M38 86 L100 58 L162 86 Z" fill="#e9c9b6" />
      </g>
      <g fill="#d8c2ad">
        {[56, 76, 96, 116, 136].map((x) => (
          <rect key={x} x={x} y="90" width="7" height="38" rx="2" />
        ))}
      </g>
      <rect x="92" y="108" width="16" height="22" rx="8" fill="#9b7f6a" />
      {/* a graduation cap tossed in the air */}
      <g transform="translate(150 70) rotate(-14)">
        <path d="M-16 0 L0 -7 L16 0 L0 7 Z" fill="#4a3340" />
        <path d="M-8 3 V10 Q0 14 8 10 V3" fill="#5b4250" />
        <path d="M14 1 L15 12" stroke="#e6c27a" strokeWidth="1.5" />
        <circle cx="15" cy="13" r="2" fill="#e6c27a" />
      </g>
    </>
  );
}

function Laptop({ id }: { readonly id: string }) {
  return (
    <>
      <Sky id={id} top="#f7e4ea" bottom="#efd8c4" />
      <rect x="0" y="118" width="200" height="52" fill="#e3c9a8" />
      <path d="M40 112 H160 L170 128 H30 Z" fill="#c9cfd8" />
      <rect x="50" y="42" width="100" height="70" rx="5" fill="#4a3f55" />
      <rect x="56" y="48" width="88" height="58" rx="2" fill="#2e2838" />
      {[
        [62, 56, 30, '#f4c6d0'],
        [70, 64, 44, '#c9b6e4'],
        [70, 72, 26, '#e6c27a'],
        [78, 80, 38, '#a7d3c9'],
        [70, 88, 22, '#c9b6e4'],
        [62, 96, 16, '#f4c6d0'],
      ].map(([x, y, w, c]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height="4" rx="2" fill={c as string} />
      ))}
      <g transform="translate(168 98)">
        <path d="M-10 0 H10 L8 20 H-8 Z" fill="#fff6ea" stroke="#d9b8a4" />
        <path d="M10 5 Q18 6 16 13 Q14 16 9 15" fill="none" stroke="#d9b8a4" strokeWidth="2" />
        <path d="M-3 -4 Q-6 -10 -2 -14 M3 -4 Q0 -10 4 -14" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.8" />
      </g>
    </>
  );
}

function Plane({ id }: { readonly id: string }) {
  return (
    <>
      <Sky id={id} top="#d9e7f7" bottom="#f9e2ea" />
      <ellipse cx="46" cy="120" rx="34" ry="12" fill="#fff" opacity="0.85" />
      <ellipse cx="70" cy="112" rx="24" ry="12" fill="#fff" opacity="0.85" />
      <ellipse cx="160" cy="54" rx="26" ry="9" fill="#fff" opacity="0.8" />
      <path d="M20 140 C60 120 80 150 112 112" fill="none" stroke="#c9a3b4" strokeWidth="2" strokeDasharray="4 5" />
      <g transform="translate(130 86) rotate(-18)">
        <path d="M-28 6 L28 -10 L-4 16 Z" fill="#fff" stroke="#b9a0c4" strokeWidth="1.2" />
        <path d="M-4 16 L28 -10 L0 4 Z" fill="#ece3f6" stroke="#b9a0c4" strokeWidth="1.2" />
        <path d="M-4 16 L0 4 L-8 9 Z" fill="#d7cbe8" />
      </g>
      <path d="M160 120 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill="#e6c27a" opacity="0.9" />
    </>
  );
}

function Palette({ id }: { readonly id: string }) {
  return (
    <>
      <Sky id={id} top="#fdf0e6" bottom="#f3dccf" />
      <path
        d="M40 120 C20 92 46 44 100 44 C150 44 176 74 166 104 C160 122 140 116 128 124 C114 134 124 150 104 150 C76 152 54 140 40 120 Z"
        fill="#f7ecdc"
        stroke="#d6bfa6"
        strokeWidth="1.5"
      />
      <circle cx="108" cy="130" r="9" fill="#fdf0e6" stroke="#d6bfa6" />
      {[
        [66, 72, '#f4a7b9'],
        [96, 62, '#c9b6e4'],
        [128, 68, '#a7d3c9'],
        [146, 92, '#e6c27a'],
        [62, 104, '#9fc0e8'],
      ].map(([x, y, c]) => (
        <ellipse key={c as string} cx={x} cy={y} rx="11" ry="9" fill={c as string} opacity="0.9" />
      ))}
      <g transform="translate(150 132) rotate(-35)">
        <rect x="-42" y="-3" width="56" height="6" rx="3" fill="#c98f63" />
        <rect x="14" y="-4" width="10" height="8" fill="#c7ccd4" />
        <path d="M24 -4 Q38 0 24 4 Z" fill="#4a3340" />
      </g>
    </>
  );
}

function Chai({ id }: { readonly id: string }) {
  return (
    <>
      <Sky id={id} top="#fbe9d9" bottom="#f0d4c0" />
      <ellipse cx="100" cy="118" rx="62" ry="16" fill="#e8cdb6" />
      <path d="M62 74 H138 L130 124 Q100 134 70 124 Z" fill="#fff6ea" stroke="#d9b8a4" strokeWidth="1.5" />
      <ellipse cx="100" cy="74" rx="38" ry="9" fill="#c98f63" />
      <ellipse cx="94" cy="72" rx="14" ry="3" fill="#e0b08a" opacity="0.8" />
      <path d="M138 84 Q160 86 154 104 Q150 114 134 110" fill="none" stroke="#fff6ea" strokeWidth="6" />
      <path d="M138 84 Q160 86 154 104 Q150 114 134 110" fill="none" stroke="#d9b8a4" strokeWidth="1.2" />
      <path d="M80 96 Q100 104 120 96" stroke="#f4c6d0" strokeWidth="3" fill="none" />
      <g className="vignette__steam" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
        <path d="M88 60 Q80 48 90 38 Q98 30 90 20" />
        <path d="M108 60 Q116 48 106 38 Q100 30 108 22" />
      </g>
      <circle cx="44" cy="112" r="12" fill="#e0b08a" />
      {[
        [40, 108],
        [47, 114],
        [44, 106],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" fill="#8a5a3a" />
      ))}
    </>
  );
}

function Flower({ id }: { readonly id: string }) {
  return (
    <>
      <Sky id={id} top="#f7f0e6" bottom="#efe2d2" />
      <path d="M100 150 C98 120 104 96 100 70" stroke="#8fae74" strokeWidth="2.5" fill="none" />
      <path d="M100 124 C86 118 78 106 80 96 C92 104 98 112 100 120" fill="#a8c48e" />
      <path d="M101 110 C114 104 120 92 118 84 C108 90 102 98 101 106" fill="#a8c48e" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="100" cy="52" rx="9" ry="18" fill="#f4a7b9" opacity="0.85" transform={`rotate(${a} 100 70)`} />
      ))}
      <circle cx="100" cy="70" r="8" fill="#e6c27a" />
    </>
  );
}

function Stars({ id }: { readonly id: string }) {
  return (
    <>
      <Sky id={id} top="#3e3a6b" bottom="#8f7fb6" />
      <path d="M130 40 A26 26 0 1 0 150 84 A20 20 0 1 1 130 40 Z" fill="#fff1c9" />
      {(
        [
          [40, 40],
          [70, 28],
          [56, 80],
          [96, 56],
          [30, 120],
          [170, 120],
          [120, 130],
        ] as const
      ).map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y - 5} l1.5 3.5 l3.5 1.5 l-3.5 1.5 l-1.5 3.5 l-1.5 -3.5 l-3.5 -1.5 l3.5 -1.5 Z`} fill="#fff6ea" />
      ))}
    </>
  );
}

const SCENES: Readonly<Record<Vignette, (props: { readonly id: string }) => React.JSX.Element>> = {
  campus: Campus,
  laptop: Laptop,
  plane: Plane,
  palette: Palette,
  chai: Chai,
  flower: Flower,
  star: Stars,
};

export function VignetteArt({ kind }: { readonly kind: Vignette }) {
  const id = useId().replace(/:/g, '');
  const Scene = SCENES[kind];
  return (
    <svg className="vignette" viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Scene id={`sky-${id}`} />
    </svg>
  );
}
