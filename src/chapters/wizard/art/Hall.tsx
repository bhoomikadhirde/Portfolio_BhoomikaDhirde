/**
 * Original art for Chapter 4, the Academy of Enchanted Code, drawn in code.
 * No crests, house animals or characters from any existing wizarding story.
 */
import { useId } from 'react';

/** A tall gothic window with stained glass; its centre rondel carries a code motif. */
export function GothicWindow({ motif }: { readonly motif: 'tag' | 'braces' }) {
  const id = useId().replace(/:/g, '');
  const arch = 'M26 412 V148 Q26 62 100 26 Q174 62 174 148 V412 Z';
  return (
    <svg viewBox="0 0 200 420" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b5ba9" />
          <stop offset="0.55" stopColor="#22306a" />
          <stop offset="1" stopColor="#1a1f4a" />
        </linearGradient>
        <radialGradient id={`${id}-rose`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe6a8" />
          <stop offset="0.5" stopColor="#d6336c" />
          <stop offset="1" stopColor="#5b1a22" />
        </radialGradient>
        <pattern id={`${id}-quarrel`} width="22" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 15 L11 0 L22 15 L11 30 Z" fill="none" stroke="#120a24" strokeWidth="1.6" />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <path d={arch} />
        </clipPath>
      </defs>
      <path d="M8 420 V142 Q8 38 100 4 Q192 38 192 142 V420 Z" fill="#3a3050" />
      <path d="M8 420 V142 Q8 38 100 4 Q192 38 192 142 V420 Z" fill="none" stroke="#211a33" strokeWidth="3" />
      <g clipPath={`url(#${id}-clip)`}>
        <path d={arch} fill={`url(#${id}-glass)`} />
        {/* coloured panes in the lower lights */}
        <path d="M26 260 H100 V412 H26 Z" fill="#1f7a5a" opacity="0.55" />
        <path d="M100 260 H174 V412 H100 Z" fill="#5b1a22" opacity="0.6" />
        <path d="M26 330 H100 V412 H26 Z" fill="#2ec4b6" opacity="0.35" />
        <path d="M100 330 H174 V412 H100 Z" fill="#d6336c" opacity="0.35" />
        <path d="M26 190 Q60 210 100 190 Q140 210 174 190 V260 H26 Z" fill="#3b5ba9" opacity="0.7" />
        <path d={arch} fill={`url(#${id}-quarrel)`} opacity="0.55" />
        <circle className="window__shine" cx="100" cy="128" r="70" fill="#9fc0ff" opacity="0.18" />
      </g>
      {/* tracery */}
      <path d="M100 176 V412 M26 260 H174 M26 330 H174" stroke="#120a24" strokeWidth="5" />
      <path d="M26 412 V320 Q26 270 63 252 Q100 270 100 320 M100 320 Q100 270 137 252 Q174 270 174 320 V412" fill="none" stroke="#120a24" strokeWidth="4" />
      {/* the rondel with the code motif */}
      <circle cx="100" cy="126" r="46" fill="#120a24" />
      <circle cx="100" cy="126" r="41" fill={`url(#${id}-rose)`} />
      {[0, 45, 90, 135].map((a) => (
        <path key={a} d="M100 86 V166" stroke="#120a24" strokeWidth="2" opacity="0.5" transform={`rotate(${a} 100 126)`} />
      ))}
      <circle cx="100" cy="126" r="24" fill="#2a1b4a" stroke="#e5b84b" strokeWidth="2" />
      <g stroke="#ffe08a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {motif === 'tag' ? (
          <>
            <path d="M89 116 L80 126 L89 136" />
            <path d="M96 138 L104 114" />
            <path d="M111 116 L120 126 L111 136" />
          </>
        ) : (
          <>
            <path d="M93 112 Q86 112 86 118 V121 Q86 126 81 126 Q86 126 86 131 V134 Q86 140 93 140" />
            <path d="M107 112 Q114 112 114 118 V121 Q114 126 119 126 Q114 126 114 131 V134 Q114 140 107 140" />
          </>
        )}
      </g>
      <path d={arch} fill="none" stroke="#120a24" strokeWidth="5" />
    </svg>
  );
}

