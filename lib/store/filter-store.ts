import { create } from "zustand";
import type { ProductCategory } from "@/lib/types";

export interface FilterState {
  category: ProductCategory | "all";
  brand: string | "all";
  size: string | "all";
  /** null = no user override, use the full price range derived from the catalog. */
  priceRange: [number, number] | null;
  onlySale: boolean;
  onlyNew: boolean;
  search: string;
  setCategory: (category: FilterState["category"]) => void;
  setBrand: (brand: string) => void;
  setSize: (size: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setOnlySale: (value: boolean) => void;
  setOnlyNew: (value: boolean) => void;
  setSearch: (value: string) => void;
  reset: () => void;
  applyQuickFilter: (partial: Partial<FilterState>) => void;
}

const defaults = {
  category: "all" as const,
  brand: "all" as const,
  size: "all" as const,
  priceRange: null as [number, number] | null,
  onlySale: false,
  onlyNew: false,
  search: "",
};

export const useFilterStore = create<FilterState>((set) => ({
  ...defaults,
  setCategory: (category) => set({ category }),
  setBrand: (brand) => set({ brand }),
  setSize: (size) => set({ size }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setOnlySale: (onlySale) => set({ onlySale }),
  setOnlyNew: (onlyNew) => set({ onlyNew }),
  setSearch: (search) => set({ search }),
  reset: () => set({ ...defaults }),
  applyQuickFilter: (partial) => set({ ...defaults, ...partial }),
}));
