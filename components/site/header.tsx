"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ShoppingBag, Search, Headphones, User, ArrowRight, Zap, TrendingUp, Sparkles, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";
import { ThemeToggle } from "@/components/site/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCartStore } from "@/lib/store/cart-store";
import { useFilterStore } from "@/lib/store/filter-store";
import { STORE_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";
import { ProductImage } from "@/components/site/product-image";
import { formatCurrency } from "@/lib/whatsapp";

const NAV_LINKS = [
  { id: "new", label: "Lançamentos", quickFilter: { onlyNew: true } },
  { id: "masculino", label: "Masculino", quickFilter: { category: "masculino" as const } },
  { id: "feminino", label: "Feminino", quickFilter: { category: "feminino" as const } },
  { id: "promocoes", label: "Promoções", quickFilter: { onlySale: true } },
];

function scrollToCatalog() {
  document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
}

export function Header({ products = [] }: { products?: Product[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const hasHydrated = useCartStore((s) => s.hasHydrated);
  const openCart = useCartStore((s) => s.openCart);
  
  const search = useFilterStore((s) => s.search);
  const setSearch = useFilterStore((s) => s.setSearch);
  const applyQuickFilter = useFilterStore((s) => s.applyQuickFilter);

  // Scroll and dropdown state
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [popoverCoords, setPopoverCoords] = useState<{ left: number; width: number } | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const { resolvedTheme } = useTheme();
  const isLightTheme = resolvedTheme === "light";
  const isMenuOpen = hoveredTab !== null;
  // Header turns light (white) if in light theme OR if scrolled OR if dropdown is hovered/open
  const isLightActive = isLightTheme || isScrolled || isMenuOpen;

  const itemCount = hasHydrated
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  function handleNavClick(quickFilter: Record<string, unknown>) {
    applyQuickFilter(quickFilter);
    setHoveredTab(null);
    setMobileOpen(false);
    scrollToCatalog();
  }

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      scrollToCatalog();
    }
  }

  // Handle window scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate coordinates for Stripe dynamic popover
  useEffect(() => {
    if (hoveredTab && tabRefs.current[hoveredTab] && navContainerRef.current) {
      const tabElement = tabRefs.current[hoveredTab];
      const containerElement = navContainerRef.current;
      
      const tabRect = tabElement.getBoundingClientRect();
      const containerRect = containerElement.getBoundingClientRect();
      
      const left = tabRect.left - containerRect.left + tabRect.width / 2;
      setPopoverCoords({ left, width: tabRect.width });
    }
  }, [hoveredTab]);

  // Dropdown Content details based on active tab
  const getDropdownContent = (tabId: string) => {
    const textColorClass = isLightActive ? "text-zinc-800" : "text-white";
    const subTitleColorClass = isLightActive ? "text-zinc-500" : "text-zinc-400";
    const cardBgClass = isLightActive 
      ? "border-zinc-100 bg-zinc-50/50 hover:bg-zinc-50" 
      : "border-white/5 bg-white/[0.02] hover:bg-white/[0.05]";

    switch (tabId) {
      case "new":
        const newFeatured = products.find((p) => p.isNew && p.isActive) || products[0];
        return (
          <div className="grid grid-cols-12 gap-8 p-8 w-[680px]">
            {/* Column 1: Explorar Lançamentos */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">Explorar Lançamentos</p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ onlyNew: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Todos os Lançamentos
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlyNew: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Streetwear Drops 2026
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlyNew: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Edições Limitadas
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlyNew: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Mais Vendidos da Semana
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Marcas em Destaque */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">Por Marca</p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ brand: "Nike" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Nike & Air Jordan
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ brand: "Adidas" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Adidas Originals
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ brand: "Puma" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Puma Sportstyle
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ brand: "New Balance" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    New Balance
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Featured Preview Card */}
            {newFeatured && (
              <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 transition-colors hover:border-zinc-900">
                <p className="text-[10px] font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-zinc-900" /> Destaque do Mês
                </p>
                <div className="relative aspect-square w-full my-2.5 overflow-hidden rounded-xl bg-zinc-900">
                  <ProductImage
                    url={newFeatured.images[0]?.url}
                    accentColor={newFeatured.accentColor}
                    label={newFeatured.name}
                    className="size-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-500 truncate">{newFeatured.brand}</p>
                  <p className="text-xs font-bold text-zinc-900 truncate">{newFeatured.name}</p>
                  <button
                    onClick={() => handleNavClick({ onlyNew: true })}
                    className="mt-2.5 flex items-center justify-between w-full text-[11px] font-extrabold text-zinc-900 hover:underline"
                  >
                    <span>Ver Detalhes</span>
                    <ArrowRight className="size-3 text-zinc-900" />
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      case "masculino":
        const maleFeatured = products.find((p) => p.category === "masculino" && p.isActive) || products[0];
        return (
          <div className="grid grid-cols-12 gap-8 p-8 w-[680px]">
            {/* Column 1: Explorar Masculino */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">Explorar Masculino</p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Todos os Modelos
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Casual & Skateboard
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Running & Performance
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Basquete & Mid Top
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Estilos & Marcas */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">Estilos Populares</p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Cano Baixo (Low)
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Chunky & Solado Alto
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Couro Premium & Camurça
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "masculino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Minimalist Essentials
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Featured Preview Card */}
            {maleFeatured && (
              <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 transition-colors hover:border-zinc-900">
                <p className="text-[10px] font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">
                  <TrendingUp className="size-3.5 text-zinc-900" /> Top Masculino
                </p>
                <div className="relative aspect-square w-full my-2.5 overflow-hidden rounded-xl bg-zinc-900">
                  <ProductImage
                    url={maleFeatured.images[0]?.url}
                    accentColor={maleFeatured.accentColor}
                    label={maleFeatured.name}
                    className="size-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-500 truncate">{maleFeatured.brand}</p>
                  <p className="text-xs font-bold text-zinc-900 truncate">{maleFeatured.name}</p>
                  <button
                    onClick={() => handleNavClick({ category: "masculino" })}
                    className="mt-2.5 flex items-center justify-between w-full text-[11px] font-extrabold text-zinc-900 hover:underline"
                  >
                    <span>Comprar Linha</span>
                    <ArrowRight className="size-3 text-zinc-900" />
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      case "feminino":
        const femaleFeatured = products.find((p) => p.category === "feminino" && p.isActive) || products[0];
        return (
          <div className="grid grid-cols-12 gap-8 p-8 w-[680px]">
            {/* Column 1: Explorar Feminino */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">Explorar Feminino</p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Ver Todos os Modelos
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Plataforma & Casual
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    High Street & Fashion
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-[#d2ff00] transition-colors text-left w-full text-zinc-500">
                    Minimalist Running
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Tendências */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">Tendências</p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Tons Pastel & Neutros
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Retro Basketball
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Vans & Slip-on Classic
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ category: "feminino" })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Edições Limitadas
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Featured Preview Card */}
            {femaleFeatured && (
              <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 transition-colors hover:border-zinc-900">
                <p className="text-[10px] font-black uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">
                  <Zap className="size-3.5 text-zinc-900" /> Top Feminino
                </p>
                <div className="relative aspect-square w-full my-2.5 overflow-hidden rounded-xl bg-zinc-900">
                  <ProductImage
                    url={femaleFeatured.images[0]?.url}
                    accentColor={femaleFeatured.accentColor}
                    label={femaleFeatured.name}
                    className="size-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-500 truncate">{femaleFeatured.brand}</p>
                  <p className="text-xs font-bold text-zinc-900 truncate">{femaleFeatured.name}</p>
                  <button
                    onClick={() => handleNavClick({ category: "feminino" })}
                    className="mt-2.5 flex items-center justify-between w-full text-[11px] font-extrabold text-zinc-900 hover:underline"
                  >
                    <span>Comprar Linha</span>
                    <ArrowRight className="size-3 text-zinc-900" />
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      case "promocoes":
        const saleFeatured = products.find((p) => p.isSale && p.isActive) || products[0];
        return (
          <div className="grid grid-cols-12 gap-8 p-8 w-[680px]">
            {/* Column 1: Explorar Ofertas */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-red-600 flex items-center gap-1">
                <Gift className="size-3.5" /> Outlet Especial
              </p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Ver Todo o Outlet
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Descontos de até 40%
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Últimos Pares
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Frete Grátis Selecionado
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Marcas em Oferta */}
            <div className="col-span-4 space-y-3">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">Marcas em Oferta</p>
              <ul className="space-y-2.5 text-xs font-semibold">
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-800">
                    Nike & Jordan Outlet
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Adidas Promoções
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    Puma & Vans Sale
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavClick({ onlySale: true })} className="hover:text-zinc-900 transition-colors text-left w-full text-zinc-500">
                    New Balance Outlet
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Featured Preview Card */}
            {saleFeatured && (
              <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-red-200 bg-red-50 p-3.5 transition-colors hover:border-red-600">
                <p className="text-[10px] font-black uppercase tracking-wider text-red-600 flex items-center gap-1.5">
                  <Gift className="size-3.5 text-red-600" /> Maior Desconto
                </p>
                <div className="relative aspect-square w-full my-2.5 overflow-hidden rounded-xl bg-zinc-900">
                  <ProductImage
                    url={saleFeatured.images[0]?.url}
                    accentColor={saleFeatured.accentColor}
                    label={saleFeatured.name}
                    className="size-full object-cover"
                  />
                  <span className="absolute left-1.5 top-1.5 bg-red-600 text-white font-black text-[9px] px-2 py-0.5 tracking-wider rounded">OFFER</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-500 truncate">{saleFeatured.brand}</p>
                  <p className="text-xs font-bold text-zinc-900 truncate">{saleFeatured.name}</p>
                  <button
                    onClick={() => handleNavClick({ onlySale: true })}
                    className="mt-2.5 flex items-center justify-between w-full text-[11px] font-extrabold text-red-600 hover:underline"
                  >
                    <span>Garantir Oferta</span>
                    <ArrowRight className="size-3 text-red-600" />
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4 transition-all duration-300 pointer-events-none">
      <div 
        className={`pointer-events-auto flex h-14 sm:h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 rounded-full border transition-all duration-500 backdrop-blur-xl ${
          isLightActive
            ? "bg-white/95 border-zinc-200 text-zinc-900 shadow-[0_10px_35px_rgba(0,0,0,0.12)]"
            : "bg-black/70 border-white/15 text-white shadow-[0_10px_40px_rgba(0,0,0,0.6)] hover:border-white/25 hover:bg-black/80"
        }`}
      >
        
        {/* Brand Logo Left — Returns to Home Page */}
        <Link
          href="/"
          className="text-sm font-black tracking-tight flex items-center gap-1.5 group transition-transform active:scale-95 cursor-pointer shrink-0"
        >
          <div className={`size-6 sm:size-7 rounded-full flex items-center justify-center font-black text-[10px] transition-colors ${
            isLightActive ? "bg-zinc-900 text-white" : "bg-[#d2ff00] text-black shadow-[0_0_15px_rgba(210,255,0,0.4)]"
          }`}>
            TH
          </div>
          <div className="flex items-center">
            <span className={isLightActive ? "text-zinc-900" : "text-white"}>TÊNIS</span>
            <span className={isLightActive ? "text-emerald-600" : "text-[#d2ff00]"}>HEAD</span>
          </div>
        </Link>

        {/* Central Nav Links (Solidroad Pill Style) */}
        <div 
          ref={navContainerRef}
          onMouseLeave={() => setHoveredTab(null)}
          className="relative hidden items-center md:flex"
        >
          <nav className="flex items-center gap-1 bg-black/5 p-1 rounded-full border border-black/5 dark:bg-white/5 dark:border-white/5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                ref={(el) => {
                  tabRefs.current[link.id] = el;
                }}
                onMouseEnter={() => setHoveredTab(link.id)}
                onClick={() => handleNavClick(link.quickFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  hoveredTab === link.id
                    ? isLightActive
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "bg-white text-black shadow-md"
                    : isLightActive
                      ? "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                      : "text-zinc-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="#sobre"
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                isLightActive
                  ? "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                  : "text-zinc-300 hover:text-white hover:bg-white/10"
              }`}
            >
              Sobre
            </a>
          </nav>

          {/* Morphing Dropdown Popover */}
          <AnimatePresence>
            {hoveredTab && popoverCoords && (
              <div
                style={{
                  left: popoverCoords.left,
                  translateX: "-50%",
                }}
                className="absolute top-[38px] z-50 pt-3"
                onMouseEnter={() => setHoveredTab(hoveredTab)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className={`overflow-hidden rounded-2xl border shadow-[0_20px_50px_rgba(0,0,0,0.4)] ${
                    isLightActive
                      ? "bg-white border-zinc-200 text-zinc-900"
                      : "bg-zinc-950/95 border-white/10 text-white backdrop-blur-2xl"
                  }`}
                >
                  {/* Visual arrow indicator */}
                  <div className={`absolute top-[6px] left-1/2 -translate-x-1/2 w-3 h-3 border-t border-l rotate-45 z-10 ${
                    isLightActive ? "bg-white border-zinc-200" : "bg-zinc-950 border-white/10"
                  }`} />
                  
                  <motion.div
                    layout="position"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  >
                    {getDropdownContent(hoveredTab)}
                  </motion.div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side Action Items & Cart CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Header Search Field (Desktop) */}
          <div className="relative hidden w-36 lg:block">
            <div className="relative flex items-center">
              <Input
                type="text"
                placeholder="Pesquisar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && scrollToCatalog()}
                className={`w-full rounded-full pr-7 py-1 h-7 text-[11px] focus-visible:ring-[#d2ff00]/40 transition-all duration-300 ${
                  isLightActive
                    ? "border-zinc-200 bg-zinc-100/70 text-zinc-900 placeholder-zinc-400 focus-visible:ring-zinc-400"
                    : "border-white/15 bg-white/5 text-white placeholder-zinc-400"
                }`}
              />
              <Search className={`absolute right-2.5 size-3 transition-colors ${isLightActive ? "text-zinc-400" : "text-zinc-400"}`} />
            </div>
          </div>

          {/* SAC WhatsApp link */}
          <a
            href={`https://wa.me/${STORE_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden size-8 sm:size-9 rounded-full items-center justify-center transition-colors md:flex shrink-0 cursor-pointer ${
              isLightActive ? "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900" : "text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
            title="Fale Conosco no WhatsApp"
          >
            <Headphones className="size-4" />
          </a>

          {/* Admin link */}
          <a
            href="/admin"
            className={`hidden size-8 sm:size-9 rounded-full items-center justify-center transition-colors md:flex shrink-0 cursor-pointer ${
              isLightActive ? "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900" : "text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
            title="Painel Admin"
          >
            <User className="size-4" />
          </a>

          {/* Theme Switcher Toggle (Sun / Moon) */}
          <ThemeToggle />

          {/* Cart Pill CTA Button (Solidroad Style Highlight Button) */}
          <button
            onClick={openCart}
            aria-label="Abrir carrinho"
            className={`group relative flex items-center gap-2 h-8 sm:h-9 px-3.5 sm:px-4 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
              isLightActive
                ? "bg-zinc-900 text-white hover:bg-zinc-800 shadow-md hover:scale-[1.02]"
                : "bg-[#d2ff00] text-black hover:bg-[#c2ef00] shadow-[0_0_20px_rgba(210,255,0,0.35)] hover:scale-[1.02]"
            }`}
          >
            <ShoppingBag className="size-3.5 transition-transform group-hover:scale-110" />
            <span className="hidden sm:inline">Carrinho</span>
            {itemCount > 0 && (
              <span className={`flex size-4.5 items-center justify-center rounded-full text-[10px] font-black transition-all ${
                isLightActive
                  ? "bg-white text-zinc-950"
                  : "bg-black text-[#d2ff00]"
              }`}>
                {itemCount}
              </span>
            )}
          </button>

          {/* Mobile Sheet Hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className={`md:hidden rounded-full cursor-pointer transition-colors size-8 sm:size-9 ${
                    isLightActive ? "text-zinc-900 hover:bg-zinc-100" : "text-white hover:bg-white/10"
                  }`}
                  aria-label="Abrir menu"
                />
              }
            >
              <Menu className="size-4.5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-zinc-950 text-white border-l border-white/10">
              <SheetHeader>
                <SheetTitle className="text-left text-white font-bold uppercase tracking-wider text-sm">Menu Tênis Head</SheetTitle>
              </SheetHeader>
              
              <div className="px-4 py-4">
                <div className="relative flex items-center">
                  <Input
                    type="text"
                    placeholder="Pesquisar..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && scrollToCatalog()}
                    className="w-full rounded-full border-white/15 bg-white/5 pr-10 text-xs text-white placeholder-zinc-400"
                  />
                  <Search className="absolute right-3.5 size-4 text-zinc-400" />
                </div>
              </div>

              <nav className="flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.quickFilter)}
                    className="border-b border-white/5 py-3 text-left text-sm font-semibold uppercase tracking-widest text-zinc-300 hover:text-[#d2ff00]"
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href="#sobre"
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/5 py-3 text-left text-sm font-semibold uppercase tracking-widest text-zinc-300 hover:text-[#d2ff00]"
                >
                  Sobre
                </a>
                <a
                  href={`https://wa.me/${STORE_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-white/5 py-3 text-left text-sm font-semibold uppercase tracking-widest text-zinc-300 hover:text-[#d2ff00] flex items-center gap-2"
                >
                  <Headphones className="size-4 text-[#d2ff00]" />
                  SAC / WhatsApp
                </a>
                <a
                  href="/admin"
                  className="border-b border-white/5 py-3 text-left text-sm font-semibold uppercase tracking-widest text-zinc-300 hover:text-[#d2ff00] flex items-center gap-2"
                >
                  <User className="size-4 text-[#d2ff00]" />
                  Admin
                </a>
              </nav>
            </SheetContent>
          </Sheet>

        </div>
      </div>
    </header>
  );
}
