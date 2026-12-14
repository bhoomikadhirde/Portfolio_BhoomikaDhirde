/**
 * Original woodland animals for Chapter 2, drawn in code in a soft storybook style.
 * Each one carries a `data-forest-perch` marker where the fairy lands beside it.
 * Idle life (blinks, ear twitches, a turning owl head) is CSS animation and stops for reduced motion.
 */

const INK = 'ink';

function Eye({ x, y, r = 3.4, lid }: { readonly x: number; readonly y: number; readonly r?: number; readonly lid: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 1.12} fill="#2b1b12" />
      <circle cx={x - r * 0.35} cy={y - r * 0.4} r={r * 0.32} fill="#fff" />
      <ellipse className="blink" cx={x} cy={y} rx={r + 1} ry={r * 1.12 + 1} fill={lid} />
    </g>
  );
}

const Perch = ({ id, x, y }: { readonly id: string; readonly x: number; readonly y: number }) => (
  <circle cx={x} cy={y} r="1" fill="none" data-forest-perch={id} />
);

/* ---------- Rabbit at a mossy stump: 10th SSC ---------- */

export function Rabbit() {
  return (
    <svg viewBox="0 0 220 200" aria-hidden="true">
      <path className={INK} d="M22 197 C26 170 28 150 31 128 Q59 116 88 128 C90 150 92 172 98 197 Z" fill="#8b5e3c" />
      <path d="M42 142 C42 160 44 178 42 194 M60 140 C62 160 60 180 62 196 M78 142 C78 160 80 176 82 194" stroke="#6e4a2e" strokeWidth="2" fill="none" opacity="0.5" />
      <ellipse className={INK} cx="59.5" cy="128" rx="29" ry="9" fill="#d8b98c" />
      <ellipse cx="59.5" cy="128" rx="17" ry="5" fill="none" stroke="#a9845a" strokeWidth="1.5" />
      <ellipse cx="59.5" cy="128" rx="7" ry="2" fill="none" stroke="#a9845a" strokeWidth="1.5" />
      <path d="M30 127 Q36 113 50 118 Q60 109 72 117 Q84 112 90 126 Q76 121 66 124 Q52 120 30 127 Z" fill="#7d9b4f" />
      <path d="M31 129 q-3 10 1 17 q4 -8 2 -17z M89 128 q4 9 1 15 q-4 -6 -4 -15z" fill="#7d9b4f" />
      <path d="M104 197 v-10 h4 v10z" fill="#f3e9d2" />
      <path className={INK} d="M98 188 q8 -12 16 0z" fill="#d36b5e" />
      <circle cx="103" cy="184" r="1.4" fill="#fbe9d8" />
      <circle cx="109" cy="185" r="1.2" fill="#fbe9d8" />

      <g className="rabbit">
        <ellipse className={INK} cx="171" cy="176" rx="25" ry="20" fill="#ddcdb8" />
        <circle className={INK} cx="196" cy="166" r="9" fill="#fffaf0" />
        <ellipse className={INK} cx="155" cy="166" rx="30" ry="26" fill="#e8dccb" />
        <ellipse cx="141" cy="176" rx="14" ry="17" fill="#f6efe3" />
        <ellipse className={INK} cx="137" cy="193" rx="11" ry="5" fill="#f4ebdd" />
        <ellipse className={INK} cx="168" cy="194" rx="15" ry="5" fill="#e8dccb" />
        <g className="rabbit__ear rabbit__ear--back">
          <path className={INK} d="M136 128 C127 98 127 76 137 64 C148 75 147 100 143 128 Z" fill="#ddcdb8" />
        </g>
        <g className="rabbit__ear rabbit__ear--front">
          <path className={INK} d="M146 130 C151 100 160 80 173 72 C177 88 167 111 156 132 Z" fill="#e8dccb" />
          <path d="M151 124 C155 104 162 90 170 81 C170 96 162 110 156 124 Z" fill="#f2b8c0" />
        </g>
        <ellipse className={INK} cx="140" cy="143" rx="24" ry="20" fill="#e8dccb" />
        <ellipse cx="129" cy="152" rx="8" ry="4" fill="#f2b8c0" opacity="0.55" />
        <Eye x={129} y={139} lid="#e8dccb" />
        <path d="M116 146 q3 -3 6 0 q-3 3 -6 0z" fill="#d98b96" />
        <path d="M119 149 q-1 4 -5 4 M119 149 q2 4 5 4" stroke="#8b6a5a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M116 147 l-12 -3 M116 148 l-12 2" stroke="#8b6a5a" strokeWidth="0.8" opacity="0.6" />
      </g>
      <Perch id="rabbit" x={158} y={74} />
    </svg>
  );
}

