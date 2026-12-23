"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { BentoCard, BentoGrid } from "@/components/bento/bento-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";

export default function UiKitShowcasePage() {
  const [checked, setChecked] = React.useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          UI Kit & Design Tokens
        </h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Atomic primitives built on Radix UI, Tailwind CSS, and Awwwards Minimalist Bento tokens.
        </p>
      </div>

      <BentoGrid>
        <BentoCard title="Buttons & Actions" subtitle="All variants & sizes" className="md:col-span-6">
          <div className="flex flex-wrap gap-2.5">
            <Button onClick={() => toast.success("Primary action triggered")}>
              <Sparkles className="h-3.5 w-3.5" />
              Primary
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button size="sm" variant="outline">Small</Button>
          </div>
        </BentoCard>

        <BentoCard title="Semantic Badges" subtitle="Status & telemetry pills" className="md:col-span-6">
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="success">Operational</Badge>
            <Badge variant="warning">Degraded</Badge>
            <Badge variant="danger">Critical</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </BentoCard>

        <BentoCard title="Form Controls" subtitle="Hairline inputs & switches" className="md:col-span-6">
          <div className="space-y-4 text-xs">
            <Input placeholder="sk_live_aetheris_..." />
            <div className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] p-3">
              <span className="font-medium text-[var(--text-primary)]">Enable Edge Caching</span>
              <Switch checked={checked} onCheckedChange={setChecked} />
            </div>
          </div>
        </BentoCard>

        <BentoCard title="Bento Skeleton States" subtitle="Zero-CLS loading placeholders" className="md:col-span-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
            <Skeleton className="h-16 w-full" />
          </div>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
