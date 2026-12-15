import { useId } from 'react';

/**
 * The project islands. Original SVG drawn for this project (inspired by the mood boards, not copied).
 * Each viewBox is 320 x 220 with the waterline near y = 196, so the base sits in the sea.
 */

/** Heaven Fashion: a colourful market island in a bright turquoise bay. */
export function MarketIsle() {
  const id = useId();
  const stripes = (name: string, a: string, b: string) => (
    <pattern id={`${id}-${name}`} width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="6" height="12" fill={a} />
      <rect x="6" width="6" height="12" fill={b} />
    </pattern>
  );
  return (
    <svg className="isle-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <defs>
        {stripes('a', '#d6536a', '#fbefd8')}
        {stripes('b', '#1fa39a', '#fbefd8')}
        {stripes('c', '#f2c879', '#e07b39')}
      </defs>
      <ellipse cx="160" cy="200" rx="160" ry="14" fill="#8fe0d6" opacity="0.55" />
      <path d="M58 178 Q110 86 186 112 Q236 92 272 176 Z" fill="#5f8a4b" />
      <path d="M90 170 Q128 118 170 128 Q150 150 150 176 Z" fill="#74a35a" />
      <path d="M8 200 Q60 160 160 156 Q262 158 312 200 Z" fill="#ecd29a" />
      <path d="M40 196 Q120 178 220 184 Q270 186 300 198 Z" fill="#d9b97c" opacity="0.8" />
      {/* palms */}
      <g fill="none" stroke="#7a5532" strokeWidth="5" strokeLinecap="round">
        <path d="M60 182 Q54 140 70 104" />
        <path d="M262 184 Q272 150 256 116" />
      </g>
      <g fill="#3f7a3a">
        <path d="M70 104 Q44 96 26 112 Q48 100 70 108 Z" />
        <path d="M70 104 Q92 86 114 96 Q90 96 72 108 Z" />
        <path d="M70 104 Q60 80 40 74 Q66 82 74 104 Z" />
        <path d="M70 104 Q86 112 98 132 Q82 116 68 108 Z" />
        <path d="M256 116 Q232 106 214 118 Q236 110 256 120 Z" />
        <path d="M256 116 Q276 98 300 104 Q276 106 258 120 Z" />
        <path d="M256 116 Q250 92 268 80 Q258 98 260 118 Z" />
      </g>
      {/* market stalls with striped awnings */}
      {[
        { x: 92, p: 'a' },
        { x: 146, p: 'b' },
        { x: 200, p: 'c' },
      ].map(({ x, p }) => (
        <g key={x}>
          <rect x={x + 4} y="150" width="40" height="30" fill="#8a5a35" />
          <rect x={x + 8} y="160" width="32" height="12" fill="#f6e3b5" />
          <circle cx={x + 14} cy="166" r="3" fill="#e5484d" />
          <circle cx={x + 24} cy="166" r="3" fill="#f2c94c" />
          <circle cx={x + 34} cy="166" r="3" fill="#7fbf5a" />
          <path d={`M${x} 152 L${x + 6} 136 L${x + 42} 136 L${x + 48} 152 Z`} fill={`url(#${id}-${p})`} stroke="#6b4527" strokeWidth="1" />
          <path d={`M${x} 152 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0 q4 5 8 0`} fill="#fbefd8" stroke="#6b4527" strokeWidth="0.6" />
        </g>
      ))}
      {/* bunting and lanterns */}
      <path d="M72 120 Q160 150 254 124" fill="none" stroke="#6b4527" strokeWidth="1" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const t = (i + 0.5) / 9;
        const x = 72 + 182 * t;
        const y = 120 + Math.sin(Math.PI * t) * 26 + t * 4;
        const colors = ['#d6536a', '#f2c879', '#1fa39a', '#9c8ac7'];
        return <path key={i} d={`M${x - 5} ${y} L${x + 5} ${y} L${x} ${y + 9} Z`} fill={colors[i % colors.length]} />;
      })}
      <g className="isle-art__lights">
        <circle cx="124" cy="140" r="4" fill="#ffd08a" />
        <circle cx="196" cy="140" r="4" fill="#ffd08a" />
      </g>
    </svg>
  );
}