/* ---------- Fawn in a flower meadow: 12th HSC ---------- */

export function Fawn() {
  return (
    <svg viewBox="0 0 220 210" aria-hidden="true">
      <g className="fawn">
        {/* far legs */}
        <path className={INK} d="M108 128 L104 198 L112 198 L118 132 Z M160 126 L166 198 L174 198 L172 124 Z" fill="#b07444" />
        <ellipse className={INK} cx="140" cy="116" rx="46" ry="25" fill="#c98b55" />
        <path d="M108 104 Q140 92 176 106 Q150 102 108 110 Z" fill="#b37443" opacity="0.6" />
        <ellipse cx="136" cy="130" rx="30" ry="9" fill="#f0dcc0" opacity="0.8" />
        {[
          [124, 104],
          [138, 100],
          [152, 102],
          [166, 108],
          [131, 114],
          [146, 111],
          [160, 116],
        ].map(([x = 0, y = 0]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3.4" ry="2.6" fill="#fbf3e4" />
        ))}
        <path className={INK} d="M183 102 q12 -8 10 4 q-4 6 -10 -4z" fill="#f6efe3" />
        {/* near legs */}
        <path className={INK} d="M116 130 L114 198 L122 198 L128 132 Z M150 132 L150 198 L158 198 L162 128 Z" fill="#c98b55" />
        <path d="M113 198 h10 v-6 h-10z M149 198 h10 v-6 h-10z M103 198 h10 v-6 h-10z M165 198 h10 v-6 h-10z" fill="#4a3324" />
        {/* neck and head */}
        <path className={INK} d="M98 112 C92 94 86 82 82 70 L104 66 C106 80 112 94 118 104 Z" fill="#c98b55" />
        <path d="M96 104 C92 92 90 84 88 76 L96 76 C98 88 102 98 106 106 Z" fill="#f0dcc0" opacity="0.7" />
        <g className="fawn__head">
          <path className={INK} d="M74 50 C70 36 76 28 82 30 C86 36 84 46 80 54 Z" fill="#b87a47" />
          <path className={INK} d="M98 48 C104 34 114 32 116 38 C112 46 104 52 98 56 Z" fill="#b87a47" />
          <path d="M100 48 C106 40 110 38 112 40 C108 46 104 50 100 52 Z" fill="#f2b8c0" opacity="0.8" />
          <ellipse className={INK} cx="88" cy="62" rx="19" ry="16" fill="#c98b55" />
          <path className={INK} d="M74 62 Q60 68 62 78 Q70 84 82 76 Z" fill="#d9a072" />
          <ellipse cx="63.5" cy="73" rx="3.6" ry="2.8" fill="#2b1b12" />
          <ellipse cx="84" cy="72" rx="7" ry="3.5" fill="#f2b8c0" opacity="0.5" />
          <Eye x={82} y={60} r={3.8} lid="#c98b55" />
        </g>
      </g>
      {/* meadow flowers in front */}
      {[
        [20, 196, '#e7a0a8'],
        [40, 190, '#f6efd9'],
        [66, 198, '#9c8ac7'],
        [134, 202, '#e7a0a8'],
        [188, 196, '#f6efd9'],
        [204, 190, '#9c8ac7'],
      ].map(([x, y, c]) => (
        <g key={`${String(x)}`}>
          <path d={`M${String(x)} 210 V${String(Number(y) + 4)}`} stroke="#5f7a49" strokeWidth="2" />
          <circle cx={Number(x)} cy={Number(y)} r="5" fill={String(c)} />
          <circle cx={Number(x)} cy={Number(y)} r="1.8" fill="#f2c879" />
        </g>
      ))}
      <Perch id="fawn" x={106} y={34} />
    </svg>
  );
}

