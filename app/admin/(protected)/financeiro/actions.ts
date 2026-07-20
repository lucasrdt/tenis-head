"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Não autorizado");
}

const expenseSchema = z.object({
  description: z.string().min(1, "Informe a descrição."),
  category: z.enum(["fornecedor", "aluguel", "marketing", "operacional", "outro"]),
  amount: z.coerce.number().positive("Valor deve ser maior que zero."),
  date: z.coerce.date(),
});

export interface ExpenseFormState {
  error?: string;
}

function parseExpenseForm(formData: FormData) {
  return expenseSchema.safeParse({
    description: formData.get("description"),
    category: formData.get("category"),
    amount: formData.get("amount"),
    date: formData.get("date"),
  });
}

export async function createExpenseAction(
  _prevState: ExpenseFormState | undefined,
  formData: FormData,
): Promise<ExpenseFormState> {
  await requireAdmin();

  const parsed = parseExpenseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  await db.expense.create({ data: parsed.data });

  revalidatePath("/admin/financeiro");
  return {};
}

export async function updateExpenseAction(
  expenseId: string,
  _prevState: ExpenseFormState | undefined,
  formData: FormData,
): Promise<ExpenseFormState> {
  await requireAdmin();

  const parsed = parseExpenseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  }

  await db.expense.update({ where: { id: expenseId }, data: parsed.data });

  revalidatePath("/admin/financeiro");
  return {};
}

export async function deleteExpenseAction(expenseId: string) {
  await requireAdmin();
  await db.expense.delete({ where: { id: expenseId } });
  revalidatePath("/admin/financeiro");
}
