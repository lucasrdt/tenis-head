import type { CartItem } from "@/lib/types";

// TODO: replace with the store's real number (digits only, country + area code).
export const STORE_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_STORE_WHATSAPP_NUMBER ?? "5511999999999";

export function formatCurrency(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function buildWhatsAppMessage(items: CartItem[]): string {
  const lines = [
    "Olá! Quero fechar esse pedido na Tênis Head:",
    "",
    ...items.map((item, index) => {
      const subtotal = formatCurrency(item.unitPrice * item.quantity);
      return `${index + 1}. ${item.brand} ${item.name} — tam. ${item.size} — qtd. ${item.quantity} — ${formatCurrency(item.unitPrice)} (${subtotal})`;
    }),
    "",
    `Total: ${formatCurrency(items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0))}`,
  ];
  return lines.join("\n");
}

export function buildWhatsAppUrl(items: CartItem[]): string {
  const message = buildWhatsAppMessage(items);
  return `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
