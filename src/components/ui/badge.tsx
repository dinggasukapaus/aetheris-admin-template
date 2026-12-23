import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]",
        accent:
          "border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]",
        success:
          "border-emerald-500/25 bg-emerald-500/10 text-emerald-500",
        warning:
          "border-amber-500/25 bg-amber-500/10 text-amber-500",
        danger:
          "border-rose-500/25 bg-rose-500/10 text-rose-500",
        outline:
          "border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
