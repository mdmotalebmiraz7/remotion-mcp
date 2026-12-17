// Burned-in subtitles (header flag `captions`). Cues come from the narration timing.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useTheme, useUnit } from "./kit";
import type { Cue } from "./types";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Captions: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = useTheme();
  const u = useUnit();
  const sec = frame / fps;
  const cue = cues.find((c) => sec >= c.a && sec < c.b);
  if (!cue) return null;
  const p = interpolate(frame, [cue.a * fps, cue.a * fps + 6], [0, 1], { easing: t.ease.out, ...CLAMP });
  const tall = height > width;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: height * (tall ? 0.24 : 0.09), paddingLeft: 60 * u, paddingRight: 60 * u }}>
      <div
        style={{
          opacity: p, transform: `translateY(${interpolate(p, [0, 1], [14 * u, 0])}px)`,
          background: t.colors.bg + "D9", color: t.colors.text, fontFamily: t.fonts.body, fontWeight: 500, fontSize: 46 * u, lineHeight: 1.35,
          padding: `${14 * u}px ${28 * u}px`, borderRadius: 18 * u, textAlign: "center", maxWidth: "90%",
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
