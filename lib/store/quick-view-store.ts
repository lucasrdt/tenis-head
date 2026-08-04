import { create } from "zustand";

interface QuickViewState {
  productId: string | null;
  open: (productId: string) => void;
  close: () => void;
}

export const useQuickViewStore = create<QuickViewState>((set) => ({
  productId: null,
  open: (productId) => set({ productId }),
  close: () => set({ productId: null }),
}));
