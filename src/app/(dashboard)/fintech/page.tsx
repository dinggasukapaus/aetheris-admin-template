"use client";

import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { ArrowUpRight, CreditCard, Landmark, Send, TrendingUp, Wallet } from "lucide-react";
import { toast } from "sonner";
import { BentoCard, BentoGrid } from "@/components/bento/bento-grid";
import { ChartCard } from "@/components/bento/chart-card";
import { DataTable } from "@/components/bento/data-table";
import { KpiCard } from "@/components/bento/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  cashflowSeries,
  transactionsData,
  virtualCards,
  type TransactionRecord,
} from "@/data/fintech";
import { cn, formatCurrency } from "@/lib/utils";

const TXN_BADGE: Record<TransactionRecord["status"], "success" | "warning" | "danger"> = {
  settled: "success",
  pending: "warning",
  flagged: "danger",
};

export default function FintechPage() {
  const [selectedTxn, setSelectedTxn] = React.useState<TransactionRecord | null>(null);
  const [payoutAmount, setPayoutAmount] = React.useState("4500");

  const columns = React.useMemo<ColumnDef<TransactionRecord>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Txn ID",
        cell: ({ row }) => (
          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
            {row.original.id}
          </span>
        ),
      },
      {
        accessorKey: "counterparty",
        header: "Counterparty",
        cell: ({ row }) => (
          <div>
            <div className="font-medium text-[var(--text-primary)]">
              {row.original.counterparty}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              {row.original.category}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "method",
        header: "Method",
        cell: ({ row }) => (
          <span className="font-mono-tabular text-[var(--text-secondary)]">
            {row.original.method}
          </span>
        ),
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => (
          <span
            className={cn(
              "font-mono-tabular font-medium",
              row.original.type === "inflow" ? "text-emerald-500" : "text-[var(--text-primary)]"
            )}
          >
            {row.original.type === "inflow" ? "+" : "-"}
            {formatCurrency(row.original.amount)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <Badge variant={TXN_BADGE[row.original.status]} className="capitalize">
            {row.original.status}
          </Badge>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Fintech & Revenue Operations
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Treasury balances, corporate virtual cards, cashflow velocity, and real-time settlement ledger.
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => toast.success("Treasury statement PDF generated.")}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
          Download Statement
        </Button>
      </div>

      <BentoGrid>
        <KpiCard
          title="Treasury Balance"
          value={formatCurrency(1_284_900)}
          delta="+14.2%"
          trend="up"
          icon={<Landmark className="h-3.5 w-3.5" />}
          sparkline={[980, 1020, 1090, 1140, 1210, 1284]}
        />
        <KpiCard
          title="Monthly Recurring (MRR)"
          value={formatCurrency(142_800)}
          delta="+18.6%"
          trend="up"
          icon={<TrendingUp className="h-3.5 w-3.5" />}
          sparkline={[84, 91, 98, 112, 124, 142]}
        />
        <KpiCard
          title="Net Burn / OpEx"
          value={formatCurrency(58_400)}
          delta="-3.4%"
          trend="up"
          icon={<Wallet className="h-3.5 w-3.5" />}
          sparkline={[62, 61, 60, 59, 58]}
        />
        <KpiCard
          title="Active Corporate Cards"
          value="18"
          delta="+2"
          trend="neutral"
          icon={<CreditCard className="h-3.5 w-3.5" />}
          sparkline={[12, 14, 15, 16, 18]}
        />

        <ChartCard
          title="Cashflow Velocity (Inflow vs Outflow)"
          subtitle="6-month net operating cashflow"
          data={cashflowSeries}
          xKey="month"
          className="md:col-span-12 xl:col-span-8"
          valueFormatter={(v) => `$${Math.round(v / 1000)}k`}
          series={[
            { key: "inflow", label: "Gross Inflow", color: "#10b981" },
            { key: "outflow", label: "Operating Outflow", color: "#6366f1" },
          ]}
        />

        <BentoCard
          title="Corporate Cards & Quick Wire"
          subtitle="Instant spend controls"
          className="md:col-span-12 xl:col-span-4"
        >
          <div className="space-y-3">
            {virtualCards.map((card) => (
              <div
                key={card.id}
                className={cn(
                  "rounded-xl border border-[var(--border-hairline)] bg-gradient-to-br p-3.5",
                  card.accent
                )}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-primary)]">{card.label}</span>
                  <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                    {card.network} ••{card.last4}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-mono-tabular text-lg font-semibold text-[var(--text-primary)]">
                    {card.balance}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                    Limit {card.limit}
                  </span>
                </div>
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success(`ACH wire of $${payoutAmount} queued for approval.`);
              }}
              className="flex items-center gap-2 pt-1"
            >
              <Input
                type="number"
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(e.target.value)}
                className="font-mono-tabular"
                aria-label="Quick wire amount"
              />
              <Button type="submit" size="sm" className="shrink-0">
                <Send className="h-3.5 w-3.5" />
                Wire
              </Button>
            </form>
          </div>
        </BentoCard>

        <BentoCard
          title="Settlement Ledger"
          subtitle="Click any transaction to view receipt & audit details"
          className="md:col-span-12"
        >
          <DataTable
            columns={columns}
            data={transactionsData}
            searchPlaceholder="Search counterparty or TXN ID..."
            exportFilename="fintech-ledger.csv"
            statusKey="status"
            statusOptions={["settled", "pending", "flagged"]}
            onRowClick={(row) => setSelectedTxn(row)}
          />
        </BentoCard>
      </BentoGrid>

      <Sheet open={!!selectedTxn} onOpenChange={(o) => !o && setSelectedTxn(null)}>
        <SheetContent side="right">
          {selectedTxn && (
            <>
              <SheetHeader>
                <SheetTitle className="font-mono-tabular">{selectedTxn.id}</SheetTitle>
                <SheetDescription>{selectedTxn.date}</SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4 text-xs">
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/60 p-4 text-center">
                  <p className="text-[var(--text-muted)]">Settlement Amount</p>
                  <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[var(--text-primary)]">
                    {selectedTxn.type === "inflow" ? "+" : "-"}
                    {formatCurrency(selectedTxn.amount)}
                  </p>
                  <Badge variant={TXN_BADGE[selectedTxn.status]} className="mt-2 capitalize">
                    {selectedTxn.status}
                  </Badge>
                </div>

                <div className="space-y-2 rounded-lg border border-[var(--border-hairline)] p-3.5">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Counterparty</span>
                    <span className="font-medium text-[var(--text-primary)]">{selectedTxn.counterparty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Category</span>
                    <span className="text-[var(--text-primary)]">{selectedTxn.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">Payment Rail</span>
                    <span className="font-mono-tabular text-[var(--text-primary)]">{selectedTxn.method}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
