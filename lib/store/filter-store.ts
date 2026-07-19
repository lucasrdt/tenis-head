import { create } from "zustand";
import type { ProductCategory } from "@/lib/types";
import { priceBounds } from "@/lib/data/mock-products";

export interface FilterState {
  category: ProductCategory | "all";
  brand: string | "all";
  size: string | "all";
  priceRange: [number, number];
  onlySale: boolean;
  onlyNew: boolean;
  setCategory: (category: FilterState["category"]) => void;
  setBrand: (brand: string) => void;
  setSize: (size: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setOnlySale: (value: boolean) => void;
  setOnlyNew: (value: boolean) => void;
  reset: () => void;
  applyQuickFilter: (partial: Partial<FilterState>) => void;
}

const defaults = {
  category: "all" as const,
  brand: "all" as const,
  size: "all" as const,
  priceRange: [priceBounds.min, priceBounds.max] as [number, number],
  onlySale: false,
  onlyNew: false,
};

export const useFilterStore = create<FilterState>((set) => ({
  ...defaults,
  setCategory: (category) => set({ category }),
  setBrand: (brand) => set({ brand }),
  setSize: (size) => set({ size }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setOnlySale: (onlySale) => set({ onlySale }),
  setOnlyNew: (onlyNew) => set({ onlyNew }),
  reset: () => set({ ...defaults }),
  applyQuickFilter: (partial) => set({ ...defaults, ...partial }),
}));
