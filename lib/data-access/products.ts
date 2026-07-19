import { cache } from "react";
import { db } from "@/lib/db";
import { colorFromId } from "@/lib/color-from-id";
import type { Product } from "@/lib/types";

/** All active products, mapped to the app's view model. Cached per request. */
export const getProducts = cache(async (): Promise<Product[]> => {
  const rows = await db.product.findMany({
    where: { isActive: true },
    include: {
      images: { orderBy: { order: "asc" } },
      sizes: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return rows.map((product) => ({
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
    images: product.images.map((image) => ({ url: image.url, order: image.order })),
    sizes: product.sizes.map((size) => ({ size: size.size, stock: size.stock })),
    accentColor: colorFromId(product.id),
  }));
});
