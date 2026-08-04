"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Check, 
  ChevronRight, 
  Sparkles,
  MessageCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductImage } from "@/components/site/product-image";
import { ProductCard } from "@/components/site/product-card";
import { useCartStore } from "@/lib/store/cart-store";
import { formatCurrency, STORE_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function ProductDetailPage({
  product,
  relatedProducts = [],
}: {
  product: Product;
  relatedProducts?: Product[];
}) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [cep, setCep] = useState("");
  const [shippingResult, setShippingResult] = useState<null | {
    express: string;
    pac: string;
  }>(null);
  const [isCalculatingCep, setIsCalculatingCep] = useState(false);

  const primaryPrice = product.salePrice ?? product.price;
  const pixPrice = primaryPrice * 0.95; // 5% PIX discount
  const installmentPrice = primaryPrice / 10;
  const accentColor = product.accentColor || "#d2ff00";

  function handleAddToCart() {
    if (!selectedSize) {
      toast.error("Por favor, selecione um tamanho de tênis primeiro.");
      return;
    }

    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      size: selectedSize,
      quantity: 1,
      unitPrice: primaryPrice,
      accentColor: product.accentColor,
      imageUrl: product.images[0]?.url ?? null,
    });

    toast.success(`${product.brand} ${product.name} (Tam ${selectedSize}) adicionado!`);
    openCart();
  }

  function handleCalculateShipping(e: React.FormEvent) {
    e.preventDefault();
    if (!cep || cep.replace(/\D/g, "").length < 8) {
      toast.error("Digite um CEP válido com 8 dígitos.");
      return;
    }

    setIsCalculatingCep(true);
    setTimeout(() => {
      setIsCalculatingCep(false);
      setShippingResult({
        express: primaryPrice >= 399 ? "Grátis (1 a 3 dias úteis)" : "R$ 14,90 (1 a 3 dias úteis)",
        pac: "R$ 19,90 (4 a 7 dias úteis)",
      });
      toast.success("Frete calculado com sucesso!");
    }, 600);
  }

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no *${product.brand} ${product.name}* (SKU: TH-${product.id.toUpperCase()}) no tamanho *${selectedSize || "a definir"}*. Pode me ajudar com a compra?`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Maze-style Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 py-4 border-b border-zinc-200 dark:border-white/10 mb-8">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="size-3 text-zinc-400 dark:text-zinc-600" />
        <Link href="/#catalogo" className="hover:text-zinc-900 dark:hover:text-white transition-colors capitalize">
          {product.category}
        </Link>
        <ChevronRight className="size-3 text-zinc-400 dark:text-zinc-600" />
        <span className="text-zinc-400 dark:text-zinc-500 uppercase">{product.brand}</span>
        <ChevronRight className="size-3 text-zinc-400 dark:text-zinc-600" />
        <span className="text-zinc-900 dark:text-white truncate max-w-[200px] sm:max-w-none">{product.name}</span>
      </nav>

      {/* Main 2-Column Product Detail Layout (Maze Replica) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* LEFT COLUMN: Gallery & Main Image Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-black/60 shadow-md dark:shadow-none flex items-center justify-center p-8 group">
            {/* Ambient Background Aura (Dark mode only) */}
            <div
              className="absolute size-72 rounded-full blur-[110px] opacity-25 pointer-events-none transition-all duration-700 hidden dark:block"
              style={{ background: accentColor }}
            />
            
            <ProductImage
              url={product.images[selectedImageIdx]?.url || product.images[0]?.url}
              accentColor={product.accentColor}
              label={`${product.brand} ${product.name}`}
              className="size-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-105"
            />

            {/* Badges */}
            <div className="absolute left-4 top-4 flex flex-col gap-2 z-20">
              {product.isSale && (
                <Badge className="bg-red-600 text-white rounded-md border-none font-extrabold uppercase tracking-wider text-xs px-2.5 py-1">
                  SALE
                </Badge>
              )}
              {product.isNew && (
                <Badge className="bg-zinc-900 text-white dark:bg-[#d2ff00] dark:text-black hover:bg-zinc-800 rounded-md border-none font-extrabold uppercase tracking-wider text-xs px-2.5 py-1">
                  NOVO DROP
                </Badge>
              )}
            </div>
          </div>

          {/* Image Thumbnails Gallery */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`relative size-20 shrink-0 overflow-hidden rounded-xl border transition-all cursor-pointer ${
                    selectedImageIdx === idx
                      ? "border-zinc-900 ring-2 ring-zinc-900/30 dark:border-[#d2ff00] dark:ring-[#d2ff00]/40 scale-105"
                      : "border-zinc-200 bg-white dark:border-white/10 dark:bg-black/40 hover:border-zinc-400 dark:hover:border-white/30"
                  }`}
                >
                  <ProductImage
                    url={img.url}
                    accentColor={product.accentColor}
                    label={`Ângulo ${idx + 1}`}
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Buying Details (Maze E-Commerce Style) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Header & Brand */}
          <div className="space-y-2 border-b border-zinc-200 dark:border-white/10 pb-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-[#d2ff00]">
                {product.brand}
              </span>
              <span className="text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 font-mono">
                REF: TH-{product.id.toUpperCase()}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 dark:text-white leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Price Box */}
          <div className="space-y-2 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.02] p-4 sm:p-5 shadow-sm dark:shadow-none">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-zinc-900 dark:text-white">
                {formatCurrency(pixPrice)}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-[#d2ff00] bg-emerald-50 dark:bg-[#d2ff00]/10 border border-emerald-200 dark:border-[#d2ff00]/30 px-2 py-0.5 rounded">
                no PIX (5% OFF)
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
              <span>ou <strong className="text-zinc-900 dark:text-white font-bold">{formatCurrency(primaryPrice)}</strong></span>
              <span>•</span>
              <span>10x de <strong className="text-zinc-900 dark:text-white font-bold">{formatCurrency(installmentPrice)}</strong> sem juros</span>
            </div>
          </div>

          {/* Size Selector Grid (Maze Square Style) */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-widest text-zinc-800 dark:text-zinc-200">
                Selecione o Tamanho
              </span>
              {selectedSize ? (
                <span className="text-xs font-bold text-emerald-600 dark:text-[#d2ff00]">Tamanho {selectedSize}</span>
              ) : (
                <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500">(Tamanhos BR)</span>
              )}
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {product.sizes.map((s) => {
                const isSelected = selectedSize === s.size;
                const isAvailable = s.stock > 0;

                return (
                  <button
                    key={s.size}
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => setSelectedSize(s.size)}
                    className={`relative flex h-12 items-center justify-center rounded-xl border text-sm font-black transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-25 ${
                      isSelected
                        ? "border-zinc-900 bg-zinc-900 text-white shadow-md dark:border-[#d2ff00] dark:bg-[#d2ff00] dark:text-black dark:shadow-[0_0_15px_rgba(210,255,0,0.35)] scale-105 z-10"
                        : "border-zinc-200 bg-zinc-50 text-zinc-900 hover:border-zinc-400 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:hover:border-white/50 dark:hover:bg-white/[0.08]"
                    }`}
                  >
                    {s.size}
                    {!isAvailable && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-full h-px bg-zinc-400 dark:bg-zinc-600 rotate-45" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {product.sizes.some((s) => s.stock > 0 && s.stock <= 2) && (
              <p className="text-[11px] font-bold text-emerald-600 dark:text-[#d2ff00] flex items-center gap-1.5 pt-1">
                ⚡ Poucas unidades disponíveis neste tamanho
              </p>
            )}
          </div>

          {/* Primary CTA Buttons */}
          <div className="space-y-3 pt-2">
            <Button
              size="lg"
              onClick={handleAddToCart}
              className="w-full py-7 rounded-xl font-black uppercase tracking-wider text-sm transition-all cursor-pointer bg-zinc-900 text-white hover:bg-black shadow-lg dark:bg-[#d2ff00] dark:text-black dark:hover:bg-[#bce600] dark:shadow-[0_0_25px_rgba(210,255,0,0.3)] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <ShoppingBag className="size-5" />
              {selectedSize ? `COMPRAR AGORA (${selectedSize})` : "COMPRAR TÊNIS"}
            </Button>

            <a
              href={`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl font-bold uppercase tracking-wider text-xs border border-emerald-600/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="size-4" />
              Comprar direto pelo WhatsApp
            </a>
          </div>

          {/* Shipping Calculator (Maze Replica) */}
          <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.02] p-5 shadow-sm dark:shadow-none">
            <label htmlFor="cep" className="text-xs font-black uppercase tracking-widest text-zinc-900 dark:text-zinc-300 flex items-center gap-2">
              <Truck className="size-4 text-emerald-600 dark:text-[#d2ff00]" /> Calcular Frete e Prazo
            </label>
            <form onSubmit={handleCalculateShipping} className="flex gap-2">
              <Input
                id="cep"
                type="text"
                placeholder="00000-000"
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                maxLength={9}
                className="bg-zinc-50 dark:bg-black/60 border-zinc-300 dark:border-white/15 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 rounded-xl font-mono text-sm focus-visible:ring-zinc-900 dark:focus-visible:ring-[#d2ff00]"
              />
              <Button
                type="submit"
                disabled={isCalculatingCep}
                className="bg-zinc-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-zinc-200 font-bold uppercase tracking-wider text-xs px-5 rounded-xl shrink-0"
              >
                {isCalculatingCep ? "..." : "Calcular"}
              </Button>
            </form>

            {shippingResult && (
              <div className="space-y-2 pt-2 text-xs border-t border-white/10 mt-3">
                <div className="flex items-center justify-between text-zinc-300">
                  <span>🚀 Entrega Expressa Tênis Head:</span>
                  <strong className="text-[#d2ff00]">{shippingResult.express}</strong>
                </div>
                <div className="flex items-center justify-between text-zinc-400">
                  <span>📦 PAC Correios:</span>
                  <strong className="text-white">{shippingResult.pac}</strong>
                </div>
              </div>
            )}

            <a
              href="https://buscacepinter.correios.com.br/app/cep/index.php"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[10px] font-semibold text-zinc-500 hover:text-zinc-300 underline"
            >
              Não sei meu CEP
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="flex flex-col items-center text-center p-3 rounded-xl border border-white/5 bg-white/[0.01]">
              <ShieldCheck className="size-5 text-[#d2ff00] mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-300">100% Original</span>
            </div>
            <div className="flex flex-col items-center text-center p-3 rounded-xl border border-white/5 bg-white/[0.01]">
              <Truck className="size-5 text-[#d2ff00] mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-300">Envio Rápido</span>
            </div>
            <div className="flex flex-col items-center text-center p-3 rounded-xl border border-white/5 bg-white/[0.01]">
              <RotateCcw className="size-5 text-[#d2ff00] mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-300">Troca Fácil</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2 pt-4 border-t border-white/10">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Descrição do Produto</h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{product.description}</p>
          </div>
        </div>

      </div>

      {/* RELATED PRODUCTS SECTION - INFINITE MOVING SNEAKER CONVEYOR BELT */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-zinc-200 dark:border-white/10 space-y-8 overflow-hidden">
          <div className="flex items-center justify-between px-2">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-[#d2ff00] flex items-center gap-1.5">
                <Sparkles className="size-3.5" /> Recomendados da Esteira
              </p>
              <h2 className="text-2xl sm:text-3xl font-black uppercase text-zinc-900 dark:text-white">
                Você Também Pode Gostar
              </h2>
            </div>
            <Link
              href="/#catalogo"
              className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1"
            >
              Ver Catálogo Completo <ChevronRight className="size-4" />
            </Link>
          </div>

          {/* INFINITE CONVEYOR BELT CONTAINER */}
          <div className="relative w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
              className="flex items-center gap-6 w-max"
            >
              {[...relatedProducts, ...relatedProducts, ...relatedProducts].map((p, idx) => (
                <div key={`${p.id}-${idx}`} className="w-[240px] sm:w-[270px] shrink-0">
                  <ProductCard product={p} />
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