/* ---------- Owl on a tall stump, in a little graduation cap: B.Tech ---------- */

export function Owl() {
  return (
    <svg viewBox="0 0 170 290" aria-hidden="true">
      <path className={INK} d="M36 288 C44 260 46 210 44 164 Q85 150 126 164 C124 210 126 260 134 288 Z" fill="#7a5233" />
      <path d="M30 288 q8 -12 20 -14 M140 288 q-8 -12 -20 -14" stroke="#6a4529" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M62 180 C62 210 60 240 64 280 M86 176 C88 214 86 250 88 284 M108 180 C108 214 112 250 110 280" stroke="#5e3d24" strokeWidth="2" fill="none" opacity="0.5" />
      <ellipse className={INK} cx="85" cy="164" rx="41" ry="11" fill="#c9a77a" />
      <ellipse cx="85" cy="164" rx="24" ry="6" fill="none" stroke="#a07c54" strokeWidth="1.5" />
      <path d="M46 168 q-6 18 0 30 q4 -14 6 -30z M118 170 q8 12 4 26 q-6 -10 -6 -26z" fill="#7d9b4f" />
      <path d="M58 156 q14 -8 30 -2 q18 -6 30 4" stroke="#7d9b4f" strokeWidth="5" strokeLinecap="round" fill="none" />

      <g className="owl">
        <path className={INK} d="M85 60 C52 60 46 100 50 128 C54 152 70 162 85 162 C100 162 116 152 120 128 C124 100 118 60 85 60 Z" fill="#8b6a4a" />
        <path d="M85 96 C66 96 62 118 66 136 C70 152 78 156 85 156 C92 156 100 152 104 136 C108 118 104 96 85 96 Z" fill="#ead9bc" />
        {[
          [76, 112],
          [94, 112],
          [85, 124],
          [74, 136],
          [96, 136],
          [85, 146],
        ].map(([x = 0, y = 0]) => (
          <path key={`${x}-${y}`} d={`M${x - 4} ${y} q4 4 8 0`} stroke="#a58560" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        ))}
        <path className={INK} d="M52 104 C40 118 42 144 58 156 C60 136 60 118 52 104 Z" fill="#6f5238" />
        <path className={INK} d="M118 104 C130 118 128 144 112 156 C110 136 110 118 118 104 Z" fill="#6f5238" />
        <path d="M72 162 l-3 7 M77 162 l0 8 M82 162 l3 7 M88 162 l-3 7 M93 162 l0 8 M98 162 l3 7" stroke="#e5b84b" strokeWidth="2.4" strokeLinecap="round" />

        <g className="owl__head">
          <path className={INK} d="M85 26 C56 26 48 48 50 70 C52 92 68 100 85 100 C102 100 118 92 120 70 C122 48 114 26 85 26 Z" fill="#9a7853" />
          <path d="M54 36 l-6 -16 l16 8 z M116 36 l6 -16 l-16 8 z" fill="#7a5c3e" className={INK} />
          <circle cx="69" cy="64" r="16" fill="#efe2c8" />
          <circle cx="101" cy="64" r="16" fill="#efe2c8" />
          <circle cx="69" cy="64" r="10.5" fill="#f2c879" />
          <circle cx="101" cy="64" r="10.5" fill="#f2c879" />
          <circle cx="69" cy="64" r="6" fill="#2b1b12" />
          <circle cx="101" cy="64" r="6" fill="#2b1b12" />
          <circle cx="66.5" cy="61" r="2" fill="#fff" />
          <circle cx="98.5" cy="61" r="2" fill="#fff" />
          <ellipse className="blink" cx="69" cy="64" rx="12" ry="12" fill="#9a7853" />
          <ellipse className="blink" cx="101" cy="64" rx="12" ry="12" fill="#9a7853" />
          <path className={INK} d="M85 72 l-6 6 l6 10 l6 -10 z" fill="#d9a441" />
          {/* graduation cap (mortarboard), with a gold tassel */}
          <path className={INK} d="M66 30 Q85 38 104 30 L104 22 Q85 28 66 22 Z" fill="#2f2a3a" />
          <path className={INK} d="M46 18 L85 6 L124 18 L85 30 Z" fill="#3b3548" />
          <circle cx="85" cy="18" r="2.4" fill="#e5b84b" />
          <g className="owl__tassel">
            <path d="M85 18 Q110 20 116 26 L116 40" stroke="#e5b84b" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M113 38 h6 l-1 9 h-4 z" fill="#e5b84b" />
          </g>
        </g>
      </g>
      <Perch id="owl" x={124} y={18} />
    </svg>
  );
}

