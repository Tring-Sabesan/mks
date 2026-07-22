import { create } from "zustand";

interface UiState {
  items: unknown[];
  isOpen: boolean;
  setItems: (items: unknown[]) => void;
  setOpen: (open: boolean) => void;
  reset: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  items: [],
  isOpen: false,
  setItems: (items) => set({ items }),
  setOpen: (isOpen) => set({ isOpen }),
  reset: () => set({ items: [], isOpen: false }),
}));
