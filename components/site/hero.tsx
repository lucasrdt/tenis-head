"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ProductImage } from "@/components/site/product-image";
import type { Product, Banner } from "@/lib/types";

export function Hero({
  banners,
  products = [],
}: {
  banners?: Banner[];
  products?: Product[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const conveyorProducts = products.filter((p) => p.isActive).slice(0, 6);
  const [activeProduct, setActiveProduct] = useState<Product | null>(
    conveyorProducts[0] ?? null
  );

  // Parallax scroll effect for background texture
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textureY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  useEffect(() => {
    if (!activeProduct && conveyorProducts.length > 0) {
      setActiveProduct(conveyorProducts[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProduct?.id, products.length]);

  if (!activeProduct) return null;

  const primaryAccent = activeProduct.accentColor || "#d2ff00";

  // Simple click only updates active item in hero stage (NO MODAL/POPUP)
  const handleProductClick = (product: Product) => {
    setActiveProduct(product);
  };

  // Double click triggers smooth scroll animation down to the clicked product card in the catalog (NO page navigation)
  const handleProductDoubleClick = (product: Product) => {
    setActiveProduct(product);
    const targetElement =
      document.getElementById(`product-${product.id}`) ||
      document.getElementById("catalogo") ||
      document.getElementById("mais-procurados");

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="topo"
      className="relative flex min-h-[640px] sm:min-h-[740px] lg:min-h-[85vh] flex-col items-center justify-center overflow-hidden bg-[#f7f7f7] dark:bg-[#040404] pt-24 sm:pt-28 pb-12 sm:pb-16 transition-colors duration-500 select-none"
    >
      {/* PARALLAX BACKGROUND TEXTURE: Visible in Dark mode only */}
      <motion.div
        style={{ y: textureY }}
        className="absolute -inset-x-0 -top-24 -bottom-24 pointer-events-none will-change-transform hidden dark:block"
        aria-hidden="true"
      >
        {/* Herringbone Tread — zigzag ranhuras de sola */}
        <div
          className="absolute inset-0 bg-repeat bg-[size:40px_40px] opacity-[0.22]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 20 L10 10 L20 20 L30 10 L40 20' fill='none' stroke='%23888888' stroke-width='0.8'/%3E%3Cpath d='M0 30 L10 20 L20 30 L30 20 L40 30' fill='none' stroke='%23888888' stroke-width='0.8'/%3E%3Cpath d='M0 10 L10 0 L20 10 L30 0 L40 10' fill='none' stroke='%23888888' stroke-width='0.8'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Asphalt Grain — micro noise texture */}
        <div
          className="absolute inset-0 bg-repeat opacity-[0.15] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='150' height='150' viewBox='0 0 150 150' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='150' height='150' filter='url(%23g)' opacity='0.35'/%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* Light Mode Subtle Neutral Radial Background */}
      <div className="absolute inset-0 pointer-events-none dark:hidden bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.03)_0%,transparent_70%)]" />

      {/* Dynamic Accent Glow (Dark Mode only) */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[680px] rounded-full blur-[220px] opacity-20 transition-all duration-1000 pointer-events-none hidden dark:block"
        style={{
          y: glowY,
          background: `radial-gradient(circle, ${primaryAccent} 0%, transparent 70%)`,
          zIndex: 1,
        }}
      />

      {/* Heavy Vignette Overlay — Dark Mode only */}
      <div
        className="absolute inset-0 pointer-events-none hidden dark:block"
        style={{
          background: `
            radial-gradient(ellipse 75% 65% at 50% 50%, rgba(4,4,4,0.3) 0%, rgba(4,4,4,0.85) 100%),
            linear-gradient(to bottom, rgba(4,4,4,0.8) 0%, rgba(4,4,4,0.15) 25%, rgba(4,4,4,0.15) 75%, rgba(4,4,4,0.85) 100%)
          `,
          zIndex: 2,
        }}
      />

      {/* Faint Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_50%,transparent_100%)]"
        style={{ zIndex: 3 }}
      />

      {/* CENTER STAGE: Prominent Conveyor Orbit & Dynamic Centered Typography */}
      <div className="relative flex w-full max-w-7xl flex-1 items-center justify-center py-6 px-4 my-auto min-h-[480px] sm:min-h-[540px]" style={{ zIndex: 10 }}>
        
        {/* Dynamic Title Contained Strictly Inside the Orbit Circle */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[220px] sm:max-w-[280px] md:max-w-[320px] text-center uppercase tracking-tight leading-tight pointer-events-none select-none z-0 px-2 flex flex-col justify-center items-center"
          >
            {/* High-visibility Brand Name Header */}
            <span 
              className="block text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-zinc-900 dark:text-transparent opacity-90 break-words w-full tracking-widest drop-shadow-sm dark:drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
              style={{
                WebkitTextStroke: `1.5px ${primaryAccent}`,
              }}
            >
              {activeProduct.brand}
            </span>
            {/* Sneaker Model Name */}
            <span 
              className="block text-base sm:text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white break-words w-full mt-1 sm:mt-2 leading-snug drop-shadow-sm dark:drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
            >
              {activeProduct.name}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Prominent Circular Orbit Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
          className="absolute size-[330px] sm:size-[440px] md:size-[510px] lg:size-[530px] border border-zinc-300 dark:border-white/10 rounded-full flex items-center justify-center z-30"
        >
          {conveyorProducts.map((product, idx) => {
            const angle = (idx * 2 * Math.PI) / conveyorProducts.length;
            const radius = 195; // Expanded 15% orbit radius
            
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            const isSelected = activeProduct.id === product.id;

            return (
              <motion.button
                key={product.id}
                onClick={() => handleProductClick(product)}
                onDoubleClick={() => handleProductDoubleClick(product)}
                style={{
                  x,
                  y,
                  position: "absolute",
                }}
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
                whileHover={{ scale: 1.2, zIndex: 50 }}
                title="Clique simples: Selecionar | Duplo clique: Abrir página do produto"
                className={`flex items-center justify-center rounded-full overflow-hidden border transition-all duration-300 cursor-pointer w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 ${
                  isSelected
                    ? "border-zinc-900 bg-white shadow-xl ring-2 ring-zinc-900/40 z-40 dark:border-[#d2ff00] dark:bg-[#d2ff00]/25 dark:shadow-[0_0_30px_rgba(210,255,0,0.7)] dark:ring-[#d2ff00]/50 scale-110"
                    : "border-zinc-200 bg-white/95 shadow-md hover:border-zinc-400 z-30 dark:border-white/20 dark:bg-black/80 dark:hover:border-white/70 dark:shadow-2xl"
                }`}
              >
                <ProductImage
                  url={product.images[0]?.url}
                  accentColor={product.accentColor}
                  label={product.name}
                  className="w-full h-full rounded-full pointer-events-none"
                />
              </motion.button>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
