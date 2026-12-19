import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export type RevealVariant = 'fade' | 'heading' | 'paper' | 'pop';

interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly variant?: RevealVariant;
  /** Optional stagger delay in milliseconds. */
  readonly delay?: number;
}

/**
 * Choreographed scroll-triggered entrance for Professional mode.
 * Supports subtle heading wipe, depth fade, and tactile paper-settle variants.
 * CSS disables all motion cleanly for reduced-motion users.
 */
export function Reveal({ children, className = '', variant = 'fade', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const style: CSSProperties | undefined = delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal reveal--${variant} ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
