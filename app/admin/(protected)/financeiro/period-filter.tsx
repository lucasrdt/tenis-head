import Link from "next/link";

const PRESETS = [
  { value: "current-month", label: "Mês atual" },
  { value: "last-3-months", label: "Últimos 3 meses" },
];

export function PeriodFilter({
  preset,
  start,
  end,
}: {
  preset: string;
  start?: string;
  end?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {PRESETS.map((p) => (
        <Link
          key={p.value}
          href={`/admin/financeiro?preset=${p.value}`}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            preset === p.value
              ? "bg-orange-500 text-white"
              : "bg-white/5 text-neutral-300 hover:bg-white/10"
          }`}
        >
          {p.label}
        </Link>
      ))}

      <form method="get" className="flex items-center gap-2">
        <input
          type="date"
          name="start"
          defaultValue={start}
          className="rounded-md border border-white/20 bg-transparent px-2 py-1.5 text-sm text-white"
        />
        <span className="text-neutral-500">até</span>
        <input
          type="date"
          name="end"
          defaultValue={end}
          className="rounded-md border border-white/20 bg-transparent px-2 py-1.5 text-sm text-white"
        />
        <button
          type="submit"
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            preset === "custom"
              ? "bg-orange-500 text-white"
              : "bg-white/5 text-neutral-300 hover:bg-white/10"
          }`}
        >
          Aplicar
        </button>
      </form>
    </div>
  );
}
