import { useId, type ReactNode } from 'react';
import type { ChapterId } from '../../data/types';

/**
 * Small original illustrations for the contents page (spec 7.6): a polaroid, a little tree
 * with an acorn, a ship, a potion, a lily, a sealed scroll and a sky lantern.
 * All drawn in SVG for this project; decorative (the link text names the chapter).
 */
export function TocArt({ chapter }: { readonly chapter: ChapterId }) {
  const id = useId().replace(/:/g, '');
  const g = (name: string) => `toc-${name}-${id}`;
  const url = (name: string) => `url(#${g(name)})`;

  let art: ReactNode;
  switch (chapter) {
    case 'about':
      art = (
        <>
          <defs>
            <linearGradient id={g('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f8c9d4" />
              <stop offset="1" stopColor="#d9c6ef" />
            </linearGradient>
          </defs>
          <g transform="rotate(-7 50 52)">
            <rect x="22" y="16" width="56" height="68" rx="2" fill="#fffdf8" stroke="#d8cbb4" strokeWidth="0.8" />
            <rect x="27" y="21" width="46" height="44" fill={url('sky')} />
            <circle cx="62" cy="31" r="5" fill="#fff3c4" opacity="0.9" />
            <path d="M27 58 C36 50 44 54 50 49 C57 44 64 50 73 46 V65 H27 Z" fill="#b9d8b0" />
            <path d="M44 41 c-3-4 -9-1 -6 4 l6 6 6-6 c3-5 -3-8 -6-4 Z" fill="#e8668f" />
            <path d="M30 76 q8 -3 16 0" stroke="#c9a24b" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          </g>
          <rect x="38" y="10" width="26" height="9" rx="1" fill="#e9b7c9" opacity="0.85" transform="rotate(6 51 14)" />
        </>
      );
      break;
    case 'forest':
      art = (
        <>
          <ellipse cx="50" cy="84" rx="34" ry="7" fill="#9fb67f" />
          <path d="M47 84 C48 70 46 62 44 56 L52 56 C51 64 52 72 55 84 Z" fill="#7a5233" />
          <circle cx="40" cy="44" r="16" fill="#6f9850" />
          <circle cx="60" cy="40" r="17" fill="#7fab5c" />
          <circle cx="50" cy="28" r="15" fill="#8fbb69" />
          <circle cx="45" cy="25" r="4" fill="#a9cf82" opacity="0.8" />
          <circle cx="57" cy="47" r="2.2" fill="#e7a0a8" />
          <circle cx="37" cy="38" r="2" fill="#f2d27a" />
          <g transform="translate(70 70) rotate(14)">
            <ellipse cx="0" cy="4" rx="5" ry="6.4" fill="#c9893a" />
            <path d="M-6 0 C-6 -5 6 -5 6 0 C3 1.5 -3 1.5 -6 0 Z" fill="#7a5233" />
            <path d="M0 -4 v-3" stroke="#7a5233" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <path d="M24 82 c1-4 3-5 5-6 M27 83 c0-3 -1-5 -3-6" stroke="#5e7547" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </>
      );
      break;
    case 'pirate':
      art = (
        <>
          <path d="M8 78 C18 72 26 82 36 76 C46 70 54 82 64 76 C74 70 82 80 92 74 V92 H8 Z" fill="#3f8fa0" opacity="0.85" />
          <path d="M22 66 H80 L72 80 H30 Z" fill="#6b4226" stroke="#3a2418" strokeWidth="1" />
          <path d="M26 69 H76" stroke="#c9a24b" strokeWidth="1" />
          <path d="M50 66 V14" stroke="#3a2418" strokeWidth="2" />
          <path d="M66 66 V26" stroke="#3a2418" strokeWidth="1.6" />
          <path d="M51 18 C64 22 64 38 51 44 Z" fill="#f4ead2" stroke="#c9b287" strokeWidth="0.8" />
          <path d="M51 46 C66 50 66 62 51 64 Z" fill="#f4ead2" stroke="#c9b287" strokeWidth="0.8" />
          <path d="M49 22 C38 28 38 40 49 46 Z" fill="#efe2c4" stroke="#c9b287" strokeWidth="0.8" />
          <path d="M67 30 C76 34 76 46 67 50 Z" fill="#f4ead2" stroke="#c9b287" strokeWidth="0.8" />
          <path d="M50 14 l9 3 -9 3 Z" fill="#8b1e2b" />
          <circle cx="36" cy="73" r="1.6" fill="#f2c879" />
          <circle cx="50" cy="73" r="1.6" fill="#f2c879" />
          <circle cx="64" cy="73" r="1.6" fill="#f2c879" />
          <path d="M14 86 C22 82 28 88 36 84 M60 88 C68 84 74 90 84 85" stroke="#d9f1f2" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </>
      );
      break;
    case 'wizard':
      art = (
        <>
          <defs>
            <radialGradient id={g('brew')} cx="0.45" cy="0.4">
              <stop offset="0" stopColor="#f0d4ff" />
              <stop offset="0.45" stopColor="#9d6be0" />
              <stop offset="1" stopColor="#4b2a86" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="60" r="30" fill="#b98cff" opacity="0.18" className="toc-art__glow" />
          <rect x="43" y="14" width="14" height="10" rx="2" fill="#a3743f" />
          <rect x="44" y="23" width="12" height="13" fill="#d9e6ea" opacity="0.55" stroke="#7d9aa3" strokeWidth="0.8" />
          <path d="M44 34 C30 40 24 52 26 64 C28 78 40 86 50 86 C60 86 72 78 74 64 C76 52 70 40 56 34 Z" fill="#dce9ee" opacity="0.5" stroke="#7d9aa3" strokeWidth="1" />
          <path d="M27.5 58 C34 54 44 60 50 57 C58 53 66 58 72.5 57 C74 72 64 85 50 85 C36 85 26 72 27.5 58 Z" fill={url('brew')} />
          <circle cx="42" cy="68" r="2.4" fill="#fff" opacity="0.6" />
          <circle cx="56" cy="74" r="1.6" fill="#fff" opacity="0.5" />
          <circle cx="50" cy="62" r="1.2" fill="#fff" opacity="0.6" />
          <rect x="38" y="44" width="24" height="10" rx="1.5" fill="#f3e6c6" stroke="#a3743f" strokeWidth="0.7" />
          <path d="M41 49 h18" stroke="#7a4b2a" strokeWidth="0.8" strokeDasharray="2 1.5" />
          <path d="M36 40 C34 44 34 48 35 52" stroke="#fff" strokeWidth="1.6" opacity="0.6" fill="none" strokeLinecap="round" />
        </>
      );
      break;
    case 'garden':
      art = (
        <>
          <path d="M50 88 C50 74 49 62 50 50" stroke="#5f8a4b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M50 76 C40 70 32 72 26 78 C36 82 44 80 50 76 Z" fill="#7aa35f" />
          <path d="M50 70 C60 62 70 64 76 70 C66 76 58 74 50 70 Z" fill="#6f9850" />
          <path d="M50 52 C38 50 28 40 30 30 C40 30 48 40 50 52 Z" fill="#f2b6c8" />
          <path d="M50 52 C62 50 72 40 70 30 C60 30 52 40 50 52 Z" fill="#f2b6c8" />
          <path d="M50 52 C44 40 44 24 50 14 C56 24 56 40 50 52 Z" fill="#f7c9d6" />
          <path d="M50 52 C42 46 36 36 38 24 C46 30 50 40 50 52 Z" fill="#e88ea9" />
          <path d="M50 52 C58 46 64 36 62 24 C54 30 50 40 50 52 Z" fill="#e88ea9" />
          <path d="M50 50 C49 42 47 36 44 32 M50 50 C51 42 53 36 56 32 M50 50 V34" stroke="#b5446a" strokeWidth="0.8" fill="none" />
          <circle cx="44" cy="31" r="1.4" fill="#d9833b" />
          <circle cx="56" cy="31" r="1.4" fill="#d9833b" />
          <circle cx="50" cy="33" r="1.4" fill="#d9833b" />
          <circle cx="24" cy="44" r="2" fill="#f6efd9" />
          <circle cx="78" cy="48" r="1.6" fill="#f6efd9" />
        </>
      );
      break;
    case 'resume':
      art = (
        <>
          <defs>
            <linearGradient id={g('paper')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f5e6c4" />
              <stop offset="0.5" stopColor="#e5cf9f" />
              <stop offset="1" stopColor="#c9ad78" />
            </linearGradient>
          </defs>
          <g transform="rotate(-18 50 50)">
            <rect x="16" y="38" width="68" height="24" rx="3" fill={url('paper')} />
            <ellipse cx="16" cy="50" rx="6" ry="12" fill="#e9d6aa" stroke="#b5965f" strokeWidth="0.8" />
            <ellipse cx="16" cy="50" rx="2.6" ry="6" fill="#c9ad78" />
            <ellipse cx="84" cy="50" rx="6" ry="12" fill="#dcc18d" stroke="#b5965f" strokeWidth="0.8" />
            <path d="M46 38 V62 M50 38 V62" stroke="#8b1e2b" strokeWidth="2.2" />
            <path d="M48 62 L42 74 M48 62 L55 74" stroke="#8b1e2b" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="48" cy="56" r="7" fill="#8b1e2b" />
            <circle cx="48" cy="56" r="4.6" fill="none" stroke="#5b1a22" strokeWidth="0.9" />
            <path d="M46 55 h4 M48 53 v5" stroke="#c46a6f" strokeWidth="0.9" strokeLinecap="round" />
          </g>
        </>
      );
      break;
    case 'contact':
      art = (
        <>
          <defs>
            <radialGradient id={g('flame')} cx="0.5" cy="0.62">
              <stop offset="0" stopColor="#fff4d2" />
              <stop offset="0.35" stopColor="#ffd08a" />
              <stop offset="1" stopColor="#e5822e" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="48" r="34" fill="#ffc46b" opacity="0.22" className="toc-art__glow" />
          <path d="M32 22 C32 16 68 16 68 22 L64 70 C64 74 36 74 36 70 Z" fill={url('flame')} />
          <path d="M42 18 C41 34 41 54 43 72 M58 18 C59 34 59 54 57 72" stroke="#d9732b" strokeWidth="0.8" opacity="0.6" fill="none" />
          <path d="M33 30 C44 32 56 32 67 30 M34.5 50 C45 52 55 52 65.5 50" stroke="#d9732b" strokeWidth="0.6" opacity="0.5" fill="none" />
          <ellipse cx="50" cy="72" rx="13" ry="2.6" fill="#8b3a1f" />
          <path d="M50 80 c-3 -4 -1 -7 0 -9 c1 2 3 5 0 9 Z" fill="#ffd08a" />
          <circle cx="24" cy="30" r="1.2" fill="#fff4d2" />
          <circle cx="80" cy="64" r="1.4" fill="#fff4d2" />
          <circle cx="76" cy="20" r="1" fill="#fff4d2" />
        </>
      );
      break;
    default:
      art = <circle cx="50" cy="50" r="20" fill="#c9a24b" />;
  }

  return (
    <svg className="toc-art" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {art}
    </svg>
  );
}