/* ---------- Fox by a little treehouse: InternPe internship ---------- */

export function Fox() {
  return (
    <svg viewBox="0 0 210 200" aria-hidden="true">
      <g className="fox">
        <g className="fox__tail">
          <path className={INK} d="M150 186 C190 190 206 160 198 128 C194 112 182 106 176 116 C186 136 178 164 148 168 Z" fill="#d9833b" />
          <path d="M198 128 C194 112 182 106 176 116 C180 124 182 132 182 140 C190 140 196 136 198 128 Z" fill="#fbf3e4" />
        </g>
        <path className={INK} d="M112 112 C96 128 96 170 104 196 L164 196 C170 170 166 130 144 110 Z" fill="#d9833b" />
        <path d="M112 118 C104 138 106 170 112 192 L132 192 C130 164 128 134 124 116 Z" fill="#fbf3e4" />
        <path className={INK} d="M112 196 L114 168 L124 168 L124 196 Z" fill="#3b2a1e" />
        <path className={INK} d="M128 196 L130 170 L140 170 L140 196 Z" fill="#3b2a1e" />
        <ellipse className={INK} cx="156" cy="190" rx="16" ry="8" fill="#c8732f" />

        <g className="fox__head">
          <path className={INK} d="M96 60 L92 28 L114 48 Z" fill="#c8732f" />
          <path d="M97 54 L95 36 L107 48 Z" fill="#3b2a1e" />
          <path className={INK} d="M130 52 L144 24 L146 58 Z" fill="#c8732f" />
          <path d="M134 50 L142 34 L142 54 Z" fill="#3b2a1e" />
          <path className={INK} d="M90 70 C90 50 108 44 122 46 C142 48 152 62 148 82 C146 96 136 108 120 112 C108 114 96 110 84 104 L70 102 C70 96 78 90 90 86 Z" fill="#d9833b" />
          <path d="M70 102 C78 100 92 100 104 108 C112 112 122 112 130 108 C120 114 104 116 92 112 C82 110 74 106 70 102 Z" fill="#fbf3e4" />
          <path d="M104 92 C112 102 126 104 140 96 C134 108 118 112 106 106 Z" fill="#fbf3e4" />
          <ellipse cx="71" cy="101" rx="4" ry="3.2" fill="#2b1b12" />
          <Eye x={108} y={76} r={3.4} lid="#d9833b" />
          <ellipse cx="114" cy="88" rx="7" ry="3.4" fill="#f2b8c0" opacity="0.45" />
        </g>
      </g>
      <Perch id="fox" x={140} y={26} />
    </svg>
  );
}

