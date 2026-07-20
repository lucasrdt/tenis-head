import Image from "next/image";
import { SneakerIcon } from "@/components/site/icons/sneaker-icon";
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

export function Hero({ banners }: { banners: Banner[] }) {
  const banner = banners[0] ?? FALLBACK_BANNER;

  return (
    <section
      id="topo"
      className="relative flex min-h-[85vh] items-center overflow-hidden bg-black pt-16"
    >
      {banner.imageUrl ? (
        <>
          <Image
            src={banner.imageUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
        </>
      ) : (
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 40%, ${banner.accentColor}, transparent 60%)`,
          }}
        />
      )}
      <SneakerIcon className="absolute -right-24 bottom-0 w-[140%] max-w-none text-white/[0.04] sm:w-[70%]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
          Tênis Head
        </p>
        <h1 className="mt-4 max-w-2xl text-5xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-7xl">
          {banner.title}
        </h1>
        <p className="mt-6 max-w-md text-base text-neutral-300 sm:text-lg">
          {banner.subtitle}
        </p>
        <a
          href={banner.linkUrl}
          className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-wide text-black transition-colors hover:bg-orange-500 hover:text-white"
        >
          {banner.linkLabel}
        </a>
      </div>
    </section>
  );
}
