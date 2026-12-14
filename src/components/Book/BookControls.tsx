import type { ReactNode } from 'react';
import { ui } from '../../data/content';
import { MuteToggle } from '../Audio/MuteToggle';

interface BookControlsProps {
  /** Left side, e.g. "Switch to Professional". */
  readonly start?: ReactNode;
  /** Extra buttons before the sound toggle, e.g. "Skip intro". */
  readonly end?: ReactNode;
}

/** Controls that stay visible over the book (spec 7.8). */
export function BookControls({ start, end }: BookControlsProps) {
  return (
    <div className="book-controls" role="toolbar" aria-label={ui.controls.label}>
      <div className="book-controls__group">{start}</div>
      <div className="book-controls__group">
        {end}
        <MuteToggle />
      </div>
    </div>
  );
}