export function Treehouse() {
  return (
    <svg viewBox="0 0 320 430" aria-hidden="true">
      <path className={INK} d="M146 428 C150 360 150 300 140 240 L190 240 C182 300 184 360 196 428 Z" fill="#6e4a2e" />
      <path d="M140 428 q-14 -4 -26 2 M196 428 q14 -6 28 0" stroke="#6e4a2e" strokeWidth="8" strokeLinecap="round" />
      <path d="M150 250 C120 230 90 226 60 232 M182 246 C214 226 246 226 272 236" stroke="#6e4a2e" strokeWidth="12" strokeLinecap="round" fill="none" />
      <g className="treehouse__canopy">
        <circle cx="90" cy="150" r="70" fill="#5f7f45" />
        <circle cx="230" cy="140" r="78" fill="#587a40" />
        <circle cx="160" cy="88" r="84" fill="#6a8b4c" />
        <circle cx="66" cy="96" r="50" fill="#6f9152" />
        <circle cx="262" cy="80" r="50" fill="#6a8b4c" />
        <circle cx="160" cy="150" r="60" fill="#5a7b42" />
        <circle cx="120" cy="60" r="14" fill="#88a868" opacity="0.6" />
        <circle cx="200" cy="44" r="18" fill="#88a868" opacity="0.6" />
        <circle cx="250" cy="110" r="12" fill="#88a868" opacity="0.5" />
      </g>
      {/* the little house on the branches */}
      <path className={INK} d="M108 252 H232 V262 H108 Z" fill="#8b5e3c" />
      <path className={INK} d="M122 252 V176 H218 V252 Z" fill="#c08a55" />
      <path d="M122 196 H218 M122 216 H218 M122 236 H218" stroke="#a87444" strokeWidth="2" />
      <path className={INK} d="M110 182 L170 132 L230 182 Z" fill="#9b4a3a" />
      <path d="M128 176 L170 140 L212 176" stroke="#b9604c" strokeWidth="4" fill="none" />
      <path className={INK} d="M182 252 V208 Q194 196 206 208 V252 Z" fill="#6e4a2e" />
      <circle cx="201" cy="232" r="2" fill="#e5b84b" />
      <circle className={INK} cx="148" cy="214" r="15" fill="#3a2c22" />
      <circle className="lit" cx="148" cy="214" r="13" fill="#f5c766" />
      <path d="M148 199 V229 M133 214 H163" stroke="#6e4a2e" strokeWidth="3" />
      {/* ladder */}
      <path d="M120 262 L104 428 M140 262 L126 428" stroke="#8b5e3c" strokeWidth="5" strokeLinecap="round" />
      {[290, 320, 350, 380, 410].map((y) => (
        <path key={y} d={`M${112 - (y - 262) * 0.1} ${y} H${133 - (y - 262) * 0.09}`} stroke="#8b5e3c" strokeWidth="5" strokeLinecap="round" />
      ))}
      {/* bunting */}
      <path d="M112 182 Q170 200 228 182" stroke="#5a3820" strokeWidth="1.2" fill="none" />
      {[124, 140, 156, 172, 188, 204, 218].map((x, i) => (
        <path key={x} d={`M${x - 5} ${186 + Math.sin((i / 6) * Math.PI) * 9} l5 10 l5 -10 z`} fill={['#e7a0a8', '#f2c879', '#9c8ac7', '#cfe0d8'][i % 4]} />
      ))}
    </svg>
  );
}

/* ---------- Bear under a big oak: what's next ---------- */

