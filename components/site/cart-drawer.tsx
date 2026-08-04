"use client";

import { useState, useTransition } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ProductImage } from "@/components/site/product-image";
import { createOrder } from "@/lib/actions/create-order";
import { useCartStore } from "@/lib/store/cart-store";
import { buildWhatsAppUrl, formatCurrency } from "@/lib/whatsapp";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const items = useCartStore((s) => s.items);
  const closeCart = useCartStore((s) => s.closeCart);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isPending, startTransition] = useTransition();

  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const isNameValid = customerName.trim().length > 0;
  const isPhoneValid = customerPhone.replace(/\D/g, "").length >= 10;
  const canCheckout = isNameValid && isPhoneValid && items.length > 0;

  function handleCheckout() {
    if (!canCheckout) return;
    startTransition(async () => {
      const result = await createOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        items: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          brand: item.brand,
          size: item.size,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      });

      if (!result.success) {
        toast.error(result.error ?? "Não foi possível registrar o pedido.");
        return;
      }

      window.open(
        buildWhatsAppUrl(items, customerName.trim()),
        "_blank",
        "noopener,noreferrer",
      );
      clearCart();
      setCustomerName("");
      setCustomerPhone("");
      closeCart();
    });
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-l border-white/10 bg-zinc-950 p-0 text-white sm:max-w-md">
        <SheetHeader className="border-b border-white/10 px-6 py-4">
          <SheetTitle className="text-white">Seu carrinho</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
            <p className="text-sm text-zinc-400">Seu carrinho está vazio.</p>
          </div>
        ) : (
          <ScrollArea className="flex-1 px-6">
            <ul className="divide-y divide-white/10">
              {items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex gap-3 py-4">
                  <ProductImage
                    url={item.imageUrl}
                    accentColor={item.accentColor}
                    label={item.name}
                    className="size-20 shrink-0 rounded-none border border-white/5 bg-black/40"
                  />
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-zinc-400">
                          {item.brand}
                        </p>
                        <p className="text-sm font-medium text-white">{item.name}</p>
                        <p className="text-xs text-zinc-400">Tam. {item.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size)}
                        className="text-zinc-500 hover:text-red-400 cursor-pointer"
                        aria-label="Remover item"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-none border border-white/20">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          className="flex size-7 items-center justify-center text-white hover:text-[#d2ff00] cursor-pointer"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-4 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          className="flex size-7 items-center justify-center text-white hover:text-[#d2ff00] cursor-pointer"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollArea>
        )}

        {items.length > 0 && (
          <SheetFooter className="gap-3 border-t border-white/10 px-6 py-5 bg-zinc-950">
            <div className="flex items-center justify-between text-base font-semibold text-white">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cart-customer-name" className="text-xs text-zinc-400">
                Seu nome
              </Label>
              <Input
                id="cart-customer-name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Como podemos te chamar?"
                className="rounded-none border-white/20 bg-black/40 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cart-customer-phone" className="text-xs text-zinc-400">
                Seu WhatsApp
              </Label>
              <Input
                id="cart-customer-phone"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="(00) 00000-0000"
                inputMode="tel"
                className="rounded-none border-white/20 bg-black/40 text-white"
              />
            </div>

            <Button
              size="lg"
              onClick={handleCheckout}
              disabled={!canCheckout || isPending}
              className="w-full bg-[#d2ff00] text-black hover:bg-[#c4ed00] rounded-none font-bold uppercase tracking-wider text-xs cursor-pointer py-6 disabled:bg-zinc-800 disabled:text-zinc-500"
            >
              {isPending ? "Enviando..." : "Finalizar no WhatsApp"}
            </Button>
            <p className="text-center text-xs text-zinc-500">
              A negociação final acontece pelo WhatsApp da loja.
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
