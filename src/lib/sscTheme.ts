import type React from "react";

export type ThemeMode = "light" | "dark" | "coffee";
export type UiVersion = "v2" | "v1";

export interface UserThemePrefs {
  mode: ThemeMode;
  darkness: number;
  accent: string;
  uiVersion?: UiVersion;
}

export const ACCENT_PRESETS: { id: string; label: string; hex: string; lightHex: string }[] = [
  { id: "amber", label: "Amber Gold", hex: "#f59e0b", lightHex: "#b45309" },
  { id: "indigo", label: "Royal Indigo", hex: "#818cf8", lightHex: "#4338ca" },
  { id: "emerald", label: "Emerald", hex: "#10b981", lightHex: "#047857" },
  { id: "sky", label: "Sky Blue", hex: "#38bdf8", lightHex: "#0369a1" },
  { id: "rose", label: "Rose", hex: "#fb7185", lightHex: "#be123c" },
  { id: "violet", label: "Violet", hex: "#a78bfa", lightHex: "#6d28d9" },
  { id: "teal", label: "Teal", hex: "#2dd4bf", lightHex: "#0f766e" },
  { id: "orange", label: "Sunset Orange", hex: "#fb923c", lightHex: "#c2410c" },
  { id: "crimson", label: "Crimson", hex: "#f87171", lightHex: "#b91c1c" },
  { id: "lime", label: "Lime", hex: "#a3e635", lightHex: "#4d7c0f" },
];

export const DEFAULT_THEME_PREFS: UserThemePrefs = {
  mode: "light",
  darkness: 25,
  accent: "amber",
  uiVersion: "v2",
};

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) || 245;
  const g = parseInt(clean.slice(2, 4), 16) || 158;
  const b = parseInt(clean.slice(4, 6), 16) || 11;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function resolveAccentHex(accent: string, mode: ThemeMode): string {
  if (/^#[0-9a-fA-F]{6}$/.test(accent)) return accent;
  const preset = ACCENT_PRESETS.find((p) => p.id === accent) || ACCENT_PRESETS[0];
  return mode === "light" ? preset.lightHex : preset.hex;
}

export function computeUserThemeStyles(prefs: UserThemePrefs): React.CSSProperties {
  const d = Math.max(0, Math.min(100, prefs.darkness)) / 100;
  const accentHex = resolveAccentHex(prefs.accent, prefs.mode);
  const accentSoft = hexToRgba(accentHex, prefs.mode === "light" ? 0.12 : 0.16);

  if (prefs.mode === "light") {
    const bgL = Math.round(99 - d * 24);
    const cardL = Math.round(100 - d * 18);
    const altL = Math.round(97 - d * 22);
    const borderL = Math.round(90 - d * 20);
    return {
      ["--g-bg" as string]: `hsl(220, 22%, ${bgL}%)`,
      ["--g-card" as string]: `hsl(0, 0%, ${cardL}%)`,
      ["--g-card-alt" as string]: `hsl(220, 20%, ${altL}%)`,
      ["--g-border" as string]: `hsl(220, 16%, ${borderL}%)`,
      ["--g-text" as string]: "#0f172a",
      ["--g-muted" as string]: "#475569",
      ["--g-accent" as string]: accentHex,
      ["--g-accent-soft" as string]: accentSoft,
    };
  }

  if (prefs.mode === "coffee") {
    const bgL = Math.round(26 - d * 22);
    const cardL = Math.round(31 - d * 24);
    const altL = Math.round(28 - d * 22);
    const borderL = Math.round(34 - d * 18);
    return {
      ["--g-bg" as string]: `hsl(24, 34%, ${Math.max(4, bgL)}%)`,
      ["--g-card" as string]: `hsl(24, 32%, ${Math.max(6, cardL)}%)`,
      ["--g-card-alt" as string]: `hsl(24, 32%, ${Math.max(5, altL)}%)`,
      ["--g-border" as string]: `hsl(24, 26%, ${Math.max(12, borderL)}%)`,
      ["--g-text" as string]: "#f3e7d9",
      ["--g-muted" as string]: "#c4af99",
      ["--g-accent" as string]: accentHex,
      ["--g-accent-soft" as string]: accentSoft,
    };
  }

  const bgL = Math.round(14 - d * 10);
  const cardL = Math.round(20 - d * 11);
  const altL = Math.round(16 - d * 10);
  const borderL = Math.round(33 - d * 12);
  return {
    ["--g-bg" as string]: `hsl(222, 47%, ${Math.max(4, bgL)}%)`,
    ["--g-card" as string]: `hsl(222, 40%, ${Math.max(7, cardL)}%)`,
    ["--g-card-alt" as string]: `hsl(222, 44%, ${Math.max(5, altL)}%)`,
    ["--g-border" as string]: `hsl(220, 32%, ${Math.max(16, borderL)}%)`,
    ["--g-text" as string]: "#f8fafc",
    ["--g-muted" as string]: "#cbd5e1",
    ["--g-accent" as string]: accentHex,
    ["--g-accent-soft" as string]: accentSoft,
  };
}
