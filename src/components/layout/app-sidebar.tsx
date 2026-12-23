"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  ChevronsLeft,
  ChevronsRight,
  Kanban,
  Layers,
  LogIn,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserPlus,
  Wallet,
} from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { translate } from "@/i18n/dictionaries";
import { useThemeCustomizer } from "@/components/providers/theme-provider";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Wallet,
  ShoppingBag,
  Kanban,
  Layers,
  Settings,
  LogIn,
  UserPlus,
  ShieldCheck,
  AlertTriangle,
};

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate?: () => void;
}

export function AppSidebar({
  collapsed,
  onToggleCollapse,
  onNavigate,
}: AppSidebarProps) {
  const pathname = usePathname();
  const { locale } = useThemeCustomizer();

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-e border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-all duration-200",
        collapsed ? "w-[68px]" : "w-[248px]"
      )}
    >
      {/* Brand Header */}
      <div
        className={cn(
          "flex h-14 items-center border-b border-[var(--border-hairline)]",
          collapsed ? "justify-center px-2" : "justify-between px-3.5"
        )}
      >
        {!collapsed && (
          <Link
            href="/"
            onClick={onNavigate}
            className="flex items-center gap-2.5 overflow-hidden"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary)] text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                  {siteConfig.name}
                </span>
                <Badge variant="accent" className="px-1.5 py-0 text-[10px]">
                  v{siteConfig.version}
                </Badge>
              </div>
              <p className="truncate text-[10px] text-[var(--text-muted)]">
                {siteConfig.workspace.name}
              </p>
            </div>
          </Link>
        )}

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "hidden shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] lg:inline-flex cursor-pointer",
            collapsed ? "h-8 w-8" : "h-7 w-7"
          )}
        >
          {collapsed ? (
            <ChevronsRight className="h-4 w-4 rtl:rotate-180" />
          ) : (
            <ChevronsLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-2.5 py-4">
        {navigationConfig.map((group) => (
          <div key={group.groupKey}>
            {!collapsed && (
              <div className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {translate(locale, group.groupKey, group.fallbackGroup)}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = ICON_MAP[item.icon] ?? Sparkles;
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    title={
                      collapsed
                        ? translate(locale, item.titleKey, item.fallbackTitle)
                        : undefined
                    }
                    className={cn(
                      "group flex items-center rounded-lg py-2 text-xs font-medium transition-all",
                      collapsed ? "justify-center px-0" : "justify-between px-2.5",
                      active
                        ? "bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] shadow-2xs border border-[var(--border-hairline)]"
                        : "text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-surface-elevated)]/60 hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={cn(
                          "h-4 w-4 shrink-0 transition-colors",
                          active
                            ? "text-[var(--accent-primary)]"
                            : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                        )}
                      />
                      {!collapsed && (
                        <span className="truncate">
                          {translate(locale, item.titleKey, item.fallbackTitle)}
                        </span>
                      )}
                    </span>

                    {!collapsed && item.badge && (
                      <Badge
                        variant={item.badge === "Live" ? "success" : "default"}
                        className="px-1.5 py-0 text-[10px]"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Footer */}
      <div className="border-t border-[var(--border-hairline)] p-3">
        <Link
          href="/settings"
          onClick={onNavigate}
          className={cn(
            "flex items-center rounded-lg p-1.5 transition-colors hover:bg-[var(--bg-surface-elevated)]",
            collapsed ? "justify-center" : "gap-2.5"
          )}
        >
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarFallback>{siteConfig.user.initials}</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-[var(--text-primary)]">
                {siteConfig.user.name}
              </p>
              <p className="truncate text-[11px] text-[var(--text-muted)]">
                {siteConfig.user.role}
              </p>
            </div>
          )}
        </Link>
      </div>
    </aside>
  );
}
