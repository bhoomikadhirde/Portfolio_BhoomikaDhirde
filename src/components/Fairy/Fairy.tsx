import { useEffect, useRef } from 'react';
import { fairy } from './fairyController';
import { FairySprite } from './FairySprite';
import './fairy.css';

/**
 * The single fairy, mounted once above every page of the Magical mode.
 * Purely decorative for assistive technology (aria-hidden); the 5-click sparkle burst is a
 * pointer-only easter egg. Control her through the `fairy` API, never through props.
 */
export function Fairy() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const hitRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const hit = hitRef.current;
    const canvas = canvasRef.current;
    if (!root || !body || !hit || !canvas) return undefined;
    return fairy.attach({ root, body, hit, canvas });
  }, []);

  return (
    <div ref={rootRef} className="fairy" data-state="hidden" data-outfit="none" aria-hidden="true">
      <canvas ref={canvasRef} className="fairy__trail" />
      <div ref={bodyRef} className="fairy__body">
        <div className="fairy__sprite">
          <FairySprite />
        </div>
        <span ref={hitRef} className="fairy__hit" />
      </div>
    </div>
  );
}

