"use client";

import { useDraggable } from "@dnd-kit/core";
import { formatCurrency } from "@/lib/whatsapp";
import type { Order } from "@/lib/types";

function timeAgo(iso: string): string {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return "agora";
  if (minutes < 60) return `${minutes}min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

export function OrderCard({ order, onClick }: { order: Order; onClick: () => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: order.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-testid="order-card"
      {...listeners}
      {...attributes}
      onClick={onClick}
      className={`cursor-grab touch-none rounded-lg border border-white/10 bg-neutral-950 p-3 transition-opacity active:cursor-grabbing ${
        isDragging ? "opacity-40" : "opacity-100"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-white">{order.customerName}</p>
        <span className="shrink-0 text-[10px] text-neutral-500">{timeAgo(order.createdAt)}</span>
      </div>
      <p className="mt-0.5 text-xs text-neutral-400">
        {itemCount} {itemCount === 1 ? "item" : "itens"}
      </p>
      <p className="mt-2 text-sm font-semibold text-orange-400">
        {formatCurrency(order.totalAmount)}
      </p>
    </div>
  );
}
