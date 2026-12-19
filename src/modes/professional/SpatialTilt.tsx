import { useEffect, useRef, type ReactNode } from 'react';

interface SpatialTiltProps {
  readonly children: ReactNode;
  readonly className?: string;
  /** Maximum tilt rotation in degrees (subtle values feel luxurious). */
  readonly maxTilt?: number;
  /** Perspective depth in pixels. */
  readonly perspective?: number;
  /** Slight scale lift when hovered. */
  readonly scale?: number;
}

/**
 * Silky spring-damped 3D spatial tilt + cursor-tracking specular sheen.
 * Runs entirely in requestAnimationFrame via CSS variables (zero re-renders).
 * Automatically inert on touch devices and for prefers-reduced-motion users.
 */
export function SpatialTilt({
  children,
  className = '',
  maxTilt = 4.2,
  perspective = 1100,
  scale = 1.012,
}: SpatialTiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    let targetRx = 0;
    let targetRy = 0;
    let targetScale = 1;
    let targetSheen = 0;
    let targetSx = 50;
    let targetSy = 50;

    let curRx = 0;
    let curRy = 0;
    let curScale = 1;
    let curSheen = 0;
    let curSx = 50;
    let curSy = 50;

    let rafId = 0;
    let disposed = false;

    const apply = () => {
      el.style.transform = `perspective(${perspective}px) rotateX(${curRx.toFixed(3)}deg) rotateY(${curRy.toFixed(3)}deg) scale3d(${curScale.toFixed(4)}, ${curScale.toFixed(4)}, 1)`;
      el.style.setProperty('--sheen-x', `${curSx.toFixed(1)}%`);
      el.style.setProperty('--sheen-y', `${curSy.toFixed(1)}%`);
      el.style.setProperty('--sheen-o', curSheen.toFixed(3));
    };

    const tick = () => {
      if (disposed) return;
      curRx += (targetRx - curRx) * 0.14;
      curRy += (targetRy - curRy) * 0.14;
      curScale += (targetScale - curScale) * 0.14;
      curSheen += (targetSheen - curSheen) * 0.14;
      curSx += (targetSx - curSx) * 0.18;
      curSy += (targetSy - curSy) * 0.18;
      apply();

      const settled =
        Math.abs(targetRx - curRx) < 0.01 &&
        Math.abs(targetRy - curRy) < 0.01 &&
        Math.abs(targetScale - curScale) < 0.0005 &&
        Math.abs(targetSheen - curSheen) < 0.005;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        if (targetSheen === 0 && targetScale === 1) {
          el.style.transform = '';
          el.style.setProperty('--sheen-o', '0');
          el.classList.remove('is-tilting');
        }
      }
    };

    const wake = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      targetRy = (nx - 0.5) * 2 * maxTilt;
      targetRx = (0.5 - ny) * 2 * maxTilt;
      targetSx = nx * 100;
      targetSy = ny * 100;
      targetScale = scale;
      targetSheen = 1;
      el.classList.add('is-tilting');
      wake();
    };

    const onLeave = () => {
      targetRx = 0;
      targetRy = 0;
      targetScale = 1;
      targetSheen = 0;
      wake();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.style.transform = '';
    };
  }, [maxTilt, perspective, scale]);

  return <div ref={ref} className={`pro-tilt ${className}`.trim()}>{children}</div>;
}