export function Bear() {
  return (
    <svg viewBox="0 0 210 210" aria-hidden="true">
      <g className="bear">
        <ellipse className={INK} cx="108" cy="156" rx="58" ry="50" fill="#8b5e3c" />
        <ellipse cx="108" cy="166" rx="34" ry="34" fill="#c9a27a" />
        <ellipse className={INK} cx="74" cy="198" rx="22" ry="11" fill="#7a5033" />
        <ellipse className={INK} cx="142" cy="198" rx="22" ry="11" fill="#7a5033" />
        <ellipse cx="68" cy="198" rx="9" ry="6" fill="#d9b48c" />
        <ellipse cx="148" cy="198" rx="9" ry="6" fill="#d9b48c" />
        <path className={INK} d="M66 126 C52 144 54 166 70 172 C80 160 80 140 76 128 Z" fill="#7a5033" />
        <g className="bear__wave">
          <path className={INK} d="M150 128 C166 110 176 92 172 74 C166 66 156 70 156 80 C156 94 146 108 138 118 Z" fill="#7a5033" />
          <ellipse cx="166" cy="76" rx="8" ry="7" fill="#d9b48c" />
        </g>
        <g className="bear__head">
          <circle className={INK} cx="70" cy="44" r="16" fill="#8b5e3c" />
          <circle cx="70" cy="44" r="8" fill="#c9a27a" />
          <circle className={INK} cx="140" cy="44" r="16" fill="#8b5e3c" />
          <circle cx="140" cy="44" r="8" fill="#c9a27a" />
          <ellipse className={INK} cx="105" cy="76" rx="46" ry="40" fill="#8b5e3c" />
          <ellipse className={INK} cx="105" cy="92" rx="20" ry="15" fill="#d9b48c" />
          <ellipse cx="105" cy="84" rx="7" ry="5" fill="#2b1b12" />
          <path d="M105 89 v6 M98 98 q7 5 14 0" stroke="#2b1b12" strokeWidth="2" fill="none" strokeLinecap="round" />
          <Eye x={88} y={70} r={4} lid="#8b5e3c" />
          <Eye x={122} y={70} r={4} lid="#8b5e3c" />
          <ellipse cx="80" cy="86" rx="7" ry="4" fill="#e7a0a8" opacity="0.5" />
          <ellipse cx="130" cy="86" rx="7" ry="4" fill="#e7a0a8" opacity="0.5" />
        </g>
      </g>
      <Perch id="bear" x={146} y={30} />
    </svg>
  );
}

export function BigOak() {
  return (
    <svg viewBox="0 0 400 430" aria-hidden="true">
      <path className={INK} d="M168 428 C176 360 176 300 160 230 L240 230 C226 300 226 360 236 428 Z" fill="#5e3d24" />
      <path d="M160 428 q-26 -6 -46 4 M236 428 q26 -8 50 2 M186 340 C188 300 186 270 180 244 M214 360 C214 320 216 280 222 246" stroke="#4d321e" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M170 250 C130 220 90 214 50 224 M230 246 C270 214 320 212 356 226" stroke="#5e3d24" strokeWidth="16" strokeLinecap="round" fill="none" />
      <g className="oak__canopy">
        <circle cx="96" cy="160" r="82" fill="#4f6d3a" />
        <circle cx="304" cy="156" r="86" fill="#4a6836" />
        <circle cx="200" cy="96" r="104" fill="#5a7a42" />
        <circle cx="64" cy="100" r="58" fill="#5f8146" />
        <circle cx="336" cy="92" r="58" fill="#587a40" />
        <circle cx="200" cy="170" r="72" fill="#4d6b38" />
        <circle cx="150" cy="50" r="20" fill="#7d9c5e" opacity="0.6" />
        <circle cx="250" cy="40" r="24" fill="#7d9c5e" opacity="0.6" />
      </g>
      {/* a lantern hanging from the branch, lit at dusk */}
      <path d="M92 222 V262" stroke="#3b2a1e" strokeWidth="2" />
      <path className={INK} d="M82 262 h20 l-3 -6 h-14 z" fill="#3b2a1e" />
      <rect className={INK} x="84" y="262" width="16" height="22" rx="3" fill="#5a3820" />
      <rect className="lit" x="87" y="265" width="10" height="16" rx="2" fill="#f5c766" />
      <path d="M84 284 h16 l-3 5 h-10 z" fill="#3b2a1e" />
      {/* a swing */}
      <path d="M286 236 V350 M326 238 V350" stroke="#8b6a4a" strokeWidth="2.5" />
      <rect className={INK} x="278" y="348" width="56" height="8" rx="3" fill="#a87444" />
    </svg>
  );
}

