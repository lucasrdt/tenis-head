import { getOrders } from "@/lib/data-access/orders";
import { OrdersBoard } from "./orders-board";

export default async function AdminPedidosPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="text-2xl font-black uppercase tracking-tight">Pedidos</h1>
      <div className="mt-6">
        <OrdersBoard orders={orders} />
      </div>
    </div>
  );
}
