import Link from "next/link";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Left Form Panel */}
      <div className="flex flex-col justify-between p-6 sm:p-10">
        <Link href="/" className="flex items-center gap-2.5 w-fit">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold tracking-tight">{siteConfig.name}</span>
        </Link>

        <div className="mx-auto w-full max-w-sm py-10">{children}</div>

        <p className="text-[11px] text-[var(--text-muted)]">
          © 2026 {siteConfig.author}. All rights reserved.
        </p>
      </div>

      {/* Right Editorial Bento Showcase */}
      <div className="hidden lg:flex flex-col justify-center border-s border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12">
        <div className="mx-auto max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            99.99% Multi-Region Uptime
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Engineered for high-velocity SaaS & AI teams.
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Unified telemetry, treasury operations, e-commerce fulfillment, and CRM deal pipelines inside one minimalist bento interface.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bento-surface p-4">
              <p className="text-[11px] text-[var(--text-muted)]">Gateway Latency</p>
              <p className="mt-1 font-mono-tabular text-xl font-semibold">384 ms</p>
            </div>
            <div className="bento-surface p-4">
              <p className="text-[11px] text-[var(--text-muted)]">Monthly ARR</p>
              <p className="mt-1 font-mono-tabular text-xl font-semibold text-emerald-500">$142.8k</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
