import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

// Single app-wide MMKV instance. Synchronous, so zustand persist stores
// hydrate before first render — persisted state is never momentarily empty.
export const mmkv = createMMKV({ id: 'argus-storage' });

/** Zustand persist adapter over MMKV. */
export const mmkvStorage: StateStorage = {
  setItem: (name, value) => mmkv.set(name, value),
  getItem: (name) => mmkv.getString(name) ?? null,
  removeItem: (name) => mmkv.remove(name),
};
