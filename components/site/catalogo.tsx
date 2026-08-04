"use client";

import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import { allSizes, categories } from "@/lib/constants";
import { useFilterStore } from "@/lib/store/filter-store";
import { formatCurrency } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function Catalogo({ products }: { products: Product[] }) {
  const {
    category,
    brand,
    size,
    priceRange,
    onlySale,
    onlyNew,
    search,
    setCategory,
    setBrand,
    setSize,
    setPriceRange,
    setOnlySale,
    setOnlyNew,
    setSearch,
    reset,
  } = useFilterStore();

  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products],
  );

  const bounds = useMemo(() => {
    const prices = products.map((p) => p.salePrice ?? p.price);
    return {
      min: prices.length ? Math.floor(Math.min(...prices)) : 0,
      max: prices.length ? Math.ceil(Math.max(...prices)) : 0,
    };
  }, [products]);

  const effectiveRange = useMemo<[number, number]>(
    () => priceRange ?? [bounds.min, bounds.max],
    [priceRange, bounds],
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (!p.isActive) return false;
      if (category !== "all" && p.category !== category) return false;
      if (brand !== "all" && p.brand !== brand) return false;
      if (size !== "all" && !p.sizes.some((s) => s.size === size && s.stock > 0))
        return false;
      const effectivePrice = p.salePrice ?? p.price;
      if (effectivePrice < effectiveRange[0] || effectivePrice > effectiveRange[1])
        return false;
      if (onlySale && !p.isSale) return false;
      if (onlyNew && !p.isNew) return false;
      
      if (search && search.trim() !== "") {
        const query = search.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesBrand = p.brand.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand) return false;
      }
      
      return true;
    });
  }, [products, category, brand, size, effectiveRange, onlySale, onlyNew, search]);

  const hasActiveFilters =
    category !== "all" ||
    brand !== "all" ||
    size !== "all" ||
    onlySale ||
    onlyNew ||
    priceRange !== null ||
    (search && search.trim() !== "");

  return (
    <section id="catalogo" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
            Catálogo Completo
          </h2>
          <span className="text-sm font-semibold text-zinc-500 dark:text-neutral-400">{filtered.length} pares</span>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row">
        <aside className="flex flex-col gap-6 rounded-2xl border border-zinc-200 dark:border-white/5 bg-white dark:bg-black/30 p-5 shadow-sm dark:shadow-none lg:w-64 lg:shrink-0">
          <div className="flex items-center justify-between">
            <p className="text-sm font-black uppercase tracking-wide text-zinc-900 dark:text-white">Filtros</p>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={reset}
                className="h-auto p-0 text-xs text-[#d2ff00] hover:bg-transparent hover:text-[#c4ed00] cursor-pointer"
              >
                Limpar
              </Button>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs text-neutral-400">Categoria</Label>
            <Select
              value={category}
              onValueChange={(v) => setCategory((v ?? "all") as typeof category)}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {(v: string) =>
                    categories.find((c) => c.value === v)?.label ?? "Todas"
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs text-neutral-400">Marca</Label>
            <Select value={brand} onValueChange={(v) => setBrand(v ?? "all")}>
              <SelectTrigger className="w-full">
                <SelectValue>{(v: string) => (v === "all" ? "Todas" : v)}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {brands.map((b) => (
                  <SelectItem key={b} value={b}>
                    {b}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs text-neutral-400">Tamanho</Label>
            <Select value={size} onValueChange={(v) => setSize(v ?? "all")}>
              <SelectTrigger className="w-full">
                <SelectValue>{(v: string) => (v === "all" ? "Todos" : v)}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                {allSizes.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-xs text-neutral-400">
              Faixa de preço: {formatCurrency(effectiveRange[0])} —{" "}
              {formatCurrency(effectiveRange[1])}
            </Label>
            <Slider
              min={bounds.min}
              max={bounds.max}
              step={10}
              value={effectiveRange}
              onValueChange={(v) => setPriceRange(v as [number, number])}
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="only-sale"
              checked={onlySale}
              onCheckedChange={(v) => setOnlySale(v === true)}
            />
            <Label htmlFor="only-sale" className="text-sm text-neutral-300">
              Somente promoções
            </Label>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="only-new"
              checked={onlyNew}
              onCheckedChange={(v) => setOnlyNew(v === true)}
            />
            <Label htmlFor="only-new" className="text-sm text-neutral-300">
              Somente lançamentos
            </Label>
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap gap-1.5">
              {category !== "all" && <Badge variant="secondary">{category}</Badge>}
              {brand !== "all" && <Badge variant="secondary">{brand}</Badge>}
              {size !== "all" && <Badge variant="secondary">tam. {size}</Badge>}
              {onlySale && <Badge variant="secondary">promoção</Badge>}
              {onlyNew && <Badge variant="secondary">lançamento</Badge>}
              {search && search.trim() !== "" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  busca: "{search}"
                </Badge>
              )}
            </div>
          )}
        </aside>

        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/10 py-24 text-center">
              <p className="text-lg font-semibold text-white">Nenhum tênis encontrado</p>
              <p className="text-sm text-neutral-400">
                Tente ajustar os filtros para ver mais opções.
              </p>
              <Button variant="outline" onClick={reset}>
                Limpar filtros
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
