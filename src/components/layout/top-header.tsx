"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  Bell,
  Menu,
  Moon,
  Palette,
  Search,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useThemeCustomizer } from "@/components/providers/theme-provider";
import { translate } from "@/i18n/dictionaries";

interface TopHeaderProps {
  onOpenMobileNav: () => void;
  onOpenCommandMenu: () => void;
  onOpenCustomizer: () => void;
}

export function TopHeader({
  onOpenMobileNav,
  onOpenCommandMenu,
  onOpenCustomizer,
}: TopHeaderProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const { locale } = useThemeCustomizer();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/85 px-4 backdrop-blur-md lg:px-6">
      <div className="flex items-center gap-2.5">
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          onClick={onOpenMobileNav}
          aria-label="Open menu"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <button
          type="button"
          onClick={onOpenCommandMenu}
          className="flex h-9 w-48 items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-hairline-hover)] hover:text-[var(--text-primary)] sm:w-72 cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {translate(locale, "header.searchPlaceholder", "Search commands...")}
            </span>
          </span>
          <kbd className="hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] px-1.5 py-0.5 font-mono-tabular text-[10px] text-[var(--text-secondary)] sm:inline-block">
            ⌘K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onOpenCustomizer}
          className="hidden sm:inline-flex"
        >
          <Palette className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>{translate(locale, "header.customize", "Customize")}</span>
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onOpenCustomizer}
          className="sm:hidden"
          aria-label="Customize theme"
        >
          <Palette className="h-4 w-4 text-[var(--accent-primary)]" />
        </Button>

        {mounted && (
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle color theme"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Notifications" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute end-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <div className="px-2.5 py-2">
              <p className="text-xs font-semibold text-[var(--text-primary)]">
                Notifications
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                3 unread system events
              </p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex-col items-start gap-0.5 py-2">
              <span className="font-medium text-[var(--text-primary)]">
                Claude 3.5 Sonnet latency spike
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                2m ago · us-east-1 gateway
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex-col items-start gap-0.5 py-2">
              <span className="font-medium text-[var(--text-primary)]">
                Stripe payout settled ($24,850)
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                42m ago · Fintech RevOps
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex-col items-start gap-0.5 py-2">
              <span className="font-medium text-[var(--text-primary)]">
                Enterprise deal moved to Negotiation
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                3h ago · Acme Corp ($48k ARR)
              </span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
