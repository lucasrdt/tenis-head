"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProductImage } from "@/components/site/product-image";
import { useCartStore } from "@/lib/store/cart-store";
import { useQuickViewStore } from "@/lib/store/quick-view-store";
import { formatCurrency } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function ProductQuickView({ products }: { products: Product[] }) {
  const productId = useQuickViewStore((s) => s.productId);
  const close = useQuickViewStore((s) => s.close);
  const product = products.find((p) => p.id === productId) ?? null;

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && close()}>
      <DialogContent className="max-w-2xl gap-0 overflow-hidden p-0 sm:rounded-2xl">
        {product && <QuickViewBody key={product.id} product={product} onDone={close} />}
      </DialogContent>
    </Dialog>
  );
}

function QuickViewBody({
  product,
  onDone,
}: {
  product: Product;
  onDone: () => void;
}) {
  const addItem = useCartStore((s) => s.addItem);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  function handleAddToCart() {
    if (!selectedSize) return;
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      size: selectedSize,
      quantity: 1,
      unitPrice: product.salePrice ?? product.price,
      accentColor: product.accentColor,
      imageUrl: product.images[0]?.url ?? null,
    });
    toast.success(`${product.brand} ${product.name} adicionado ao carrinho`);
    onDone();
  }

  return (
    <div className="grid sm:grid-cols-2">
      <ProductImage
        url={product.images[0]?.url}
        accentColor={product.accentColor}
        label={`${product.brand} ${product.name}`}
        className="aspect-square w-full sm:aspect-auto sm:h-full"
      />
      <div className="flex flex-col gap-4 p-6">
        <DialogHeader className="gap-1 text-left">
          <p className="text-xs uppercase tracking-wide text-neutral-400">{product.brand}</p>
          <DialogTitle className="text-xl">{product.name}</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-2">
          {product.salePrice ? (
            <>
              <span className="text-lg font-bold">{formatCurrency(product.salePrice)}</span>
              <span className="text-sm text-neutral-500 line-through">
                {formatCurrency(product.price)}
              </span>
              <Badge variant="destructive">SALE</Badge>
            </>
          ) : (
            <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
          )}
        </div>

        <p className="text-sm text-neutral-400">{product.description}</p>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Tamanho
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s.size}
                type="button"
                disabled={s.stock === 0}
                onClick={() => setSelectedSize(s.size)}
                className={`flex size-10 items-center justify-center rounded-md border text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                  selectedSize === s.size
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "border-white/20 text-white hover:border-white/50"
                }`}
              >
                {s.size}
              </button>
            ))}
          </div>
          {product.sizes.some((s) => s.stock > 0 && s.stock <= 2) && (
            <p className="text-xs text-orange-400">Últimas unidades em alguns tamanhos</p>
          )}
        </div>

        <Button
          size="lg"
          disabled={!selectedSize}
          onClick={handleAddToCart}
          className="mt-2 bg-orange-500 hover:bg-orange-600"
        >
          {selectedSize ? "Adicionar ao carrinho" : "Selecione um tamanho"}
        </Button>
      </div>
    </div>
  );
}
