import { useId } from 'react';

/**
 * Pure decorative stationery accents (antique bronze paperclip, dried baby's
 * breath sprig, translucent washi tape strip) echoing handmade archival paper.
 * Always marked aria-hidden so assistive technology skips them cleanly.
 */

export function BronzePaperclip({ className }: { readonly className?: string }) {
  const gradId = useId();
  return (
    <svg
      className={className ? `pro-paperclip ${className}` : 'pro-paperclip'}
      viewBox="0 0 32 76"
      width="24"
      height="58"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6E5338" />
          <stop offset="40%" stopColor="#3B2A1B" />
          <stop offset="70%" stopColor="#8A6A46" />
          <stop offset="100%" stopColor="#2A1D12" />
        </linearGradient>
      </defs>
      <path
        d="M22 20V58C22 65.18 16.63 71 10 71C3.37 71 2 65.18 2 58V14C2 7.92 6.92 3 13 3C19.08 3 24 7.92 24 14V51C24 54.87 20.87 58 17 58C13.13 58 10 54.87 10 51V20"
        stroke="rgb(24 14 8 / 0.28)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(1.5, 2)"
      />
      <path
        d="M22 20V58C22 65.18 16.63 71 10 71C3.37 71 2 65.18 2 58V14C2 7.92 6.92 3 13 3C19.08 3 24 7.92 24 14V51C24 54.87 20.87 58 17 58C13.13 58 10 54.87 10 51V20"
        stroke={`url(#${gradId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.2 14C4.2 9.1 8.1 5.2 13 5.2"
        stroke="rgb(235 205 155 / 0.55)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DriedBabysBreath({ className }: { readonly className?: string }) {
  return (
    <svg
      className={className ? `pro-sprig ${className}` : 'pro-sprig'}
      viewBox="0 0 110 190"
      width="88"
      height="152"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Delicate dried stems */}
      <g stroke="#856A4C" strokeLinecap="round" strokeWidth="1.25">
        <path d="M58 186 C56 144, 52 108, 48 64" />
        <path d="M53 142 C42 122, 32 106, 22 86" />
        <path d="M51 118 C64 98, 76 80, 86 58" />
        <path d="M49 92 C36 74, 30 56, 28 36" />
        <path d="M49 78 C58 58, 62 40, 62 20" />
        <path d="M35 112 C26 108, 18 108, 12 102" />
        <path d="M70 86 C78 82, 86 80, 94 74" />
        <path d="M41 64 C44 48, 44 36, 46 26" />
      </g>
      {/* Tiny cream dried baby's breath blossoms */}
      {(
        [
          [22, 86, 5.2], [17, 79, 4.1], [29, 78, 3.8], [12, 102, 4.2], [16, 94, 3.2],
          [28, 36, 5.0], [22, 44, 3.6], [35, 34, 4.1], [46, 26, 4.8], [41, 18, 3.7],
          [62, 20, 5.3], [55, 28, 3.8], [69, 25, 4.2], [58, 42, 3.4], [86, 58, 5.0],
          [80, 50, 3.9], [92, 62, 3.5], [94, 74, 4.5], [84, 72, 3.3], [74, 74, 3.7],
          [48, 64, 4.0], [34, 58, 3.4], [64, 50, 3.6],
        ] as const
      ).map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#F2E7D6" stroke="#C5B092" strokeWidth="0.6" />
          <circle cx={cx + 0.6} cy={cy + 0.6} r={r * 0.4} fill="#D5BC98" />
        </g>
      ))}
    </svg>
  );
}

export function WashiTape({ className }: { readonly className?: string }) {
  return <span className={className ? `pro-washi ${className}` : 'pro-washi'} aria-hidden="true" />;
}
