/*
 * Props for the Dressing Table, drawn in code for this project: an oval mirror, a string of fairy
 * lights, a blush diary, a perfume bottle, a cup of chai, a little plant, a hair clip and stickers.
 * All decorative (aria-hidden); the interactive parts wrap them in buttons.
 */

export function FairyLights() {
  const bulbs = Array.from({ length: 15 }, (_, i) => {
    const x = 20 + i * 68;
    // The wire sags between the two hooks.
    const y = 22 + Math.sin((i / 14) * Math.PI) * 46 + (i % 2 ? 6 : 0);
    return { x, y, i };
  });
  return (
    <svg className="fairy-lights" viewBox="0 0 1000 110" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={`M0 14 ${bulbs.map((b) => `L${b.x} ${b.y - 6}`).join(' ')} L1000 14`} fill="none" stroke="#8a7a6a" strokeWidth="1.6" />
      {bulbs.map((b) => (
        <g key={b.i} className="fairy-lights__bulb" style={{ animationDelay: `${(b.i % 5) * -0.9}s` }}>
          <circle cx={b.x} cy={b.y + 6} r="14" fill="#ffd98a" opacity="0.35" />
          <rect x={b.x - 3} y={b.y - 7} width="6" height="5" rx="1" fill="#b9a58c" />
          <ellipse cx={b.x} cy={b.y + 5} rx="5" ry="7" fill="#fff1c4" />
        </g>
      ))}
    </svg>
  );
}

export function MirrorFrame() {
  return (
    <svg className="mirror__frame" viewBox="0 0 320 380" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="mirror-glass" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#fdfbff" />
          <stop offset="0.55" stopColor="#e9e2f3" />
          <stop offset="1" stopColor="#cfc3e2" />
        </radialGradient>
        <linearGradient id="mirror-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dfa4" />
          <stop offset="0.5" stopColor="#d6ad5c" />
          <stop offset="1" stopColor="#f3d793" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="190" rx="150" ry="178" fill="url(#mirror-gold)" />
      <ellipse cx="160" cy="190" rx="138" ry="166" fill="none" stroke="#b8893c" strokeWidth="1.5" opacity="0.7" />
      <ellipse cx="160" cy="190" rx="130" ry="158" fill="url(#mirror-glass)" />
      {/* a soft blurred reflection of the fairy lights, never a face */}
      <g opacity="0.7">
        {[70, 110, 150, 190, 230].map((x, i) => (
          <circle key={x} cx={x + 10} cy={70 + Math.sin(i) * 10} r="9" fill="#ffe7b0" opacity="0.6" />
        ))}
      </g>
      <path d="M78 120 Q96 70 150 54" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity="0.55" fill="none" />
      <path d="M86 156 Q94 128 112 110" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.45" fill="none" />
      {/* little gold bow at the top of the frame */}
      <g transform="translate(160 14)">
        <path d="M0 0 C-22 -16 -34 6 -16 10 Z" fill="#e6c27a" stroke="#b8893c" strokeWidth="1" />
        <path d="M0 0 C22 -16 34 6 16 10 Z" fill="#e6c27a" stroke="#b8893c" strokeWidth="1" />
        <circle r="5" fill="#d6ad5c" />
      </g>
    </svg>
  );
}

export function DiaryCover() {
  return (
    <svg className="diary__cover-art" viewBox="0 0 300 380" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="diary-linen" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 3 H6 M3 0 V6" stroke="#e9a9b8" strokeWidth="0.6" opacity="0.6" />
        </pattern>
      </defs>
      <rect x="6" y="6" width="288" height="368" rx="14" fill="#f2b8c6" />
      <rect x="6" y="6" width="288" height="368" rx="14" fill="url(#diary-linen)" />
      <rect x="6" y="6" width="26" height="368" rx="10" fill="#e59fb1" />
      <rect x="58" y="70" width="196" height="120" rx="10" fill="#fff6ea" stroke="#e6c27a" strokeWidth="3" />
      <rect x="66" y="78" width="180" height="104" rx="7" fill="none" stroke="#e6c27a" strokeWidth="1" strokeDasharray="3 4" />
      {/* pressed flower on the cover */}
      <g transform="translate(156 268)">
        <path d="M0 40 C-2 20 2 6 0 -6" stroke="#8fae74" strokeWidth="2" fill="none" />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-20" rx="7" ry="13" fill="#fff6ea" opacity="0.9" transform={`rotate(${a} 0 -6)`} />
        ))}
        <circle cy="-6" r="5" fill="#e6c27a" />
      </g>
      {/* the satin ribbon bookmark */}
      <path d="M220 6 V396 L232 384 L244 396 V6 Z" fill="#c9b6e4" />
      <path d="M226 6 V380" stroke="#b49ed6" strokeWidth="1" />
      {/* elastic strap */}
      <rect x="268" y="6" width="10" height="368" fill="#d98aa0" />
    </svg>
  );
}

