import { db } from "@/lib/db";
import type { Expense, FinanceOverview, MonthlyFinance } from "@/lib/types";

const REVENUE_STATUSES = ["confirmado", "enviado", "concluido"] as const;

function monthKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(d: Date): string {
  const label = d.toLocaleDateString("pt-BR", { month: "short", year: "2-digit" });
  const clean = label.replace(".", "");
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function eachMonthBetween(start: Date, end: Date): Date[] {
  const months: Date[] = [];
  const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
  const last = new Date(end.getFullYear(), end.getMonth(), 1);
  while (cursor <= last) {
    months.push(new Date(cursor));
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return months;
}

export async function getFinanceOverview(start: Date, end: Date): Promise<FinanceOverview> {
  const [orders, expenseRows] = await Promise.all([
    db.order.findMany({
      where: {
        status: { in: [...REVENUE_STATUSES] },
        createdAt: { gte: start, lte: end },
      },
      select: { totalAmount: true, createdAt: true },
    }),
    db.expense.findMany({
      where: { date: { gte: start, lte: end } },
      orderBy: { date: "desc" },
    }),
  ]);

  const monthly = new Map<string, MonthlyFinance>();
  for (const m of eachMonthBetween(start, end)) {
    const key = monthKey(m);
    monthly.set(key, { month: key, label: monthLabel(m), revenue: 0, expenses: 0 });
  }

  for (const order of orders) {
    const bucket = monthly.get(monthKey(order.createdAt));
    if (bucket) bucket.revenue += order.totalAmount.toNumber();
  }
  for (const expense of expenseRows) {
    const bucket = monthly.get(monthKey(expense.date));
    if (bucket) bucket.expenses += expense.amount.toNumber();
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount.toNumber(), 0);
  const totalExpenses = expenseRows.reduce((sum, e) => sum + e.amount.toNumber(), 0);

  const expensesList: Expense[] = expenseRows.map((e) => ({
    id: e.id,
    description: e.description,
    category: e.category,
    amount: e.amount.toNumber(),
    date: e.date.toISOString(),
  }));

  return {
    totalRevenue,
    totalExpenses,
    profit: totalRevenue - totalExpenses,
    monthly: Array.from(monthly.values()).sort((a, b) => a.month.localeCompare(b.month)),
    expensesList,
  };
}
