"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { OrderStatus } from "@/lib/types";

const VALID_STATUSES: OrderStatus[] = [
  "novo",
  "em_atendimento",
  "confirmado",
  "enviado",
  "concluido",
  "cancelado",
];

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado");
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  await requireAdmin();
  if (!VALID_STATUSES.includes(status)) throw new Error("Status inválido");

  await db.order.update({ where: { id: orderId }, data: { status } });
  revalidatePath("/admin/pedidos");
}

export async function updateOrderNotes(orderId: string, notes: string) {
  await requireAdmin();
  await db.order.update({ where: { id: orderId }, data: { notes: notes || null } });
  revalidatePath("/admin/pedidos");
}
