import { create } from 'zustand';
import type { LightDataMessage } from '@photoesthesia/types';

const HISTORY_SIZE = 128;

interface LightState {
  current: LightDataMessage | null;
  history: number[];
  isConnected: boolean;
  setData: (data: LightDataMessage) => void;
  setConnected: (connected: boolean) => void;
}

export const useLightStore = create<LightState>((set) => ({
  current: null,
  history: [],
  isConnected: false,

  setData: (data) =>
    set((state) => ({
      current: data,
      history: [...state.history.slice(-(HISTORY_SIZE - 1)), data.normalized],
    })),

  setConnected: (connected) => set({ isConnected: connected }),
}));
