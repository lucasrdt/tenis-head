import { getFinanceOverview } from "@/lib/data-access/finance";
import { formatCurrency } from "@/lib/whatsapp";
import { RevenueExpenseChart } from "@/components/admin/revenue-expense-chart";
import { PeriodFilter } from "./period-filter";
import { ExpensesSection } from "./expenses-section";

function resolveRange(params: { preset?: string; start?: string; end?: string }) {
  const now = new Date();

  if (params.start && params.end) {
    const start = new Date(`${params.start}T00:00:00`);
    const end = new Date(`${params.end}T23:59:59`);
    return { start, end, preset: "custom" };
  }

  const preset = params.preset ?? "current-month";
  if (preset === "last-3-months") {
    const start = new Date(now.getFullYear(), now.getMonth() - 2, 1);
    return { start, end: now, preset };
  }

  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  return { start, end: now, preset: "current-month" };
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: "good" | "bad";
}) {
  const toneClass =
    tone === "good"
      ? "text-[#0ca30c]"
      : tone === "bad"
        ? "text-[#e66767]"
        : "text-white";

  return (
    <div className="rounded-lg border border-white/10 p-5">
      <p className="text-xs uppercase tracking-wide text-neutral-400">{label}</p>
      <p className={`mt-2 text-2xl font-black ${toneClass}`}>{formatCurrency(value)}</p>
    </div>
  );
}

export default async function AdminFinanceiroPage({
  searchParams,
}: {
  searchParams: Promise<{ preset?: string; start?: string; end?: string }>;
}) {
  const params = await searchParams;
  const { start, end, preset } = resolveRange(params);
  const overview = await getFinanceOverview(start, end);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black uppercase tracking-tight">Financeiro</h1>
        <div className="mt-4">
          <PeriodFilter preset={preset} start={params.start} end={params.end} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Receita" value={overview.totalRevenue} />
        <StatCard label="Despesas" value={overview.totalExpenses} />
        <StatCard
          label="Lucro"
          value={overview.profit}
          tone={overview.profit >= 0 ? "good" : "bad"}
        />
      </div>

      <RevenueExpenseChart data={overview.monthly} />

      <ExpensesSection expenses={overview.expensesList} />
    </div>
  );
}
