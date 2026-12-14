import { useId } from 'react';

/**
 * Original fairy illustration (SVG, drawn for this site). Centre of the viewBox is her waist,
 * which is the point the flight engine moves. Every outfit is drawn here and CSS shows the
 * active one, so changing outfit never re-renders React.
 */
export function FairySprite() {
  const id = useId().replace(/:/g, '');
  const wingFill = `fairy-wing-${id}`;
  const glowFill = `fairy-glow-${id}`;
  const dressFill = `fairy-dress-${id}`;
  const lanternGlow = `fairy-lantern-${id}`;

  const wingPair = (
    <>
      <path d="M-1.5,-3 C-9,-22 -29,-27 -28,-14 C-27,-4 -12,0 -1.5,1 Z" />
      <path d="M-1.5,1 C-12,3 -23,10 -19,17.5 C-15,22 -6,12 -1,4 Z" />
      <path className="fairy__vein" d="M-2,-2 C-10,-10 -18,-17 -24,-17 M-2,2 C-9,6 -14,11 -16,15" />
    </>
  );

  return (
    <svg className="fairy__svg" viewBox="-32 -32 64 64" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={glowFill}>
          <stop offset="0" stopColor="var(--fairy-glow, #ffe3a3)" stopOpacity="0.85" />
          <stop offset="0.35" stopColor="var(--fairy-glow, #ffe3a3)" stopOpacity="0.32" />
          <stop offset="1" stopColor="var(--fairy-glow, #ffe3a3)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={wingFill} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#d9c8f5" stopOpacity="0.6" />
          <stop offset="1" stopColor="#b5ecf2" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={dressFill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7b8c8" />
          <stop offset="1" stopColor="#d86f96" />
        </linearGradient>
        <radialGradient id={lanternGlow}>
          <stop offset="0" stopColor="#fff1c4" />
          <stop offset="0.6" stopColor="#ffb85c" />
          <stop offset="1" stopColor="#e07a2e" />
        </radialGradient>
      </defs>

      <circle className="fairy__glow" r="27" fill={`url(#${glowFill})`} />

      <g className="fairy__wings" fill={`url(#${wingFill})`}>
        <g className="fairy__wing">{wingPair}</g>
        <g className="fairy__wing">
          <g transform="scale(-1 1)">{wingPair}</g>
        </g>
      </g>

      {/* Hair behind the head and shoulders */}
      <path
        fill="#2b1a16"
        d="M-7.5,-16 C-11.5,-12 -10.5,-4 -9.5,4 C-8,7 -5.5,5.5 -5,2 L5,2 C5.5,5.5 8,7 9.5,4 C10.5,-4 11.5,-12 7.5,-16 C5,-22.5 -5,-22.5 -7.5,-16 Z"
      />

      {/* Legs and slippers */}
      <g stroke="#e8b48e" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M-1.6,11 L-2.4,19" />
        <path d="M1.6,11 L3,18.5" />
      </g>
      <ellipse cx="-2.6" cy="19.6" rx="1.6" ry="1" fill="#d86f96" />
      <ellipse cx="3.3" cy="19" rx="1.6" ry="1" fill="#d86f96" />

      {/* Petal skirt */}
      <path fill="#f9cfdb" d="M-3,0 C-9.5,4 -12,10 -8.5,13.5 C-5.5,11.5 -2,8 0,4 C2,8 5.5,11.5 8.5,13.5 C12,10 9.5,4 3,0 Z" />
      <path fill={`url(#${dressFill})`} d="M-2.5,0.5 C-5,7 -3,13 0,14.5 C3,13 5,7 2.5,0.5 Z" />
      <path fill={`url(#${dressFill})`} opacity="0.85" d="M-3,0 C-7,4 -8,9 -6,12 C-3.5,9 -1.5,5 -0.5,1.5 Z M3,0 C7,4 8,9 6,12 C3.5,9 1.5,5 0.5,1.5 Z" />

      {/* Arms */}
      <g stroke="#e8b48e" strokeWidth="1.35" strokeLinecap="round" fill="none">
        <path d="M-3.4,-6 C-5.5,-3 -6.5,-1 -7.2,2" />
        <path d="M3.4,-6 C5.5,-3 6.5,-1 7.2,1.5" />
      </g>

      {/* Bodice */}
      <path fill={`url(#${dressFill})`} d="M-3.6,-7 C-4.1,-3 -3.6,-0.5 -3,1 L3,1 C3.6,-0.5 4.1,-3 3.6,-7 C1.5,-8.2 -1.5,-8.2 -3.6,-7 Z" />
      <path d="M-3,1 L3,1" stroke="#b85079" strokeWidth="0.7" />

      {/* Neck and head */}
      <rect x="-1.1" y="-9.5" width="2.2" height="3" rx="1" fill="#e8b48e" />
      <circle cy="-14" r="6" fill="#f1c4a0" />
      <path fill="#2b1a16" d="M-6.3,-14.5 C-6,-21 5.5,-21.5 6.4,-14.6 C4.6,-17.4 0.5,-18.6 -2.4,-16.6 C-3.8,-15.8 -5,-15.2 -6.3,-14.5 Z" />
      <g fill="#2b1a16">
        <ellipse cx="-2.2" cy="-13.2" rx="0.75" ry="0.95" />
        <ellipse cx="2.2" cy="-13.2" rx="0.75" ry="0.95" />
      </g>
      <g fill="#f08aa6" opacity="0.55">
        <circle cx="-3.5" cy="-11.4" r="1.1" />
        <circle cx="3.5" cy="-11.4" r="1.1" />
      </g>
      <path d="M-1.1,-10.6 Q0,-9.7 1.1,-10.6" stroke="#a5505c" strokeWidth="0.55" fill="none" strokeLinecap="round" />
      {/* Long hair falling over the shoulders */}
      <g stroke="#2b1a16" strokeWidth="1.8" strokeLinecap="round" fill="none">
        <path d="M-6,-12 C-7.5,-7 -6,-4 -7.4,0.5" />
        <path d="M6,-12 C7.5,-7 6,-4 7.4,0.5" />
      </g>

      {/* ---- Outfits ---- */}
      <g className="fairy-outfit fairy-outfit--bow">
        <path fill="#ec6f97" stroke="#b8456b" strokeWidth="0.4" d="M4.6,-19.6 C1,-24.5 -0.6,-17.6 4.6,-19 Z M4.6,-19.6 C8.4,-24.5 10,-17.4 4.6,-19 Z" />
        <path stroke="#ec6f97" strokeWidth="0.9" strokeLinecap="round" d="M4.6,-19.2 L3.4,-16.6 M4.6,-19.2 L6.2,-16.8" />
        <circle cx="4.6" cy="-19.3" r="1" fill="#d94f7e" />
      </g>

      <g className="fairy-outfit fairy-outfit--leafCrown">
        {[-6, -3.2, 0, 3.2, 6].map((x, i) => (
          <ellipse
            key={x}
            cx={x}
            cy={-19 - (2 - Math.abs(i - 2)) * 0.9}
            rx="1.3"
            ry="2.5"
            transform={`rotate(${x * 6} ${x} ${-19 - (2 - Math.abs(i - 2)) * 0.9})`}
            fill={i % 2 ? '#8dbb69' : '#5f9150'}
          />
        ))}
        <circle cx="0" cy="-22.6" r="0.9" fill="#f2cf5b" />
      </g>

      <g className="fairy-outfit fairy-outfit--pirateHat">
        <path
          fill="#3a2418"
          stroke="#c9a24b"
          strokeWidth="0.6"
          d="M-10.5,-17.5 C-6,-16.4 -3.2,-22.8 0,-22.8 C3.2,-22.8 6,-16.4 10.5,-17.5 C8.6,-20.4 6.4,-26.6 0,-27 C-6.4,-26.6 -8.6,-20.4 -10.5,-17.5 Z"
        />
        <circle cx="0" cy="-23.6" r="1.1" fill="#e0bd62" />
      </g>

      <g className="fairy-outfit fairy-outfit--wizardHat">
        <path fill="#2c2f6e" d="M-7.5,-18.6 C-3,-20 3,-20 7.5,-18.6 L2.5,-27 C1.5,-29.5 3.5,-31 6.5,-30.5 C2.5,-33 -0.5,-31 -1.5,-28 Z" />
        <ellipse cx="0" cy="-18.6" rx="9" ry="1.9" fill="#23265c" />
        <path fill="#e8c45f" d="M-1.6,-23.6 l0.5,1.1 1.2,0.1 -0.9,0.8 0.3,1.2 -1.1,-0.6 -1.1,0.6 0.3,-1.2 -0.9,-0.8 1.2,-0.1 Z" />
        <circle cx="2.4" cy="-21.4" r="0.55" fill="#e8c45f" />
        <circle cx="6.4" cy="-30.4" r="0.8" fill="#e8c45f" />
      </g>

      <g className="fairy-outfit fairy-outfit--flowerCrown">
        {[
          [-6, -18.4, '#f6a5bf'],
          [-3, -20.4, '#ffffff'],
          [0, -21.2, '#f9d36b'],
          [3, -20.4, '#ffffff'],
          [6, -18.4, '#f6a5bf'],
        ].map(([x, y, color]) => (
          <g key={`${x}`} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx="0" cy="-1.1" rx="0.8" ry="1.2" fill={String(color)} transform={`rotate(${a})`} />
            ))}
            <circle r="0.6" fill="#e8a33a" />
          </g>
        ))}
      </g>

      <g className="fairy-outfit fairy-outfit--quill">
        <path fill="#f8eed6" stroke="#c9a24b" strokeWidth="0.45" d="M6.6,3 C9.4,-4 12.6,-10.5 16,-16 C11.5,-13 8.3,-6.5 6.6,3 Z" />
        <path d="M6.6,3 L13.5,-12.5" stroke="#c9a24b" strokeWidth="0.45" />
        <path d="M6.6,3 L5.8,5.4" stroke="#5a3d22" strokeWidth="0.8" strokeLinecap="round" />
      </g>

      <g className="fairy-outfit fairy-outfit--lantern">
        <circle className="fairy__lantern-glow" cx="-14.5" cy="10" r="7" fill="#ffc46b" opacity="0.35" />
        <path d="M-7.2,2 C-10,2.5 -12.5,3.5 -14.5,5.8" stroke="#5a3d22" strokeWidth="0.5" fill="none" />
        <rect x="-17.1" y="5.8" width="5.2" height="1.2" rx="0.5" fill="#7a2a22" />
        <rect x="-16.7" y="6.8" width="4.4" height="6" rx="2" fill={`url(#${lanternGlow})`} />
        <rect x="-17.1" y="12.6" width="5.2" height="1.1" rx="0.5" fill="#7a2a22" />
      </g>
    </svg>
  );
}
