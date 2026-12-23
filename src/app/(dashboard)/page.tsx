"use client";

import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { Activity, Cpu, DollarSign, KeyRound, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { BentoCard, BentoGrid } from "@/components/bento/bento-grid";
import { ChartCard } from "@/components/bento/chart-card";
import { DataTable } from "@/components/bento/data-table";
import { KpiCard } from "@/components/bento/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  aiThroughputSeries,
  llmLogs,
  modelBreakdown,
  type LlmLogRecord,
} from "@/data/ai-analytics";
import { formatCompactNumber, formatCurrency } from "@/lib/utils";

const STATUS_BADGE: Record<LlmLogRecord["status"], "success" | "warning" | "danger"> = {
  success: "success",
  rate_limited: "warning",
  error: "danger",
};

export default function AiAnalyticsPage() {
  const [selectedLog, setSelectedLog] = React.useState<LlmLogRecord | null>(null);

  const columns = React.useMemo<ColumnDef<LlmLogRecord>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Request ID",
        cell: ({ row }) => (
          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
            {row.original.id}
          </span>
        ),
      },
      {
        accessorKey: "model",
        header: "Model",
        cell: ({ row }) => (
          <Badge variant="outline" className="font-mono-tabular">
            {row.original.model}
          </Badge>
        ),
      },
      {
        accessorKey: "tokensIn",
        header: "Tokens (In/Out)",
        cell: ({ row }) => (
          <span className="font-mono-tabular text-[var(--text-secondary)]">
            {row.original.tokensIn.toLocaleString()} / {row.original.tokensOut.toLocaleString()}
          </span>
        ),
      },
      {
        accessorKey: "latencyMs",
        header: "Latency",
        cell: ({ row }) => (
          <span className="font-mono-tabular text-[var(--text-secondary)]">
            {row.original.latencyMs}ms
          </span>
        ),
      },
      {
        accessorKey: "costUsd",
        header: "Cost",
        cell: ({ row }) => (
          <span className="font-mono-tabular text-[var(--text-primary)]">
            ${row.original.costUsd.toFixed(4)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <Badge variant={STATUS_BADGE[row.original.status]}>
            {row.original.status.replace("_", " ")}
          </Badge>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              AI & LLM Operations
            </h1>
            <Badge variant="accent">Live Gateway</Badge>
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Monitor token throughput, multi-model latency, and inference unit economics in real time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.success("Gateway cache purged across 4 edge regions.")}
          >
            Purge Cache
          </Button>
          <Button
            size="sm"
            onClick={() => toast.success("New API key provisioned: sk-live-aetheris-••••91f")}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Create API Key
          </Button>
        </div>
      </div>

      {/* Bento Grid */}
      <BentoGrid>
        <KpiCard
          title="Tokens Processed (30d)"
          value={formatCompactNumber(48_920_000)}
          delta="+24.8%"
          trend="up"
          icon={<Cpu className="h-3.5 w-3.5" />}
          sparkline={[28, 32, 30, 38, 41, 46, 52, 58]}
          delay={0}
        />
        <KpiCard
          title="P95 Gateway Latency"
          value="384 ms"
          delta="-14.2%"
          trend="up"
          icon={<Activity className="h-3.5 w-3.5" />}
          sparkline={[510, 490, 460, 440, 415, 398, 384]}
          delay={0.04}
        />
        <KpiCard
          title="Inference Spend (MTD)"
          value={formatCurrency(4285)}
          delta="+8.1%"
          trend="neutral"
          icon={<DollarSign className="h-3.5 w-3.5" />}
          sparkline={[2900, 3100, 3350, 3600, 3950, 4285]}
          delay={0.08}
        />
        <KpiCard
          title="Active Production Keys"
          value="142"
          delta="+12"
          trend="up"
          icon={<KeyRound className="h-3.5 w-3.5" />}
          sparkline={[110, 118, 122, 129, 134, 142]}
          delay={0.12}
        />

        <ChartCard
          title="Token Throughput by Model (K / day)"
          subtitle="Aggregated input + output tokens across primary providers"
          data={aiThroughputSeries}
          xKey="date"
          className="md:col-span-12 xl:col-span-8"
          valueFormatter={(v) => `${v}k`}
          series={[
            { key: "gpt4o", label: "GPT-4o", color: "#10b981" },
            { key: "claude", label: "Claude 3.5", color: "#6366f1" },
            { key: "gemini", label: "Gemini 2.5", color: "#8b5cf6" },
          ]}
        />

        <BentoCard
          title="Model Traffic Share"
          subtitle="Routing distribution & reliability"
          className="md:col-span-12 xl:col-span-4"
          delay={0.1}
        >
          <div className="space-y-4">
            {modelBreakdown.map((m) => (
              <div key={m.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-primary)]">{m.name}</span>
                  <span className="font-mono-tabular text-[var(--text-secondary)]">
                    {m.share}% · {m.latency}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface-elevated)]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${m.share}%`, backgroundColor: m.color }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-[var(--text-muted)]">
                  <span>Error rate: {m.errorRate}</span>
                  <span>Healthy</span>
                </div>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard
          title="Inference Request Logs"
          subtitle="Click any row to inspect payload, token breakdown, and gateway trace"
          className="md:col-span-12"
          delay={0.14}
        >
          <DataTable
            columns={columns}
            data={llmLogs}
            searchPlaceholder="Search request ID, model, or prompt..."
            exportFilename="ai-inference-logs.csv"
            statusKey="status"
            statusOptions={["success", "rate_limited", "error"]}
            onRowClick={(row) => setSelectedLog(row)}
          />
        </BentoCard>
      </BentoGrid>

      {/* Slide-over Inspector */}
      <Sheet open={!!selectedLog} onOpenChange={(o) => !o && setSelectedLog(null)}>
        <SheetContent side="right" className="overflow-y-auto">
          {selectedLog && (
            <>
              <SheetHeader>
                <SheetTitle className="font-mono-tabular">{selectedLog.id}</SheetTitle>
                <SheetDescription>
                  Captured at {selectedLog.timestamp} · {selectedLog.endpoint}
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/50 p-3">
                  <div>
                    <p className="text-[var(--text-muted)]">Model</p>
                    <p className="mt-0.5 font-mono-tabular font-medium text-[var(--text-primary)]">
                      {selectedLog.model}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)]">Latency</p>
                    <p className="mt-0.5 font-mono-tabular font-medium text-[var(--text-primary)]">
                      {selectedLog.latencyMs}ms
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)]">Input / Output</p>
                    <p className="mt-0.5 font-mono-tabular font-medium text-[var(--text-primary)]">
                      {selectedLog.tokensIn} / {selectedLog.tokensOut}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--text-muted)]">Unit Cost</p>
                    <p className="mt-0.5 font-mono-tabular font-medium text-[var(--text-primary)]">
                      ${selectedLog.costUsd.toFixed(4)}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 font-medium text-[var(--text-primary)]">
                    Prompt Preview
                  </p>
                  <pre className="whitespace-pre-wrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] p-3 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                    {selectedLog.promptPreview}
                  </pre>
                </div>

                <div>
                  <p className="mb-1.5 font-medium text-[var(--text-primary)]">
                    Trace Metadata
                  </p>
                  <pre className="overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] p-3 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                    {JSON.stringify(selectedLog, null, 2)}
                  </pre>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