/** A floating candle. Its flame shows once the candle is lit (CSS: `.is-lit`). */
export function Candle() {
  return (
    <svg viewBox="0 0 24 84" aria-hidden="true">
      <circle className="candle__glow" cx="12" cy="14" r="12" fill="#ffd36b" />
      <path d="M6 26 H18 V82 Q12 84 6 82 Z" fill="#f3e6c8" />
      <path d="M6 26 H18 V82 Q12 84 6 82 Z" fill="none" stroke="#c9b48a" strokeWidth="0.8" />
      <path d="M6 26 Q6 34 8 36 Q10 34 10 28 M14 26 Q14 40 16 42 Q18 40 18 30" fill="#fffaf0" />
      <path d="M8 30 V78" stroke="#fffaf0" strokeWidth="1.4" opacity="0.6" />
      <path d="M12 26 V20" stroke="#3b2a1e" strokeWidth="1.4" strokeLinecap="round" />
      <g className="candle__flame">
        <path d="M12 2 C16 8 17 13 15 17 C14 20 10 20 9 17 C7 13 8 8 12 2 Z" fill="#ffb347" />
        <path d="M12 8 C14 11 14 14 13 16 C12 17.5 11 17.5 10.6 16 C10 14 10.4 11 12 8 Z" fill="#fff4c2" />
      </g>
    </svg>
  );
}

/** The crystal orb on its three-legged stool. */
export function OrbStool() {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 220 250" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-orb`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#f4f0ff" />
          <stop offset="0.35" stopColor="#b9a8ff" />
          <stop offset="0.75" stopColor="#5a3fb0" />
          <stop offset="1" stopColor="#2a1b4a" />
        </radialGradient>
        <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#c9b6ff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#c9b6ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b5e3c" />
          <stop offset="1" stopColor="#4a2e1a" />
        </linearGradient>
      </defs>
      <circle className="orb__halo" cx="110" cy="92" r="104" fill={`url(#${id}-halo)`} />
      {/* stool */}
      <path d="M56 170 L36 246 M164 170 L184 246 M110 176 L110 248" stroke="#4a2e1a" strokeWidth="9" strokeLinecap="round" />
      <path d="M44 214 H176" stroke="#5a3820" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="110" cy="166" rx="68" ry="14" fill={`url(#${id}-wood)`} />
      <ellipse cx="110" cy="160" rx="68" ry="13" fill="#9b6a44" />
      <ellipse cx="110" cy="160" rx="54" ry="8" fill="none" stroke="#7a5233" strokeWidth="1.5" />
      {/* velvet cushion and the orb */}
      <ellipse cx="110" cy="152" rx="40" ry="10" fill="#5b1a22" />
      <path d="M78 150 Q110 168 142 150" fill="none" stroke="#e5b84b" strokeWidth="2" />
      <circle cx="110" cy="92" r="62" fill={`url(#${id}-orb)`} />
      <g className="orb__swirl" opacity="0.7">
        <path d="M72 100 C86 70 120 66 134 86 C146 104 126 124 108 114" fill="none" stroke="#ff7a45" strokeWidth="3" strokeLinecap="round" />
        <path d="M80 76 C100 58 140 70 144 100" fill="none" stroke="#3ee0a0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M76 116 C92 136 130 132 140 112" fill="none" stroke="#6fa8ff" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M96 88 C104 80 118 84 118 96" fill="none" stroke="#ffd36b" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <ellipse cx="88" cy="64" rx="18" ry="11" fill="#fff" opacity="0.55" transform="rotate(-30 88 64)" />
      <circle cx="132" cy="122" r="5" fill="#fff" opacity="0.3" />
    </svg>
  );
}

/* ---------- the four smoke creatures (drawn in currentColor) ---------- */

const SMOKE = { fill: 'currentColor', fillOpacity: 0.42, stroke: 'currentColor', strokeOpacity: 0.95, strokeWidth: 1.6, strokeLinejoin: 'round' } as const;

