/** Original woodland scenery for Chapter 2, drawn in code (no traced or copied art). */
import { DOT_COLORS, f, GH, GROUND, GW, type ClumpKind } from './masks';

export function Ground() {
  return (
    <svg className="woods-ground" viewBox={`0 0 ${GW} ${GH}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="woods-ground-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1d2414" stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <path className="woods-ground__hill" d={GROUND.hill} />
      <path className="woods-ground__creek" d={GROUND.creek} />
      <path className="woods-ground__path" d={GROUND.path} />
      <path className="woods-ground__edge" d={GROUND.edge} fill="none" />
      <g className="woods-ground__dots">
        {GROUND.dots.map((d, i) => (
          <ellipse key={i} cx={f(d.x)} cy={f(d.y)} rx="4" ry="3" fill={DOT_COLORS[d.c]} />
        ))}
      </g>
      <path d={GROUND.hill} fill="url(#woods-ground-shade)" />
    </svg>
  );
}

/** A small wooden footbridge over the creek. */
export function Bridge() {
  return (
    <svg viewBox="0 0 200 80" aria-hidden="true">
      <path d="M8 60 Q100 30 192 60" fill="none" stroke="#6e4a2e" strokeWidth="9" strokeLinecap="round" />
      <path d="M10 56 Q100 24 190 56 L190 64 Q100 36 10 64 Z" fill="#b07a4a" />
      {[24, 48, 72, 96, 120, 144, 168].map((x) => (
        <path key={x} d={`M${x} ${60 - Math.sin((x / 200) * Math.PI) * 24} v-30`} stroke="#7a5233" strokeWidth="5" strokeLinecap="round" />
      ))}
      <path d="M20 28 Q100 0 180 28" fill="none" stroke="#8b5e3c" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- foreground flowers (parallax layer in front of the path) ---------- */

export function FlowerClump({ kind }: { readonly kind: ClumpKind }) {
  switch (kind) {
    case 'blossom':
      return (
        <svg viewBox="0 0 120 150" aria-hidden="true">
          <g className="sway">
            <path d="M40 150 Q38 100 30 60 M60 150 Q62 90 72 40 M80 150 Q84 110 96 78" stroke="#4f6b3a" strokeWidth="3" fill="none" />
            <path d="M48 120 q-18 -8 -22 -24 q18 4 22 24z M66 110 q16 -10 26 -6 q-10 14 -26 6z" fill="#6c8b4f" />
            {[
              [30, 58, 13],
              [72, 38, 15],
              [96, 76, 12],
            ].map(([x = 0, y = 0, r = 0]) => (
              <g key={x}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse
                    key={a}
                    cx={x + Math.cos((a * Math.PI) / 180) * r * 0.6}
                    cy={y + Math.sin((a * Math.PI) / 180) * r * 0.6}
                    rx={r * 0.55}
                    ry={r * 0.42}
                    transform={`rotate(${a} ${x + Math.cos((a * Math.PI) / 180) * r * 0.6} ${y + Math.sin((a * Math.PI) / 180) * r * 0.6})`}
                    fill="#e7a0a8"
                    opacity="0.92"
                  />
                ))}
                <circle cx={x} cy={y} r={r * 0.28} fill="#f2c879" />
              </g>
            ))}
          </g>
        </svg>
      );
    case 'lavender':
      return (
        <svg viewBox="0 0 120 170" aria-hidden="true">
          <g className="sway">
            {[30, 50, 66, 84].map((x, i) => (
              <g key={x}>
                <path d={`M${x} 170 Q${x + (i % 2 ? 6 : -6)} 110 ${x + (i % 2 ? 10 : -8)} ${50 + i * 8}`} stroke="#5f7a49" strokeWidth="2.5" fill="none" />
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <ellipse
                    key={k}
                    cx={x + (i % 2 ? 10 : -8) - (k * (i % 2 ? 10 : -8)) / 18}
                    cy={50 + i * 8 + k * 9}
                    rx={5.5 - k * 0.3}
                    ry="5"
                    fill={k % 2 ? '#8e7cc0' : '#a996d6'}
                  />
                ))}
              </g>
            ))}
          </g>
        </svg>
      );
    case 'daisy':
      return (
        <svg viewBox="0 0 120 130" aria-hidden="true">
          <g className="sway">
            <path d="M36 130 Q34 90 40 64 M74 130 Q80 96 86 76 M58 130 Q56 108 54 96" stroke="#4f6b3a" strokeWidth="2.5" fill="none" />
            {[
              [40, 62],
              [86, 74],
              [54, 94],
            ].map(([x = 0, y = 0]) => (
              <g key={x}>
                {Array.from({ length: 10 }, (_, k) => k * 36).map((a) => (
                  <ellipse key={a} cx={x} cy={y - 8} rx="3" ry="7.5" fill="#fbf6ea" transform={`rotate(${a} ${x} ${y})`} />
                ))}
                <circle cx={x} cy={y} r="4.5" fill="#e9b84a" />
              </g>
            ))}
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 140 120" aria-hidden="true">
          <g className="sway">
            {[
              [70, -30],
              [70, 0],
              [70, 32],
            ].map(([x = 0, a = 0]) => (
              <g key={a} transform={`rotate(${a} ${x} 120)`}>
                <path d={`M${x} 120 Q${x - 4} 70 ${x} 14`} stroke="#4c6a37" strokeWidth="2.5" fill="none" />
                {Array.from({ length: 9 }, (_, k) => k).map((k) => (
                  <g key={k}>
                    <ellipse cx={x - 10 + k * 0.4} cy={108 - k * 11} rx={11 - k} ry="3.6" fill="#5f8a4b" transform={`rotate(-18 ${x} ${108 - k * 11})`} />
                    <ellipse cx={x + 10 - k * 0.4} cy={108 - k * 11} rx={11 - k} ry="3.6" fill="#6c9a55" transform={`rotate(18 ${x} ${108 - k * 11})`} />
                  </g>
                ))}
              </g>
            ))}
          </g>
        </svg>
      );
  }
}

/* ---------- small life: butterflies, leaves, clouds ---------- */

export function Butterfly({ hue }: { readonly hue: string }) {
  return (
    <svg viewBox="0 0 40 32" aria-hidden="true">
      <g className="butterfly__wing butterfly__wing--l">
        <path d="M20 16 C10 2 0 4 3 14 C5 20 14 20 20 16 Z" fill={hue} />
        <path d="M20 17 C12 22 6 30 12 30 C17 30 19 24 20 17 Z" fill={hue} opacity="0.8" />
      </g>
      <g className="butterfly__wing butterfly__wing--r">
        <path d="M20 16 C30 2 40 4 37 14 C35 20 26 20 20 16 Z" fill={hue} />
        <path d="M20 17 C28 22 34 30 28 30 C23 30 21 24 20 17 Z" fill={hue} opacity="0.8" />
      </g>
      <path d="M20 10 V26" stroke="#3b2a1e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Leaf({ color }: { readonly color: string }) {
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true">
      <path d="M2 10 C8 0 22 0 28 10 C22 20 8 20 2 10 Z" fill={color} />
      <path d="M3 10 H26" stroke="#3f5530" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function Cloud() {
  return (
    <svg viewBox="0 0 220 80" aria-hidden="true">
      <path
        d="M20 66 C2 66 4 44 24 44 C22 24 50 16 64 30 C72 8 112 6 120 30 C134 18 162 22 162 42 C184 36 206 50 196 66 Z"
        fill="currentColor"
      />
    </svg>
  );
}

