import { create } from "zustand";

interface UIState {
  cartOpen: boolean;
  mobileMenuOpen: boolean;
  trackOpen: boolean;
  quizOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setTrackOpen: (open: boolean) => void;
  setQuizOpen: (open: boolean) => void;
}

export const useUI = create<UIState>((set) => ({
  cartOpen: false,
  mobileMenuOpen: false,
  trackOpen: false,
  quizOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setTrackOpen: (trackOpen) => set({ trackOpen }),
  setQuizOpen: (quizOpen) => set({ quizOpen }),
}));
