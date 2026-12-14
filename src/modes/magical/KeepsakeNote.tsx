import { useEffect, useRef, useState } from 'react';
import { collectibles, keepsakeHunt } from '../../data/content';
import type { CollectibleId } from '../../data/types';
import { KEEPSAKE_COUNT, onKeepsakeFound } from '../../lib/keepsakes';
import { hrefs } from '../../router/routes';
import { playSfx } from '../../components/Audio/audioManager';
import { KeepsakeSeal } from './KeepsakeSeal';

interface Found {
  readonly id: CollectibleId;
  readonly count: number;
}

const SHOW_MS = 4200;

const fill = (text: string, values: Record<string, string | number>): string => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));

/**
 * A small parchment note that slides in when a keepsake is found for the first time.
 * When the seventh is found it stays until closed and offers the way to the secret last page.
 */
export function KeepsakeNote() {
  const [found, setFound] = useState<Found | null>(null);
  const timer = useRef(0);

  useEffect(
    () =>
      onKeepsakeFound((id, count) => {
        window.clearTimeout(timer.current);
        setFound({ id, count });
        if (count === KEEPSAKE_COUNT) {
          // Let the chapter's own "found" sound finish first.
          window.setTimeout(() => playSfx('chime'), 500);
          return;
        }
        timer.current = window.setTimeout(() => setFound(null), SHOW_MS);
      }),
    [],
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const item = found ? collectibles.find((c) => c.id === found.id) : undefined;
  const complete = found?.count === KEEPSAKE_COUNT;

  return (
    // Always in the page, so screen readers hear each new note.
    <div className={`keepsake-note ${found ? 'is-shown' : ''} ${complete ? 'keepsake-note--complete' : ''}`} role="status">
      {found && item && (
        <>
          <KeepsakeSeal id={found.id} found className="keepsake-note__seal" />
          <div className="keepsake-note__text">
            <p className="keepsake-note__title">{complete ? keepsakeHunt.allFound : fill(keepsakeHunt.found, { name: item.name })}</p>
            {!complete && <p className="keepsake-note__progress">{fill(keepsakeHunt.progress, { n: found.count, total: KEEPSAKE_COUNT })}</p>}
            {complete && (
              <div className="keepsake-note__actions">
                <a className="keepsake-note__open" href={hrefs.chapter('finale')} onClick={() => setFound(null)}>
                  {keepsakeHunt.openFinale}
                </a>
                <button type="button" className="keepsake-note__close" onClick={() => setFound(null)}>
                  {keepsakeHunt.dismiss}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
