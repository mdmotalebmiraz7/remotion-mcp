import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useVideoConfig } from "remotion";
import { Breathe, Counter, Entrance, KenBurns, Spark, WordReveal, fit, useTheme, useUnit } from "./kit";
import * as customMap from "./custom";
import type { Scene } from "./types";

const Center: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useVideoConfig();
  const tall = height > width;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column",
      padding: `${Math.round(height * (tall ? 0.12 : 0.08))}px ${Math.round(width * 0.08)}px` }}>
      {children}
    </AbsoluteFill>
  );
};

const Card: React.FC<{ w: string; h: string; children: React.ReactNode }> = ({ w, h, children }) => {
  const u = useUnit();
  return (
    <div style={{ width: w, height: h, borderRadius: 32 * u, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)",
      boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6)", position: "relative" }}>
      {children}
    </div>
  );
};

export const SceneView: React.FC<{ sc: Scene; idx: number }> = ({ sc, idx }) => {
  const t = useTheme();
  const u = useUnit();
  const { width, height } = useVideoConfig();
  const tall = height > width;
  const body = { fontFamily: t.fonts.body, fontWeight: 500 } as const;

  switch (sc.type) {
    case "hook":
      return <Center><Breathe><WordReveal text={sc.text} size={fit(sc.text, 130 * u)} /></Breathe></Center>;

    case "title":
      return (
        <Center>
          <WordReveal text={sc.text} size={fit(sc.text, 110 * u)} />
          {sc.sub ? (
            <Entrance delay={16} style={{ ...body, marginTop: 36 * u, fontSize: 44 * u, color: t.colors.dim, textAlign: "center" }}>{sc.sub}</Entrance>
          ) : null}
        </Center>
      );

    case "list":
      return (
        <Center>
          {sc.head ? <WordReveal text={sc.head} size={fit(sc.head, 72 * u)} per={2} /> : null}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 * u, width: "100%", marginTop: sc.head ? 48 * u : 0 }}>
            {sc.items.map((it, i) => (
              <Entrance key={i} delay={8 + i * 5} y={30}>
                <div style={{ display: "flex", alignItems: "center", gap: 24 * u, padding: `${26 * u}px ${32 * u}px`, borderRadius: 28 * u,
                  background: t.colors.surface, border: `1px solid ${t.colors.line}` }}>
                  <div style={{ flex: "none", width: 64 * u, height: 64 * u, borderRadius: "50%", background: t.colors.accent + "33", color: t.colors.accent,
                    display: "flex", alignItems: "center", justifyContent: "center", fontFamily: t.fonts.display, fontWeight: 700, fontSize: 32 * u }}>{i + 1}</div>
                  <div style={{ ...body, fontSize: fit(it, 52 * u), color: t.colors.text, lineHeight: 1.15 }}>{it}</div>
                </div>
              </Entrance>
            ))}
          </div>
        </Center>
      );

    case "stat":
      return (
        <Center>
          <Breathe>
            <div style={{ fontFamily: t.fonts.display, fontWeight: 700, fontSize: 260 * u, letterSpacing: "-0.04em", lineHeight: 1,
              color: t.colors.primary, textShadow: `0 0 ${100 * u}px ${t.colors.glow}` }}>
              <Counter to={sc.value} decimals={sc.decimals} prefix={sc.prefix} suffix={sc.suffix} />
            </div>
          </Breathe>
          <Entrance delay={18} style={{ ...body, marginTop: 28 * u, fontSize: 58 * u, color: t.colors.text, textAlign: "center" }}>{sc.label}</Entrance>
        </Center>
      );

    case "image":
      return (
        <Center>
          <Entrance>
            <Card w={`${Math.round(width * 0.84)}px`} h={`${Math.round(height * (tall ? 0.52 : 0.66))}px`}>
              <KenBurns src={sc.src} flip={idx % 2 === 1} />
            </Card>
          </Entrance>
          {sc.caption ? <Entrance delay={14} style={{ ...body, marginTop: 40 * u, fontSize: 46 * u, color: t.colors.text, textAlign: "center" }}>{sc.caption}</Entrance> : null}
        </Center>
      );

    case "video":
      return (
        <Center>
          <Entrance>
            <Card w={`${Math.round(width * 0.84)}px`} h={`${Math.round(height * (tall ? 0.62 : 0.78))}px`}>
              <OffthreadVideo src={staticFile(sc.src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </Card>
          </Entrance>
        </Center>
      );

    case "logo":
      return (
        <Center>
          <Spark size={300 * u} />
          <div style={{ marginTop: 56 * u }}><WordReveal text={sc.text} size={fit(sc.text, 120 * u)} delay={14} /></div>
          {sc.tagline ? <Entrance delay={30} style={{ ...body, marginTop: 28 * u, fontSize: 42 * u, color: t.colors.dim, textAlign: "center" }}>{sc.tagline}</Entrance> : null}
        </Center>
      );

    case "cta":
      return (
        <Center>
          <Breathe><WordReveal text={sc.text} size={fit(sc.text, 120 * u)} /></Breathe>
          {sc.sub ? (
            <Entrance delay={22} style={{ marginTop: 56 * u }}>
              <div style={{ ...body, padding: `${24 * u}px ${52 * u}px`, borderRadius: 999, background: t.colors.primary, color: t.colors.bg,
                fontSize: 44 * u, boxShadow: `0 0 ${60 * u}px ${t.colors.glow}` }}>{sc.sub}</div>
            </Entrance>
          ) : null}
        </Center>
      );

    case "custom": {
      const C = (customMap as unknown as Record<string, React.FC>)[sc.name];
      return C ? <C /> : <Center><WordReveal text={`Missing custom: ${sc.name}`} size={60 * u} /></Center>;
    }
  }
};
