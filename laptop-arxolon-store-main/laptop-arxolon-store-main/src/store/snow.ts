import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SnowState {
  snowOn: boolean;
  toggleSnow: () => void;
  setSnow: (on: boolean) => void;
}

/**
 * Seasonal snow effect toggle. Default ON so visitors see the effect;
 * the visitor's choice is remembered in localStorage.
 */
export const useSnow = create<SnowState>()(
  persist(
    (set) => ({
      snowOn: true,
      toggleSnow: () => set((s) => ({ snowOn: !s.snowOn })),
      setSnow: (on) => set({ snowOn: on }),
    }),
    { name: "noorcomputers:snow" }
  )
);
