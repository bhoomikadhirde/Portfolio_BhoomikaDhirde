/**
 * The fairy's brain: one instance for the whole Magical mode (spec section 8).
 *
 * States: hidden, idle (figure-8 drift that loosely follows the cursor), flying (curved path),
 * perched (rests by an element and follows it as the page moves).
 * Public API: fairy.flyTo, fairy.perch, fairy.setOutfit, fairy.reset, plus appear, hide, orbit, burst.
 *
 * Everything runs in one requestAnimationFrame loop that writes transforms directly, so the
 * fairy never re-renders React. Touch devices: no cursor following, shorter and flatter flights.
 * Reduced motion: no flights, drift or particles; she fades out and in with a glow instead.
 */
import { playSfx } from '../Audio/audioManager';
import { TRAIL_STYLE, type FairyOutfit } from './outfits';
import { Trail } from './trail';

export type FairyState = 'hidden' | 'idle' | 'flying' | 'perched';

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** An element, a CSS selector or a viewport point. */
export type FairyTarget = Element | string | Point;

/** Where she sits relative to an element. */
export type Placement = 'top-left' | 'top' | 'top-right' | 'left' | 'right';

export interface FlyOptions {
  readonly onArrive?: () => void;
  /** Stay perched on the element after landing (default: true for elements, false for points). */
  readonly perch?: boolean;
  readonly placement?: Placement;
  /** Skip the whoosh and landing chime. */
  readonly silent?: boolean;
}

export interface FairySnapshot {
  readonly state: FairyState;
  readonly outfit: FairyOutfit;
}

export interface FairyElements {
  readonly root: HTMLElement;
  readonly body: HTMLElement;
  readonly hit: HTMLElement;
  readonly canvas: HTMLCanvasElement;
}

/* ---------- maths ---------- */

const MARGIN = 28;
/** Distance from her centre to her feet, in px at scale 1 (sprite is 64px, feet at +20 of 32). */
const FEET = 20;
const CLICKS_FOR_BURST = 5;

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
const easeInOut = (u: number) => 0.5 - Math.cos(Math.PI * clamp(u, 0, 1)) / 2;

function bezier(p0: Point, p1: Point, p2: Point, p3: Point, u: number): Point {
  const v = 1 - u;
  const a = v * v * v;
  const b = 3 * v * v * u;
  const c = 3 * v * u * u;
  const d = u * u * u;
  return { x: a * p0.x + b * p1.x + c * p2.x + d * p3.x, y: a * p0.y + b * p1.y + c * p2.y + d * p3.y };
}

function media(query: string): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(query).matches;
}

interface Flight {
  readonly path: (u: number) => Point;
  readonly duration: number;
  readonly started: number;
  readonly finish: () => void;
}

interface Perch {
  readonly element: Element;
  readonly placement: Placement;
}

/* ---------- controller ---------- */

class FairyController {
  private els: FairyElements | null = null;
  private trail: Trail | null = null;
  private frame = 0;
  private last = 0;
  private clock = 0;

  private state: FairyState = 'hidden';
  private outfit: FairyOutfit = 'none';
  private pos: Point = { x: 0, y: 0 };
  private anchor: Point = { x: 0, y: 0 };
  private home: FairyTarget | null = null;
  private pointer: Point | null = null;
  private flight: Flight | null = null;
  private perchOn: Perch | null = null;
  private facing = 1;
  private tilt = 0;
  private scale = 1;
  private lite = false;
  private clicks: number[] = [];
  private fadeTimer = 0;
  private snapshot: FairySnapshot = { state: 'hidden', outfit: 'none' };
  private readonly listeners = new Set<() => void>();

  /* ----- environment ----- */

  private get reducedMotion(): boolean {
    return media('(prefers-reduced-motion: reduce)');
  }

  private get touch(): boolean {
    return media('(hover: none), (pointer: coarse)');
  }