/* ---------- the little extras ---------- */

export function Hedgehog({ peek }: { readonly peek: boolean }) {
  return (
    <svg viewBox="0 0 140 90" aria-hidden="true">
      <g className={`hedgehog ${peek ? 'is-peeking' : ''}`}>
        <g className="hedgehog__face">
          <path className={INK} d="M44 70 C28 70 18 62 14 54 C20 48 34 44 50 50 Z" fill="#e8cfa8" />
          <circle cx="14" cy="54" r="3.4" fill="#2b1b12" />
          <Eye x={32} y={54} r={2.8} lid="#e8cfa8" />
          <ellipse cx="36" cy="62" rx="5" ry="2.6" fill="#e7a0a8" opacity="0.5" />
        </g>
        <path
          className={INK}
          d="M40 82 C34 56 50 30 80 28 C106 26 126 44 128 70 L128 82 Z"
          fill="#7a5a3c"
        />
        <path
          d="M44 60 l-6 -10 l10 4 l-2 -14 l10 8 l2 -14 l8 10 l6 -14 l6 12 l8 -12 l4 14 l10 -10 l0 14 l12 -6 l-4 12 l12 0 l-8 10"
          fill="none"
          stroke="#5a3f28"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M60 46 l4 -8 M76 40 l4 -9 M94 42 l5 -8 M108 52 l7 -6" stroke="#c9a77a" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* grass in front */}
      <path d="M0 90 Q10 60 16 90 Q22 64 30 90 Q40 58 46 90 Q56 66 62 90 Q72 60 80 90 Q92 66 98 90 Q108 58 116 90 Q126 66 132 90 Q138 70 140 90 Z" fill="#5e7547" />
      <Perch id="hedgehog" x={96} y={26} />
    </svg>
  );
}

export function SquirrelTree({ golden }: { readonly golden: boolean }) {
  return (
    <svg viewBox="0 0 200 470" aria-hidden="true">
      <path className={INK} d="M60 468 C66 380 70 250 64 0 L118 0 C112 250 116 380 128 468 Z" fill="#6e4a2e" />
      <path d="M80 468 C82 360 84 240 80 0 M100 468 C100 360 98 240 102 0" stroke="#5a3a22" strokeWidth="2" opacity="0.45" />
      <path d="M52 468 q-16 -4 -30 2 M134 468 q16 -6 32 0" stroke="#6e4a2e" strokeWidth="8" strokeLinecap="round" />
      <path className={INK} d="M112 214 C140 210 168 204 198 196 L198 206 C170 214 142 222 114 228 Z" fill="#6e4a2e" />
      <path d="M170 204 q10 -16 24 -14 q-4 14 -24 14z M150 210 q4 -14 16 -16 q0 12 -16 16z" fill="#6a8b4c" />
      <ellipse cx="90" cy="300" rx="9" ry="13" fill="#3b2a1e" />
      <g className="squirrel">
        <g className="squirrel__tail">
          <path className={INK} d="M168 206 C196 196 200 160 186 138 C176 124 160 130 166 142 C176 162 170 184 152 196 Z" fill="#b8693a" />
          <path d="M184 142 C178 134 170 134 170 142" stroke="#d68a54" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <ellipse className={INK} cx="150" cy="190" rx="18" ry="20" fill="#c97a44" />
        <ellipse cx="144" cy="194" rx="9" ry="13" fill="#f3e2c8" />
        <ellipse className={INK} cx="158" cy="208" rx="11" ry="5" fill="#b8693a" />
        <path className={INK} d="M144 156 L140 140 L150 150 Z M156 154 L160 138 L164 154 Z" fill="#c97a44" />
        <ellipse className={INK} cx="150" cy="164" rx="15" ry="13" fill="#c97a44" />
        <ellipse cx="137" cy="168" rx="4" ry="3" fill="#2b1b12" />
        <Eye x={146} y={161} r={2.8} lid="#c97a44" />
        {/* the acorn in its paws */}
        <g className={`acorn ${golden ? 'is-golden' : ''}`}>
          <ellipse className="acorn__glow" cx="134" cy="186" rx="16" ry="16" fill="#ffe08a" />
          <ellipse className={INK} cx="134" cy="189" rx="7" ry="8.5" fill={golden ? '#e5b84b' : '#b07a3c'} />
          <path className={INK} d="M126 183 Q134 174 142 183 Z" fill={golden ? '#c9922f' : '#6e4a2e'} />
          <path d="M134 176 v-4" stroke="#5a3820" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path className={INK} d="M138 186 q-6 2 -8 8 M142 190 q-4 4 -4 8" stroke="#b8693a" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
      <Perch id="squirrel" x={168} y={140} />
    </svg>
  );
}

