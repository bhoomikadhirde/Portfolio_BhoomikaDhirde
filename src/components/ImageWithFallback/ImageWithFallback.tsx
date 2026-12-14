import { useState, type ReactNode } from 'react';

interface ImageWithFallbackProps {
  readonly src: string;
  readonly alt: string;
  readonly className?: string;
  readonly width?: number;
  readonly height?: number;
  readonly eager?: boolean;
  /** Rendered instead of the image when the file is missing or fails to load. */
  readonly fallback: ReactNode;
}

/**
 * Lazy image that swaps to a placeholder when the asset is not there yet.
 * Dropping the real file into /public makes it appear with no code change.
 */
export function ImageWithFallback({ src, alt, className, width, height, eager = false, fallback }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
