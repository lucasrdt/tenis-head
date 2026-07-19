"use client";

import { useState } from "react";
import { Menu, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store/cart-store";
import { useFilterStore } from "@/lib/store/filter-store";

const NAV_LINKS = [
  { label: "Lançamentos", quickFilter: { onlyNew: true } },
  { label: "Masculino", quickFilter: { category: "masculino" as const } },
  { label: "Feminino", quickFilter: { category: "feminino" as const } },
  { label: "Promoções", quickFilter: { onlySale: true } },
];

function scrollToCatalog() {
  document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const openCart = useCartStore((s) => s.openCart);
  const applyQuickFilter = useFilterStore((s) => s.applyQuickFilter);

  const itemCount = hasHydrated
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  function handleNavClick(quickFilter: Record<string, unknown>) {
    applyQuickFilter(quickFilter);
    setMobileOpen(false);
    scrollToCatalog();
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#topo"
          className="text-lg font-black tracking-tight text-white"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          TÊNIS<span className="text-orange-500">HEAD</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.quickFilter)}
              className="text-sm font-medium text-neutral-300 transition-colors hover:text-white"
            >
              {link.label}
            </button>
          ))}
          <a
            href="#sobre"
            className="text-sm font-medium text-neutral-300 transition-colors hover:text-white"
          >
            Sobre
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-white hover:bg-white/10 hover:text-white"
            onClick={openCart}
            aria-label="Abrir carrinho"
          >
            <ShoppingBag className="size-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10 hover:text-white md:hidden"
                  aria-label="Abrir menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-black text-white">
              <SheetHeader>
                <SheetTitle className="text-left text-white">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.quickFilter)}
                    className="border-b border-white/10 py-3 text-left text-base font-medium"
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href="#sobre"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-3 text-left text-base font-medium"
                >
                  Sobre
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
