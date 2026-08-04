import { ProductForm } from "../product-form";

export default function NovoProdutoPage() {
  return (
    <div>
      <h1 className="text-2xl font-black uppercase tracking-tight">Novo produto</h1>
      <div className="mt-6">
        <ProductForm />
      </div>
    </div>
  );
}
