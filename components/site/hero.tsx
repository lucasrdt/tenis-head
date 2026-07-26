"use client";

import { motion, type Variants } from "framer-motion";
import { SneakerIcon } from "@/components/site/icons/sneaker-icon";
import { HeroBackground } from "@/components/site/hero-background";
import type { Banner } from "@/lib/types";

const FALLBACK_BANNER: Banner = {
  id: "fallback",
  title: "NOVA COLEÇÃO NA RUA",
  subtitle: "Lançamentos streetwear direto na sua caixa de entrada do WhatsApp",
  imageUrl: null,
  linkUrl: "#catalogo",
  linkLabel: "Ver catálogo",
  order: 0,
  isActive: true,
  accentColor: "#f97316",
};

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero({ banners }: { banners: Banner[] }) {
  const banner = banners[0] ?? FALLBACK_BANNER;

  return (
    <section
      id="topo"
      className="relative flex min-h-[85vh] items-center overflow-hidden bg-black pt-16"
    >
      <HeroBackground imageUrl={banner.imageUrl} accentColor={banner.accentColor} />
      <SneakerIcon className="absolute -right-24 bottom-0 w-[140%] max-w-none text-white/[0.04] sm:w-[70%]" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.p
          variants={item}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500"
        >
          Tênis Head
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-4 max-w-2xl text-5xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-7xl"
        >
          {banner.title}
        </motion.h1>
        <motion.p variants={item} className="mt-6 max-w-md text-base text-neutral-300 sm:text-lg">
          {banner.subtitle}
        </motion.p>
        <motion.a
          variants={item}
          href={banner.linkUrl}
          className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-black transition-colors hover:bg-orange-500 hover:text-white"
        >
          {banner.linkLabel}
        </motion.a>
      </motion.div>
    </section>
  );
}