/** RAG Chatbot: a library island at sunset, stacked books, floating pages and a lighthouse lamp. */
export function LibraryIsle() {
  const id = useId();
  const books = [
    // x, y, w, h, colour: stacked towers of books
    [70, 160, 70, 14, '#7a1f2b'],
    [74, 146, 62, 14, '#1f5f5a'],
    [68, 132, 72, 14, '#c9a24b'],
    [78, 118, 56, 14, '#3b5ba9'],
    [72, 104, 66, 14, '#5a3820'],
    [150, 166, 60, 12, '#3b5ba9'],
    [146, 154, 66, 12, '#7a1f2b'],
    [154, 142, 52, 12, '#e0cfa7'],
  ] as const;
  return (
    <svg className="isle-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-lamp`}>
          <stop offset="0" stopColor="#fff2c4" />
          <stop offset="0.4" stopColor="#ffc861" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="202" rx="150" ry="10" fill="#f7a65a" opacity="0.35" />
      <path d="M18 202 Q40 168 96 172 Q150 160 214 170 Q268 168 304 202 Z" fill="#5a4757" />
      <path d="M40 200 Q100 182 170 186 Q240 184 290 200 Z" fill="#433443" />
      {books.map(([x, y, w, h, c], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="2" fill={c} />
          <path d={`M${x + 6} ${y + 3} H${x + w - 6} M${x + 6} ${y + h - 3} H${x + w - 6}`} stroke="#f3e2b8" strokeWidth="1" opacity="0.7" />
        </g>
      ))}
      {/* an open book on top */}
      <path d="M78 104 Q96 94 106 102 Q116 94 134 104 L134 108 Q116 100 106 106 Q96 100 78 108 Z" fill="#f6ecd2" stroke="#c4b08a" strokeWidth="0.8" />
      {/* lighthouse */}
      <circle cx="252" cy="58" r="46" fill={`url(#${id}-lamp)`} className="isle-art__lamp" />
      <path d="M238 178 L244 72 L260 72 L266 178 Z" fill="#f3e9d2" />
      <path d="M240 150 L264 150 L265 166 L239 166 Z M242 112 L262 112 L263 128 L241 128 Z" fill="#7a1f2b" />
      <rect x="240" y="60" width="24" height="14" rx="2" fill="#ffd77a" />
      <path d="M236 60 L252 46 L268 60 Z" fill="#3a2414" />
      {/* floating pages drift (CSS) */}
      <g className="isle-art__pages" fill="#fbf3dc" stroke="#d8c69c" strokeWidth="0.6">
        <path d="M118 66 l16 -4 l3 12 l-16 4 Z" />
        <path d="M168 80 l14 3 l-2 12 l-14 -3 Z" />
        <path d="M200 52 l12 -6 l5 10 l-12 6 Z" />
      </g>
    </svg>
  );
}

/**
 * Glaucoma Detection: an underwater ruin with a giant eye-shaped stone and corals
 * glowing in Grad-CAM colours. Sits on the sea floor; the bottom edge is the seabed.
 */
