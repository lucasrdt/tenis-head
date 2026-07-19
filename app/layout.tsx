import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { CartDrawer } from "@/components/site/cart-drawer";
import { ProductQuickView } from "@/components/site/product-quick-view";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tênis Head — Catálogo Digital",
  description:
    "Streetwear e sneakers direto na sua rua. Monte o carrinho e finalize seu pedido pelo WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="flex min-h-full flex-col bg-black text-white">
        {children}
        <CartDrawer />
        <ProductQuickView />
        <Toaster theme="dark" position="bottom-center" />
      </body>
    </html>
  );
}
