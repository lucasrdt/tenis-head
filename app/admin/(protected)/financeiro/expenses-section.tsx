"use client";

import { useState, useTransition } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExpenseForm } from "./expense-form";
import { deleteExpenseAction } from "./actions";
import { formatCurrency } from "@/lib/whatsapp";
import type { Expense } from "@/lib/types";

const CATEGORY_LABELS: Record<string, string> = {
  fornecedor: "Fornecedor",
  aluguel: "Aluguel",
  marketing: "Marketing",
  operacional: "Operacional",
  outro: "Outro",
};

type DialogState = { mode: "create" } | { mode: "edit"; expense: Expense } | null;

export function ExpensesSection({ expenses }: { expenses: Expense[] }) {
  const [dialogState, setDialogState] = useState<DialogState>(null);
  const [, startTransition] = useTransition();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">Despesas</h2>
        <Button
          onClick={() => setDialogState({ mode: "create" })}
          className="gap-1.5 bg-orange-500 hover:bg-orange-600"
        >
          <Plus className="size-4" />
          Nova despesa
        </Button>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-white/10">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Descrição</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Data</TableHead>
              <TableHead>Valor</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell className="text-white">{expense.description}</TableCell>
                <TableCell className="text-neutral-300">
                  {CATEGORY_LABELS[expense.category] ?? expense.category}
                </TableCell>
                <TableCell className="text-neutral-300">
                  {new Date(expense.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}
                </TableCell>
                <TableCell className="text-white">{formatCurrency(expense.amount)}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDialogState({ mode: "edit", expense })}
                      aria-label="Editar"
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-500 hover:text-red-400"
                            aria-label="Excluir"
                          />
                        }
                      >
                        <Trash2 className="size-4" />
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Excluir esta despesa?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Essa ação não pode ser desfeita.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => startTransition(() => deleteExpenseAction(expense.id))}
                          >
                            Excluir
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {expenses.length === 0 && (
          <p className="p-8 text-center text-sm text-neutral-500">Nenhuma despesa no período.</p>
        )}
      </div>

      <Dialog open={!!dialogState} onOpenChange={(open) => !open && setDialogState(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialogState?.mode === "edit" ? "Editar despesa" : "Nova despesa"}
            </DialogTitle>
          </DialogHeader>
          {dialogState && (
            <ExpenseForm
              key={dialogState.mode === "edit" ? dialogState.expense.id : "create"}
              expense={dialogState.mode === "edit" ? dialogState.expense : undefined}
              onSuccess={() => setDialogState(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
