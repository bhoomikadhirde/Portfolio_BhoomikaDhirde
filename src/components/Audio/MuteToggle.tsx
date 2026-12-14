import { ui } from '../../data/content';
import { setMuted } from './audioManager';
import { useAudio } from './useAudio';

/** Always-visible master sound switch. Off until the visitor turns it on (or picks Magical). */
export function MuteToggle() {
  const { muted } = useAudio();
  return (
    <button
      type="button"
      className="book-control book-control--sound"
      aria-label={muted ? ui.controls.unmuteLabel : ui.controls.muteLabel}
      onClick={() => setMuted(!muted)}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M4 9h4l5-4v14l-5-4H4V9Z" />
        {muted ? (
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="m16 9 5 6m0-6-5 6" />
        ) : (
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
        )}
      </svg>
      <span className="book-control__optional" aria-hidden="true">{muted ? ui.controls.soundOff : ui.controls.soundOn}</span>
    </button>
  );
}
