export type AccentPreset = "indigo" | "emerald" | "violet" | "amber" | "zinc";
export type RadiusPreset = "none" | "sm" | "md" | "lg";
export type DensityPreset = "compact" | "default" | "comfortable";
export type LocaleCode = "en" | "id";

export interface ThemePresetOption {
  id: AccentPreset;
  label: string;
  primary: string;
  ring: string;
  swatch: string;
}

export const ACCENT_PRESETS: ThemePresetOption[] = [
  {
    id: "indigo",
    label: "Electric Indigo",
    primary: "#6366f1",
    ring: "rgba(99, 102, 241, 0.35)",
    swatch: "#6366f1",
  },
  {
    id: "emerald",
    label: "Neon Mint",
    primary: "#10b981",
    ring: "rgba(16, 185, 129, 0.35)",
    swatch: "#10b981",
  },
  {
    id: "violet",
    label: "Hyper Violet",
    primary: "#8b5cf6",
    ring: "rgba(139, 92, 246, 0.35)",
    swatch: "#8b5cf6",
  },
  {
    id: "amber",
    label: "Safety Amber",
    primary: "#f59e0b",
    ring: "rgba(245, 158, 11, 0.35)",
    swatch: "#f59e0b",
  },
  {
    id: "zinc",
    label: "Monochrome",
    primary: "#a1a1aa",
    ring: "rgba(161, 161, 170, 0.35)",
    swatch: "#71717a",
  },
];

export const RADIUS_MAP: Record<RadiusPreset, string> = {
  none: "0px",
  sm: "6px",
  md: "12px",
  lg: "18px",
};
