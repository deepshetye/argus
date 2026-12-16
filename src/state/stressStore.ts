import { create } from 'zustand';
import { setServerIntervals, StressLevel } from '../services/intervalsService';

type StressState = {
  /** Last level successfully applied to the server. */
  level: StressLevel;
  setLevel: (level: StressLevel) => Promise<void>;
};

/** In-memory (server-side setting; a restart of the server resets it anyway). */
export const useStressStore = create<StressState>()((set) => ({
  level: '1x',
  setLevel: async (level) => {
    await setServerIntervals(level);
    set({ level });
  },
}));