export function RaccoonLog({ up }: { readonly up: boolean }) {
  return (
    <svg viewBox="0 0 230 140" aria-hidden="true">
      <g className={`raccoon ${up ? 'is-up' : ''}`}>
        <g className="raccoon__tail">
          <path className={INK} d="M40 92 C22 88 8 74 10 60 C18 62 30 72 46 78 Z" fill="#8f8a86" />
          <path d="M14 64 l8 4 M22 72 l8 3 M32 80 l7 2" stroke="#3b3735" strokeWidth="5" strokeLinecap="round" />
        </g>
        <path className={INK} d="M86 34 L80 12 L98 26 Z M134 34 L140 12 L122 26 Z" fill="#8f8a86" />
        <ellipse className={INK} cx="110" cy="52" rx="34" ry="27" fill="#a39e99" />
        <path d="M80 48 Q94 38 108 48 Q122 38 140 48 Q132 60 120 58 Q110 54 100 58 Q88 60 80 48 Z" fill="#3b3735" />
        <ellipse cx="110" cy="66" rx="16" ry="11" fill="#efe9e2" />
        <ellipse cx="110" cy="62" rx="5" ry="3.6" fill="#2b1b12" />
        <Eye x={96} y={50} r={3.2} lid="#3b3735" />
        <Eye x={124} y={50} r={3.2} lid="#3b3735" />
        <ellipse className={INK} cx="90" cy="80" rx="9" ry="6" fill="#5a5552" />
        <ellipse className={INK} cx="130" cy="80" rx="9" ry="6" fill="#5a5552" />
      </g>
      {/* the hollow log in front */}
      <path className={INK} d="M30 82 H200 C214 82 222 96 222 110 C222 124 214 138 200 138 H30 C16 138 8 124 8 110 C8 96 16 82 30 82 Z" fill="#7a5233" />
      <ellipse className={INK} cx="200" cy="110" rx="20" ry="27" fill="#b58c5e" />
      <ellipse cx="200" cy="110" rx="12" ry="18" fill="#3b2a1e" />
      <path d="M40 96 H170 M48 118 H180 M60 130 H150" stroke="#5e3d24" strokeWidth="2" opacity="0.55" />
      <path d="M60 82 q10 -12 24 -6 q12 -8 22 2 q-20 4 -46 4z" fill="#7d9b4f" />
      <circle cx="150" cy="80" r="5" fill="#e7a0a8" />
      <circle cx="150" cy="80" r="1.8" fill="#f2c879" />
      <Perch id="raccoon" x={140} y={14} />
    </svg>
  );
}
