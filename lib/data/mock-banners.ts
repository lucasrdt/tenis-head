import type { Banner } from "@/lib/types";

export const banners: Banner[] = [
  {
    id: "b01",
    title: "NOVA COLEÇÃO NA RUA",
    subtitle: "Lançamentos streetwear direto na sua caixa de entrada do WhatsApp",
    imageUrl: null,
    linkUrl: "#catalogo",
    linkLabel: "Ver lançamentos",
    order: 0,
    isActive: true,
    accentColor: "#f97316",
  },
  {
    id: "b02",
    title: "ATÉ 30% OFF",
    subtitle: "Pares selecionados em promoção por tempo limitado",
    imageUrl: null,
    linkUrl: "#catalogo?promo=1",
    linkLabel: "Ver promoções",
    order: 1,
    isActive: true,
    accentColor: "#dc2626",
  },
];
