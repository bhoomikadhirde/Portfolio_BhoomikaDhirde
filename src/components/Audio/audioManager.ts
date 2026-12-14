/**
 * Audio manager shared by every Magical module (never imported by Professional mode).
 *
 * Rules (spec section 9):
 * - Nothing plays until a user gesture unlocks audio (clicking "Magical Portfolio" or the sound toggle).
 * - Master mute is always available and remembered.
 * - Default volume is low; audio pauses while the tab is hidden.
 * Channels: ambient (one generated soundscape per chapter, crossfaded), sfx, voice.
 */
import { readStorage, writeStorage } from '../../lib/storage';
import { playSynth, type SfxName } from './synth';
import type { AmbienceHandle } from './ambience/kit';
import { loadAmbience, type AmbienceId } from './ambience/registry';

export type { AmbienceId } from './ambience/registry';

export type Channel = 'ambient' | 'sfx' | 'voice';

export interface AudioSnapshot {
  /** A user gesture has created and resumed the AudioContext. */
  readonly unlocked: boolean;
  /** True whenever nothing is audible (including before unlock). */
  readonly muted: boolean;
}

const SOUND_KEY = 'bhoomika-portfolio:sound';
const CROSSFADE_SECONDS = 2.5;
const MASTER_VOLUME = 0.45;
const CHANNEL_VOLUME: Record<Channel, number> = { ambient: 1, sfx: 0.8, voice: 1 };

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
const channels = new Map<Channel, GainNode>();
let snapshot: AudioSnapshot = { unlocked: false, muted: true };
const listeners = new Set<() => void>();

function emit(next: AudioSnapshot): void {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

function onVisibilityChange(): void {
  if (!ctx) return;
  if (document.hidden) void ctx.suspend();
  else if (snapshot.unlocked) void ctx.resume();
}

function ensureContext(): AudioContext | null {
  if (ctx) return ctx;
  const Ctor = window.AudioContext ?? window.webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  (Object.keys(CHANNEL_VOLUME) as Channel[]).forEach((name) => {
    if (!ctx || !master) return;
    const gain = ctx.createGain();
    gain.gain.value = CHANNEL_VOLUME[name];
    gain.connect(master);
    channels.set(name, gain);
  });
  document.addEventListener('visibilitychange', onVisibilityChange);
  return ctx;
}

function applyVolume(): void {
  if (!ctx || !master) return;
  master.gain.setTargetAtTime(snapshot.muted ? 0 : MASTER_VOLUME, ctx.currentTime, 0.06);
  syncAmbience();
}

/* ---------- Ambience ---------- */

/** What the page wants to hear; it only actually runs while audio is unlocked and unmuted. */
let wantedAmbience: AmbienceId | null = null;
const ambienceParams = new Map<string, number>();
let runningAmbience: { id: AmbienceId; handle: AmbienceHandle } | null = null;
let ambienceRequest = 0;

function stopRunningAmbience(fade: number): void {
  runningAmbience?.handle.stop(fade);
  runningAmbience = null;
}

/** Starts, swaps or stops the generated soundscape so it matches `wantedAmbience`. */
function syncAmbience(): void {
  const audible = Boolean(ctx) && snapshot.unlocked && !snapshot.muted;
  if (!audible || wantedAmbience === null) {
    // Muted: stop generating sound entirely (saves CPU); it restarts on unmute.
    stopRunningAmbience(audible ? CROSSFADE_SECONDS : 0.3);
    ambienceRequest += 1;
    return;
  }
  if (runningAmbience?.id === wantedAmbience) return;
  const id = wantedAmbience;
  const request = (ambienceRequest += 1);
  loadAmbience(id)
    .then((factory) => {
      const out = channels.get('ambient');
      if (request !== ambienceRequest || !ctx || !out) return;
      stopRunningAmbience(CROSSFADE_SECONDS);
      runningAmbience = { id, handle: factory(ctx, out, ambienceParams) };
    })
    .catch(() => {
      // A chapter's soundscape failing to load must stay silent, never break the page.
    });
}

/** Crossfades to a chapter's soundscape (or to silence with null). Safe to call before unlock. */
export function setAmbience(id: AmbienceId | null): void {
  if (id !== wantedAmbience) ambienceParams.clear();
  wantedAmbience = id;
  syncAmbience();
}

/** Continuous scene parameters, e.g. setAmbienceParam('dusk', 0.7) as the forest scroll progresses. */
export function setAmbienceParam(key: string, value: number): void {
  ambienceParams.set(key, value);
  runningAmbience?.handle.set?.(key, value);
}

/** One-off scene events, e.g. triggerAmbience('owl'). Ignored while silent. */
export function triggerAmbience(event: string): void {
  if (!ctx || ctx.state !== 'running') return;
  try {
    runningAmbience?.handle.trigger?.(event);
  } catch {
    // Never break the page over a sound.
  }
}

/** Lowers the ambience while someone is speaking (the intro video), then brings it back. */
export function setVoiceActive(active: boolean): void {
  const ambient = channels.get('ambient');
  if (!ctx || !ambient) return;
  ambient.gain.setTargetAtTime(CHANNEL_VOLUME.ambient * (active ? 0.3 : 1), ctx.currentTime, 0.35);
}

export function getAmbience(): AmbienceId | null {
  return wantedAmbience;
}

/** Call synchronously inside a click/keyboard handler. Respects a remembered "sound off". */
export function unlockAudio(): void {
  const context = ensureContext();
  if (!context) return;
  void context.resume();
  const rememberedOff = readStorage(SOUND_KEY) === 'off';
  emit({ unlocked: true, muted: rememberedOff });
  applyVolume();
}

/** Toggle from the sound button (itself a user gesture, so it may unlock too). */
export function setMuted(muted: boolean): void {
  writeStorage(SOUND_KEY, muted ? 'off' : 'on');
  if (!muted) {
    const context = ensureContext();
    if (!context) return;
    void context.resume();
  }
  emit({ unlocked: snapshot.unlocked || !muted, muted });
  applyVolume();
}

/** Plays a sound effect if audio is unlocked and audible; otherwise does nothing. */
export function playSfx(name: SfxName): void {
  const out = channels.get('sfx');
  if (!ctx || !out || snapshot.muted || ctx.state !== 'running') return;
  try {
    playSynth(ctx, out, name);
  } catch {
    // A failed sound must never break the page.
  }
}

export function getAudioSnapshot(): AudioSnapshot {
  return snapshot;
}

export function subscribeAudio(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
