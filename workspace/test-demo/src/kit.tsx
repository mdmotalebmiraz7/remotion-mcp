// Reusable motion components (the "skill" lives here as code, not as prompt tokens).
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import type { Theme } from "./theme";

loadFont({ family: "Space Grotesk", url: staticFile("fonts/SpaceGrotesk-700.woff2"), weight: "700" }).catch(() => {});
loadFont({ family: "Inter", url: staticFile("fonts/Inter-500.woff2"), weight: "500" }).catch(() => {});

const ThemeCtx = createContext<Theme | null>(null);
export const ThemeProvider = ThemeCtx.Provider;
export const useTheme = (): Theme => {
  const t = useContext(ThemeCtx);
  if (!t) throw new Error("ThemeProvider missing");
  return t;
};
const SceneCtx = createContext({ dur: 90 });
export const useScene = () => useContext(SceneCtx);
/** 1.0 at 1080px short side; all sizes multiply by this */
export const useUnit = () => {
  const { width, height } = useVideoConfig();
  return Math.min(width, height) / 1080;
};

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SceneShell: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const o = interpolate(frame, [dur - 10, dur - 2], [1, 0], { easing: t.ease.in, ...CLAMP });
  const y = interpolate(frame, [dur - 10, dur - 2], [0, -42], { easing: t.ease.in, ...CLAMP });
  return (
    <SceneCtx.Provider value={{ dur }}>
      <AbsoluteFill style={{ opacity: o, transform: `translateY(${y}px)` }}>{children}</AbsoluteFill>
    </SceneCtx.Provider>
  );
};

export const Entrance: React.FC<{ delay?: number; y?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  delay = 0, y = 40, style, children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = spring({ frame: frame - delay, fps, config: t.spring.smooth });
  return (
    <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [y, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`, ...style }}>
      {children}
    </div>
  );
};

export const Breathe: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => {
  const frame = useCurrentFrame();
  return <div style={{ transform: `scale(${1 + Math.sin(frame / 22) * 0.015}) translateY(${Math.sin(frame / 30) * 3}px)`, ...style }}>{children}</div>;
};

/** "make *this* pop" -> [{w,hl}] */
export const tokens = (text: string) => {
  const out: { w: string; hl: boolean }[] = [];
  let hl = false;
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    let w = raw;
    if (w.startsWith("*")) { hl = true; w = w.slice(1); }
    const close = w.endsWith("*");
    if (close) w = w.slice(0, -1);
    out.push({ w, hl });
    if (close) hl = false;
  }
  return out;
};

export const fit = (text: string, base: number) => {
  const n = text.replace(/\*/g, "").length;
  return Math.round(base * (n > 60 ? 0.62 : n > 40 ? 0.74 : n > 24 ? 0.88 : 1));
};

export const WordReveal: React.FC<{ text: string; size: number; delay?: number; per?: number; align?: "center" | "left" }> = ({
  text, size, delay = 0, per = 3, align = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", columnGap: Math.round(size * 0.26), rowGap: Math.round(size * 0.1),
      justifyContent: align === "center" ? "center" : "flex-start", textAlign: align,
      fontFamily: t.fonts.display, fontWeight: 700, fontSize: size, letterSpacing: "-0.03em", lineHeight: 1.05, color: t.colors.text,
    }}>
      {tokens(text).map((k, i) => {
        const start = delay + i * per;
        const p = spring({ frame: frame - start, fps, config: t.spring.snappy });
        const u = interpolate(frame - start - 5, [0, 14], [0, 1], { easing: t.ease.out, ...CLAMP });
        return (
          <span key={i} style={{
            position: "relative", display: "inline-block", opacity: p,
            transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`,
            color: k.hl ? t.colors.primary : t.colors.text,
            textShadow: k.hl ? `0 0 ${Math.round(size * 0.4)}px ${t.colors.glow}` : undefined,
          }}>
            {k.w}
            {k.hl ? (
              <span style={{ position: "absolute", left: 0, bottom: -Math.round(size * 0.04), height: Math.max(4, Math.round(size * 0.05)),
                width: `${u * 100}%`, borderRadius: size, background: t.colors.primary }} />
            ) : null}
          </span>
        );
      })}
    </div>
  );
};

export const BgMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const d1 = Math.sin(frame / 55) * 50;
  const d2 = Math.cos(frame / 70) * 40;
  return (
    <AbsoluteFill style={{ background: t.colors.bg }}>
      <div style={{ position: "absolute", width: 1200, height: 1200, borderRadius: "50%", top: -450, left: -300 + d1, filter: "blur(50px)",
        background: `radial-gradient(circle, ${t.colors.primary}33, transparent 62%)` }} />
      <div style={{ position: "absolute", width: 900, height: 900, borderRadius: "50%", bottom: -400, right: -250 - d2, filter: "blur(70px)",
        background: `radial-gradient(circle, ${t.colors.accent}22, transparent 65%)` }} />
    </AbsoluteFill>
  );
};

export const Grade: React.FC = () => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ backgroundColor: t.colors.primary, mixBlendMode: "soft-light", opacity: t.colors.light ? 0.12 : 0.2 }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.10), transparent 28%, transparent 72%, rgba(0,0,0,0.2))" }} />
    </AbsoluteFill>
  );
};

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useTheme();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", backgroundImage: noise, backgroundSize: "220px",
      backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`, opacity: 0.05,
      mixBlendMode: t.colors.light ? "multiply" : "overlay" }} />
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse at center, transparent 56%, rgba(0,0,0,0.22) 100%)" }} />
);

export const KenBurns: React.FC<{ src: string; flip?: boolean }> = ({ src, flip }) => {
  const frame = useCurrentFrame();
  const { dur } = useScene();
  const t = useTheme();
  const k = interpolate(frame, [0, dur], flip ? [1.1, 1] : [1, 1.1], { easing: t.ease.inOut, ...CLAMP });
  const pan = interpolate(frame, [0, dur], flip ? [25, 0] : [0, -25], { easing: t.ease.inOut, ...CLAMP });
  return <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k}) translateX(${pan}px)` }} />;
};

export const Counter: React.FC<{ to: number; decimals: number; prefix: string; suffix: string; delay?: number }> = ({
  to, decimals, prefix, suffix, delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const p = spring({ frame: frame - delay, fps, config: t.spring.count });
  const v = (to * Math.min(p, 1)).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{prefix}{v}{suffix}</span>;
};

export const Spark: React.FC<{ size: number; delay?: number }> = ({ size, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const rays = 12;
  const sc = spring({ frame: frame - delay, fps, config: t.spring.bouncy });
  const rot = interpolate(spring({ frame: frame - delay, fps, config: t.spring.smooth }), [0, 1], [-120, 0]);
  return (
    <div style={{ position: "relative", width: size, height: size, transform: `scale(${sc}) rotate(${rot}deg)`,
      filter: `drop-shadow(0 0 ${Math.round(size * 0.25)}px ${t.colors.glow})` }}>
      {Array.from({ length: rays }).map((_, i) => {
        const p = spring({ frame: frame - delay - i * 1.2, fps, config: t.spring.snappy });
        return (
          <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: size * 0.085, height: size * 0.46 * p,
            background: t.colors.primary, borderRadius: size, transformOrigin: "50% 0%",
            transform: `translateX(-50%) rotate(${(360 / rays) * i}deg) translateY(${size * 0.07}px)` }} />
        );
      })}
    </div>
  );
};
