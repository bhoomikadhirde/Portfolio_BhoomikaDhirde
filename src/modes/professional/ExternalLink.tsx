import type { ReactNode } from 'react';

interface ExternalLinkProps {
  readonly href: string;
  readonly className?: string;
  readonly children: ReactNode;
  readonly ariaLabel?: string;
}

/** Opens in a new tab and says so to screen readers. */
export function ExternalLink({ href, className, children, ariaLabel }: ExternalLinkProps) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
      {children}
      {!ariaLabel && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}
