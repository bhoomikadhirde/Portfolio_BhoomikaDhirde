import { useSyncExternalStore } from 'react';
import { collectibles } from '../data/content';
import type { CollectibleId } from '../data/types';
import { readStorage, writeStorage } from './storage';

/**
 * The seven hidden keepsakes, remembered between visits in localStorage.
 * Storage may be blocked: then they are kept for this visit only, and the site still works.
 */
const KEY = 'brd-keepsakes';
const ALL_IDS = collectibles.map((c) => c.id);

export const KEEPSAKE_COUNT = ALL_IDS.length;

function isKeepsakeId(value: unknown): value is CollectibleId {
  return typeof value === 'string' && (ALL_IDS as readonly string[]).includes(value);
}

function load(): readonly CollectibleId[] {
  const raw = readStorage(KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep the book's order and drop anything unknown or repeated.
    return ALL_IDS.filter((id) => parsed.some((p) => p === id && isKeepsakeId(p)));
  } catch {
    return [];
  }
}

let found: readonly CollectibleId[] = load();
const listeners = new Set<() => void>();
const foundListeners = new Set<(id: CollectibleId, count: number) => void>();

function commit(next: readonly CollectibleId[]): void {
  found = next;
  writeStorage(KEY, JSON.stringify(found));
  listeners.forEach((l) => l());
}

/** Record a keepsake. Returns true only the first time it is found. */
export function findKeepsake(id: CollectibleId): boolean {
  if (found.includes(id)) return false;
  commit(ALL_IDS.filter((k) => k === id || found.includes(k)));
  foundListeners.forEach((l) => l(id, found.length));
  return true;
}

/** "Start the story again": forget every keepsake. */
export function resetKeepsakes(): void {
  commit([]);
}

/** Hear about newly found keepsakes (used for the "keepsake found" note). */
export function onKeepsakeFound(listener: (id: CollectibleId, count: number) => void): () => void {
  foundListeners.add(listener);
  return () => foundListeners.delete(listener);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  // Another tab found one: pick it up here too.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    found = load();
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = (): readonly CollectibleId[] => found;

/** The keepsakes found so far, in the book's order. */
export function useKeepsakes(): readonly CollectibleId[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
