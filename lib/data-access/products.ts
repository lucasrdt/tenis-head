import { cache } from "react";
import { db } from "@/lib/db";
import { colorFromId } from "@/lib/color-from-id";
import type { Product } from "@/lib/types";

const productInclude = {
  images: { orderBy: { order: "asc" as const } },
  sizes: true,
} as const;

type ProductRow = Awaited<ReturnType<typeof db.product.findFirstOrThrow<{ include: typeof productInclude }>>>;

function mapProduct(product: ProductRow): Product {
  return {
    id: product.id,
    name: product.name,
    brand: product.brand,
    category: product.category,
    description: product.description,
    price: product.price.toNumber(),
    salePrice: product.salePrice?.toNumber() ?? null,
    isFeatured: product.isFeatured,
    isNew: product.isNew,
    isSale: product.isSale,
    isActive: product.isActive,
    images: product.images
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((image) => ({ url: image.url, order: image.order })),
    sizes: product.sizes.map((size) => ({ size: size.size, stock: size.stock })),
    accentColor: colorFromId(product.id),
  };
}

/** All active products, mapped to the app's view model. Cached per request. */
export const getProducts = cache(async (): Promise<Product[]> => {
  const rows = await db.product.findMany({
    where: { isActive: true },
    include: productInclude,
    orderBy: { createdAt: "desc" },
  });

  return rows.map(mapProduct);
});

/** All products regardless of isActive — for the admin listing. */
export const getAllProductsAdmin = cache(async (): Promise<Product[]> => {
  const rows = await db.product.findMany({
    include: productInclude,
    orderBy: { createdAt: "desc" },
  });

  return rows.map(mapProduct);
});

export async function getProductByIdAdmin(id: string): Promise<Product | null> {
  const row = await db.product.findUnique({
    where: { id },
    include: productInclude,
  });
  return row ? mapProduct(row) : null;
}

export const getProductById = cache(async (id: string): Promise<Product | null> => {
  const row = await db.product.findFirst({
    where: { id, isActive: true },
    include: productInclude,
  });

  return row ? mapProduct(row) : null;
});
