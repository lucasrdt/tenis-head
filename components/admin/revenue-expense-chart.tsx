"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/whatsapp";
import type { MonthlyFinance } from "@/lib/types";

// Validated against the admin's black surface — see dataviz skill palette check.
const COLOR_REVENUE = "#008300";
const COLOR_EXPENSE = "#e66767";

const CHART_W = 800;
const CHART_H = 280;
const PADDING = { top: 16, right: 16, bottom: 32, left: 52 };

function niceRoundUp(value: number): number {
  if (value <= 0) return 100;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const niceNormalized = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return niceNormalized * magnitude;
}

function formatCompact(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  return value.toFixed(0);
}

export function RevenueExpenseChart({ data }: { data: MonthlyFinance[] }) {
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  const plotW = CHART_W - PADDING.left - PADDING.right;
  const plotH = CHART_H - PADDING.top - PADDING.bottom;
  const maxValue = Math.max(0, ...data.flatMap((d) => [d.revenue, d.expenses]));

  if (data.length === 0 || maxValue === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-white/10 text-sm text-neutral-500">
        Sem dados no período selecionado.
      </div>
    );
  }

  const niceMax = niceRoundUp(maxValue);
  const yTicks = [0, niceMax * 0.25, niceMax * 0.5, niceMax * 0.75, niceMax];
  const groupWidth = plotW / data.length;
  const barWidth = Math.min(24, groupWidth * 0.28);
  const barGap = 2;

  function y(value: number) {
    return PADDING.top + plotH - (value / niceMax) * plotH;
  }

  const hovered = data.find((d) => d.month === hoveredMonth) ?? null;

  return (
    <div className="rounded-lg border border-white/10 p-4">
      <div className="mb-3 flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-sm"
            style={{ backgroundColor: COLOR_REVENUE }}
          />
          <span className="text-neutral-300">Receita</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-sm"
            style={{ backgroundColor: COLOR_EXPENSE }}
          />
          <span className="text-neutral-300">Despesa</span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        className="w-full"
        role="img"
        aria-label="Receita e despesa por mês"
      >
        {yTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={PADDING.left}
              x2={CHART_W - PADDING.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke="#2c2c2a"
              strokeWidth={1}
            />
            <text
              x={PADDING.left - 8}
              y={y(tick)}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={10}
              fill="#898781"
            >
              {formatCompact(tick)}
            </text>
          </g>
        ))}

        {data.map((d, i) => {
          const groupX = PADDING.left + i * groupWidth;
          const centerX = groupX + groupWidth / 2;
          const revenueX = centerX - barWidth - barGap / 2;
          const expenseX = centerX + barGap / 2;
          const isHovered = hoveredMonth === d.month;

          return (
            <g key={d.month}>
              <rect
                x={revenueX}
                y={y(d.revenue)}
                width={barWidth}
                height={Math.max(0, PADDING.top + plotH - y(d.revenue))}
                rx={4}
                fill={COLOR_REVENUE}
                opacity={isHovered ? 1 : 0.85}
              />
              <rect
                x={expenseX}
                y={y(d.expenses)}
                width={barWidth}
                height={Math.max(0, PADDING.top + plotH - y(d.expenses))}
                rx={4}
                fill={COLOR_EXPENSE}
                opacity={isHovered ? 1 : 0.85}
              />
              <text
                x={centerX}
                y={CHART_H - PADDING.bottom + 16}
                textAnchor="middle"
                fontSize={10}
                fill="#898781"
              >
                {d.label}
              </text>
              {/* Transparent hit target, bigger than the bars, carries the tooltip. */}
              <rect
                x={groupX}
                y={PADDING.top}
                width={groupWidth}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoveredMonth(d.month)}
                onMouseLeave={() => setHoveredMonth(null)}
                onFocus={() => setHoveredMonth(d.month)}
                onBlur={() => setHoveredMonth(null)}
                tabIndex={0}
                role="img"
                aria-label={`${d.label}: receita ${formatCurrency(d.revenue)}, despesa ${formatCurrency(d.expenses)}`}
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-2 h-5 text-xs text-neutral-300">
        {hovered && (
          <span>
            {hovered.label} — Receita:{" "}
            <strong className="text-white">{formatCurrency(hovered.revenue)}</strong> · Despesa:{" "}
            <strong className="text-white">{formatCurrency(hovered.expenses)}</strong>
          </span>
        )}
      </div>
    </div>
  );
}
