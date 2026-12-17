// Single source of truth for colors, easings, springs, fonts. Never inline these elsewhere.
import { Easing } from "remotion";

export type Palette = { bg: string; primary: string; accent: string; text: string; dim: string; light: boolean };

export const PALETTES: Record<string, Palette> = {
  "dark-tech": { bg: "#0A0A0F", primary: "#7C3AED", accent: "#22D3EE", text: "#F4F4F5", dim: "#A1A1AA", light: false },
  "warm-editorial": { bg: "#FAF7F2", primary: "#D97757", accent: "#1F1E1B", text: "#1F1E1B", dim: "#6B665E", light: true },
  "warm-premium": { bg: "#1A120B", primary: "#E8A33D", accent: "#F4E9DA", text: "#F4E9DA", dim: "#A89A88", light: false },
  "clean-light": { bg: "#F7F5F2", primary: "#2563EB", accent: "#F97316", text: "#1A1A1A", dim: "#6B6B6B", light: true },
};

export const resolvePalette = (name: string, pal?: string[]): Palette => {
  if (pal && pal.length === 4) {
    const [bg, primary, accent, text] = pal;
    const l = (h: string) => { const n = parseInt(h.slice(1), 16); return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
    const light = l(bg) > 0.5;
    return { bg, primary, accent, text, dim: text + "99", light };
  }
  return PALETTES[name] ?? PALETTES["dark-tech"];
};

export const makeTheme = (p: Palette) =>
  ({
    colors: { ...p, glow: p.primary + "66", surface: p.text + "12", line: p.text + "1F" },
    fonts: { display: "Space Grotesk, Inter, 'Noto Sans Bengali', 'Nirmala UI', Vrinda, 'Shonar Bangla', system-ui, sans-serif", body: "Inter, 'Noto Sans Bengali', 'Nirmala UI', Vrinda, 'Shonar Bangla', system-ui, sans-serif" },
    ease: {
      out: Easing.bezier(0.16, 1, 0.3, 1), // entrances
      inOut: Easing.bezier(0.83, 0, 0.17, 1), // moves, Ken Burns
      in: Easing.bezier(0.7, 0, 0.84, 0), // exits only
    },
    spring: {
      snappy: { damping: 14, stiffness: 160, mass: 0.6 },
      smooth: { damping: 20, stiffness: 90, mass: 1 },
      bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
      count: { damping: 30, stiffness: 60, mass: 1 },
    },
  }) as const;

export type Theme = ReturnType<typeof makeTheme>;
