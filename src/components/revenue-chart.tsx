"use client";

// components/revenue-chart.tsx — staafdiagram in de tokens (Recharts)
// Regels: laatste staaf in brand, de rest in brand-soft; geen gridlijnen;
// tooltip als kleine kaart; tabulaire cijfers.

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type ChartPoint = { week: string; value: number };

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
      <div className="text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-semibold tabular-nums text-foreground">€ {payload[0].value}k</div>
    </div>
  );
}

export function RevenueChart({ data, className = "h-48" }: { data: ChartPoint[]; className?: string }) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barCategoryGap="22%">
          <XAxis
            dataKey="week"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            dy={6}
          />
          <YAxis hide domain={[0, "dataMax"]} />
          <Tooltip
            cursor={{ fill: "color-mix(in oklab, var(--brand-tint) 60%, transparent)", radius: 6 }}
            content={<ChartTooltip />}
          />
          <Bar dataKey="value" radius={6} isAnimationActive={false}>
            {data.map((d, i) => (
              <Cell key={d.week} fill={i === data.length - 1 ? "var(--brand)" : "var(--brand-soft)"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
