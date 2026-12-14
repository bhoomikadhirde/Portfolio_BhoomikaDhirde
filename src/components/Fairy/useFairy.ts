import { useSyncExternalStore } from 'react';
import { fairy, type FairySnapshot } from './fairyController';

export function useFairy(): FairySnapshot {
  return useSyncExternalStore(fairy.subscribe, fairy.getSnapshot, fairy.getSnapshot);
}