export function Perfume() {
  return (
    <svg className="prop prop--perfume" viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <ellipse cx="60" cy="140" rx="44" ry="8" fill="#000" opacity="0.08" />
      <rect x="18" y="52" width="84" height="86" rx="22" fill="#f3dbe6" opacity="0.85" stroke="#e1b7c9" strokeWidth="2" />
      <rect x="26" y="70" width="68" height="60" rx="16" fill="#f7b9cd" opacity="0.6" />
      <rect x="46" y="34" width="28" height="20" rx="4" fill="#e6c27a" />
      <ellipse cx="60" cy="24" rx="20" ry="14" fill="#f4c6d0" stroke="#e1a7b9" strokeWidth="1.5" />
      <path d="M30 66 Q34 56 46 56" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.8" />
      <circle className="prop__glint" cx="82" cy="78" r="4" fill="#fff" />
    </svg>
  );
}

export function Plant() {
  return (
    <svg className="prop prop--plant" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="34" fill="#f0d3c1" stroke="#d9b39b" strokeWidth="3" />
      <circle cx="60" cy="60" r="26" fill="#8a6a55" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
        <ellipse key={a} cx="60" cy={i % 2 ? 26 : 22} rx="11" ry="24" fill={i % 2 ? '#9cc184' : '#7fae6a'} transform={`rotate(${a} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="9" fill="#a8cf8e" />
    </svg>
  );
}

export function Chai() {
  return (
    <svg className="prop prop--chai" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="56" cy="62" r="46" fill="#fff6ea" stroke="#e8cdb6" strokeWidth="2" />
      <circle cx="56" cy="62" r="34" fill="#fffaf2" stroke="#ecd6c3" />
      <circle cx="56" cy="62" r="26" fill="#c98f63" />
      <circle cx="56" cy="62" r="26" fill="none" stroke="#a9714c" strokeWidth="2" />
      <ellipse cx="50" cy="56" rx="10" ry="5" fill="#e0b08a" opacity="0.8" />
      <path d="M90 50 Q110 52 108 70 Q106 84 88 80" fill="none" stroke="#fff6ea" strokeWidth="8" />
      <path d="M90 50 Q110 52 108 70 Q106 84 88 80" fill="none" stroke="#e8cdb6" strokeWidth="1.5" />
      <g className="prop__steam" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
        <path d="M48 60 Q40 44 52 34 Q62 26 52 12" />
        <path d="M64 62 Q72 46 62 36 Q54 26 64 14" />
      </g>
    </svg>
  );
}

export function HairClip() {
  return (
    <svg className="prop prop--clip" viewBox="0 0 120 50" aria-hidden="true" focusable="false">
      <rect x="6" y="14" width="108" height="22" rx="11" fill="#c9b6e4" />
      <rect x="14" y="20" width="92" height="10" rx="5" fill="#ddd0f0" />
      {[26, 46, 66, 86].map((x) => (
        <circle key={x} cx={x} cy="25" r="4" fill="#fff6ea" />
      ))}
    </svg>
  );
}

export function StarSticker({ color = '#e6c27a' }: { readonly color?: string }) {
  return (
    <svg className="prop prop--sticker" viewBox="0 0 60 60" aria-hidden="true" focusable="false">
      <path d="M30 4 L37 22 L56 23 L41 35 L46 54 L30 43 L14 54 L19 35 L4 23 L23 22 Z" fill="#fff" />
      <path d="M30 10 L35.5 24 L50 25 L38.5 34 L42.5 48.5 L30 40 L17.5 48.5 L21.5 34 L10 25 L24.5 24 Z" fill={color} />
    </svg>
  );
}

export function PuffyHeart() {
  return (
    <svg className="puffy-heart" viewBox="0 0 80 72" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="heart-puff" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffd6e2" />
          <stop offset="0.5" stopColor="#f48aa8" />
          <stop offset="1" stopColor="#d9557c" />
        </radialGradient>
      </defs>
      <path d="M40 68 C12 50 2 34 4 20 C6 6 22 0 32 8 C36 11 38 14 40 17 C42 14 44 11 48 8 C58 0 74 6 76 20 C78 34 68 50 40 68 Z" fill="#fff" />
      <path
        d="M40 62 C16 46 8 32 10 21 C12 10 24 6 32 12 C36 15 38 19 40 22 C42 19 44 15 48 12 C56 6 68 10 70 21 C72 32 64 46 40 62 Z"
        fill="url(#heart-puff)"
      />
      <ellipse cx="24" cy="22" rx="6" ry="4" fill="#fff" opacity="0.75" transform="rotate(-30 24 22)" />
    </svg>
  );
}