export function EmberDragon() {
  return (
    <svg viewBox="0 0 140 120" aria-hidden="true">
      <g className="smoke-creature">
        <path {...SMOKE} d="M58 70 C52 44 62 20 88 8 C82 22 92 28 86 38 C98 34 104 42 98 52 C90 56 76 58 68 72 Z" />
        <path
          {...SMOKE}
          d="M10 98 C28 108 44 96 50 82 C56 68 70 62 84 66 C96 70 104 62 106 50 C108 40 118 34 128 38 L122 44 L134 48 L120 52 C112 60 104 76 90 82 C76 88 66 94 60 106 C54 116 30 118 10 98 Z"
        />
        <path d="M112 38 l-4 -10 M120 36 l2 -11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="118" cy="43" r="2.4" fill="#fff6d8" />
        <path d="M36 102 q-4 -10 2 -16 M50 96 q-2 -10 4 -14" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" fill="none" />
        <path d="M134 48 q8 -2 10 4 q-6 0 -8 4" fill="none" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ForestStag() {
  return (
    <svg viewBox="0 0 140 120" aria-hidden="true">
      <g className="smoke-creature">
        <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.95">
          <path d="M62 48 C54 34 44 26 30 20 M48 30 C44 20 46 12 52 4 M38 24 C28 22 20 26 14 34 M34 22 C30 14 24 10 16 8" />
          <path d="M78 48 C86 34 96 26 110 20 M92 30 C96 20 94 12 88 4 M102 24 C112 22 120 26 126 34 M106 22 C110 14 116 10 124 8" />
        </g>
        <path {...SMOKE} d="M44 54 C36 50 30 52 28 56 C34 60 40 62 48 60 Z M96 54 C104 50 110 52 112 56 C106 60 100 62 92 60 Z" />
        <path {...SMOKE} d="M56 50 C50 70 58 98 70 112 C82 98 90 70 84 50 C80 40 60 40 56 50 Z" />
        <circle cx="62" cy="66" r="2.6" fill="#fff6d8" />
        <circle cx="78" cy="66" r="2.6" fill="#fff6d8" />
        <ellipse cx="70" cy="106" rx="5" ry="3.4" fill="currentColor" />
      </g>
    </svg>
  );
}

export function SilverOwl() {
  return (
    <svg viewBox="0 0 140 120" aria-hidden="true">
      <g className="smoke-creature">
        <path {...SMOKE} d="M50 54 C30 50 14 58 4 72 C16 70 22 74 26 80 C32 72 40 70 46 76 Z" />
        <path {...SMOKE} d="M90 54 C110 50 126 58 136 72 C124 70 118 74 114 80 C108 72 100 70 94 76 Z" />
        <path {...SMOKE} d="M70 30 C52 30 46 50 48 70 C50 92 60 106 70 106 C80 106 90 92 92 70 C94 50 88 30 70 30 Z" />
        <path {...SMOKE} d="M52 36 L48 20 L60 30 Z M88 36 L92 20 L80 30 Z" />
        <circle cx="61" cy="50" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="79" cy="50" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="61" cy="50" r="3" fill="#fff6d8" />
        <circle cx="79" cy="50" r="3" fill="#fff6d8" />
        <path d="M70 56 l-3 5 l3 5 l3 -5 z" fill="currentColor" />
        <path d="M60 78 q10 6 20 0 M62 88 q8 5 16 0" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" fill="none" />
      </g>
    </svg>
  );
}

export function GoldenLynx() {
  return (
    <svg viewBox="0 0 140 120" aria-hidden="true">
      <g className="smoke-creature">
        <path {...SMOKE} d="M58 52 C66 60 72 76 74 92 C76 104 86 110 104 110 C120 110 128 98 122 84 C116 70 100 62 86 60 C78 58 70 52 66 46 Z" />
        <path {...SMOKE} d="M118 92 C130 92 134 84 130 78" />
        <path {...SMOKE} d="M40 46 C38 34 46 24 58 24 C70 24 76 34 74 46 C72 56 64 62 56 62 C46 62 40 56 40 46 Z" />
        <path {...SMOKE} d="M44 30 L40 10 L52 24 Z M64 24 L72 6 L72 28 Z" />
        <path d="M40 10 v-6 M72 6 v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path {...SMOKE} d="M40 50 C34 56 34 62 40 64 C44 60 46 56 46 52 Z M70 50 C76 56 76 62 70 64 C66 60 64 56 64 52 Z" />
        <circle cx="50" cy="42" r="2.4" fill="#fff6d8" />
        <circle cx="64" cy="42" r="2.4" fill="#fff6d8" />
        <path d="M56 50 l-2 3 h4 z" fill="currentColor" />
        <path d="M62 92 C62 104 66 110 72 110 M84 104 v6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
