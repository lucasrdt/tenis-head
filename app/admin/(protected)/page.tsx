import Link from "next/link";
import { getAllProductsAdmin } from "@/lib/data-access/products";

const LOW_STOCK_THRESHOLD = 2;

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg border border-white/10 p-5">
      <p className="text-xs uppercase tracking-wide text-neutral-400">{label}</p>
      <p className="mt-2 text-3xl font-black text-white">{value}</p>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const products = await getAllProductsAdmin();

  const activeCount = products.filter((p) => p.isActive).length;
  const inactiveCount = products.length - activeCount;

  const lowStockProducts = products
    .filter((p) => p.isActive)
    .map((p) => ({
      product: p,
      lowSizes: p.sizes.filter((s) => s.stock <= LOW_STOCK_THRESHOLD),
    }))
    .filter((entry) => entry.lowSizes.length > 0);

  return (
    <div>
      <h1 className="text-2xl font-black uppercase tracking-tight">Dashboard</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard label="Produtos ativos" value={activeCount} />
        <StatCard label="Produtos inativos" value={inactiveCount} />
        <StatCard label="Estoque baixo" value={lowStockProducts.length} />
      </div>

      <div className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400">
          Estoque baixo (≤ {LOW_STOCK_THRESHOLD} unidades)
        </h2>
        {lowStockProducts.length === 0 ? (
          <p className="mt-3 text-sm text-neutral-500">
            Nenhum produto ativo com estoque baixo no momento.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-white/10 rounded-lg border border-white/10">
            {lowStockProducts.map(({ product, lowSizes }) => (
              <li key={product.id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <Link
                    href={`/admin/produtos/${product.id}`}
                    className="text-sm font-medium text-white hover:text-orange-400"
                  >
                    {product.brand} {product.name}
                  </Link>
                  <p className="text-xs text-neutral-500">
                    {lowSizes.map((s) => `${s.size} (${s.stock})`).join(", ")}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
