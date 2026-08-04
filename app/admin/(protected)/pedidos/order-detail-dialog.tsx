"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency, formatPhoneForWhatsApp } from "@/lib/whatsapp";
import { updateOrderNotes } from "./actions";
import type { Order } from "@/lib/types";

export function OrderDetailDialog({
  order,
  onClose,
}: {
  order: Order | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!order} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        {order && <OrderDetailBody key={order.id} order={order} />}
      </DialogContent>
    </Dialog>
  );
}

function OrderDetailBody({ order }: { order: Order }) {
  const [notes, setNotes] = useState(order.notes ?? "");
  const [lastSavedNotes, setLastSavedNotes] = useState(order.notes ?? "");
  const [isPending, startTransition] = useTransition();

  function handleSaveNotes() {
    startTransition(async () => {
      try {
        await updateOrderNotes(order.id, notes);
        setLastSavedNotes(notes);
        toast.success("Nota salva.");
      } catch {
        toast.error("Não foi possível salvar a nota.");
      }
    });
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{order.customerName}</DialogTitle>
      </DialogHeader>

      <div className="space-y-4">
        <p className="text-sm text-neutral-400">{order.customerPhone}</p>

        <ul className="divide-y divide-white/10">
          {order.items.map((item) => (
            <li key={item.id} className="py-2 text-sm first:pt-0">
              <p className="text-white">
                {item.brand} {item.productName}
              </p>
              <p className="text-xs text-neutral-400">
                Tam. {item.size} — qtd. {item.quantity} —{" "}
                {formatCurrency(item.unitPrice * item.quantity)}
              </p>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm font-semibold text-white">
          <span>Total</span>
          <span>{formatCurrency(order.totalAmount)}</span>
        </div>

        <div className="space-y-2">
          <Textarea
            placeholder="Notas internas (opcional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleSaveNotes}
            disabled={isPending || notes === lastSavedNotes}
          >
            {isPending ? "Salvando..." : "Salvar nota"}
          </Button>
        </div>

        <Button
          nativeButton={false}
          render={
            <a
              href={`https://wa.me/${formatPhoneForWhatsApp(order.customerPhone)}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          size="lg"
          className="w-full bg-emerald-600 hover:bg-emerald-500"
        >
          Abrir WhatsApp
        </Button>
      </div>
    </>
  );
}
