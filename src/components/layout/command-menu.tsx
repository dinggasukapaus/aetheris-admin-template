"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Globe,
  Languages,
  Moon,
  Palette,
  Search,
  Sun,
} from "lucide-react";
import { navigationConfig } from "@/config/navigation";
import { useThemeCustomizer } from "@/components/providers/theme-provider";
import { translate } from "@/i18n/dictionaries";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenCustomizer: () => void;
}

export function CommandMenu({
  open,
  onOpenChange,
  onOpenCustomizer,
}: CommandMenuProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { dir, setDir, locale, setLocale } = useThemeCustomizer();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  if (!open) return null;

  const runAction = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[14vh] backdrop-blur-xs"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="flex flex-col">
          <div className="flex items-center border-b border-[var(--border-hairline)] px-3.5">
            <Search className="me-2.5 h-4 w-4 text-[var(--text-muted)]" />
            <Command.Input
              autoFocus
              placeholder="Type a command or search pages..."
              className="flex h-11 w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 text-xs">
            <Command.Empty className="py-8 text-center text-[var(--text-muted)]">
              No results found.
            </Command.Empty>

            {navigationConfig.map((group) => (
              <Command.Group
                key={group.groupKey}
                heading={translate(locale, group.groupKey, group.fallbackGroup)}
                className="px-1 py-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
              >
                {group.items.map((item) => (
                  <Command.Item
                    key={item.href}
                    value={`${item.fallbackTitle} ${item.href}`}
                    onSelect={() => runAction(() => router.push(item.href))}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-[var(--text-secondary)] aria-selected:bg-[var(--bg-surface-elevated)] aria-selected:text-[var(--text-primary)]"
                  >
                    <span className="flex items-center gap-2">
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      <span>
                        {translate(locale, item.titleKey, item.fallbackTitle)}
                      </span>
                    </span>
                    {item.shortcut && (
                      <kbd className="rounded border border-[var(--border-hairline)] px-1.5 py-0.5 font-mono-tabular text-[10px] text-[var(--text-muted)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}

            <Command.Group
              heading="Quick Actions"
              className="px-1 py-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--text-muted)]"
            >
              <Command.Item
                onSelect={() =>
                  runAction(() =>
                    setTheme(resolvedTheme === "dark" ? "light" : "dark")
                  )
                }
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] aria-selected:bg-[var(--bg-surface-elevated)] aria-selected:text-[var(--text-primary)]"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
                <span>
                  Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Mode
                </span>
              </Command.Item>

              <Command.Item
                onSelect={() =>
                  runAction(() => setDir(dir === "ltr" ? "rtl" : "ltr"))
                }
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] aria-selected:bg-[var(--bg-surface-elevated)] aria-selected:text-[var(--text-primary)]"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>
                  Toggle Layout Direction (Current: {dir.toUpperCase()})
                </span>
              </Command.Item>

              <Command.Item
                onSelect={() =>
                  runAction(() => setLocale(locale === "en" ? "id" : "en"))
                }
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] aria-selected:bg-[var(--bg-surface-elevated)] aria-selected:text-[var(--text-primary)]"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>
                  Switch Language (Current: {locale.toUpperCase()})
                </span>
              </Command.Item>

              <Command.Item
                onSelect={() => runAction(onOpenCustomizer)}
                className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[var(--text-secondary)] aria-selected:bg-[var(--bg-surface-elevated)] aria-selected:text-[var(--text-primary)]"
              >
                <Palette className="h-3.5 w-3.5" />
                <span>Open Theme Customizer</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
