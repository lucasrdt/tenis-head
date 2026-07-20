"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

const itemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  brand: z.string().min(1),
  size: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
});

const orderInputSchema = z.object({
  customerName: z.string().min(1, "Informe seu nome."),
  customerPhone: z.string().min(10, "Informe um telefone válido."),
  items: z.array(itemSchema).min(1, "Carrinho vazio."),
});

export interface CreateOrderResult {
  success: boolean;
  error?: string;
}

export async function createOrder(input: unknown): Promise<CreateOrderResult> {
  const parsed = orderInputSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  const { customerName, customerPhone, items } = parsed.data;
  // Recomputed server-side — never trust a total sent from the client.
  const totalAmount = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  try {
    await db.order.create({
      data: {
        customerName,
        customerPhone,
        totalAmount,
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            productName: item.name,
            brand: item.brand,
            size: item.size,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },
    });
  } catch {
    return { success: false, error: "Não foi possível registrar o pedido. Tente novamente." };
  }

  revalidatePath("/admin/pedidos");
  revalidatePath("/admin");
  return { success: true };
}
