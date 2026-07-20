"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createExpenseAction, updateExpenseAction, type ExpenseFormState } from "./actions";
import type { Expense } from "@/lib/types";

const CATEGORY_LABELS: Record<string, string> = {
  fornecedor: "Fornecedor",
  aluguel: "Aluguel",
  marketing: "Marketing",
  operacional: "Operacional",
  outro: "Outro",
};

export function ExpenseForm({
  expense,
  onSuccess,
}: {
  expense?: Expense;
  onSuccess: () => void;
}) {
  const action = expense
    ? (state: ExpenseFormState | undefined, formData: FormData) =>
        updateExpenseAction(expense.id, state, formData)
    : createExpenseAction;

  async function wrappedAction(state: ExpenseFormState | undefined, formData: FormData) {
    const result = await action(state, formData);
    if (!result.error) onSuccess();
    return result;
  }

  const [state, formAction, isPending] = useActionState(wrappedAction, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="expense-description">Descrição</Label>
        <Input
          id="expense-description"
          name="description"
          defaultValue={expense?.description}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Categoria</Label>
          <Select name="category" defaultValue={expense?.category ?? "outro"}>
            <SelectTrigger className="w-full">
              <SelectValue>{(v: string) => CATEGORY_LABELS[v] ?? v}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="expense-amount">Valor</Label>
          <Input
            id="expense-amount"
            name="amount"
            type="number"
            step="0.01"
            min="0"
            defaultValue={expense?.amount}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="expense-date">Data</Label>
        <Input
          id="expense-date"
          name="date"
          type="date"
          defaultValue={expense?.date.slice(0, 10)}
          required
        />
      </div>

      {state?.error && <p className="text-sm text-red-500">{state.error}</p>}

      <Button type="submit" disabled={isPending} className="w-full bg-orange-500 hover:bg-orange-600">
        {isPending ? "Salvando..." : "Salvar despesa"}
      </Button>
    </form>
  );
}
