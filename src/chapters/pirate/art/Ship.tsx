import { useId } from 'react';

/**
 * The hero galleon, side view, bow to the right. Original SVG drawn for this project:
 * weathered brown hull, cream sails, a stern lantern that glows at night (`--night`).
 * The crow's nest carries the fairy's perch.
 */
export function Ship() {
  const id = useId();
  const glow = `${id}-glow`;
  const sail = `${id}-sail`;
  const hull = `${id}-hull`;
  return (
    <svg className="ship-art" viewBox="0 0 300 250" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#ffd08a" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={sail} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9c8a0" />
          <stop offset="0.45" stopColor="#f3e8cc" />
          <stop offset="1" stopColor="#d2bf95" />
        </linearGradient>
        <linearGradient id={hull} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4527" />
          <stop offset="1" stopColor="#3a2414" />
        </linearGradient>
      </defs>

      {/* Lantern glow sits behind everything so it lights the sails from inside. */}
      <g className="ship-art__night">
        <circle cx="14" cy="136" r="34" fill={`url(#${glow})`} />
        <ellipse cx="150" cy="120" rx="70" ry="60" fill={`url(#${glow})`} opacity="0.35" />
      </g>

      {/* masts and rigging */}
      <g stroke="#3a2414" strokeLinecap="round">
        <path d="M150 14 V178 M222 38 V178 M87 58 V172" strokeWidth="4" />
        <path d="M150 20 L24 140 M150 20 L282 160 M222 40 L296 142 M87 60 L20 150" strokeWidth="0.8" opacity="0.55" />
        <path d="M120 44 H180 M110 92 H190 M202 62 H242 M194 104 H250 M72 74 H102" strokeWidth="2.4" />
        <path d="M276 160 L298 138" strokeWidth="3" />
      </g>

      {/* sails sway gently (CSS) */}
      <g className="ship-art__sails">
        <g className="ship-art__sail ship-art__sail--main" fill={`url(#${sail})`} stroke="#b8a273" strokeWidth="0.8">
          <path d="M122 45 Q150 52 178 45 L181 86 Q150 97 119 86 Z" />
          <path d="M112 93 Q150 100 188 93 L192 146 Q150 162 108 146 Z" />
        </g>
        <g className="ship-art__sail ship-art__sail--fore" fill={`url(#${sail})`} stroke="#b8a273" strokeWidth="0.8">
          <path d="M204 63 Q222 67 240 63 L243 97 Q222 105 201 97 Z" />
          <path d="M196 105 Q222 110 248 105 L251 150 Q222 162 193 150 Z" />
          <path d="M226 64 L294 142 L232 140 Q240 100 226 64 Z" />
        </g>
        <g className="ship-art__sail ship-art__sail--mizzen" fill={`url(#${sail})`} stroke="#b8a273" strokeWidth="0.8">
          <path d="M74 75 Q87 79 100 75 L102 104 Q87 110 72 104 Z" />
          <path d="M86 110 L86 150 L44 150 Q56 126 86 110 Z" />
        </g>
        {/* seams and a few patches: weathered canvas */}
        <path d="M150 52 V95 M150 100 V160 M222 67 V104 M222 110 V160" stroke="#c4b08a" strokeWidth="0.7" opacity="0.7" />
        <rect x="160" y="118" width="12" height="10" fill="#e0cfa7" stroke="#b8a273" strokeWidth="0.6" transform="rotate(-4 166 123)" />
      </g>

      {/* flags */}
      <path className="ship-art__flag" d="M151 14 L178 20 L151 27 Z" fill="#7a1f2b" />
      <path className="ship-art__flag" d="M223 38 L242 43 L223 48 Z" fill="#d4a64a" />
      <path className="ship-art__flag" d="M88 58 L104 62 L88 66 Z" fill="#1fa39a" />

      {/* crow's nest: the fairy perches just above it */}
      <rect x="140" y="30" width="20" height="9" rx="2" fill="#4a2e1a" />
      <circle cx="150" cy="31" r="1" fill="none" data-fairy-perch="chapter" data-fairy-placement="top" />

      {/* hull */}
      <path d="M18 142 Q22 134 32 134 L72 137 L74 172 L18 168 Z" fill="#553621" />
      <path d="M18 168 L60 172 L236 176 Q262 172 282 158 L276 184 Q262 214 228 228 L76 230 Q42 224 30 200 Z" fill={`url(#${hull})`} />
      <path d="M26 186 L238 190 Q262 186 278 172" fill="none" stroke="#c9a24b" strokeWidth="2.5" />
      <path d="M34 206 L232 208 M40 218 L226 220" stroke="#2c1a0e" strokeWidth="1" opacity="0.6" />
      <g fill="#24150b">
        {[92, 118, 144, 170, 196, 222].map((x) => (
          <rect key={x} x={x} y="194" width="9" height="7" rx="1" />
        ))}
      </g>
      {/* stern windows and lantern light up at night */}
      <g fill="#2a1a0e">
        <rect x="28" y="146" width="8" height="9" rx="1" />
        <rect x="42" y="146" width="8" height="9" rx="1" />
        <rect x="56" y="146" width="8" height="9" rx="1" />
      </g>
      <g className="ship-art__night" fill="#ffc861">
        <rect x="28" y="146" width="8" height="9" rx="1" />
        <rect x="42" y="146" width="8" height="9" rx="1" />
        <rect x="56" y="146" width="8" height="9" rx="1" />
      </g>
      <path d="M14 124 V130" stroke="#3a2414" strokeWidth="1.5" />
      <rect x="9" y="130" width="10" height="13" rx="2" fill="#d4a64a" stroke="#6b4527" strokeWidth="1.2" />
      <rect x="11" y="132" width="6" height="9" rx="1" fill="#fff0c0" className="ship-art__flame" />
    </svg>
  );
}
