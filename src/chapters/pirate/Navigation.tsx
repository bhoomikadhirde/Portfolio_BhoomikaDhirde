import type { Ref } from 'react';
import { voyage } from '../../data/content';
import { hrefs } from '../../router/routes';
import { MAP_POINTS, STOPS, mapRoutePath, type StopId } from './voyage';

const ROUTE = mapRoutePath();

interface MiniMapProps {
  readonly current: StopId;
  readonly open: boolean;
  readonly onToggle: () => void;
  readonly onSail: (stop: StopId) => void;
  /** The little ship on the map; the voyage moves it directly every frame. */
  readonly shipRef: Ref<SVGGElement>;
}

/** Top-down treasure map: dotted route, an X per stop (click to sail there), the ship's position. */
export function MiniMap({ current, open, onToggle, onSail, shipRef }: MiniMapProps) {
  return (
    <nav className={`mini-map ${open ? 'is-open' : ''}`} aria-label={voyage.map.title}>
      <button type="button" className="mini-map__toggle" aria-expanded={open} onClick={onToggle}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6Zm6-2v14m6-12v14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        {voyage.map.toggle}
      </button>
      <div className="mini-map__sheet">
        <svg className="mini-map__art" viewBox="0 0 200 130" aria-hidden="true" focusable="false">
          <path d="M6 20 Q30 4 70 12 Q110 2 150 10 Q186 4 196 22 L194 112 Q170 126 120 118 Q80 128 40 120 Q10 124 6 106 Z" className="mini-map__paper" />
          <path d="M30 116 Q14 100 22 86 Q34 78 30 64" className="mini-map__coast" />
          <path d="M150 112 Q170 100 186 110" className="mini-map__coast" />
          <path d={ROUTE} className="mini-map__route" />
          {/* compass rose doodle */}
          <g transform="translate(176 106)" className="mini-map__rose">
            <path d="M0 -10 L2 0 L0 10 L-2 0 Z M-10 0 L0 2 L10 0 L0 -2 Z" />
          </g>
          <g ref={shipRef} className="mini-map__ship">
            <path d="M-7 1 L7 1 L5 5 L-5 5 Z" />
            <path d="M0 -7 V1 M0 -6 L5 -1 L0 -1 Z" />
          </g>
        </svg>
        <ol className="mini-map__stops">
          {STOPS.map((s) => {
            const [x, y] = MAP_POINTS[s.id];
            const name = voyage.stops[s.id];
            const here = s.id === current;
            return (
              <li key={s.id} style={{ left: `${(x / 200) * 100}%`, top: `${(y / 130) * 100}%` }}>
                <button
                  type="button"
                  className={`mini-map__x ${here ? 'is-here' : ''}`}
                  aria-label={`${voyage.map.sailTo} ${name}`}
                  aria-current={here ? 'location' : undefined}
                  title={name}
                  onClick={() => onSail(s.id)}
                >
                  <span aria-hidden="true">{s.id === 'harbor' ? '⚓' : '✕'}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mini-map__label" aria-live="polite">
          {voyage.stops[current]}
        </p>
      </div>
    </nav>
  );
}

interface HelmProps {
  readonly ringRef: Ref<SVGCircleElement>;
  readonly needleRef: Ref<SVGGElement>;
}

/** Compass (progress ring + needle) and the ship's wheel that returns to the book. */
export function Helm({ ringRef, needleRef }: HelmProps) {
  return (
    <div className="helm">
      <div className="compass" role="img" aria-label={voyage.compass}>
        <svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
          <circle cx="30" cy="30" r="27" className="compass__face" />
          <circle cx="30" cy="30" r="27" className="compass__ring" pathLength={100} ref={ringRef} />
          <g className="compass__ticks">
            <path d="M30 6 V11 M30 49 V54 M6 30 H11 M49 30 H54" />
          </g>
          <text x="30" y="17.5" className="compass__n">
            N
          </text>
          <g ref={needleRef} className="compass__needle">
            <path d="M30 14 L33 30 L30 46 L27 30 Z" />
            <path d="M30 14 L33 30 L27 30 Z" className="compass__needle-n" />
            <circle cx="30" cy="30" r="2.4" />
          </g>
        </svg>
      </div>
      <a className="wheel" href={hrefs.magic} aria-label={voyage.wheel} title={voyage.wheel}>
        <svg viewBox="0 0 60 60" aria-hidden="true" focusable="false">
          <g className="wheel__spin">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <g key={a} transform={`rotate(${a} 30 30)`}>
                <path d="M30 30 V4" className="wheel__spoke" />
                <circle cx="30" cy="4" r="3" className="wheel__knob" />
              </g>
            ))}
            <circle cx="30" cy="30" r="18" className="wheel__rim" />
            <circle cx="30" cy="30" r="6" className="wheel__hub" />
          </g>
        </svg>
      </a>
    </div>
  );
}