export function SunkenRuin() {
  const id = useId();
  return (
    <svg className="isle-art isle-art--ruin" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-heat`}>
          <stop offset="0" stopColor="#f2c94c" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#e5484d" stopOpacity="0.45" />
          <stop offset="1" stopColor="#e5484d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-iris`}>
          <stop offset="0" stopColor="#0f2f36" />
          <stop offset="0.35" stopColor="#1f6f6a" />
          <stop offset="0.7" stopColor="#3fb27f" />
          <stop offset="1" stopColor="#7c9b8f" />
        </radialGradient>
      </defs>
      <path d="M0 220 Q60 186 160 190 Q260 186 320 220 Z" fill="#7d8f78" />
      {/* broken columns and an arch */}
      <g fill="#93ada4" stroke="#6f8a83" strokeWidth="1">
        <rect x="28" y="118" width="20" height="80" />
        <path d="M26 118 h24 v-8 h-24 Z" />
        <path d="M270 140 h20 v56 h-20 Z" />
        <path d="M268 140 l12 -14 l12 14 Z" />
        <path d="M60 196 V132 Q60 96 96 96 L96 108 Q72 110 72 132 V196 Z" />
      </g>
      {/* the eye stone */}
      <g className="isle-art__eye">
        <path d="M96 150 Q160 82 224 150 Q160 214 96 150 Z" fill="#a9bcb4" stroke="#6f8a83" strokeWidth="2" />
        <circle cx="160" cy="150" r="30" fill={`url(#${id}-iris)`} />
        <circle cx="160" cy="150" r="11" fill="#07191d" />
        <circle cx="168" cy="142" r="4" fill="#e8fff8" opacity="0.8" />
      </g>
      {/* Grad-CAM corals: red, yellow and green, softly glowing (CSS) */}
      <g className="isle-art__heat">
        <circle cx="120" cy="196" r="34" fill={`url(#${id}-heat)`} />
        <circle cx="232" cy="198" r="28" fill={`url(#${id}-heat)`} />
      </g>
      <g strokeLinecap="round" fill="none" strokeWidth="5">
        <path d="M112 206 Q108 186 118 176 M118 190 Q126 182 130 172" stroke="#e5484d" />
        <path d="M228 208 Q226 190 236 182 M232 196 Q222 186 220 178" stroke="#f2c94c" />
        <path d="M250 208 Q256 192 250 180" stroke="#3fb27f" />
        <path d="M90 210 Q84 196 92 186" stroke="#3fb27f" />
      </g>
      <g className="isle-art__weed" fill="none" stroke="#2f7a5a" strokeWidth="3" strokeLinecap="round">
        <path d="M14 214 Q8 190 18 170 Q26 150 16 132" />
        <path d="M300 214 Q306 194 298 176" />
      </g>
    </svg>
  );
}

/** Doc-Saab: a lighthouse-and-infirmary island on a calm moonlit harbour. */
export function LighthouseIsle() {
  const id = useId();
  return (
    <svg className="isle-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-lamp`}>
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset="0.35" stopColor="#ffd08a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff2c4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff2c4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="isle-art__beam" d="M226 42 L320 10 L320 70 Z" fill={`url(#${id}-beam)`} />
      <path d="M6 202 Q40 150 110 146 Q170 120 236 130 Q290 140 314 202 Z" fill="#2b3a4a" />
      <path d="M30 200 Q90 176 160 178 Q240 172 296 200 Z" fill="#223042" />
      {/* infirmary: a warm house with a heart-and-pulse sign */}
      <rect x="70" y="120" width="96" height="46" fill="#e9e1cf" />
      <path d="M62 122 L118 92 L174 122 Z" fill="#7a1f2b" />
      <g fill="#ffcf73" className="isle-art__lights">
        <rect x="80" y="132" width="12" height="12" rx="1" />
        <rect x="100" y="132" width="12" height="12" rx="1" />
        <rect x="144" y="132" width="12" height="12" rx="1" />
        <rect x="122" y="142" width="14" height="24" rx="2" />
      </g>
      <circle cx="118" cy="110" r="9" fill="#f3e9d2" />
      <path d="M118 116 l-6 -6 a3.5 3.5 0 0 1 6 -4 a3.5 3.5 0 0 1 6 4 Z" fill="#d6336c" />
      {/* lighthouse */}
      <circle cx="226" cy="46" r="44" fill={`url(#${id}-lamp)`} className="isle-art__lamp" />
      <path d="M212 164 L218 58 L234 58 L240 164 Z" fill="#f3e9d2" />
      <path d="M214 132 L238 132 L239 146 L213 146 Z M216 96 L236 96 L237 108 L215 108 Z" fill="#1f7a5a" />
      <rect x="214" y="44" width="24" height="16" rx="2" fill="#ffe29a" />
      <path d="M210 44 L226 30 L242 44 Z" fill="#14202d" />
      {/* calm harbour: a pier with lanterns and their reflections */}
      <path d="M150 190 H270" stroke="#5a3820" strokeWidth="4" />
      {[160, 196, 232, 266].map((x) => (
        <g key={x}>
          <path d={`M${x} 190 V202`} stroke="#5a3820" strokeWidth="3" />
          <circle cx={x} cy="182" r="3.5" fill="#ffd08a" className="isle-art__lights" />
          <ellipse cx={x} cy="208" rx="3" ry="7" fill="#ffd08a" opacity="0.35" />
        </g>
      ))}
    </svg>
  );
}

