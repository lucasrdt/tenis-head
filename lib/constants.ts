import type { ProductCategory } from "@/lib/types";

export const categories: Array<{ value: ProductCategory; label: string }> = [
  { value: "masculino", label: "Masculino" },
  { value: "feminino", label: "Feminino" },
  { value: "unissex", label: "Unissex" },
];

export const allSizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44"];
