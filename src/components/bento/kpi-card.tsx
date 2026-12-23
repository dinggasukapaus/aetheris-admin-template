"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { BentoCard } from "./bento-grid";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "neutral";
  period?: string;
  icon?: React.ReactNode;
  sparkline?: number[];
  delay?: number;
  className?: string;
}

export function KpiCard({
  title,
  value,
  delta,
  trend,
  period = "vs last 30d",
  icon,
  sparkline,
  delay = 0,
  className,
}: KpiCardProps) {
  const sparkPath = React.useMemo(() => {
    if (!sparkline || sparkline.length < 2) return "";
    const min = Math.min(...sparkline);
    const max = Math.max(...sparkline);
    const range = max - min || 1;
    const width = 88;
    const height = 28;
    return sparkline
      .map((val, idx) => {
        const x = (idx / (sparkline.length - 1)) * width;
        const y = height - ((val - min) / range) * (height - 4) - 2;
        return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [sparkline]);

  return (
    <BentoCard delay={delay} className={cn("md:col-span-6 xl:col-span-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--text-secondary)]">
          {title}
        </span>
        {icon && (
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div>
          <div className="font-mono-tabular text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {value}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px]">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-mono-tabular font-medium",
                trend === "up" && "bg-emerald-500/12 text-emerald-500",
                trend === "down" && "bg-rose-500/12 text-rose-500",
                trend === "neutral" && "bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]"
              )}
            >
              {trend === "up" && <ArrowUpRight className="h-3 w-3" />}
              {trend === "down" && <ArrowDownRight className="h-3 w-3" />}
              {delta}
            </span>
            <span className="text-[var(--text-muted)]">{period}</span>
          </div>
        </div>

        {sparkPath && (
          <svg
            width="88"
            height="28"
            viewBox="0 0 88 28"
            fill="none"
            className="shrink-0 overflow-visible"
            aria-hidden="true"
          >
            <path
              d={sparkPath}
              stroke={
                trend === "down"
                  ? "#f43f5e"
                  : trend === "up"
                  ? "#10b981"
                  : "var(--accent-primary)"
              }
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </BentoCard>
  );
}
