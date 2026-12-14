import { prefersReducedMotion } from '../../lib/motion';
import type { ProSection } from '../../router/routes';

/** Scrolls to a Professional section and moves focus to its heading for keyboard users. */
export function scrollToSection(section: ProSection | null, { focus }: { focus: boolean }): void {
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
  if (!section) {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const target = document.getElementById(section);
  if (!target) return;
  target.scrollIntoView({ behavior, block: 'start' });
  if (focus) document.getElementById(`${section}-heading`)?.focus({ preventScroll: true });
}
