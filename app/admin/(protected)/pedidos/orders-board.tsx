"use client";

import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { toast } from "sonner";
import { OrderColumn } from "./order-column";
import { OrderDetailDialog } from "./order-detail-dialog";
import { updateOrderStatus } from "./actions";
import type { Order, OrderStatus } from "@/lib/types";

const STATUSES: OrderStatus[] = [
  "novo",
  "em_atendimento",
  "confirmado",
  "enviado",
  "concluido",
  "cancelado",
];

export function OrdersBoard({ orders: initialOrders }: { orders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const orderId = String(active.id);
    const newStatus = over.id as OrderStatus;
    const order = orders.find((o) => o.id === orderId);
    if (!order || order.status === newStatus) return;

    const previousStatus = order.status;
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
    );

    updateOrderStatus(orderId, newStatus).catch(() => {
      toast.error("Não foi possível atualizar o status.");
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: previousStatus } : o)),
      );
    });
  }

  const selected = selectedOrder
    ? (orders.find((o) => o.id === selectedOrder.id) ?? null)
    : null;

  return (
    <>
      <DndContext
        id="orders-board"
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUSES.map((status) => (
            <OrderColumn
              key={status}
              status={status}
              orders={orders.filter((o) => o.status === status)}
              onCardClick={setSelectedOrder}
            />
          ))}
        </div>
      </DndContext>
      <OrderDetailDialog order={selected} onClose={() => setSelectedOrder(null)} />
    </>
  );
}
