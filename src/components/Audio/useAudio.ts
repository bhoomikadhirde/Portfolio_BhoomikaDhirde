import { useSyncExternalStore } from 'react';
import { getAudioSnapshot, subscribeAudio, type AudioSnapshot } from './audioManager';

export function useAudio(): AudioSnapshot {
  return useSyncExternalStore(subscribeAudio, getAudioSnapshot, getAudioSnapshot);
}