/** Hospital Management System: a sunlit coastal clinic with a medical cross and rescue pier. */
export function HospitalIsle() {
  return (
    <svg className="isle-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <ellipse cx="160" cy="200" rx="152" ry="12" fill="#8fe0d6" opacity="0.45" />
      <path d="M22 200 Q72 152 162 154 Q248 152 298 200 Z" fill="#e5d3a3" />
      <path d="M48 182 Q98 134 162 140 Q222 134 270 182 Z" fill="#639a67" />
      {/* main hospital pavilion */}
      <rect x="78" y="106" width="136" height="66" rx="3" fill="#f7f4eb" stroke="#c8c2b2" strokeWidth="1" />
      <rect x="196" y="124" width="38" height="48" rx="2" fill="#ebe6d8" stroke="#c8c2b2" strokeWidth="1" />
      <path d="M70 108 L146 72 L222 108 Z" fill="#1b6b84" />
      <path d="M196 124 L218 110 L240 124 Z" fill="#23829e" />
      {/* red cross emblem */}
      <circle cx="146" cy="94" r="11" fill="#fffaf0" stroke="#1b6b84" strokeWidth="1.5" />
      <path d="M143 87 H149 V91 H153 V97 H149 V101 H143 V97 H139 V91 H143 Z" fill="#d94848" />
      {/* arched reception windows & entrance */}
      <g fill="#7fd0de" className="isle-art__lights">
        <rect x="92" y="122" width="16" height="22" rx="8" />
        <rect x="116" y="122" width="16" height="22" rx="8" />
        <rect x="160" y="122" width="16" height="22" rx="8" />
        <rect x="184" y="122" width="16" height="22" rx="8" />
        <rect x="208" y="136" width="14" height="18" rx="2" />
      </g>
      <rect x="136" y="140" width="20" height="32" rx="10" fill="#14364a" />
      {/* ambulance skiff at the pier */}
      <path d="M220 188 H292" stroke="#6b4527" strokeWidth="4" />
      <path d="M236 188 V200 M274 188 V200" stroke="#4a2e1a" strokeWidth="3" />
      <path d="M244 196 L288 196 L282 206 L250 206 Z" fill="#f7f4eb" stroke="#1b6b84" strokeWidth="1" />
      <rect x="258" y="188" width="16" height="8" rx="2" fill="#e5484d" />
      {/* palm beside the clinic */}
      <path d="M56 178 Q48 144 60 114" fill="none" stroke="#7a5532" strokeWidth="4" strokeLinecap="round" />
      <g fill="#3f7a3a">
        <path d="M60 114 Q36 106 24 120 Q44 112 60 118 Z" />
        <path d="M60 114 Q82 100 98 110 Q78 108 62 118 Z" />
        <path d="M60 114 Q52 92 38 88 Q56 96 62 114 Z" />
      </g>
    </svg>
  );
}

