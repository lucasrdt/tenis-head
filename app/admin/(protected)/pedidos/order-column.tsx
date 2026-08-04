"use client";

import { useDroppable } from "@dnd-kit/core";
import { OrderCard } from "./order-card";
import type { Order, OrderStatus } from "@/lib/types";

export const STATUS_LABELS: Record<OrderStatus, string> = {
  novo: "Novo",
  em_atendimento: "Em Atendimento",
  confirmado: "Confirmado",
  enviado: "Enviado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

export function OrderColumn({
  status,
  orders,
  onCardClick,
}: {
  status: OrderStatus;
  orders: Order[];
  onCardClick: (order: Order) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="flex w-72 shrink-0 flex-col">
      <div className="flex items-center justify-between px-1 pb-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
          {STATUS_LABELS[status]}
        </p>
        <span className="text-xs text-neutral-500">{orders.length}</span>
      </div>
      <div
        ref={setNodeRef}
        data-testid={`order-column-${status}`}
        className={`flex min-h-[240px] flex-1 flex-col gap-2 rounded-lg border p-2 transition-colors ${
          isOver ? "border-orange-500/50 bg-orange-500/5" : "border-white/10"
        }`}
      >
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} onClick={() => onCardClick(order)} />
        ))}
        {orders.length === 0 && (
          <p className="px-1 py-2 text-center text-xs text-neutral-600">Vazio</p>
        )}
      </div>
    </div>
  );
}
