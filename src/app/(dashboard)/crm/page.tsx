"use client";

import * as React from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { GripVertical, Kanban, Plus, Target, TrendingUp, Users } from "lucide-react";
import { toast } from "sonner";
import { BentoGrid } from "@/components/bento/bento-grid";
import { KpiCard } from "@/components/bento/kpi-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  initialDeals,
  KANBAN_COLUMNS,
  type DealCard,
  type DealStage,
} from "@/data/crm";
import { cn, formatCurrency } from "@/lib/utils";

const PRIORITY_VARIANT: Record<DealCard["priority"], "danger" | "warning" | "default"> = {
  high: "danger",
  medium: "warning",
  low: "default",
};

function DealCardItem({ deal, isOverlay = false }: { deal: DealCard; isOverlay?: boolean }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: deal.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={isOverlay ? undefined : setNodeRef}
      style={isOverlay ? undefined : style}
      className={cn(
        "group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 transition-all",
        isDragging && !isOverlay && "opacity-35",
        isOverlay && "shadow-2xl border-[var(--accent-primary)] rotate-1"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
            {deal.title}
          </p>
          <p className="truncate text-[11px] text-[var(--text-muted)]">
            {deal.company}
          </p>
        </div>
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label="Drag deal"
          className="cursor-grab rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] active:cursor-grabbing"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono-tabular text-xs font-semibold text-[var(--text-primary)]">
          {formatCurrency(deal.value)}
        </span>
        <Badge variant={PRIORITY_VARIANT[deal.priority]} className="capitalize">
          {deal.priority}
        </Badge>
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 text-[10px] text-[var(--text-muted)]">
        <span>Due {deal.dueDate}</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] font-mono-tabular font-medium text-[var(--text-primary)]">
          {deal.owner}
        </span>
      </div>
    </div>
  );
}

function KanbanColumn({
  stage,
  title,
  color,
  deals,
}: {
  stage: DealStage;
  title: string;
  color: string;
  deals: DealCard[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  const totalValue = deals.reduce((acc, d) => acc + d.value, 0);

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex min-h-[380px] min-w-[260px] flex-1 flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/40 p-3 transition-colors",
        isOver && "border-[var(--accent-primary)] bg-[var(--accent-primary)]/5"
      )}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
          <span className="text-xs font-semibold text-[var(--text-primary)]">{title}</span>
          <span className="rounded-full bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-tabular text-[10px] text-[var(--text-muted)]">
            {deals.length}
          </span>
        </div>
        <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
          {formatCurrency(totalValue)}
        </span>
      </div>

      <div className="flex-1 space-y-2.5">
        {deals.map((deal) => (
          <DealCardItem key={deal.id} deal={deal} />
        ))}
      </div>
    </div>
  );
}

export default function CrmKanbanPage() {
  const [deals, setDeals] = React.useState<DealCard[]>(initialDeals);
  const [activeDeal, setActiveDeal] = React.useState<DealCard | null>(null);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newCompany, setNewCompany] = React.useState("");
  const [newValue, setNewValue] = React.useState("18000");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const found = deals.find((d) => d.id === event.active.id);
    setActiveDeal(found ?? null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDeal(null);
    const { active, over } = event;
    if (!over) return;
    const targetStage = over.id as DealStage;
    setDeals((prev) =>
      prev.map((d) =>
        d.id === active.id && d.stage !== targetStage
          ? { ...d, stage: targetStage }
          : d
      )
    );
    toast.success(`Deal moved to ${targetStage.toUpperCase()}`);
  };

  const handleCreateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCompany.trim()) return;
    const created: DealCard = {
      id: `deal-${Date.now()}`,
      title: newTitle.trim(),
      company: newCompany.trim(),
      value: Number(newValue) || 10000,
      stage: "lead",
      priority: "medium",
      owner: "EV",
      dueDate: "Jan 12",
    };
    setDeals((prev) => [created, ...prev]);
    setNewTitle("");
    setNewCompany("");
    setDialogOpen(false);
    toast.success(`Added "${created.title}" to Inbound Lead.`);
  };

  const totalPipeline = deals.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            CRM & Deal Pipeline
          </h1>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Drag and drop deal cards across pipeline stages to update revenue forecasts.
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-3.5 w-3.5" />
              New Deal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Pipeline Deal</DialogTitle>
              <DialogDescription>
                Add a new qualified opportunity to your CRM board.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateDeal} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-medium text-[var(--text-primary)]">Deal Title</label>
                <Input
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Enterprise Annual License"
                />
              </div>
              <div className="space-y-1">
                <label className="font-medium text-[var(--text-primary)]">Company</label>
                <Input
                  required
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  placeholder="e.g. Acme Robotics"
                />
              </div>
              <div className="space-y-1">
                <label className="font-medium text-[var(--text-primary)]">Value (USD)</label>
                <Input
                  type="number"
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Deal</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <BentoGrid>
        <KpiCard
          title="Total Pipeline Value"
          value={formatCurrency(totalPipeline)}
          delta="+16.4%"
          trend="up"
          icon={<TrendingUp className="h-3.5 w-3.5" />}
          sparkline={[120, 140, 155, 172, 189]}
        />
        <KpiCard
          title="Active Opportunities"
          value={String(deals.length)}
          delta="+3"
          trend="up"
          icon={<Kanban className="h-3.5 w-3.5" />}
          sparkline={[3, 4, 4, 5, 6]}
        />
        <KpiCard
          title="Win Rate (90d)"
          value="34.8%"
          delta="+2.9%"
          trend="up"
          icon={<Target className="h-3.5 w-3.5" />}
          sparkline={[29, 31, 32, 33, 34.8]}
        />
        <KpiCard
          title="Active Accounts"
          value="84"
          delta="+7"
          trend="up"
          icon={<Users className="h-3.5 w-3.5" />}
          sparkline={[68, 72, 76, 80, 84]}
        />
      </BentoGrid>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-2">
          {KANBAN_COLUMNS.map((col) => (
            <KanbanColumn
              key={col.id}
              stage={col.id}
              title={col.title}
              color={col.color}
              deals={deals.filter((d) => d.stage === col.id)}
            />
          ))}
        </div>

        <DragOverlay>
          {activeDeal ? <DealCardItem deal={activeDeal} isOverlay /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
