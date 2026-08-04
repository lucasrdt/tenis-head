import { ProductCard } from "@/components/site/product-card";
import { Reveal } from "@/components/site/reveal";
import type { Product } from "@/lib/types";

export function MaisProcurados({ products }: { products: Product[] }) {
  const featured = products.filter((p) => p.isActive && p.isFeatured);

  return (
    <section id="mais-procurados" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
            Mais Procurados
          </h2>
          <span className="text-sm font-semibold text-zinc-500 dark:text-neutral-400">{featured.length} pares</span>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Reveal>
    </section>
  );
}