/** Flappy Bird RL: a sunset cliffside sky-arcade island with pipe arches and a soaring bird spire. */
export function SkywingIsle() {
  return (
    <svg className="isle-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <ellipse cx="160" cy="200" rx="146" ry="11" fill="#f2a65a" opacity="0.35" />
      <path d="M22 202 Q66 146 160 150 Q254 146 298 202 Z" fill="#c9884c" />
      <path d="M44 188 Q106 148 164 154 Q230 148 276 188 Z" fill="#5b8e46" />
      {/* arcade emerald pipe towers */}
      <g stroke="#255427" strokeWidth="1.5">
        <rect x="86" y="114" width="30" height="58" fill="#4aa84f" />
        <rect x="80" y="104" width="42" height="12" rx="2" fill="#63c768" />
        <rect x="206" y="122" width="28" height="50" fill="#4aa84f" />
        <rect x="200" y="112" width="40" height="12" rx="2" fill="#63c768" />
      </g>
      {/* central wooden observation spire & golden RL bird */}
      <path d="M138 174 L148 86 H172 L182 174 Z" fill="#7a4e2a" stroke="#4a2e1a" strokeWidth="1.2" />
      <rect x="142" y="80" width="36" height="10" rx="2" fill="#c9a24b" />
      {/* flapping bird */}
      <g transform="translate(160 54)">
        <ellipse cx="0" cy="0" rx="16" ry="12" fill="#f5c842" stroke="#7a4e12" strokeWidth="1.4" />
        <ellipse cx="-5" cy="2" rx="8" ry="5" fill="#fff5cf" />
        <circle cx="8" cy="-4" r="4.5" fill="#ffffff" />
        <circle cx="9.5" cy="-4" r="2" fill="#1c1410" />
        <path d="M14 0 L24 3 L14 6 Z" fill="#e06d32" />
        <path d="M-12 -2 Q-26 -14 -20 4 Q-12 6 -6 0 Z" fill="#ffe680" stroke="#7a4e12" strokeWidth="1" />
      </g>
      {/* floating reward rings */}
      <g fill="none" stroke="#ffd27a" strokeWidth="2" opacity="0.85" className="isle-art__pages">
        <circle cx="62" cy="78" r="7" />
        <circle cx="256" cy="84" r="6" />
      </g>
    </svg>
  );
}

/** Snake Game AI: a twilight rocky atoll with a glowing emerald serpent monolith and grid orbs. */
export function SerpentIsle() {
  const id = useId();
  return (
    <svg className="isle-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-orb`}>
          <stop offset="0" stopColor="#ff8a8a" />
          <stop offset="0.55" stopColor="#e5484d" />
          <stop offset="1" stopColor="#7a1f2b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="200" rx="150" ry="12" fill="#3ee0a0" opacity="0.28" />
      <path d="M18 202 Q68 156 160 158 Q252 156 302 202 Z" fill="#2d4048" />
      <path d="M44 196 Q110 170 160 172 Q220 170 280 196 Z" fill="#1e2d34" />
      {/* ancient grid-carved stone tablet */}
      <rect x="92" y="88" width="136" height="86" rx="8" fill="#3c5259" stroke="#233339" strokeWidth="2" />
      <g stroke="#54737a" strokeWidth="1" opacity="0.55">
        <path d="M114 94 V168 M136 94 V168 M158 94 V168 M180 94 V168 M202 94 V168" />
        <path d="M98 112 H222 M98 134 H222 M98 156 H222" />
      </g>
      {/* glowing emerald pixel serpent winding across the grid */}
      <g fill="#3ee0a0" stroke="#0e4a35" strokeWidth="1.2" className="isle-art__lights">
        <rect x="106" y="144" width="18" height="18" rx="4" />
        <rect x="128" y="144" width="18" height="18" rx="4" />
        <rect x="128" y="122" width="18" height="18" rx="4" />
        <rect x="150" y="122" width="18" height="18" rx="4" />
        <rect x="150" y="100" width="18" height="18" rx="4" />
        <rect x="172" y="100" width="20" height="18" rx="5" fill="#7cf7c4" />
      </g>
      <circle cx="186" cy="106" r="2" fill="#0d2219" />
      <circle cx="186" cy="112" r="2" fill="#0d2219" />
      {/* glowing apple target orb */}
      <circle cx="204" cy="146" r="14" fill={`url(#${id}-orb)`} className="isle-art__lamp" />
      <circle cx="204" cy="146" r="7" fill="#ff5c63" />
      {/* tropical ferns */}
      <g fill="#236b52">
        <path d="M62 184 Q40 156 54 134 Q62 158 72 184 Z" />
        <path d="M258 184 Q278 156 264 134 Q256 158 248 184 Z" />
      </g>
    </svg>
  );
}

