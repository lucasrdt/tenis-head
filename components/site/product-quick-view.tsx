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
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0 rounded-3xl border border-white/15 bg-zinc-950 text-white shadow-2xl backdrop-blur-2xl">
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
  const accentColor = product.accentColor || "#d2ff00";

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
      {/* Product Image Stage with Accent Radial Glow */}
      <div className="relative flex items-center justify-center p-6 bg-black/80 border-b sm:border-b-0 sm:border-r border-white/10 min-h-[320px] sm:min-h-[440px]">
        <div
          className="absolute size-48 rounded-full blur-[90px] opacity-30 pointer-events-none"
          style={{ background: accentColor }}
        />
        <ProductImage
          url={product.images[0]?.url}
          accentColor={product.accentColor}
          label={`${product.brand} ${product.name}`}
          className="aspect-square w-full max-w-[320px] rounded-2xl object-cover relative z-10"
        />
      </div>

      {/* Product Info & Action Details */}
      <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 bg-zinc-950">
        <div className="space-y-4">
          <DialogHeader className="gap-1 text-left">
            <p className="text-xs font-black uppercase tracking-widest text-[#d2ff00]">{product.brand}</p>
            <DialogTitle className="text-2xl font-black tracking-tight text-white">{product.name}</DialogTitle>
          </DialogHeader>

          <div className="flex items-center gap-3">
            {product.salePrice ? (
              <>
                <span className="text-2xl font-black text-white">{formatCurrency(product.salePrice)}</span>
                <span className="text-sm font-semibold text-zinc-500 line-through">
                  {formatCurrency(product.price)}
                </span>
                <Badge className="bg-red-600 text-white rounded-md border-none font-extrabold uppercase tracking-wider text-[10px] px-2 py-0.5">
                  SALE
                </Badge>
              </>
            ) : (
              <span className="text-2xl font-black text-white">{formatCurrency(product.price)}</span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">{product.description}</p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-black uppercase tracking-widest text-zinc-300">
                Selecione o Tamanho
              </p>
              {selectedSize ? (
                <span className="text-xs font-bold text-[#d2ff00]">Tam: {selectedSize} selecionado</span>
              ) : (
                <span className="text-[11px] text-zinc-500 font-medium">(Clique para escolher)</span>
              )}
            </div>
            {/* Flex-wrap size pill buttons to prevent vertical stretching */}
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s.size}
                  type="button"
                  disabled={s.stock === 0}
                  onClick={() => setSelectedSize(s.size)}
                  className={`flex h-10 w-12 items-center justify-center rounded-lg border text-xs font-extrabold transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-20 ${
                    selectedSize === s.size
                      ? "border-[#d2ff00] bg-[#d2ff00] text-black shadow-[0_0_12px_rgba(210,255,0,0.4)] scale-105"
                      : "border-white/15 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/[0.1]"
                  }`}
                >
                  {s.size}
                </button>
              ))}
            </div>
            {product.sizes.some((s) => s.stock > 0 && s.stock <= 2) && (
              <p className="text-[11px] font-bold text-[#d2ff00] flex items-center gap-1.5 pt-1">
                ⚡ Últimas unidades disponíveis neste modelo
              </p>
            )}
          </div>
        </div>

        {/* CTA Button with clear feedback */}
        <button
          type="button"
          disabled={!selectedSize}
          onClick={handleAddToCart}
          className={`w-full py-4 px-6 rounded-xl font-black uppercase tracking-wider text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${
            selectedSize
              ? "bg-[#d2ff00] text-black hover:bg-[#bce600] shadow-[0_0_20px_rgba(210,255,0,0.35)] active:scale-[0.98]"
              : "bg-zinc-900 border border-white/15 text-zinc-400 opacity-90 cursor-not-allowed"
          }`}
        >
          {selectedSize ? `ADICIONAR AO CARRINHO (${selectedSize})` : "SELECIONE UM TAMANHO"}
        </button>
      </div>
    </div>
  );
}
