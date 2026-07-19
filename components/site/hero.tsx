import { SneakerIcon } from "@/components/site/icons/sneaker-icon";
import { banners } from "@/lib/data/mock-banners";

export function Hero() {
  const banner = banners.find((b) => b.isActive) ?? banners[0];

  return (
    <section
      id="topo"
      className="relative flex min-h-[85vh] items-center overflow-hidden bg-black pt-16"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 30% 40%, ${banner.accentColor}, transparent 60%)`,
        }}
      />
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
