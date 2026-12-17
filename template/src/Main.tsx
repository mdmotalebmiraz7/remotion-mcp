import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { makeTheme, resolvePalette } from "./theme";
import { BgMesh, Grade, Grain, Vignette, SceneShell, ThemeProvider } from "./kit";
import { SceneView } from "./scenes";
import { Captions } from "./captions";
import type { Spec } from "./types";

export const dims = (f: Spec["format"]) =>
  f === "wide" ? { w: 1920, h: 1080 } : f === "square" ? { w: 1080, h: 1080 } : { w: 1080, h: 1920 };

export const plan = (s: Spec) => {
  let t = 0;
  const items = s.scenes.map((sc) => {
    const dur = Math.max(30, Math.round(sc.sec * s.fps));
    const o = { sc, start: t, dur };
    t += dur;
    return o;
  });
  return { items, total: Math.max(30, t) };
};

const sfxFor = (type: string) => (type === "logo" || type === "cta" ? "sfx/thump.wav" : "sfx/whoosh.wav");

export const Main: React.FC<Spec> = (spec) => {
  const theme = useMemo(() => makeTheme(resolvePalette(spec.palette, spec.pal)), [spec.palette, spec.pal]);
  const { items } = plan(spec);
  const voiced = spec.scenes.some((s) => s.vo);
  return (
    <ThemeProvider value={theme}>
      <AbsoluteFill>
        <BgMesh />
        {items.map(({ sc, start, dur }, i) => (
          <Sequence key={i} from={start} durationInFrames={dur}>
            <SceneShell dur={dur}>
              <SceneView sc={sc} idx={i} />
            </SceneShell>
          </Sequence>
        ))}
        <Grade />
        <Grain />
        <Vignette />
        {spec.sfx &&
          items.map(({ sc, start }, i) => (
            <Sequence key={"a" + i} from={Math.max(0, start - 3)} durationInFrames={40}>
              <Audio src={staticFile(sfxFor(sc.type))} volume={voiced ? 0.25 : 0.5} />
            </Sequence>
          ))}
        {items.map(({ sc, start, dur }, i) => {
          if (!sc.vo) return null;
          const at = Math.round((sc.voAt ?? 0.3) * spec.fps);
          return (
            <Sequence key={"v" + i} from={start + at} durationInFrames={Math.max(1, dur - at)}>
              <Audio src={staticFile(sc.vo)} volume={1} />
            </Sequence>
          );
        })}
        {spec.captions &&
          items.map(({ sc, start, dur }, i) =>
            sc.cues && sc.cues.length ? (
              <Sequence key={"c" + i} from={start} durationInFrames={dur}>
                <Captions cues={sc.cues} />
              </Sequence>
            ) : null,
          )}
        {spec.music ? <Audio src={staticFile(spec.music)} volume={voiced ? 0.1 : 0.25} /> : null}
      </AbsoluteFill>
    </ThemeProvider>
  );
};