/** Bespoke Atelier: a lantern-lit tailor's boutique pavilion with golden needle spire and mannequin window. */
export function AtelierIsle() {
  const id = useId();
  return (
    <svg className="isle-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`${id}-awning`} width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="7" height="14" fill="#7a1f2b" />
          <rect x="7" width="7" height="14" fill="#f6ead0" />
        </pattern>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#ffe49e" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="202" rx="154" ry="12" fill="#ffd08a" opacity="0.28" />
      <path d="M12 202 Q58 154 160 156 Q262 154 308 202 Z" fill="#3a2c2b" />
      <path d="M36 200 Q100 176 160 178 Q230 176 286 200 Z" fill="#2b2022" />
      {/* boutique pavilion */}
      <rect x="74" y="106" width="172" height="72" rx="4" fill="#f3e9d2" stroke="#5a3820" strokeWidth="1.5" />
      <path d="M64 108 L160 64 L256 108 Z" fill="#7a1f2b" stroke="#3a2414" strokeWidth="1.5" />
      {/* golden needle & thread spool weathervane */}
      <line x1="160" y1="64" x2="160" y2="28" stroke="#ffd27a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="160" cy="34" r="3" fill="none" stroke="#ffd27a" strokeWidth="1.8" />
      <path d="M160 36 Q182 44 176 58 Q168 68 190 74" fill="none" stroke="#f2c94c" strokeWidth="1.6" />
      <rect x="150" y="52" width="20" height="10" rx="2" fill="#c9a24b" />
      {/* striped boutique awning */}
      <path d="M78 134 L86 118 H234 L242 134 Z" fill={`url(#${id}-awning)`} stroke="#5a3820" strokeWidth="1" />
      {/* warm glowing showcase windows & mannequin silhouette */}
      <circle cx="116" cy="154" r="24" fill={`url(#${id}-glow)`} className="isle-art__lights" />
      <rect x="94" y="138" width="44" height="32" rx="4" fill="#ffd98a" stroke="#5a3820" strokeWidth="1.2" />
      <path d="M116 144 v18 M111 149 h10 l-2 10 h-6 Z" fill="#5a1f2b" stroke="#5a1f2b" strokeWidth="1" />
      <rect x="182" y="138" width="44" height="32" rx="4" fill="#ffd98a" stroke="#5a3820" strokeWidth="1.2" />
      <path d="M192 152 h24 M196 146 h16 M198 158 h12" stroke="#7a1f2b" strokeWidth="1.5" />
      <rect x="148" y="142" width="24" height="36" rx="12" fill="#4a2e1a" />
      {/* harbour lanterns */}
      <path d="M46 186 H274" stroke="#5a3820" strokeWidth="3.5" />
      {[56, 264].map((x) => (
        <g key={x}>
          <path d={`M${x} 186 V202`} stroke="#5a3820" strokeWidth="3" />
          <circle cx={x} cy="178" r="4" fill="#ffd08a" className="isle-art__lights" />
          <ellipse cx={x} cy="208" rx="4" ry="7" fill="#ffd08a" opacity="0.35" />
        </g>
      ))}
    </svg>
  );
}

/** Misty dawn harbour: a wooden dock in the foreground. */
export function HarbourDock() {
  return (
    <svg className="dock-art" viewBox="0 0 300 120" aria-hidden="true" focusable="false">
      <path d="M0 64 H230" stroke="#5a3820" strokeWidth="9" />
      <path d="M0 60 H230" stroke="#7a5532" strokeWidth="3" />
      {[16, 60, 104, 148, 192, 228].map((x) => (
        <rect key={x} x={x} y="56" width="8" height="64" fill="#4a2e1a" />
      ))}
      <path d="M232 56 V36 M226 36 H238" stroke="#4a2e1a" strokeWidth="4" />
      <rect x="40" y="38" width="18" height="18" rx="2" fill="#6b4527" />
      <rect x="62" y="44" width="14" height="12" rx="2" fill="#7a5532" />
      <path d="M232 40 Q262 70 280 120" fill="none" stroke="#c4b08a" strokeWidth="2" />
    </svg>
  );
}

