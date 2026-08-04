"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ProductImage } from "@/components/site/product-image";
import { formatCurrency } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const isOutOfStock = product.sizes.every((s) => s.stock === 0);

  return (
    <Link
      href={`/produto/${product.id}`}
      id={`product-${product.id}`}
      data-product-id={product.id}
      data-category={product.category}
      data-brand={product.brand}
      data-testid="product-card"
      className="group flex flex-col text-left scroll-mt-28"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-black/40 shadow-sm dark:shadow-none transition-all duration-300 group-hover:border-zinc-900 dark:group-hover:border-[#d2ff00]/60 dark:group-hover:shadow-[0_0_25px_rgba(210,255,0,0.15)]">
        <ProductImage
          url={product.images[0]?.url}
          accentColor={product.accentColor}
          label={`${product.brand} ${product.name}`}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1 z-10">
          {product.isSale && <Badge className="bg-red-600 text-white rounded-md border-none font-extrabold uppercase tracking-wider text-[10px]">SALE</Badge>}
          {product.isNew && <Badge className="bg-zinc-900 text-white dark:bg-[#d2ff00] dark:text-black rounded-md border-none font-extrabold uppercase tracking-wider text-[10px]">NOVO</Badge>}
        </div>
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/75 z-10">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 border border-zinc-700 bg-black/80 px-2 py-1 rounded">
              Esgotado
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 space-y-0.5 px-0.5">
        <p className="text-[11px] font-black uppercase tracking-widest text-zinc-400">{product.brand}</p>
        <p className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-zinc-600 dark:group-hover:text-[#d2ff00] transition-colors">{product.name}</p>
        <div className="flex items-center gap-2 pt-1">
          {product.salePrice ? (
            <>
              <span className="text-sm font-black text-zinc-900 dark:text-white">
                {formatCurrency(product.salePrice)}
              </span>
              <span className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 line-through">
                {formatCurrency(product.price)}
              </span>
            </>
          ) : (
            <span className="text-sm font-black text-zinc-900 dark:text-white">
              {formatCurrency(product.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
