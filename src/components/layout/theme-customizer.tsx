"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { RotateCcw } from "lucide-react";
import {
  ACCENT_PRESETS,
  type DensityPreset,
  type LocaleCode,
  type RadiusPreset,
} from "@/config/theme-presets";
import { useThemeCustomizer } from "@/components/providers/theme-provider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface ThemeCustomizerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ThemeCustomizer({ open, onOpenChange }: ThemeCustomizerProps) {
  const { theme, setTheme } = useTheme();
  const {
    accent,
    setAccent,
    radius,
    setRadius,
    density,
    setDensity,
    dir,
    setDir,
    locale,
    setLocale,
    resetAll,
  } = useThemeCustomizer();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-80 sm:w-96 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Theme Customizer</SheetTitle>
          <SheetDescription>
            Live-preview tokens, density, RTL, and localization across all workspaces.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6 text-xs">
          {/* Mode */}
          <div className="space-y-2">
            <label className="font-medium text-[var(--text-primary)]">
              Appearance Mode
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["dark", "light", "system"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTheme(m)}
                  className={cn(
                    "rounded-lg border px-3 py-2 font-medium capitalize transition-colors cursor-pointer",
                    theme === m
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-hairline-hover)]"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Accent Color */}
          <div className="space-y-2">
            <label className="font-medium text-[var(--text-primary)]">
              Accent Token
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setAccent(preset.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-start transition-colors cursor-pointer",
                    accent === preset.id
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-hairline-hover)]"
                  )}
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full"
                    style={{ backgroundColor: preset.swatch }}
                  />
                  <span className="truncate">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Radius */}
          <div className="space-y-2">
            <label className="font-medium text-[var(--text-primary)]">
              Bento Radius
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(["none", "sm", "md", "lg"] as RadiusPreset[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadius(r)}
                  className={cn(
                    "rounded-lg border px-2 py-1.5 font-mono-tabular uppercase transition-colors cursor-pointer",
                    radius === r
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-hairline-hover)]"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Density */}
          <div className="space-y-2">
            <label className="font-medium text-[var(--text-primary)]">
              Grid Density
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["compact", "default", "comfortable"] as DensityPreset[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDensity(d)}
                  className={cn(
                    "rounded-lg border px-2 py-1.5 capitalize transition-colors cursor-pointer",
                    density === d
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)]"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-hairline-hover)]"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Direction & Locale */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label className="font-medium text-[var(--text-primary)]">
                Direction (RTL)
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {(["ltr", "rtl"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDir(d)}
                    className={cn(
                      "rounded-lg border px-2 py-1.5 font-mono-tabular uppercase transition-colors cursor-pointer",
                      dir === d
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)]"
                        : "border-[var(--border-hairline)] text-[var(--text-secondary)]"
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-medium text-[var(--text-primary)]">
                Language
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {(["en", "id"] as LocaleCode[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLocale(l)}
                    className={cn(
                      "rounded-lg border px-2 py-1.5 font-mono-tabular uppercase transition-colors cursor-pointer",
                      locale === l
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 text-[var(--text-primary)]"
                        : "border-[var(--border-hairline)] text-[var(--text-secondary)]"
                    )}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              resetAll();
              setTheme("dark");
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
