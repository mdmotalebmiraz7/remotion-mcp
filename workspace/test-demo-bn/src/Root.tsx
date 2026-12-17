import React from "react";
import { Composition } from "remotion";
import { Main, dims, plan } from "./Main";
import type { Spec } from "./types";

const demo: Spec = {
  format: "reel", palette: "dark-tech", fps: 30, sfx: false,
  scenes: [{ type: "hook", text: "Hello *world*", sec: 3 }],
};

export const Root: React.FC = () => (
  <Composition
    id="Main"
    component={Main}
    durationInFrames={90}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={demo}
    calculateMetadata={({ props }) => {
      const d = dims(props.format);
      return { durationInFrames: plan(props).total, fps: props.fps, width: d.w, height: d.h };
    }}
  />
);
