import type { CollectibleId } from '../../data/types';

/** Each seal takes a little colour from its chapter (finale notes: blush, sage, teal, midnight, lily, lantern). */
const SEAL_COLOR: Record<CollectibleId, string> = {
  heart: '#c4607c',
  acorn: '#5f7a45',
  pearl: '#2f7d86',
  wand: '#4b3f8a',
  lily: '#6f8f86',
  quill: '#7b2330',
  star: '#27305e',
};

const GOLD = '#e8c873';
const GOLD_DARK = '#b38a35';

/** The keepsake itself, drawn small in gold on the seal (viewBox 40×40, centred on 20,20). */
function Charm({ id }: { readonly id: CollectibleId }) {
  switch (id) {
    case 'heart':
      return (
        <path
          d="M20 29c-6-4.2-9.5-7.6-9.5-11.4 0-2.8 2.1-4.8 4.6-4.8 2 0 3.6 1.1 4.9 3 1.3-1.9 2.9-3 4.9-3 2.5 0 4.6 2 4.6 4.8 0 3.8-3.5 7.2-9.5 11.4z"
          fill={GOLD}
        />
      );
    case 'acorn':
      return (
        <g>
          <path d="M14 18.5c0 6 2.8 10.5 6 11.5 3.2-1 6-5.5 6-11.5z" fill={GOLD} />
          <path d="M12.5 18.6c.4-3.6 3.6-5.6 7.5-5.6s7.1 2 7.5 5.6z" fill={GOLD_DARK} />
          <path d="M20 13c0-1.6.6-2.8 1.8-3.6" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'pearl':
      return (
        <g>
          <circle cx="20" cy="20.5" r="7.5" fill={GOLD} />
          <circle cx="17.4" cy="17.8" r="2.4" fill="#fff6dc" opacity="0.85" />
        </g>
      );
    case 'wand':
      return (
        <g>
          <path d="M12 29l14-14" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M12 29l3.4-3.4" stroke={GOLD_DARK} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M28.5 9.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="#fff6dc" />
        </g>
      );
    case 'lily':
      return (
        <g fill={GOLD}>
          <path d="M20 9.5c2.4 3.3 3 7.5 0 13-3-5.5-2.4-9.7 0-13z" />
          <path d="M11 15.5c4 .2 7.4 2.6 9 7-4.8.5-8.3-2-9-7z" />
          <path d="M29 15.5c-.7 5-4.2 7.5-9 7 1.6-4.4 5-6.8 9-7z" />
          <path d="M20 22.5v8" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case 'quill':
      return (
        <g>
          <path d="M28.5 10c-7 1.4-12 6.6-14 15.5l2.2.6c2.6-6.8 6.4-11.6 11.8-16.1z" fill={GOLD} />
          <path d="M13.2 29.5l2.6-4.6" stroke={GOLD_DARK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
    case 'star':
      return (
        <g>
          <path d="M10 27.5l8.5-6" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
          <path d="M24 11.5l1.8 4.4 4.7.4-3.6 3.1 1.1 4.6-4-2.5-4 2.5 1.1-4.6-3.6-3.1 4.7-.4z" fill={GOLD} />
        </g>
      );
  }
}

interface KeepsakeSealProps {
  readonly id: CollectibleId;
  /** An empty dashed outline until the keepsake is found. */
  readonly found: boolean;
  readonly className?: string;
}

/** A small wax seal holding one keepsake: the contents page shows seven, the finale gathers them all. */
export function KeepsakeSeal({ id, found, className }: KeepsakeSealProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      {found ? (
        <>
          {/* A wax blob with a soft, uneven rim */}
          <path
            d="M20 2.6c2.4 0 3.4 1.6 5.6 2.2 2.3.6 4-.3 5.6 1.4 1.6 1.7.8 3.4 1.5 5.6.7 2.2 2.4 3.4 2.4 5.8s-1.3 3.4-1.8 5.6c-.5 2.3.6 4-1.1 5.8-1.7 1.8-3.6 1-5.8 1.8-2.2.8-3.2 2.6-6.4 2.6s-4-1.8-6.2-2.5c-2.2-.7-4 .3-5.7-1.5-1.7-1.8-.8-3.6-1.5-5.8C4.9 23.4 3 22.4 3 19.8s1.8-3.6 2.4-5.8c.6-2.2-.3-4 1.3-5.6 1.6-1.6 3.4-.8 5.6-1.6 2.2-.8 3.6-4.2 7.7-4.2z"
            fill={SEAL_COLOR[id]}
          />
          <circle cx="20" cy="20" r="12.2" fill="none" stroke="#000" strokeOpacity="0.22" strokeWidth="1.4" />
          <circle cx="20" cy="20" r="12.2" fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="0.8" transform="translate(-0.6 -0.6)" />
          <path d="M9.5 13.5c1.6-3 4.4-5 7.6-5.6" stroke="#fff" strokeOpacity="0.32" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <Charm id={id} />
        </>
      ) : (
        <circle cx="20" cy="20" r="15" fill="rgb(91 26 34 / 0.05)" stroke="rgb(91 26 34 / 0.42)" strokeWidth="1.6" strokeDasharray="3 3" />
      )}
    </svg>
  );
}
