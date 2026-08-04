import { cache } from "react";
import { db } from "@/lib/db";
import type { Order } from "@/lib/types";

const orderInclude = { items: true } as const;

type OrderRow = Awaited<ReturnType<typeof db.order.findFirstOrThrow<{ include: typeof orderInclude }>>>;

function mapOrder(order: OrderRow): Order {
  return {
    id: order.id,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    status: order.status,
    totalAmount: order.totalAmount.toNumber(),
    notes: order.notes,
    items: order.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      productName: item.productName,
      brand: item.brand,
      size: item.size,
      quantity: item.quantity,
      unitPrice: item.unitPrice.toNumber(),
    })),
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
  };
}

/** All orders, newest first — for the Kanban board. Cached per request. */
export const getOrders = cache(async (): Promise<Order[]> => {
  const rows = await db.order.findMany({
    include: orderInclude,
    orderBy: { createdAt: "desc" },
  });
  return rows.map(mapOrder);
});
