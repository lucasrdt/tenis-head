import { notFound } from "next/navigation";
import { getProductById, getProducts } from "@/lib/data-access/products";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ProductDetailPage } from "@/components/site/product-detail-page";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, allProducts] = await Promise.all([
    getProductById(id),
    getProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4);

  return (
    <>
      <Header products={allProducts} />
      <main className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#060606] dark:text-white pt-24 pb-16 transition-colors duration-300">
        <ProductDetailPage product={product} relatedProducts={relatedProducts} />
      </main>
      <Footer />
    </>
  );
}
