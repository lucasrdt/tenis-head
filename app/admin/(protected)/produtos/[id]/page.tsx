import { notFound } from "next/navigation";
import { getProductByIdAdmin } from "@/lib/data-access/products";
import { ProductForm } from "../product-form";

export default async function EditarProdutoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductByIdAdmin(id);
  if (!product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-black uppercase tracking-tight">Editar produto</h1>
      <div className="mt-6">
        <ProductForm product={product} />
      </div>
    </div>
  );
}
