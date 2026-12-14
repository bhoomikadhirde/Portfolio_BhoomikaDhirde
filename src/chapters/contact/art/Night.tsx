import { useId } from 'react';

/*
 * Art for the Lantern Night, drawn in code for this project: a crescent moon, the big paper
 * lanterns that carry the contact links, a shooting star and a small flame. All decorative.
 */

export function Moon() {
  return (
    <svg className="moon" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="moon-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.35" stopColor="#f3e9c6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f3e9c6" stopOpacity="0" />
        </radialGradient>
        <mask id="moon-cut">
          <rect width="120" height="120" fill="#fff" />
          <circle cx="76" cy="50" r="30" fill="#000" />
        </mask>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#moon-halo)" />
      <circle cx="60" cy="60" r="34" fill="#f3e9c6" mask="url(#moon-cut)" />
      <circle cx="44" cy="70" r="3" fill="#e2d5a8" mask="url(#moon-cut)" />
      <circle cx="38" cy="54" r="2" fill="#e2d5a8" mask="url(#moon-cut)" />
    </svg>
  );
}

/** A large paper sky lantern; the link's icon is painted on the paper. */
export function SkyLantern({ icon }: { readonly icon: 'mail' | 'linkedin' | 'github' | 'resume' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="sky-lantern__art" viewBox="0 0 120 160" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`lglow-${id}`} cx="0.5" cy="0.62" r="0.55">
          <stop offset="0" stopColor="#ffd08a" stopOpacity="0.75" />
          <stop offset="0.6" stopColor="#f5a33b" stopOpacity="0.2" />
          <stop offset="1" stopColor="#f5a33b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`lbody-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c45f1c" />
          <stop offset="0.5" stopColor="#f5a33b" />
          <stop offset="1" stopColor="#ffe6b0" />
        </linearGradient>
      </defs>
      <ellipse className="sky-lantern__glow" cx="60" cy="90" rx="60" ry="70" fill={`url(#lglow-${id})`} />
      <path d="M26 30 Q60 8 94 30 L86 128 Q60 136 34 128 Z" fill={`url(#lbody-${id})`} />
      {/* paper ribs */}
      <g stroke="#b8561a" strokeWidth="1" opacity="0.35" fill="none">
        <path d="M43 20 Q46 80 46 132" />
        <path d="M60 14 V134" />
        <path d="M77 20 Q74 80 74 132" />
        <path d="M29 62 Q60 56 91 62" />
      </g>
      <ellipse cx="60" cy="129" rx="26" ry="6" fill="#fff4d6" opacity="0.95" />
      <path className="sky-lantern__flame" d="M60 112 C55 120 56 126 60 128 C64 126 65 120 60 112 Z" fill="#fff1b8" />
      <g transform="translate(60 74)" fill="#7a3510" opacity="0.8">
        {icon === 'mail' && <path d="M-15 -10 H15 V10 H-15 Z M-15 -10 L0 2 L15 -10" fill="none" stroke="#7a3510" strokeWidth="2.6" strokeLinejoin="round" />}
        {icon === 'linkedin' && (
          <>
            <rect x="-15" y="-15" width="30" height="30" rx="5" fill="none" stroke="#7a3510" strokeWidth="2.6" />
            <rect x="-9" y="-3" width="4" height="12" />
            <circle cx="-7" cy="-8" r="2.4" />
            <path d="M-1 9 V-3 H3 V0 Q6 -4 10 -2 V9 H6 V2 Q6 0 4 0 Q3 0 3 2 V9 Z" />
          </>
        )}
        {icon === 'github' && (
          <path d="M0 -15 A15 15 0 0 0 -4.7 14.2 C-4 14.3 -3.7 13.9 -3.7 13.5 V10.8 C-7.9 11.7 -8.8 9 -8.8 9 C-9.5 7.2 -10.5 6.8 -10.5 6.8 C-11.8 5.9 -10.4 5.9 -10.4 5.9 C-8.9 6 -8.1 7.5 -8.1 7.5 C-6.8 9.7 -4.6 9.1 -3.7 8.7 C-3.6 7.7 -3.2 7.1 -2.8 6.7 C-6.1 6.3 -9.6 5 -9.6 -0.8 C-9.6 -2.5 -9 -3.8 -8 -4.9 C-8.2 -5.3 -8.7 -6.8 -7.9 -8.9 C-7.9 -8.9 -6.6 -9.3 -3.7 -7.3 A12.8 12.8 0 0 1 3.7 -7.3 C6.6 -9.3 7.9 -8.9 7.9 -8.9 C8.7 -6.8 8.2 -5.3 8 -4.9 C9 -3.8 9.6 -2.5 9.6 -0.8 C9.6 5 6.1 6.3 2.8 6.7 C3.3 7.2 3.8 8.1 3.8 9.5 V13.5 C3.8 13.9 4.1 14.4 4.8 14.2 A15 15 0 0 0 0 -15 Z" />
        )}
        {icon === 'resume' && (
          <>
            <path d="M-11 -15 H5 L12 -8 V15 H-11 Z" fill="none" stroke="#7a3510" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M-6 -4 H7 M-6 2 H7 M-6 8 H3" stroke="#7a3510" strokeWidth="2.2" />
          </>
        )}
      </g>
    </svg>
  );
}

export function ShootingStar() {
  return (
    <svg className="shooting-star__art" viewBox="0 0 160 40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="star-tail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path className="shooting-star__tail" d="M0 20 L130 16 L130 24 Z" fill="url(#star-tail)" />
      <circle cx="136" cy="20" r="12" fill="#fff6dc" opacity="0.25" />
      <path d="M136 8 L139 17 L148 20 L139 23 L136 32 L133 23 L124 20 L133 17 Z" fill="#fffaf0" />
    </svg>
  );
}

export function Flame() {
  return (
    <svg className="flame" viewBox="0 0 40 60" aria-hidden="true" focusable="false">
      <path d="M20 2 C8 20 6 38 20 56 C34 38 32 20 20 2 Z" fill="#ffb648" />
      <path d="M20 22 C14 32 14 44 20 52 C26 44 26 32 20 22 Z" fill="#fff4c8" />
    </svg>
  );
}
