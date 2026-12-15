import type { CSSProperties, ReactNode } from 'react';

const MOTE_COUNT = 22;

/** Dust motes drifting through candle light. Positions are deterministic (pure render). */
function DustMotes() {
  return (
    <div className="dust" aria-hidden="true">
      {Array.from({ length: MOTE_COUNT }, (_, i) => {
        const style = {
          '--x': `${(i * 37 + 11) % 100}%`,
          '--y': `${(i * 53 + 7) % 100}%`,
          '--size': `${1.5 + (i % 4) * 0.8}px`,
          '--dur': `${14 + (i % 7) * 3}s`,
          '--delay': `${-((i * 1.7) % 14)}s`,
          '--drift': `${(i % 2 ? 1 : -1) * (12 + (i % 5) * 6)}px`,
        } as CSSProperties;
        return <span key={i} className="dust__mote" style={style} />;
      })}
    </div>
  );
}

function Candle({ side }: { readonly side: 'left' | 'right' }) {
  return (
    <div className={`candle candle--${side}`} aria-hidden="true">
      <span className="candle__halo" />
      <span className="candle__flame" />
      <span className="candle__wick" />
      <span className="candle__stick" />
    </div>
  );
}

interface BookSceneProps {
  readonly children: ReactNode;
  /** Warm golden aura behind the book (hovering the Magical seal). */
  readonly glowing?: boolean;
  /** Fades the dark room toward the Professional page's paper color during handoff. */
  readonly leaving?: boolean;
}

/** Candle-lit desk the book rests on. Decorative layers only. */
export function BookScene({ children, glowing = false, leaving = false }: BookSceneProps) {
  return (
    <div className={`book-scene ${glowing ? 'is-glowing' : ''} ${leaving ? 'book-scene--leaving' : ''}`}>
      <div className="book-scene__backdrop" aria-hidden="true">
        <div className="book-scene__desk" />
        <Candle side="left" />
        <Candle side="right" />
        <DustMotes />
        <div className="book-scene__vignette" />
      </div>
      {children}
      <div className="book-scene__veil" aria-hidden="true" />
    </div>
  );
}

interface BookStageProps {
  readonly children: ReactNode;
  /** Open books are larger and need no room for the hanging charms. */
  readonly open: boolean;
}

export function BookStage({ children, open }: BookStageProps) {
  return (
    <div className={`book-stage ${open ? 'book-stage--open' : 'book-stage--closed'}`}>
      <div className="book-stage__aura" aria-hidden="true" />
      <div className="book-stage__shadow" aria-hidden="true" />
      {children}
    </div>
  );
}
