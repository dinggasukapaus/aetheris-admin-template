"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BentoCard } from "./bento-grid";
import { cn } from "@/lib/utils";

export interface ChartSeries {
  key: string;
  label: string;
  color: string;
}

interface ChartCardProps {
  title: string;
  subtitle?: string;
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeries[];
  type?: "area" | "bar";
  height?: number;
  className?: string;
  delay?: number;
  valueFormatter?: (v: number) => string;
}

export function ChartCard({
  title,
  subtitle,
  data,
  xKey,
  series,
  type = "area",
  height = 260,
  className,
  delay = 0.05,
  valueFormatter = (v) => String(v),
}: ChartCardProps) {
  const [range, setRange] = React.useState<"7D" | "30D" | "90D">("30D");

  const filteredData = React.useMemo(() => {
    if (range === "7D") return data.slice(-7);
    if (range === "30D") return data.slice(-14);
    return data;
  }, [data, range]);

  return (
    <BentoCard
      title={title}
      subtitle={subtitle}
      delay={delay}
      className={className}
      action={
        <div className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/60 p-0.5">
          {(["7D", "30D", "90D"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={cn(
                "rounded-md px-2 py-0.5 font-mono-tabular text-[11px] font-medium transition-colors cursor-pointer",
                range === r
                  ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      }
    >
      <div style={{ height }} className="w-full">
        <ResponsiveContainer width="100%" height="100%">
          {type === "area" ? (
            <AreaChart data={filteredData} margin={{ top: 6, right: 6, left: -16, bottom: 0 }}>
              <defs>
                {series.map((s) => (
                  <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={s.color} stopOpacity={0.28} />
                    <stop offset="95%" stopColor={s.color} stopOpacity={0.0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
              <XAxis
                dataKey={xKey}
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => valueFormatter(Number(v))}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-hairline-hover)",
                  borderRadius: "10px",
                  fontSize: "12px",
                  color: "var(--text-primary)",
                }}
              />
              {series.map((s) => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={2}
                  fill={`url(#grad-${s.key})`}
                />
              ))}
            </AreaChart>
          ) : (
            <BarChart data={filteredData} margin={{ top: 6, right: 6, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-hairline)" vertical={false} />
              <XAxis
                dataKey={xKey}
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => valueFormatter(Number(v))}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-hairline-hover)",
                  borderRadius: "10px",
                  fontSize: "12px",
                  color: "var(--text-primary)",
                }}
              />
              {series.map((s) => (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.label}
                  fill={s.color}
                  radius={[4, 4, 0, 0]}
                />
              ))}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </BentoCard>
  );
}
