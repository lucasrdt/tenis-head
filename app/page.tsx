import { Catalogo } from "@/components/site/catalogo";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { MaisProcurados } from "@/components/site/mais-procurados";
import { Sobre } from "@/components/site/sobre";
import { getActiveBanners } from "@/lib/data-access/banners";
import { getProducts } from "@/lib/data-access/products";

export default async function Home() {
  const [products, banners] = await Promise.all([getProducts(), getActiveBanners()]);

  return (
    <>
      <Header products={products} />
      <main>
        <Hero banners={banners} products={products} />
        <MaisProcurados products={products} />
        <Catalogo products={products} />
        <Sobre />
      </main>
      <Footer />
    </>
  );
}
