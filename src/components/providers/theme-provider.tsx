"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { Toaster } from "sonner";
import {
  ACCENT_PRESETS,
  RADIUS_MAP,
  type AccentPreset,
  type DensityPreset,
  type LocaleCode,
  type RadiusPreset,
} from "@/config/theme-presets";

interface ThemeCustomizerContextValue {
  accent: AccentPreset;
  setAccent: (accent: AccentPreset) => void;
  radius: RadiusPreset;
  setRadius: (radius: RadiusPreset) => void;
  density: DensityPreset;
  setDensity: (density: DensityPreset) => void;
  dir: "ltr" | "rtl";
  setDir: (dir: "ltr" | "rtl") => void;
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  resetAll: () => void;
}

const ThemeCustomizerContext = React.createContext<ThemeCustomizerContextValue | null>(null);

export function useThemeCustomizer() {
  const ctx = React.useContext(ThemeCustomizerContext);
  if (!ctx) {
    throw new Error("useThemeCustomizer must be used within ThemeProvider");
  }
  return ctx;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccent] = React.useState<AccentPreset>("indigo");
  const [radius, setRadius] = React.useState<RadiusPreset>("md");
  const [density, setDensity] = React.useState<DensityPreset>("default");
  const [dir, setDir] = React.useState<"ltr" | "rtl">("ltr");
  const [locale, setLocale] = React.useState<LocaleCode>("en");

  React.useEffect(() => {
    const preset = ACCENT_PRESETS.find((p) => p.id === accent) ?? ACCENT_PRESETS[0];
    const root = document.documentElement;
    root.style.setProperty("--accent-primary", preset.primary);
    root.style.setProperty("--accent-ring", preset.ring);
    root.style.setProperty("--radius-bento", RADIUS_MAP[radius]);
    root.setAttribute("dir", dir);
    root.setAttribute("lang", locale);
    root.setAttribute("data-density", density);
  }, [accent, radius, density, dir, locale]);

  const resetAll = React.useCallback(() => {
    setAccent("indigo");
    setRadius("md");
    setDensity("default");
    setDir("ltr");
    setLocale("en");
  }, []);

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <ThemeCustomizerContext.Provider
        value={{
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
        }}
      >
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-hairline)",
            },
          }}
        />
      </ThemeCustomizerContext.Provider>
    </NextThemesProvider>
  );
}
