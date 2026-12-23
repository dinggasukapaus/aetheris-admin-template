"use client";

import * as React from "react";
import { type ColumnDef } from "@tanstack/react-table";
import { AlertCircle, Package, RefreshCw, ShoppingBag, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { BentoCard, BentoGrid } from "@/components/bento/bento-grid";
import { ChartCard } from "@/components/bento/chart-card";
import { DataTable } from "@/components/bento/data-table";
import { KpiCard } from "@/components/bento/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  lowStockAlerts,
  ordersData,
  salesSeries,
  type OrderRecord,
} from "@/data/ecommerce";
import { formatCurrency } from "@/lib/utils";

const ORDER_BADGE: Record<OrderRecord["status"], "success" | "accent" | "warning" | "default"> = {
  delivered: "success",
  shipped: "accent",
  processing: "warning",
  pending: "default",
};

export default function EcommercePage() {
  const columns = React.useMemo<ColumnDef<OrderRecord>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Order ID",
        cell: ({ row }) => (
          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
            {row.original.id}
          </span>
        ),
      },
      {
        accessorKey: "customer",
        header: "Customer",
        cell: ({ row }) => (
          <div>
            <div className="font-medium text-[var(--text-primary)]">
              {row.original.customer}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              {row.original.email}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "channel",
        header: "Channel",
        cell: ({ row }) => (
          <span className="text-[var(--text-secondary)]">{row.original.channel}</span>
        ),
      },
      {
        accessorKey: "items",
        header: "Items",
        cell: ({ row }) => (
          <span className="font-mono-tabular text-[var(--text-secondary)]">
            {row.original.items} pcs
          </span>
        ),
      },
      {
        accessorKey: "total",
        header: "Total",
        cell: ({ row }) => (
          <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
            {formatCurrency(row.original.total)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Fulfillment",
        cell: ({ row }) => (
          <Badge variant={ORDER_BADGE[row.original.status]} className="capitalize">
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
            E-Commerce & Fulfillment
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Track gross merchandise volume, order velocity, inventory thresholds, and omni-channel fulfillment.
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => toast.success("Inventory synced with 3 fulfillment warehouses.")}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Sync Inventory
        </Button>
      </div>

      <BentoGrid>
        <KpiCard
          title="Gross Merchandise Value"
          value={formatCurrency(185_200)}
          delta="+21.4%"
          trend="up"
          icon={<ShoppingBag className="h-3.5 w-3.5" />}
          sparkline={[18, 22, 25, 22, 31, 36, 29]}
        />
        <KpiCard
          title="Total Orders (7d)"
          value="1,394"
          delta="+11.8%"
          trend="up"
          icon={<ShoppingCart className="h-3.5 w-3.5" />}
          sparkline={[142, 168, 194, 175, 238, 265, 212]}
        />
        <KpiCard
          title="Average Order Value"
          value={formatCurrency(132.85)}
          delta="+4.2%"
          trend="up"
          icon={<Package className="h-3.5 w-3.5" />}
          sparkline={[118, 121, 126, 129, 132]}
        />
        <KpiCard
          title="Return Rate"
          value="1.8%"
          delta="-0.4%"
          trend="up"
          icon={<AlertCircle className="h-3.5 w-3.5" />}
          sparkline={[2.5, 2.3, 2.1, 1.9, 1.8]}
        />

        <ChartCard
          title="Daily Revenue & Order Volume"
          subtitle="7-day omni-channel performance"
          data={salesSeries}
          xKey="day"
          type="bar"
          className="md:col-span-12 xl:col-span-8"
          valueFormatter={(v) => `$${Math.round(v / 1000)}k`}
          series={[{ key: "revenue", label: "Revenue (USD)", color: "#6366f1" }]}
        />

        <BentoCard
          title="Low-Stock Inventory Alerts"
          subtitle="SKUs below safety threshold"
          className="md:col-span-12 xl:col-span-4"
        >
          <div className="space-y-3">
            {lowStockAlerts.map((item) => (
              <div
                key={item.sku}
                className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/50 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                    {item.name}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                    {item.sku} · {item.stock} left (min {item.threshold})
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.success(`Purchase order drafted for ${item.sku}`)}
                >
                  Restock
                </Button>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard
          title="Recent Orders"
          subtitle="Filter by fulfillment status or export CSV"
          className="md:col-span-12"
        >
          <DataTable
            columns={columns}
            data={ordersData}
            searchPlaceholder="Search customer, email, or order ID..."
            exportFilename="ecommerce-orders.csv"
            statusKey="status"
            statusOptions={["delivered", "shipped", "processing", "pending"]}
            onRowClick={(row) => toast.info(`Order ${row.id} · ${row.customer} (${row.status})`)}
          />
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
