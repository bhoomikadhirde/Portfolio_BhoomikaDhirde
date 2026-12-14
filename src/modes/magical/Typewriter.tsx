import { useEffect, useState } from 'react';

interface TypewriterProps {
  readonly text: string;
  /** Typing starts when this becomes true. */
  readonly start: boolean;
  /** Show everything at once (reduced motion). */
  readonly instant: boolean;
  readonly msPerChar?: number;
}

/**
 * Types text out letter by letter. Screen readers always get the full sentence; the
 * animated copy is hidden from them, and an invisible full copy reserves the space so
 * nothing around the bubble shifts while it types.
 */
export function Typewriter({ text, start, instant, msPerChar = 48 }: TypewriterProps) {
  const [shown, setShown] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (!start || instant) return undefined;
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setShown(count);
      if (count >= text.length) window.clearInterval(timer);
    }, msPerChar);
    return () => window.clearInterval(timer);
  }, [start, instant, text, msPerChar]);

  const visible = instant ? text.length : shown;
  const typing = !instant && start && visible < text.length;

  return (
    <span className="typewriter">
      <span className="visually-hidden">{text}</span>
      <span className="typewriter__ghost" aria-hidden="true">
        {text}
      </span>
      <span className="typewriter__typed" aria-hidden="true">
        {text.slice(0, visible)}
        {typing && <span className="typewriter__caret" />}
      </span>
    </span>
  );
}
