"use client";

import { Badge } from "@/components/ui/badge";
import { ProductImage } from "@/components/site/product-image";
import { useQuickViewStore } from "@/lib/store/quick-view-store";
import { formatCurrency } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const openQuickView = useQuickViewStore((s) => s.open);
  const isOutOfStock = product.sizes.every((s) => s.stock === 0);

  return (
    <button
      type="button"
      data-testid="product-card"
      onClick={() => openQuickView(product.id)}
      className="group flex flex-col text-left"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-neutral-900">
        <ProductImage
          url={product.images[0]?.url}
          accentColor={product.accentColor}
          label={`${product.brand} ${product.name}`}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isSale && <Badge variant="destructive">SALE</Badge>}
          {product.isNew && <Badge className="bg-white text-black hover:bg-white">NOVO</Badge>}
        </div>
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <span className="text-xs font-semibold uppercase tracking-wide text-white">
              Esgotado
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 space-y-0.5">
        <p className="text-xs uppercase tracking-wide text-neutral-400">{product.brand}</p>
        <p className="text-sm font-medium text-white">{product.name}</p>
        <div className="flex items-center gap-2 pt-1">
          {product.salePrice ? (
            <>
              <span className="text-sm font-semibold text-white">
                {formatCurrency(product.salePrice)}
              </span>
              <span className="text-xs text-neutral-500 line-through">
                {formatCurrency(product.price)}
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-white">
              {formatCurrency(product.price)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
