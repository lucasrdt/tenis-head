import { Plus } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllProductsAdmin } from "@/lib/data-access/products";
import { formatCurrency } from "@/lib/whatsapp";
import { ProductRowActions } from "./product-row-actions";

export default async function AdminProdutosPage() {
  const products = await getAllProductsAdmin();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black uppercase tracking-tight">Produtos</h1>
        <Button
          nativeButton={false}
          render={<Link href="/admin/produtos/novo" />}
          className="gap-1.5"
        >
          <Plus className="size-4" />
          Novo produto
        </Button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-white/10">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Produto</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Estoque</TableHead>
              <TableHead>Destaque</TableHead>
              <TableHead className="text-right">Ativo / Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const totalStock = product.sizes.reduce((sum, s) => sum + s.stock, 0);
              return (
                <TableRow key={product.id}>
                  <TableCell>
                    <p className="font-medium text-white">{product.name}</p>
                    <p className="text-xs text-neutral-400">{product.brand}</p>
                  </TableCell>
                  <TableCell className="capitalize text-neutral-300">
                    {product.category}
                  </TableCell>
                  <TableCell>
                    {product.salePrice ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-white">{formatCurrency(product.salePrice)}</span>
                        <span className="text-xs text-neutral-500 line-through">
                          {formatCurrency(product.price)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-white">{formatCurrency(product.price)}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className={totalStock <= 2 ? "text-orange-400" : "text-neutral-300"}>
                      {totalStock} un.
                    </span>
                  </TableCell>
                  <TableCell>
                    {product.isFeatured && <Badge variant="secondary">Destaque</Badge>}
                  </TableCell>
                  <TableCell>
                    <ProductRowActions
                      productId={product.id}
                      productName={product.name}
                      isActive={product.isActive}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {products.length === 0 && (
          <p className="p-8 text-center text-sm text-neutral-500">Nenhum produto cadastrado.</p>
        )}
      </div>
    </div>
  );
}