/** The rival ship: black hull, black-and-red sails (small, on the horizon). */
export function RivalShip() {
  return (
    <svg className="rival-art" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <path d="M58 8 V76 M30 22 V74 M86 22 V74" stroke="#1c1410" strokeWidth="2.5" />
      <path d="M44 16 Q58 20 72 16 L74 40 Q58 46 42 40 Z" fill="#2a1d1d" />
      <path d="M40 44 Q58 49 76 44 L78 70 Q58 78 38 70 Z" fill="#8c1d2a" />
      <path d="M20 28 Q30 31 40 28 L41 50 Q30 54 19 50 Z" fill="#8c1d2a" />
      <path d="M76 28 Q86 31 96 28 L97 50 Q86 54 75 50 Z" fill="#2a1d1d" />
      <path d="M58 8 L70 12 L58 16 Z" fill="#8c1d2a" />
      <path d="M8 72 L112 72 Q106 92 88 94 L28 94 Q12 90 8 72 Z" fill="#1c1410" />
      <path d="M12 78 H108" stroke="#8c1d2a" strokeWidth="1.5" />
    </svg>
  );
}

export function Jellyfish({ hue = '#f2a8c0' }: { readonly hue?: string }) {
  return (
    <svg className="jelly-art" viewBox="0 0 40 70" aria-hidden="true" focusable="false">
      <path d="M4 24 Q20 -6 36 24 Q30 28 20 26 Q10 28 4 24 Z" fill={hue} opacity="0.75" />
      <g fill="none" stroke={hue} strokeWidth="1.4" opacity="0.6" strokeLinecap="round">
        <path d="M10 26 Q6 40 12 52 Q16 60 10 68" />
        <path d="M20 27 Q24 42 18 54 Q16 62 21 68" />
        <path d="M30 26 Q34 40 28 52 Q26 60 31 66" />
      </g>
    </svg>
  );
}

export function Clam({ open }: { readonly open: boolean }) {
  return (
    <svg className={`clam-art ${open ? 'is-open' : ''}`} viewBox="0 0 60 44" aria-hidden="true" focusable="false">
      <path d="M4 34 Q30 50 56 34 Q48 26 30 26 Q12 26 4 34 Z" fill="#c9a7b8" stroke="#8f6f80" strokeWidth="1" />
      <circle className="clam-art__pearl" cx="30" cy="30" r="6" fill="#f8f4ff" stroke="#d8cfe8" strokeWidth="1" />
      <path className="clam-art__lid" d="M4 34 Q12 10 30 10 Q48 10 56 34 Q48 28 30 28 Q12 28 4 34 Z" fill="#dcbccb" stroke="#8f6f80" strokeWidth="1" />
    </svg>
  );
}

/** The treasure chest at the end of the voyage. The lid swings open with `is-open`. */
export function Chest({ open }: { readonly open: boolean }) {
  return (
    <svg className={`chest-art ${open ? 'is-open' : ''}`} viewBox="0 0 160 130" aria-hidden="true" focusable="false">
      <ellipse cx="80" cy="120" rx="76" ry="9" fill="#1f140c" opacity="0.5" />
      <g className="chest-art__glow">
        <ellipse cx="80" cy="58" rx="66" ry="40" fill="#ffd77a" opacity="0.45" />
      </g>
      <rect x="18" y="62" width="124" height="56" rx="6" fill="#6b4527" stroke="#3a2414" strokeWidth="2" />
      <path d="M18 80 H142 M18 100 H142" stroke="#4a2e1a" strokeWidth="1.5" />
      <rect x="18" y="62" width="10" height="56" fill="#c9a24b" />
      <rect x="132" y="62" width="10" height="56" fill="#c9a24b" />
      <g fill="#f2c94c" className="chest-art__coins">
        <ellipse cx="54" cy="62" rx="9" ry="4" />
        <ellipse cx="74" cy="58" rx="9" ry="4" />
        <ellipse cx="96" cy="61" rx="9" ry="4" />
        <ellipse cx="112" cy="63" rx="7" ry="3" />
      </g>
      <g className="chest-art__lid">
        <path d="M14 64 Q14 26 80 26 Q146 26 146 64 Z" fill="#7a5532" stroke="#3a2414" strokeWidth="2" />
        <path d="M24 64 Q24 34 80 34 Q136 34 136 64" fill="none" stroke="#4a2e1a" strokeWidth="1.5" />
        <rect x="70" y="52" width="20" height="18" rx="3" fill="#c9a24b" stroke="#7a5a1d" strokeWidth="1.2" />
        <circle cx="80" cy="60" r="2.5" fill="#3a2414" />
      </g>
    </svg>
  );
}