  /** Smaller on phones, a little larger on big screens next to the big open book. */
  private sizeForViewport(): number {
    if (this.touch) return 0.8;
    if (window.innerWidth < 720) return 0.9;
    return window.innerWidth >= 1100 ? 1.15 : 1;
  }

  /* ----- lifecycle (called by <Fairy/>) ----- */

  attach(els: FairyElements): () => void {
    this.els = els;
    this.trail = new Trail(els.canvas);
    this.trail.setStyle(TRAIL_STYLE[this.outfit]);
    this.applyLite();
    els.root.dataset.outfit = this.outfit;
    els.root.dataset.state = this.state;
    this.scale = this.sizeForViewport();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') this.pointer = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => {
      this.pointer = null;
    };
    const onResize = () => {
      this.trail?.resize();
      this.scale = this.sizeForViewport();
    };
    const onVisibility = () => {
      if (!document.hidden) this.last = performance.now();
    };
    const onHit = (e: MouseEvent) => {
      e.stopPropagation();
      this.registerClick();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    els.hit.addEventListener('click', onHit);

    if (this.state !== 'hidden') this.startLoop();

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      els.hit.removeEventListener('click', onHit);
      this.stopLoop();
      this.finishFlight(false);
      this.trail?.clear();
      this.trail = null;
      this.els = null;
      this.perchOn = null;
      this.setState('hidden');
    };
  }

  /* ----- public API ----- */

  /** Fades her in (at a point, an element, or her home) if she is hidden. */
  appear(at?: FairyTarget): void {
    if (!this.els) return;
    const start = at ? this.resolve(at, 'top-right') : this.homePoint();
    this.pos = start;
    this.anchor = start;
    this.perchOn = null;
    this.setState('idle');
    this.els.root.classList.remove('is-faded');
    this.glowPulse();
    if (!this.reducedMotion) this.trail?.burst(start.x, start.y, this.lite ? 8 : 16);
    this.startLoop();
  }

  hide(): void {
    this.finishFlight(false);
    this.perchOn = null;
    this.setState('hidden');
  }

  /**
   * Flies along a curved path to an element, selector or point.
   * Resolves true on arrival, false if interrupted by another flight or reset.
   */
  flyTo(target: FairyTarget, options: FlyOptions = {}): Promise<boolean> {
    if (!this.els) return Promise.resolve(false);
    const element = this.toElement(target);
    const placement = options.placement ?? 'top-right';
    const perch = options.perch ?? element !== null;
    const end = this.resolve(target, placement);

    if (this.state === 'hidden') this.appear(this.homePoint());
    this.finishFlight(false);
    this.perchOn = null;

    const arrive = () => {
      if (perch && element) {
        this.perchOn = { element, placement };
        this.setState('perched');
      } else {
        this.anchor = end;
        this.setState('idle');
      }
      if (!options.silent) playSfx('arrive');
      options.onArrive?.();
    };

    if (this.reducedMotion) return this.fadeTo(end, arrive);

    const from = this.pos;
    const dx = end.x - from.x;
    const dy = end.y - from.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 4) {
      arrive();
      return Promise.resolve(true);
    }
    const touch = this.touch;
    // Arc upward (screen "up"), less on touch devices.
    const lift = Math.min(dist * (touch ? 0.12 : 0.32), touch ? 60 : 170);
    const nx = dist ? -dy / dist : 0;
    let ny = dist ? dx / dist : -1;
    let sx = nx;
    if (ny > 0) {
      sx = -nx;
      ny = -ny;
    }
    const c1 = { x: from.x + dx * 0.25 + sx * lift, y: from.y + dy * 0.25 + ny * lift };
    const c2 = { x: from.x + dx * 0.75 + sx * lift, y: from.y + dy * 0.75 + ny * lift };
    const duration = clamp(480 + dist * 0.85, 650, 1600) * (touch ? 0.7 : 1);
    if (!options.silent) playSfx('whoosh');
    return this.fly((u) => bezier(from, c1, c2, this.currentEnd(target, placement, end), u), duration, arrive);
  }

  /** Flies to an element and stays there, following it as the page scrolls. */
  perch(target: FairyTarget, placement: Placement = 'top-right'): Promise<boolean> {
    return this.flyTo(target, { perch: true, placement });
  }

  /** Circles once around an element (used when the book opens). No-op with reduced motion. */
  orbit(target: FairyTarget, options: { readonly onArrive?: () => void } = {}): Promise<boolean> {
    const element = this.toElement(target);
    if (!this.els || !element || this.reducedMotion) {
      options.onArrive?.();
      return Promise.resolve(true);
    }
    if (this.state === 'hidden') this.appear();
    this.finishFlight(false);
    this.perchOn = null;
    const rect = element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = Math.min(rect.width / 2 + 34, window.innerWidth / 2 - MARGIN);
    const ry = Math.min(rect.height / 2 + 26, window.innerHeight / 2 - MARGIN);
    const from = this.pos;
    const a0 = Math.atan2((from.y - cy) / ry, (from.x - cx) / rx);
    const onEllipse = (a: number): Point => ({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
    const entry = onEllipse(a0);
    const tangent = { x: -Math.sin(a0) * rx * 0.35, y: Math.cos(a0) * ry * 0.35 };
    const k = 0.14;
    const path = (u: number): Point => {
      if (u < k) {
        const c1 = { x: from.x + (entry.x - from.x) * 0.4, y: from.y + (entry.y - from.y) * 0.4 };
        const c2 = { x: entry.x - tangent.x, y: entry.y - tangent.y };
        return bezier(from, c1, c2, entry, u / k);
      }
      return onEllipse(a0 + ((u - k) / (1 - k)) * Math.PI * 2);
    };
    const duration = (this.touch ? 2300 : 3400) * clamp((rx + ry) / 700, 0.75, 1.3);
    playSfx('whoosh');
    return this.fly(path, duration, () => {
      this.anchor = this.pos;
      this.setState('idle');
      options.onArrive?.();
    });
  }

  setOutfit(outfit: FairyOutfit): void {
    if (outfit === this.outfit) return;
    this.outfit = outfit;
    this.trail?.setStyle(TRAIL_STYLE[outfit]);
    if (this.els) {
      this.els.root.dataset.outfit = outfit;
      if (this.state !== 'hidden') {
        this.glowPulse();
        if (!this.reducedMotion) this.trail?.burst(this.pos.x, this.pos.y - 14, this.lite ? 5 : 10);
      }
    }
    this.emit();
  }

  /** Back to defaults: no outfit, not perched, drifting at home. */
  reset(): Promise<boolean> {
    this.setOutfit('none');
    if (!this.els || this.state === 'hidden') {
      this.finishFlight(false);
      this.perchOn = null;
      return Promise.resolve(true);
    }
    return this.flyTo(this.homePoint(), { perch: false, silent: true });
  }

  /** Where she rests when idle: an element, selector or point (default: upper right of the viewport). */
  setHome(target: FairyTarget | null): void {
    this.home = target;
  }

  /** Fewer particles for low-powered devices ("Lite effects"). */
  setLite(lite: boolean): void {
    this.lite = lite;
    this.applyLite();
  }

  /** The 5-click easter egg, also callable directly. */
  burst(): void {
    if (this.state === 'hidden') return;
    playSfx('burst');
    this.glowPulse();
    if (!this.reducedMotion) this.trail?.burst(this.pos.x, this.pos.y, this.lite ? 30 : 70);
    this.startLoop();
  }

  getSnapshot = (): FairySnapshot => this.snapshot;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  /* ----- internals ----- */

  private applyLite(): void {
    if (!this.trail) return;
    const weak = (navigator.hardwareConcurrency || 8) <= 4;
    this.trail.max = this.lite || weak ? 60 : 140;
  }

  private emit(): void {
    this.snapshot = { state: this.state, outfit: this.outfit };
    this.listeners.forEach((listener) => listener());
  }

  private setState(state: FairyState): void {
    this.state = state;
    if (this.els) this.els.root.dataset.state = state;
    this.emit();
  }

  private toElement(target: FairyTarget): Element | null {
    if (typeof target === 'string') return document.querySelector(target);
    if (target instanceof Element) return target;
    return null;
  }

  private homePoint(): Point {
    if (this.home) return this.resolve(this.home, 'top-right');
    return this.clampPoint({ x: window.innerWidth - 90, y: 120 });
  }

  private clampPoint(p: Point): Point {
    return {
      x: clamp(p.x, MARGIN, window.innerWidth - MARGIN),
      y: clamp(p.y, MARGIN + 16, window.innerHeight - MARGIN),
    };
  }

  /** Converts a target to the point where her centre should be. */
  private resolve(target: FairyTarget, placement: Placement): Point {
    const element = this.toElement(target);
    if (!element) {
      if (typeof target === 'string' || target instanceof Element) return this.homePoint();
      return this.clampPoint(target);
    }
    const r = this.targetRect(element);
    const feet = FEET * this.scale;
    const side = 22 * this.scale;
    let p: Point;
    switch (placement) {
      case 'top-left':
        p = { x: r.left + Math.min(26, r.width / 3), y: r.top - feet };
        break;
      case 'top':
        p = { x: r.left + r.width / 2, y: r.top - feet };
        break;
      case 'left':
        p = { x: r.left - side, y: r.top + r.height / 2 };
        break;
      case 'right':
        p = { x: r.right + side, y: r.top + r.height / 2 };
        break;
      default:
        p = { x: r.right - Math.min(26, r.width / 3), y: r.top - feet };
    }
    return this.clampPoint(p);
  }

  /** For text like a heading, sit on the words themselves rather than the edge of a wide block. */
  private targetRect(element: Element): DOMRect {
    const box = element.getBoundingClientRect();
    const hasText = Array.from(element.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim() !== '');
    if (!hasText) return box;
    const range = document.createRange();
    range.selectNodeContents(element);
    const text = range.getBoundingClientRect();
    return text.width > 0 && text.height > 0 ? text : box;
  }

  /** While flying to an element, follow it if the page scrolls mid-flight. */
  private currentEnd(target: FairyTarget, placement: Placement, fallback: Point): Point {
    return this.toElement(target) ? this.resolve(target, placement) : fallback;
  }

  private fly(path: (u: number) => Point, duration: number, arrive: () => void): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.flight = {
        path,
        duration,
        started: performance.now(),
        finish: () => {
          resolve(true);
        },
      };
      this.flightArrive = arrive;
      this.flightCancel = () => resolve(false);
      this.setState('flying');
      this.startLoop();
    });
  }

  private flightArrive: (() => void) | null = null;
  private flightCancel: (() => void) | null = null;

  private finishFlight(arrived: boolean): void {
    const flight = this.flight;
    const arrive = this.flightArrive;
    const cancel = this.flightCancel;
    this.flight = null;
    this.flightArrive = null;
    this.flightCancel = null;
    window.clearTimeout(this.fadeTimer);
    if (!flight) {
      cancel?.();
      return;
    }
    if (arrived) {
      arrive?.();
      flight.finish();
    } else {
      cancel?.();
    }
  }

  /** Reduced motion: fade out, move, fade in with a glow. */
  private fadeTo(end: Point, arrive: () => void): Promise<boolean> {
    const root = this.els?.root;
    return new Promise<boolean>((resolve) => {
      this.flightCancel = () => resolve(false);
      root?.classList.add('is-faded');
      this.fadeTimer = window.setTimeout(() => {
        this.flightCancel = null;
        this.pos = end;
        this.anchor = end;
        root?.classList.remove('is-faded');
        this.glowPulse();
        arrive();
        this.render();
        resolve(true);
      }, 220);
    });
  }

  private glowPulse(): void {
    const root = this.els?.root;
    if (!root) return;
    root.classList.remove('is-glowing');
    void root.offsetWidth;
    root.classList.add('is-glowing');
  }

  private registerClick(): void {
    const now = performance.now();
    this.clicks = this.clicks.filter((t) => now - t < 2500);
    this.clicks.push(now);
    const body = this.els?.body;
    body?.classList.remove('is-wiggling');
    void body?.offsetWidth;
    body?.classList.add('is-wiggling');
    if (this.clicks.length >= CLICKS_FOR_BURST) {
      this.clicks = [];
      this.burst();
    }
  }

  private startLoop(): void {
    if (this.frame || !this.els) return;
    this.last = performance.now();
    this.frame = window.requestAnimationFrame(this.tick);
  }

  private stopLoop(): void {
    window.cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private readonly tick = (now: number): void => {
    this.frame = 0;
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.clock += dt;
    const prev = this.pos;
    const reduced = this.reducedMotion;

    if (this.state === 'flying' && this.flight) {
      const u = (now - this.flight.started) / this.flight.duration;
      this.pos = this.flight.path(easeInOut(u));
      if (u >= 1) this.finishFlight(true);
    } else if (this.state === 'perched' && this.perchOn) {
      if (!this.perchOn.element.isConnected) {
        this.anchor = this.pos;
        this.perchOn = null;
        this.setState('idle');
      } else {
        const p = this.resolve(this.perchOn.element, this.perchOn.placement);
        const bob = reduced ? 0 : Math.sin(this.clock * 2.2) * 1.6;
        this.pos = { x: p.x, y: p.y + bob };
      }
    } else if (this.state === 'idle') {
      if (!reduced && this.pointer && !this.touch) {
        // Loosely follow the cursor: keep a polite distance above and beside it.
        const side = this.pointer.x > window.innerWidth - 140 ? -1 : 1;
        const goal = this.clampPoint({ x: this.pointer.x + side * 64, y: this.pointer.y - 56 });
        const k = 1 - Math.exp(-dt * 1.1);
        this.anchor = { x: this.anchor.x + (goal.x - this.anchor.x) * k, y: this.anchor.y + (goal.y - this.anchor.y) * k };
      }
      const t = this.clock;
      const drift = reduced ? { x: 0, y: 0 } : { x: Math.sin(t * 0.7) * 16, y: Math.sin(t * 1.4) * 7 };
      this.pos = { x: this.anchor.x + drift.x, y: this.anchor.y + drift.y };
    }

    const vx = dt ? (this.pos.x - prev.x) / dt : 0;
    const vy = dt ? (this.pos.y - prev.y) / dt : 0;
    if (Math.abs(vx) > 25) this.facing = vx > 0 ? 1 : -1;
    const targetTilt = this.state === 'flying' ? clamp(vx * 0.03, -16, 16) : clamp(vx * 0.02, -6, 6);
    this.tilt += (targetTilt - this.tilt) * Math.min(dt * 8, 1);

    if (this.trail) {
      if (!reduced && this.state !== 'hidden') {
        const speed = Math.hypot(vx, vy);
        const base = this.state === 'flying' ? 55 : 5;
        const rate = (base + Math.min(speed * 0.08, 40)) * (this.lite ? 0.5 : 1);
        this.trail.emit(this.pos.x, this.pos.y, vx, vy, rate, dt);
      }
      this.trail.step(dt, this.clock);
    }

    this.render();
    if (this.state !== 'hidden' || this.trail?.active) this.frame = window.requestAnimationFrame(this.tick);
  };

  private render(): void {
    const body = this.els?.body;
    if (!body) return;
    const s = this.scale;
    body.style.transform = `translate3d(${this.pos.x.toFixed(1)}px, ${this.pos.y.toFixed(1)}px, 0) rotate(${this.tilt.toFixed(2)}deg) scale(${this.facing * s}, ${s})`;
  }
}

export const fairy = new FairyController();
