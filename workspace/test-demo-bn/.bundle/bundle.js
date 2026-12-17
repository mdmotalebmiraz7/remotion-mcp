/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 7059
(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {


// NAMESPACE OBJECT: ./workspace/test-demo-bn/src/custom/index.ts
var custom_namespaceObject = {};
__webpack_require__.r(custom_namespaceObject);

// EXTERNAL MODULE: ./node_modules/remotion/dist/esm/index.mjs
var esm = __webpack_require__(3947);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(6540);
;// ./workspace/test-demo-bn/src/theme.ts


const PALETTES = {
  "dark-tech": { bg: "#0A0A0F", primary: "#7C3AED", accent: "#22D3EE", text: "#F4F4F5", dim: "#A1A1AA", light: false },
  "warm-editorial": { bg: "#FAF7F2", primary: "#D97757", accent: "#1F1E1B", text: "#1F1E1B", dim: "#6B665E", light: true },
  "warm-premium": { bg: "#1A120B", primary: "#E8A33D", accent: "#F4E9DA", text: "#F4E9DA", dim: "#A89A88", light: false },
  "clean-light": { bg: "#F7F5F2", primary: "#2563EB", accent: "#F97316", text: "#1A1A1A", dim: "#6B6B6B", light: true }
};
const resolvePalette = (name, pal) => {
  if (pal && pal.length === 4) {
    const [bg, primary, accent, text] = pal;
    const l = (h) => {
      const n = parseInt(h.slice(1), 16);
      return (0.2126 * (n >> 16) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255;
    };
    const light = l(bg) > 0.5;
    return { bg, primary, accent, text, dim: text + "99", light };
  }
  return PALETTES[name] ?? PALETTES["dark-tech"];
};
const makeTheme = (p) => ({
  colors: { ...p, glow: p.primary + "66", surface: p.text + "12", line: p.text + "1F" },
  fonts: { display: "Space Grotesk, Inter, system-ui, sans-serif", body: "Inter, system-ui, sans-serif" },
  ease: {
    out: esm.Easing.bezier(0.16, 1, 0.3, 1),
    // entrances
    inOut: esm.Easing.bezier(0.83, 0, 0.17, 1),
    // moves, Ken Burns
    in: esm.Easing.bezier(0.7, 0, 0.84, 0)
    // exits only
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
    count: { damping: 30, stiffness: 60, mass: 1 }
  }
});

// EXTERNAL MODULE: ./node_modules/remotion/dist/esm/no-react.mjs
var no_react = __webpack_require__(9382);
;// ./node_modules/@remotion/fonts/dist/esm/index.mjs
// src/get-font-format.ts
var formatsByExtension = new Map([
  ["woff2", "woff2"],
  ["woff", "woff"],
  ["otf", "opentype"],
  ["ttf", "truetype"]
]);
var getFontFormat = (url) => {
  if (typeof url !== "string") {
    throw new TypeError(`Expected a URL string but received ${url === undefined ? "undefined" : typeof url}. Make sure to pass a "url" field in the options object of loadFont().`);
  }
  const lastPathSegment = url.split(/[?#]/)[0].split("/").pop() ?? "";
  const pathExt = lastPathSegment.includes(".") ? lastPathSegment.split(".").pop()?.toLowerCase() : undefined;
  const format = formatsByExtension.get(pathExt) ?? formatsByExtension.get(url.split(".").pop()?.toLowerCase());
  if (!format) {
    throw new Error(`Could not automatically derive font format from the URL "${url.length > 200 ? `${url.slice(0, 200)}...` : url}". Pass the "format" parameter explicitly ("woff2", "woff", "opentype" or "truetype").`);
  }
  return format;
};
// src/load-font.ts


var loadFont = async (options) => {
  if (typeof options !== "object" || options === null) {
    throw new TypeError(`loadFont() requires an object as its argument, but received ${typeof options === "string" ? `"${options}"` : typeof options}. If you want to load a Google Font, use the @remotion/google-fonts package instead. See: https://www.remotion.dev/docs/google-fonts/load-font`);
  }
  const {
    family,
    url,
    ascentOverride,
    descentOverride,
    display,
    featureSettings,
    lineGapOverride,
    stretch,
    style,
    unicodeRange,
    weight,
    format,
    variant
  } = options;
  if (typeof url !== "string") {
    throw new TypeError(`loadFont() requires a "url" field in the options object, but received ${url === undefined ? "undefined" : JSON.stringify(url)}. If you want to load a Google Font, use the @remotion/google-fonts package instead. See: https://www.remotion.dev/docs/google-fonts/load-font`);
  }
  const waitForFont = (0,esm.delayRender)(`Loading font ${family} (url: ${url}, format: ${format}, weight: ${weight}, style: ${style}, variant: ${variant}, ascentOverride: ${ascentOverride}, descentOverride: ${descentOverride}, display: ${display}, featureSettings: ${featureSettings}, lineGapOverride: ${lineGapOverride}, stretch: ${stretch}, unicodeRange: ${unicodeRange})`);
  const fontLoad = no_react/* NoReactInternals */.JC.startFontLoad();
  try {
    const fontFormat = format ?? getFontFormat(url);
    const fontData = await no_react/* NoReactInternals */.JC.fetchFontData(url);
    const font = new FontFace(family, fontData, {
      ascentOverride,
      descentOverride,
      display,
      featureSettings,
      lineGapOverride,
      stretch,
      style,
      unicodeRange,
      weight,
      variant
    });
    await font.load();
    document.fonts.add(font);
    no_react/* NoReactInternals */.JC.registerFontFace({
      ascentOverride: ascentOverride ?? null,
      descentOverride: descentOverride ?? null,
      display: display ?? null,
      featureSettings: featureSettings ?? null,
      fontFamily: family,
      fontData,
      fontUrl: url,
      format: fontFormat,
      lineGapOverride: lineGapOverride ?? null,
      style: style ?? null,
      weight: weight ?? null,
      stretch: stretch ?? null,
      unicodeRange: unicodeRange ?? null,
      variant: variant ?? null
    });
    fontLoad.finish();
    (0,esm.continueRender)(waitForFont);
  } catch (err) {
    fontLoad.fail(err);
    (0,esm.cancelRender)(err);
  }
};


;// ./workspace/test-demo-bn/src/kit.tsx




loadFont({ family: "Space Grotesk", url: (0,esm.staticFile)("fonts/SpaceGrotesk-700.woff2"), weight: "700" }).catch(() => {
});
loadFont({ family: "Inter", url: (0,esm.staticFile)("fonts/Inter-500.woff2"), weight: "500" }).catch(() => {
});
const ThemeCtx = (0,react.createContext)(null);
const ThemeProvider = ThemeCtx.Provider;
const useTheme = () => {
  const t = (0,react.useContext)(ThemeCtx);
  if (!t) throw new Error("ThemeProvider missing");
  return t;
};
const SceneCtx = (0,react.createContext)({ dur: 90 });
const useScene = () => (0,react.useContext)(SceneCtx);
const useUnit = () => {
  const { width, height } = (0,esm.useVideoConfig)();
  return Math.min(width, height) / 1080;
};
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const SceneShell = ({ dur, children }) => {
  const frame = (0,esm.useCurrentFrame)();
  const t = useTheme();
  const o = (0,esm.interpolate)(frame, [dur - 10, dur - 2], [1, 0], { easing: t.ease.in, ...CLAMP });
  const y = (0,esm.interpolate)(frame, [dur - 10, dur - 2], [0, -42], { easing: t.ease.in, ...CLAMP });
  return /* @__PURE__ */ react.createElement(SceneCtx.Provider, { value: { dur } }, /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: { opacity: o, transform: `translateY(${y}px)` } }, children));
};
const Entrance = ({
  delay = 0,
  y = 40,
  style,
  children
}) => {
  const frame = (0,esm.useCurrentFrame)();
  const { fps } = (0,esm.useVideoConfig)();
  const t = useTheme();
  const p = (0,esm.spring)({ frame: frame - delay, fps, config: t.spring.smooth });
  return /* @__PURE__ */ react.createElement("div", { style: { opacity: p, transform: `translateY(${(0,esm.interpolate)(p, [0, 1], [y, 0])}px) scale(${(0,esm.interpolate)(p, [0, 1], [0.94, 1])})`, ...style } }, children);
};
const Breathe = ({ children, style }) => {
  const frame = (0,esm.useCurrentFrame)();
  return /* @__PURE__ */ react.createElement("div", { style: { transform: `scale(${1 + Math.sin(frame / 22) * 0.015}) translateY(${Math.sin(frame / 30) * 3}px)`, ...style } }, children);
};
const tokens = (text) => {
  const out = [];
  let hl = false;
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    let w = raw;
    if (w.startsWith("*")) {
      hl = true;
      w = w.slice(1);
    }
    const close = w.endsWith("*");
    if (close) w = w.slice(0, -1);
    out.push({ w, hl });
    if (close) hl = false;
  }
  return out;
};
const fit = (text, base) => {
  const n = text.replace(/\*/g, "").length;
  return Math.round(base * (n > 60 ? 0.62 : n > 40 ? 0.74 : n > 24 ? 0.88 : 1));
};
const WordReveal = ({
  text,
  size,
  delay = 0,
  per = 3,
  align = "center"
}) => {
  const frame = (0,esm.useCurrentFrame)();
  const { fps } = (0,esm.useVideoConfig)();
  const t = useTheme();
  return /* @__PURE__ */ react.createElement("div", { style: {
    display: "flex",
    flexWrap: "wrap",
    columnGap: Math.round(size * 0.26),
    rowGap: Math.round(size * 0.1),
    justifyContent: align === "center" ? "center" : "flex-start",
    textAlign: align,
    fontFamily: t.fonts.display,
    fontWeight: 700,
    fontSize: size,
    letterSpacing: "-0.03em",
    lineHeight: 1.05,
    color: t.colors.text
  } }, tokens(text).map((k, i) => {
    const start = delay + i * per;
    const p = (0,esm.spring)({ frame: frame - start, fps, config: t.spring.snappy });
    const u = (0,esm.interpolate)(frame - start - 5, [0, 14], [0, 1], { easing: t.ease.out, ...CLAMP });
    return /* @__PURE__ */ react.createElement("span", { key: i, style: {
      position: "relative",
      display: "inline-block",
      opacity: p,
      transform: `translateY(${(0,esm.interpolate)(p, [0, 1], [30, 0])}px)`,
      color: k.hl ? t.colors.primary : t.colors.text,
      textShadow: k.hl ? `0 0 ${Math.round(size * 0.4)}px ${t.colors.glow}` : void 0
    } }, k.w, k.hl ? /* @__PURE__ */ react.createElement("span", { style: {
      position: "absolute",
      left: 0,
      bottom: -Math.round(size * 0.04),
      height: Math.max(4, Math.round(size * 0.05)),
      width: `${u * 100}%`,
      borderRadius: size,
      background: t.colors.primary
    } }) : null);
  }));
};
const BgMesh = () => {
  const frame = (0,esm.useCurrentFrame)();
  const t = useTheme();
  const d1 = Math.sin(frame / 55) * 50;
  const d2 = Math.cos(frame / 70) * 40;
  return /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: { background: t.colors.bg } }, /* @__PURE__ */ react.createElement("div", { style: {
    position: "absolute",
    width: 1200,
    height: 1200,
    borderRadius: "50%",
    top: -450,
    left: -300 + d1,
    filter: "blur(50px)",
    background: `radial-gradient(circle, ${t.colors.primary}33, transparent 62%)`
  } }), /* @__PURE__ */ react.createElement("div", { style: {
    position: "absolute",
    width: 900,
    height: 900,
    borderRadius: "50%",
    bottom: -400,
    right: -250 - d2,
    filter: "blur(70px)",
    background: `radial-gradient(circle, ${t.colors.accent}22, transparent 65%)`
  } }));
};
const Grade = () => {
  const t = useTheme();
  return /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: { pointerEvents: "none" } }, /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: { backgroundColor: t.colors.primary, mixBlendMode: "soft-light", opacity: t.colors.light ? 0.12 : 0.2 } }), /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: { background: "linear-gradient(180deg, rgba(0,0,0,0.10), transparent 28%, transparent 72%, rgba(0,0,0,0.2))" } }));
};
const Grain = () => {
  const frame = (0,esm.useCurrentFrame)();
  const t = useTheme();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
  return /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: {
    pointerEvents: "none",
    backgroundImage: noise,
    backgroundSize: "220px",
    backgroundPosition: `${frame * 7 % 220}px ${frame * 13 % 220}px`,
    opacity: 0.05,
    mixBlendMode: t.colors.light ? "multiply" : "overlay"
  } });
};
const Vignette = () => /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: { pointerEvents: "none", background: "radial-gradient(ellipse at center, transparent 56%, rgba(0,0,0,0.22) 100%)" } });
const KenBurns = ({ src, flip }) => {
  const frame = (0,esm.useCurrentFrame)();
  const { dur } = useScene();
  const t = useTheme();
  const k = (0,esm.interpolate)(frame, [0, dur], flip ? [1.1, 1] : [1, 1.1], { easing: t.ease.inOut, ...CLAMP });
  const pan = (0,esm.interpolate)(frame, [0, dur], flip ? [25, 0] : [0, -25], { easing: t.ease.inOut, ...CLAMP });
  return /* @__PURE__ */ react.createElement(esm.Img, { src: (0,esm.staticFile)(src), style: { width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k}) translateX(${pan}px)` } });
};
const Counter = ({
  to,
  decimals,
  prefix,
  suffix,
  delay = 0
}) => {
  const frame = (0,esm.useCurrentFrame)();
  const { fps } = (0,esm.useVideoConfig)();
  const t = useTheme();
  const p = (0,esm.spring)({ frame: frame - delay, fps, config: t.spring.count });
  const v = (to * Math.min(p, 1)).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return /* @__PURE__ */ react.createElement("span", { style: { fontVariantNumeric: "tabular-nums" } }, prefix, v, suffix);
};
const Spark = ({ size, delay = 0 }) => {
  const frame = (0,esm.useCurrentFrame)();
  const { fps } = (0,esm.useVideoConfig)();
  const t = useTheme();
  const rays = 12;
  const sc = (0,esm.spring)({ frame: frame - delay, fps, config: t.spring.bouncy });
  const rot = (0,esm.interpolate)((0,esm.spring)({ frame: frame - delay, fps, config: t.spring.smooth }), [0, 1], [-120, 0]);
  return /* @__PURE__ */ react.createElement("div", { style: {
    position: "relative",
    width: size,
    height: size,
    transform: `scale(${sc}) rotate(${rot}deg)`,
    filter: `drop-shadow(0 0 ${Math.round(size * 0.25)}px ${t.colors.glow})`
  } }, Array.from({ length: rays }).map((_, i) => {
    const p = (0,esm.spring)({ frame: frame - delay - i * 1.2, fps, config: t.spring.snappy });
    return /* @__PURE__ */ react.createElement("div", { key: i, style: {
      position: "absolute",
      left: "50%",
      top: "50%",
      width: size * 0.085,
      height: size * 0.46 * p,
      background: t.colors.primary,
      borderRadius: size,
      transformOrigin: "50% 0%",
      transform: `translateX(-50%) rotate(${360 / rays * i}deg) translateY(${size * 0.07}px)`
    } });
  }));
};

;// ./workspace/test-demo-bn/src/custom/index.ts



;// ./workspace/test-demo-bn/src/scenes.tsx





const Center = ({ children }) => {
  const { width, height } = (0,esm.useVideoConfig)();
  const tall = height > width;
  return /* @__PURE__ */ react.createElement(esm.AbsoluteFill, { style: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    padding: `${Math.round(height * (tall ? 0.12 : 0.08))}px ${Math.round(width * 0.08)}px`
  } }, children);
};
const Card = ({ w, h, children }) => {
  const u = useUnit();
  return /* @__PURE__ */ react.createElement("div", { style: {
    width: w,
    height: h,
    borderRadius: 32 * u,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 40px 80px -20px rgba(0,0,0,0.6)",
    position: "relative"
  } }, children);
};
const SceneView = ({ sc, idx }) => {
  const t = useTheme();
  const u = useUnit();
  const { width, height } = (0,esm.useVideoConfig)();
  const tall = height > width;
  const body = { fontFamily: t.fonts.body, fontWeight: 500 };
  switch (sc.type) {
    case "hook":
      return /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(Breathe, null, /* @__PURE__ */ react.createElement(WordReveal, { text: sc.text, size: fit(sc.text, 130 * u) })));
    case "title":
      return /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(WordReveal, { text: sc.text, size: fit(sc.text, 110 * u) }), sc.sub ? /* @__PURE__ */ react.createElement(Entrance, { delay: 16, style: { ...body, marginTop: 36 * u, fontSize: 44 * u, color: t.colors.dim, textAlign: "center" } }, sc.sub) : null);
    case "list":
      return /* @__PURE__ */ react.createElement(Center, null, sc.head ? /* @__PURE__ */ react.createElement(WordReveal, { text: sc.head, size: fit(sc.head, 72 * u), per: 2 }) : null, /* @__PURE__ */ react.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 22 * u, width: "100%", marginTop: sc.head ? 48 * u : 0 } }, sc.items.map((it, i) => /* @__PURE__ */ react.createElement(Entrance, { key: i, delay: 8 + i * 5, y: 30 }, /* @__PURE__ */ react.createElement("div", { style: {
        display: "flex",
        alignItems: "center",
        gap: 24 * u,
        padding: `${26 * u}px ${32 * u}px`,
        borderRadius: 28 * u,
        background: t.colors.surface,
        border: `1px solid ${t.colors.line}`
      } }, /* @__PURE__ */ react.createElement("div", { style: {
        flex: "none",
        width: 64 * u,
        height: 64 * u,
        borderRadius: "50%",
        background: t.colors.accent + "33",
        color: t.colors.accent,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: t.fonts.display,
        fontWeight: 700,
        fontSize: 32 * u
      } }, i + 1), /* @__PURE__ */ react.createElement("div", { style: { ...body, fontSize: fit(it, 52 * u), color: t.colors.text, lineHeight: 1.15 } }, it))))));
    case "stat":
      return /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(Breathe, null, /* @__PURE__ */ react.createElement("div", { style: {
        fontFamily: t.fonts.display,
        fontWeight: 700,
        fontSize: 260 * u,
        letterSpacing: "-0.04em",
        lineHeight: 1,
        color: t.colors.primary,
        textShadow: `0 0 ${100 * u}px ${t.colors.glow}`
      } }, /* @__PURE__ */ react.createElement(Counter, { to: sc.value, decimals: sc.decimals, prefix: sc.prefix, suffix: sc.suffix }))), /* @__PURE__ */ react.createElement(Entrance, { delay: 18, style: { ...body, marginTop: 28 * u, fontSize: 58 * u, color: t.colors.text, textAlign: "center" } }, sc.label));
    case "image":
      return /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(Entrance, null, /* @__PURE__ */ react.createElement(Card, { w: `${Math.round(width * 0.84)}px`, h: `${Math.round(height * (tall ? 0.52 : 0.66))}px` }, /* @__PURE__ */ react.createElement(KenBurns, { src: sc.src, flip: idx % 2 === 1 }))), sc.caption ? /* @__PURE__ */ react.createElement(Entrance, { delay: 14, style: { ...body, marginTop: 40 * u, fontSize: 46 * u, color: t.colors.text, textAlign: "center" } }, sc.caption) : null);
    case "video":
      return /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(Entrance, null, /* @__PURE__ */ react.createElement(Card, { w: `${Math.round(width * 0.84)}px`, h: `${Math.round(height * (tall ? 0.62 : 0.78))}px` }, /* @__PURE__ */ react.createElement(esm.OffthreadVideo, { src: (0,esm.staticFile)(sc.src), style: { width: "100%", height: "100%", objectFit: "cover" } }))));
    case "logo":
      return /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(Spark, { size: 300 * u }), /* @__PURE__ */ react.createElement("div", { style: { marginTop: 56 * u } }, /* @__PURE__ */ react.createElement(WordReveal, { text: sc.text, size: fit(sc.text, 120 * u), delay: 14 })), sc.tagline ? /* @__PURE__ */ react.createElement(Entrance, { delay: 30, style: { ...body, marginTop: 28 * u, fontSize: 42 * u, color: t.colors.dim, textAlign: "center" } }, sc.tagline) : null);
    case "cta":
      return /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(Breathe, null, /* @__PURE__ */ react.createElement(WordReveal, { text: sc.text, size: fit(sc.text, 120 * u) })), sc.sub ? /* @__PURE__ */ react.createElement(Entrance, { delay: 22, style: { marginTop: 56 * u } }, /* @__PURE__ */ react.createElement("div", { style: {
        ...body,
        padding: `${24 * u}px ${52 * u}px`,
        borderRadius: 999,
        background: t.colors.primary,
        color: t.colors.bg,
        fontSize: 44 * u,
        boxShadow: `0 0 ${60 * u}px ${t.colors.glow}`
      } }, sc.sub)) : null);
    case "custom": {
      const C = custom_namespaceObject[sc.name];
      return C ? /* @__PURE__ */ react.createElement(C, null) : /* @__PURE__ */ react.createElement(Center, null, /* @__PURE__ */ react.createElement(WordReveal, { text: `Missing custom: ${sc.name}`, size: 60 * u }));
    }
  }
};

;// ./workspace/test-demo-bn/src/Main.tsx






const dims = (f) => f === "wide" ? { w: 1920, h: 1080 } : f === "square" ? { w: 1080, h: 1080 } : { w: 1080, h: 1920 };
const plan = (s) => {
  let t = 0;
  const items = s.scenes.map((sc) => {
    const dur = Math.max(30, Math.round(sc.sec * s.fps));
    const o = { sc, start: t, dur };
    t += dur;
    return o;
  });
  return { items, total: Math.max(30, t) };
};
const sfxFor = (type) => type === "logo" || type === "cta" ? "sfx/thump.wav" : "sfx/whoosh.wav";
const Main = (spec) => {
  const theme = (0,react.useMemo)(() => makeTheme(resolvePalette(spec.palette, spec.pal)), [spec.palette, spec.pal]);
  const { items } = plan(spec);
  return /* @__PURE__ */ react.createElement(ThemeProvider, { value: theme }, /* @__PURE__ */ react.createElement(esm.AbsoluteFill, null, /* @__PURE__ */ react.createElement(BgMesh, null), items.map(({ sc, start, dur }, i) => /* @__PURE__ */ react.createElement(esm.Sequence, { key: i, from: start, durationInFrames: dur }, /* @__PURE__ */ react.createElement(SceneShell, { dur }, /* @__PURE__ */ react.createElement(SceneView, { sc, idx: i })))), /* @__PURE__ */ react.createElement(Grade, null), /* @__PURE__ */ react.createElement(Grain, null), /* @__PURE__ */ react.createElement(Vignette, null), spec.sfx && items.map(({ sc, start }, i) => /* @__PURE__ */ react.createElement(esm.Sequence, { key: "a" + i, from: Math.max(0, start - 3), durationInFrames: 40 }, /* @__PURE__ */ react.createElement(esm.Audio, { src: (0,esm.staticFile)(sfxFor(sc.type)), volume: 0.5 }))), spec.music ? /* @__PURE__ */ react.createElement(esm.Audio, { src: (0,esm.staticFile)(spec.music), volume: 0.25 }) : null));
};

;// ./workspace/test-demo-bn/src/Root.tsx




const demo = {
  format: "reel",
  palette: "dark-tech",
  fps: 30,
  sfx: false,
  scenes: [{ type: "hook", text: "Hello *world*", sec: 3 }]
};
const Root = () => /* @__PURE__ */ react.createElement(
  esm.Composition,
  {
    id: "Main",
    component: Main,
    durationInFrames: 90,
    fps: 30,
    width: 1080,
    height: 1920,
    defaultProps: demo,
    calculateMetadata: ({ props }) => {
      const d = dims(props.format);
      return { durationInFrames: plan(props).total, fps: props.fps, width: d.w, height: d.h };
    }
  }
);

;// ./workspace/test-demo-bn/src/index.ts



(0,esm.registerRoot)(Root);


/***/ },

/***/ 6507
(__unused_webpack_module, exports) {

var __webpack_unused_export__;

// https://github.com/remotion-dev/remotion/issues/3412#issuecomment-1910120552
__webpack_unused_export__ = ({ value: true });
exports.d = void 0;
function getEnvVar() {
    const parts = ['proc', 'ess', '.', 'en', 'v', '.', 'NOD', 'E_EN', 'V'];
    return parts.join('');
}
const getEnvVariables = () => {
    if (window.remotion_isStudio) {
        // For the Studio, we already set the environment variables in index-html.ts.
        // We just add NODE_ENV here.
        if (false) // removed by dead control flow
{}
        return {
            NODE_ENV: "production",
        };
    }
    const param = window.remotion_envVariables;
    if (!param) {
        return {};
    }
    return { ...JSON.parse(param), NODE_ENV: "production" };
};
const setupEnvVariables = () => {
    const env = getEnvVariables();
    if (!window.process) {
        window.process = {};
    }
    if (!window.process.env) {
        window.process.env = {};
    }
    Object.keys(env).forEach((key) => {
        window.process.env[key] = env[key];
    });
};
setupEnvVariables();
const injected = {};
const injectCSS = (css) => {
    // Skip in node
    if (typeof document === 'undefined') {
        return;
    }
    if (injected[css]) {
        return;
    }
    const head = document.head || document.getElementsByTagName('head')[0];
    const style = document.createElement('style');
    style.appendChild(document.createTextNode(css));
    head.prepend(style);
    injected[css] = true;
};
exports.d = injectCSS;
(0, exports.d)(`
  .css-reset, .css-reset * {
    font-size: 16px;
    line-height: 1.5;
    color: white;
    font-family: Arial, Helvetica, sans-serif;
    background: transparent;
    box-sizing: border-box;
  }

  .algolia-docsearch-suggestion--highlight {
    font-size: 15px;
    line-height: 1.25;
  }

  .__remotion-info-button-container code {
    font-family: monospace;
    font-size: 14px;
    color: #0584f2
  }

  .__remotion-vertical-scrollbar::-webkit-scrollbar-corner,
  .__remotion-horizontal-scrollbar::-webkit-scrollbar-corner {
    background: transparent;
  }

  .__remotion-vertical-scrollbar,
  .__remotion-horizontal-scrollbar {
    overflow-anchor: none;
  }

  .__remotion-vertical-scrollbar {
    scrollbar-gutter: stable;
  }
  .__remotion-vertical-scrollbar::-webkit-scrollbar {
      width: 6px;
  }
  .__remotion-horizontal-scrollbar::-webkit-scrollbar {
    height: 6px;
  }
  .__remotion-vertical-scrollbar::-webkit-scrollbar-thumb,
  .__remotion-horizontal-scrollbar::-webkit-scrollbar-thumb {
    background-color: var(--remotion-scrollbar-thumb, transparent);
  }
  .__remotion-vertical-scrollbar:hover::-webkit-scrollbar-thumb,
  .__remotion-horizontal-scrollbar:hover::-webkit-scrollbar-thumb {
    background-color: var(--remotion-scrollbar-thumb-hover, rgba(0, 0, 0, 0.6));
  }
  .__remotion-vertical-scrollbar:hover::-webkit-scrollbar-thumb:hover,
  .__remotion-horizontal-scrollbar:hover::-webkit-scrollbar-thumb:hover {
    background-color: var(--remotion-scrollbar-thumb-highlight, black);
  }


  @-moz-document url-prefix() {
    .__remotion-vertical-scrollbar,
    .__remotion-horizontal-scrollbar {
      scrollbar-width: thin;
      scrollbar-color: var(--remotion-scrollbar-thumb, rgba(0, 0, 0, 0.6)) transparent;
    }

    .__remotion-vertical-scrollbar:hover,
    .__remotion-horizontal-scrollbar:hover {
      scrollbar-color: var(--remotion-scrollbar-thumb-hover, black) transparent;
    }
  }


  .__remotion-timeline-slider {
    appearance: none;
    border-radius: 3px;
    height: 6px;
    background-color: rgba(255, 255, 255, 0.1);
    accent-color: #ffffff;
  }
  
  .__remotion-timeline-slider::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background-color: #ffffff;
    appearance: none;
  }
`);


/***/ },

/***/ 3999
(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const react_1 = __importDefault(__webpack_require__(6540));
const jsx_dev_runtime_1 = __importDefault(__webpack_require__(5446));
const jsx_runtime_1 = __importDefault(__webpack_require__(4848));
const remotion_1 = __webpack_require__(3947);
const originalCreateElement = react_1.default.createElement;
const originalJsx = jsx_runtime_1.default.jsx;
const originalJsxs = jsx_runtime_1.default.jsxs;
const originalJsxDev = jsx_dev_runtime_1.default.jsxDEV;
const getSourceFileName = (fileName) => {
    if (typeof window === 'undefined' || !window.remotion_cwd) {
        return fileName;
    }
    const normalizedFileName = fileName.replaceAll('\\', '/');
    const normalizedRoot = window.remotion_cwd
        .replaceAll('\\', '/')
        .replace(/\/+$/, '');
    const shouldCompareCaseInsensitive = /^[a-z]:\//i.test(normalizedFileName) || /^[a-z]:\//i.test(normalizedRoot);
    const comparableFileName = shouldCompareCaseInsensitive
        ? normalizedFileName.toLowerCase()
        : normalizedFileName;
    const comparableRoot = shouldCompareCaseInsensitive
        ? normalizedRoot.toLowerCase()
        : normalizedRoot;
    if (!comparableFileName.startsWith(`${comparableRoot}/`)) {
        return normalizedFileName;
    }
    return `./${normalizedFileName.slice(normalizedRoot.length + 1)}`;
};
let stackTracesEnabled = false;
const enableSequenceStackTraces = () => {
    if (stackTracesEnabled) {
        return;
    }
    stackTracesEnabled = true;
    react_1.default.createElement = remotion_1.Internals.createElementSourceProxy(originalCreateElement, null, getSourceFileName);
    jsx_runtime_1.default.jsx = remotion_1.Internals.createElementSourceProxy(originalJsx, null, getSourceFileName);
    jsx_runtime_1.default.jsxs = remotion_1.Internals.createElementSourceProxy(originalJsxs, null, getSourceFileName);
    if (originalJsxDev) {
        jsx_dev_runtime_1.default.jsxDEV = remotion_1.Internals.createElementSourceProxy(originalJsxDev, 4, getSourceFileName);
    }
};
if (typeof window !== 'undefined') {
    window.remotion_enableSequenceStackTraces = enableSequenceStackTraces;
}
if (false) // removed by dead control flow
{}


/***/ },

/***/ 3610
(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

var react__WEBPACK_IMPORTED_MODULE_0___namespace_cache;
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6540);


if (typeof globalThis === 'undefined') {
	window.React = /*#__PURE__*/ (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache || (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache = __webpack_require__.t(react__WEBPACK_IMPORTED_MODULE_0__, 2)));
} else {
	globalThis.React = /*#__PURE__*/ (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache || (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache = __webpack_require__.t(react__WEBPACK_IMPORTED_MODULE_0__, 2)));
}


/***/ },

/***/ 2551
(__unused_webpack_module, exports, __webpack_require__) {

/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/*
 Modernizr 3.0.0pre (Custom Build) | MIT
*/
var aa=__webpack_require__(6540),ca=__webpack_require__(9982);function p(a){for(var b="https://reactjs.org/docs/error-decoder.html?invariant="+a,c=1;c<arguments.length;c++)b+="&args[]="+encodeURIComponent(arguments[c]);return"Minified React error #"+a+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var da=new Set,ea={};function fa(a,b){ha(a,b);ha(a+"Capture",b)}
function ha(a,b){ea[a]=b;for(a=0;a<b.length;a++)da.add(b[a])}
var ia=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),ja=Object.prototype.hasOwnProperty,ka=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,la=
{},ma={};function oa(a){if(ja.call(ma,a))return!0;if(ja.call(la,a))return!1;if(ka.test(a))return ma[a]=!0;la[a]=!0;return!1}function pa(a,b,c,d){if(null!==c&&0===c.type)return!1;switch(typeof b){case "function":case "symbol":return!0;case "boolean":if(d)return!1;if(null!==c)return!c.acceptsBooleans;a=a.toLowerCase().slice(0,5);return"data-"!==a&&"aria-"!==a;default:return!1}}
function qa(a,b,c,d){if(null===b||"undefined"===typeof b||pa(a,b,c,d))return!0;if(d)return!1;if(null!==c)switch(c.type){case 3:return!b;case 4:return!1===b;case 5:return isNaN(b);case 6:return isNaN(b)||1>b}return!1}function v(a,b,c,d,e,f,g){this.acceptsBooleans=2===b||3===b||4===b;this.attributeName=d;this.attributeNamespace=e;this.mustUseProperty=c;this.propertyName=a;this.type=b;this.sanitizeURL=f;this.removeEmptyString=g}var z={};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a){z[a]=new v(a,0,!1,a,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(a){var b=a[0];z[b]=new v(b,1,!1,a[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(a){z[a]=new v(a,2,!1,a.toLowerCase(),null,!1,!1)});
["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(a){z[a]=new v(a,2,!1,a,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a){z[a]=new v(a,3,!1,a.toLowerCase(),null,!1,!1)});
["checked","multiple","muted","selected"].forEach(function(a){z[a]=new v(a,3,!0,a,null,!1,!1)});["capture","download"].forEach(function(a){z[a]=new v(a,4,!1,a,null,!1,!1)});["cols","rows","size","span"].forEach(function(a){z[a]=new v(a,6,!1,a,null,!1,!1)});["rowSpan","start"].forEach(function(a){z[a]=new v(a,5,!1,a.toLowerCase(),null,!1,!1)});var ra=/[\-:]([a-z])/g;function sa(a){return a[1].toUpperCase()}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a){var b=a.replace(ra,
sa);z[b]=new v(b,1,!1,a,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,!1,a,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!1,!1)});
z.xlinkHref=new v("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(a){z[a]=new v(a,1,!1,a.toLowerCase(),null,!0,!0)});
function ta(a,b,c,d){var e=z.hasOwnProperty(b)?z[b]:null;if(null!==e?0!==e.type:d||!(2<b.length)||"o"!==b[0]&&"O"!==b[0]||"n"!==b[1]&&"N"!==b[1])qa(b,c,e,d)&&(c=null),d||null===e?oa(b)&&(null===c?a.removeAttribute(b):a.setAttribute(b,""+c)):e.mustUseProperty?a[e.propertyName]=null===c?3===e.type?!1:"":c:(b=e.attributeName,d=e.attributeNamespace,null===c?a.removeAttribute(b):(e=e.type,c=3===e||4===e&&!0===c?"":""+c,d?a.setAttributeNS(d,b,c):a.setAttribute(b,c)))}
var ua=aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,va=Symbol.for("react.element"),wa=Symbol.for("react.portal"),ya=Symbol.for("react.fragment"),za=Symbol.for("react.strict_mode"),Aa=Symbol.for("react.profiler"),Ba=Symbol.for("react.provider"),Ca=Symbol.for("react.context"),Da=Symbol.for("react.forward_ref"),Ea=Symbol.for("react.suspense"),Fa=Symbol.for("react.suspense_list"),Ga=Symbol.for("react.memo"),Ha=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");
var Ia=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var Ja=Symbol.iterator;function Ka(a){if(null===a||"object"!==typeof a)return null;a=Ja&&a[Ja]||a["@@iterator"];return"function"===typeof a?a:null}var A=Object.assign,La;function Ma(a){if(void 0===La)try{throw Error();}catch(c){var b=c.stack.trim().match(/\n( *(at )?)/);La=b&&b[1]||""}return"\n"+La+a}var Na=!1;
function Oa(a,b){if(!a||Na)return"";Na=!0;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(b)if(b=function(){throw Error();},Object.defineProperty(b.prototype,"props",{set:function(){throw Error();}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(b,[])}catch(l){var d=l}Reflect.construct(a,[],b)}else{try{b.call()}catch(l){d=l}a.call(b.prototype)}else{try{throw Error();}catch(l){d=l}a()}}catch(l){if(l&&d&&"string"===typeof l.stack){for(var e=l.stack.split("\n"),
f=d.stack.split("\n"),g=e.length-1,h=f.length-1;1<=g&&0<=h&&e[g]!==f[h];)h--;for(;1<=g&&0<=h;g--,h--)if(e[g]!==f[h]){if(1!==g||1!==h){do if(g--,h--,0>h||e[g]!==f[h]){var k="\n"+e[g].replace(" at new "," at ");a.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",a.displayName));return k}while(1<=g&&0<=h)}break}}}finally{Na=!1,Error.prepareStackTrace=c}return(a=a?a.displayName||a.name:"")?Ma(a):""}
function Pa(a){switch(a.tag){case 5:return Ma(a.type);case 16:return Ma("Lazy");case 13:return Ma("Suspense");case 19:return Ma("SuspenseList");case 0:case 2:case 15:return a=Oa(a.type,!1),a;case 11:return a=Oa(a.type.render,!1),a;case 1:return a=Oa(a.type,!0),a;default:return""}}
function Qa(a){if(null==a)return null;if("function"===typeof a)return a.displayName||a.name||null;if("string"===typeof a)return a;switch(a){case ya:return"Fragment";case wa:return"Portal";case Aa:return"Profiler";case za:return"StrictMode";case Ea:return"Suspense";case Fa:return"SuspenseList"}if("object"===typeof a)switch(a.$$typeof){case Ca:return(a.displayName||"Context")+".Consumer";case Ba:return(a._context.displayName||"Context")+".Provider";case Da:var b=a.render;a=a.displayName;a||(a=b.displayName||
b.name||"",a=""!==a?"ForwardRef("+a+")":"ForwardRef");return a;case Ga:return b=a.displayName||null,null!==b?b:Qa(a.type)||"Memo";case Ha:b=a._payload;a=a._init;try{return Qa(a(b))}catch(c){}}return null}
function Ra(a){var b=a.type;switch(a.tag){case 24:return"Cache";case 9:return(b.displayName||"Context")+".Consumer";case 10:return(b._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return a=b.render,a=a.displayName||a.name||"",b.displayName||(""!==a?"ForwardRef("+a+")":"ForwardRef");case 7:return"Fragment";case 5:return b;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Qa(b);case 8:return b===za?"StrictMode":"Mode";case 22:return"Offscreen";
case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof b)return b.displayName||b.name||null;if("string"===typeof b)return b}return null}function Sa(a){switch(typeof a){case "boolean":case "number":case "string":case "undefined":return a;case "object":return a;default:return""}}
function Ta(a){var b=a.type;return(a=a.nodeName)&&"input"===a.toLowerCase()&&("checkbox"===b||"radio"===b)}
function Ua(a){var b=Ta(a)?"checked":"value",c=Object.getOwnPropertyDescriptor(a.constructor.prototype,b),d=""+a[b];if(!a.hasOwnProperty(b)&&"undefined"!==typeof c&&"function"===typeof c.get&&"function"===typeof c.set){var e=c.get,f=c.set;Object.defineProperty(a,b,{configurable:!0,get:function(){return e.call(this)},set:function(a){d=""+a;f.call(this,a)}});Object.defineProperty(a,b,{enumerable:c.enumerable});return{getValue:function(){return d},setValue:function(a){d=""+a},stopTracking:function(){a._valueTracker=
null;delete a[b]}}}}function Va(a){a._valueTracker||(a._valueTracker=Ua(a))}function Wa(a){if(!a)return!1;var b=a._valueTracker;if(!b)return!0;var c=b.getValue();var d="";a&&(d=Ta(a)?a.checked?"true":"false":a.value);a=d;return a!==c?(b.setValue(a),!0):!1}function Xa(a){a=a||("undefined"!==typeof document?document:void 0);if("undefined"===typeof a)return null;try{return a.activeElement||a.body}catch(b){return a.body}}
function Ya(a,b){var c=b.checked;return A({},b,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=c?c:a._wrapperState.initialChecked})}function Za(a,b){var c=null==b.defaultValue?"":b.defaultValue,d=null!=b.checked?b.checked:b.defaultChecked;c=Sa(null!=b.value?b.value:c);a._wrapperState={initialChecked:d,initialValue:c,controlled:"checkbox"===b.type||"radio"===b.type?null!=b.checked:null!=b.value}}function ab(a,b){b=b.checked;null!=b&&ta(a,"checked",b,!1)}
function bb(a,b){ab(a,b);var c=Sa(b.value),d=b.type;if(null!=c)if("number"===d){if(0===c&&""===a.value||a.value!=c)a.value=""+c}else a.value!==""+c&&(a.value=""+c);else if("submit"===d||"reset"===d){a.removeAttribute("value");return}b.hasOwnProperty("value")?cb(a,b.type,c):b.hasOwnProperty("defaultValue")&&cb(a,b.type,Sa(b.defaultValue));null==b.checked&&null!=b.defaultChecked&&(a.defaultChecked=!!b.defaultChecked)}
function db(a,b,c){if(b.hasOwnProperty("value")||b.hasOwnProperty("defaultValue")){var d=b.type;if(!("submit"!==d&&"reset"!==d||void 0!==b.value&&null!==b.value))return;b=""+a._wrapperState.initialValue;c||b===a.value||(a.value=b);a.defaultValue=b}c=a.name;""!==c&&(a.name="");a.defaultChecked=!!a._wrapperState.initialChecked;""!==c&&(a.name=c)}
function cb(a,b,c){if("number"!==b||Xa(a.ownerDocument)!==a)null==c?a.defaultValue=""+a._wrapperState.initialValue:a.defaultValue!==""+c&&(a.defaultValue=""+c)}var eb=Array.isArray;
function fb(a,b,c,d){a=a.options;if(b){b={};for(var e=0;e<c.length;e++)b["$"+c[e]]=!0;for(c=0;c<a.length;c++)e=b.hasOwnProperty("$"+a[c].value),a[c].selected!==e&&(a[c].selected=e),e&&d&&(a[c].defaultSelected=!0)}else{c=""+Sa(c);b=null;for(e=0;e<a.length;e++){if(a[e].value===c){a[e].selected=!0;d&&(a[e].defaultSelected=!0);return}null!==b||a[e].disabled||(b=a[e])}null!==b&&(b.selected=!0)}}
function gb(a,b){if(null!=b.dangerouslySetInnerHTML)throw Error(p(91));return A({},b,{value:void 0,defaultValue:void 0,children:""+a._wrapperState.initialValue})}function hb(a,b){var c=b.value;if(null==c){c=b.children;b=b.defaultValue;if(null!=c){if(null!=b)throw Error(p(92));if(eb(c)){if(1<c.length)throw Error(p(93));c=c[0]}b=c}null==b&&(b="");c=b}a._wrapperState={initialValue:Sa(c)}}
function ib(a,b){var c=Sa(b.value),d=Sa(b.defaultValue);null!=c&&(c=""+c,c!==a.value&&(a.value=c),null==b.defaultValue&&a.defaultValue!==c&&(a.defaultValue=c));null!=d&&(a.defaultValue=""+d)}function jb(a){var b=a.textContent;b===a._wrapperState.initialValue&&""!==b&&null!==b&&(a.value=b)}function kb(a){switch(a){case "svg":return"http://www.w3.org/2000/svg";case "math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}
function lb(a,b){return null==a||"http://www.w3.org/1999/xhtml"===a?kb(b):"http://www.w3.org/2000/svg"===a&&"foreignObject"===b?"http://www.w3.org/1999/xhtml":a}
var mb,nb=function(a){return"undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(b,c,d,e){MSApp.execUnsafeLocalFunction(function(){return a(b,c,d,e)})}:a}(function(a,b){if("http://www.w3.org/2000/svg"!==a.namespaceURI||"innerHTML"in a)a.innerHTML=b;else{mb=mb||document.createElement("div");mb.innerHTML="<svg>"+b.valueOf().toString()+"</svg>";for(b=mb.firstChild;a.firstChild;)a.removeChild(a.firstChild);for(;b.firstChild;)a.appendChild(b.firstChild)}});
function ob(a,b){if(b){var c=a.firstChild;if(c&&c===a.lastChild&&3===c.nodeType){c.nodeValue=b;return}}a.textContent=b}
var pb={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,
zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qb=["Webkit","ms","Moz","O"];Object.keys(pb).forEach(function(a){qb.forEach(function(b){b=b+a.charAt(0).toUpperCase()+a.substring(1);pb[b]=pb[a]})});function rb(a,b,c){return null==b||"boolean"===typeof b||""===b?"":c||"number"!==typeof b||0===b||pb.hasOwnProperty(a)&&pb[a]?(""+b).trim():b+"px"}
function sb(a,b){a=a.style;for(var c in b)if(b.hasOwnProperty(c)){var d=0===c.indexOf("--"),e=rb(c,b[c],d);"float"===c&&(c="cssFloat");d?a.setProperty(c,e):a[c]=e}}var tb=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});
function ub(a,b){if(b){if(tb[a]&&(null!=b.children||null!=b.dangerouslySetInnerHTML))throw Error(p(137,a));if(null!=b.dangerouslySetInnerHTML){if(null!=b.children)throw Error(p(60));if("object"!==typeof b.dangerouslySetInnerHTML||!("__html"in b.dangerouslySetInnerHTML))throw Error(p(61));}if(null!=b.style&&"object"!==typeof b.style)throw Error(p(62));}}
function vb(a,b){if(-1===a.indexOf("-"))return"string"===typeof b.is;switch(a){case "annotation-xml":case "color-profile":case "font-face":case "font-face-src":case "font-face-uri":case "font-face-format":case "font-face-name":case "missing-glyph":return!1;default:return!0}}var wb=null;function xb(a){a=a.target||a.srcElement||window;a.correspondingUseElement&&(a=a.correspondingUseElement);return 3===a.nodeType?a.parentNode:a}var yb=null,zb=null,Ab=null;
function Bb(a){if(a=Cb(a)){if("function"!==typeof yb)throw Error(p(280));var b=a.stateNode;b&&(b=Db(b),yb(a.stateNode,a.type,b))}}function Eb(a){zb?Ab?Ab.push(a):Ab=[a]:zb=a}function Fb(){if(zb){var a=zb,b=Ab;Ab=zb=null;Bb(a);if(b)for(a=0;a<b.length;a++)Bb(b[a])}}function Gb(a,b){return a(b)}function Hb(){}var Ib=!1;function Jb(a,b,c){if(Ib)return a(b,c);Ib=!0;try{return Gb(a,b,c)}finally{if(Ib=!1,null!==zb||null!==Ab)Hb(),Fb()}}
function Kb(a,b){var c=a.stateNode;if(null===c)return null;var d=Db(c);if(null===d)return null;c=d[b];a:switch(b){case "onClick":case "onClickCapture":case "onDoubleClick":case "onDoubleClickCapture":case "onMouseDown":case "onMouseDownCapture":case "onMouseMove":case "onMouseMoveCapture":case "onMouseUp":case "onMouseUpCapture":case "onMouseEnter":(d=!d.disabled)||(a=a.type,d=!("button"===a||"input"===a||"select"===a||"textarea"===a));a=!d;break a;default:a=!1}if(a)return null;if(c&&"function"!==
typeof c)throw Error(p(231,b,typeof c));return c}var Lb=!1;if(ia)try{var Mb={};Object.defineProperty(Mb,"passive",{get:function(){Lb=!0}});window.addEventListener("test",Mb,Mb);window.removeEventListener("test",Mb,Mb)}catch(a){Lb=!1}function Nb(a,b,c,d,e,f,g,h,k){var l=Array.prototype.slice.call(arguments,3);try{b.apply(c,l)}catch(m){this.onError(m)}}var Ob=!1,Pb=null,Qb=!1,Rb=null,Sb={onError:function(a){Ob=!0;Pb=a}};function Tb(a,b,c,d,e,f,g,h,k){Ob=!1;Pb=null;Nb.apply(Sb,arguments)}
function Ub(a,b,c,d,e,f,g,h,k){Tb.apply(this,arguments);if(Ob){if(Ob){var l=Pb;Ob=!1;Pb=null}else throw Error(p(198));Qb||(Qb=!0,Rb=l)}}function Vb(a){var b=a,c=a;if(a.alternate)for(;b.return;)b=b.return;else{a=b;do b=a,0!==(b.flags&4098)&&(c=b.return),a=b.return;while(a)}return 3===b.tag?c:null}function Wb(a){if(13===a.tag){var b=a.memoizedState;null===b&&(a=a.alternate,null!==a&&(b=a.memoizedState));if(null!==b)return b.dehydrated}return null}function Xb(a){if(Vb(a)!==a)throw Error(p(188));}
function Yb(a){var b=a.alternate;if(!b){b=Vb(a);if(null===b)throw Error(p(188));return b!==a?null:a}for(var c=a,d=b;;){var e=c.return;if(null===e)break;var f=e.alternate;if(null===f){d=e.return;if(null!==d){c=d;continue}break}if(e.child===f.child){for(f=e.child;f;){if(f===c)return Xb(e),a;if(f===d)return Xb(e),b;f=f.sibling}throw Error(p(188));}if(c.return!==d.return)c=e,d=f;else{for(var g=!1,h=e.child;h;){if(h===c){g=!0;c=e;d=f;break}if(h===d){g=!0;d=e;c=f;break}h=h.sibling}if(!g){for(h=f.child;h;){if(h===
c){g=!0;c=f;d=e;break}if(h===d){g=!0;d=f;c=e;break}h=h.sibling}if(!g)throw Error(p(189));}}if(c.alternate!==d)throw Error(p(190));}if(3!==c.tag)throw Error(p(188));return c.stateNode.current===c?a:b}function Zb(a){a=Yb(a);return null!==a?$b(a):null}function $b(a){if(5===a.tag||6===a.tag)return a;for(a=a.child;null!==a;){var b=$b(a);if(null!==b)return b;a=a.sibling}return null}
var ac=ca.unstable_scheduleCallback,bc=ca.unstable_cancelCallback,cc=ca.unstable_shouldYield,dc=ca.unstable_requestPaint,B=ca.unstable_now,ec=ca.unstable_getCurrentPriorityLevel,fc=ca.unstable_ImmediatePriority,gc=ca.unstable_UserBlockingPriority,hc=ca.unstable_NormalPriority,ic=ca.unstable_LowPriority,jc=ca.unstable_IdlePriority,kc=null,lc=null;function mc(a){if(lc&&"function"===typeof lc.onCommitFiberRoot)try{lc.onCommitFiberRoot(kc,a,void 0,128===(a.current.flags&128))}catch(b){}}
var oc=Math.clz32?Math.clz32:nc,pc=Math.log,qc=Math.LN2;function nc(a){a>>>=0;return 0===a?32:31-(pc(a)/qc|0)|0}var rc=64,sc=4194304;
function tc(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;
default:return a}}function uc(a,b){var c=a.pendingLanes;if(0===c)return 0;var d=0,e=a.suspendedLanes,f=a.pingedLanes,g=c&268435455;if(0!==g){var h=g&~e;0!==h?d=tc(h):(f&=g,0!==f&&(d=tc(f)))}else g=c&~e,0!==g?d=tc(g):0!==f&&(d=tc(f));if(0===d)return 0;if(0!==b&&b!==d&&0===(b&e)&&(e=d&-d,f=b&-b,e>=f||16===e&&0!==(f&4194240)))return b;0!==(d&4)&&(d|=c&16);b=a.entangledLanes;if(0!==b)for(a=a.entanglements,b&=d;0<b;)c=31-oc(b),e=1<<c,d|=a[c],b&=~e;return d}
function vc(a,b){switch(a){case 1:case 2:case 4:return b+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return b+5E3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}
function wc(a,b){for(var c=a.suspendedLanes,d=a.pingedLanes,e=a.expirationTimes,f=a.pendingLanes;0<f;){var g=31-oc(f),h=1<<g,k=e[g];if(-1===k){if(0===(h&c)||0!==(h&d))e[g]=vc(h,b)}else k<=b&&(a.expiredLanes|=h);f&=~h}}function xc(a){a=a.pendingLanes&-1073741825;return 0!==a?a:a&1073741824?1073741824:0}function yc(){var a=rc;rc<<=1;0===(rc&4194240)&&(rc=64);return a}function zc(a){for(var b=[],c=0;31>c;c++)b.push(a);return b}
function Ac(a,b,c){a.pendingLanes|=b;536870912!==b&&(a.suspendedLanes=0,a.pingedLanes=0);a=a.eventTimes;b=31-oc(b);a[b]=c}function Bc(a,b){var c=a.pendingLanes&~b;a.pendingLanes=b;a.suspendedLanes=0;a.pingedLanes=0;a.expiredLanes&=b;a.mutableReadLanes&=b;a.entangledLanes&=b;b=a.entanglements;var d=a.eventTimes;for(a=a.expirationTimes;0<c;){var e=31-oc(c),f=1<<e;b[e]=0;d[e]=-1;a[e]=-1;c&=~f}}
function Cc(a,b){var c=a.entangledLanes|=b;for(a=a.entanglements;c;){var d=31-oc(c),e=1<<d;e&b|a[d]&b&&(a[d]|=b);c&=~e}}var C=0;function Dc(a){a&=-a;return 1<a?4<a?0!==(a&268435455)?16:536870912:4:1}var Ec,Fc,Gc,Hc,Ic,Jc=!1,Kc=[],Lc=null,Mc=null,Nc=null,Oc=new Map,Pc=new Map,Qc=[],Rc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a,b){switch(a){case "focusin":case "focusout":Lc=null;break;case "dragenter":case "dragleave":Mc=null;break;case "mouseover":case "mouseout":Nc=null;break;case "pointerover":case "pointerout":Oc.delete(b.pointerId);break;case "gotpointercapture":case "lostpointercapture":Pc.delete(b.pointerId)}}
function Tc(a,b,c,d,e,f){if(null===a||a.nativeEvent!==f)return a={blockedOn:b,domEventName:c,eventSystemFlags:d,nativeEvent:f,targetContainers:[e]},null!==b&&(b=Cb(b),null!==b&&Fc(b)),a;a.eventSystemFlags|=d;b=a.targetContainers;null!==e&&-1===b.indexOf(e)&&b.push(e);return a}
function Uc(a,b,c,d,e){switch(b){case "focusin":return Lc=Tc(Lc,a,b,c,d,e),!0;case "dragenter":return Mc=Tc(Mc,a,b,c,d,e),!0;case "mouseover":return Nc=Tc(Nc,a,b,c,d,e),!0;case "pointerover":var f=e.pointerId;Oc.set(f,Tc(Oc.get(f)||null,a,b,c,d,e));return!0;case "gotpointercapture":return f=e.pointerId,Pc.set(f,Tc(Pc.get(f)||null,a,b,c,d,e)),!0}return!1}
function Vc(a){var b=Wc(a.target);if(null!==b){var c=Vb(b);if(null!==c)if(b=c.tag,13===b){if(b=Wb(c),null!==b){a.blockedOn=b;Ic(a.priority,function(){Gc(c)});return}}else if(3===b&&c.stateNode.current.memoizedState.isDehydrated){a.blockedOn=3===c.tag?c.stateNode.containerInfo:null;return}}a.blockedOn=null}
function Xc(a){if(null!==a.blockedOn)return!1;for(var b=a.targetContainers;0<b.length;){var c=Yc(a.domEventName,a.eventSystemFlags,b[0],a.nativeEvent);if(null===c){c=a.nativeEvent;var d=new c.constructor(c.type,c);wb=d;c.target.dispatchEvent(d);wb=null}else return b=Cb(c),null!==b&&Fc(b),a.blockedOn=c,!1;b.shift()}return!0}function Zc(a,b,c){Xc(a)&&c.delete(b)}function $c(){Jc=!1;null!==Lc&&Xc(Lc)&&(Lc=null);null!==Mc&&Xc(Mc)&&(Mc=null);null!==Nc&&Xc(Nc)&&(Nc=null);Oc.forEach(Zc);Pc.forEach(Zc)}
function ad(a,b){a.blockedOn===b&&(a.blockedOn=null,Jc||(Jc=!0,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,$c)))}
function bd(a){function b(b){return ad(b,a)}if(0<Kc.length){ad(Kc[0],a);for(var c=1;c<Kc.length;c++){var d=Kc[c];d.blockedOn===a&&(d.blockedOn=null)}}null!==Lc&&ad(Lc,a);null!==Mc&&ad(Mc,a);null!==Nc&&ad(Nc,a);Oc.forEach(b);Pc.forEach(b);for(c=0;c<Qc.length;c++)d=Qc[c],d.blockedOn===a&&(d.blockedOn=null);for(;0<Qc.length&&(c=Qc[0],null===c.blockedOn);)Vc(c),null===c.blockedOn&&Qc.shift()}var cd=ua.ReactCurrentBatchConfig,dd=!0;
function ed(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=1,fd(a,b,c,d)}finally{C=e,cd.transition=f}}function gd(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=4,fd(a,b,c,d)}finally{C=e,cd.transition=f}}
function fd(a,b,c,d){if(dd){var e=Yc(a,b,c,d);if(null===e)hd(a,b,d,id,c),Sc(a,d);else if(Uc(e,a,b,c,d))d.stopPropagation();else if(Sc(a,d),b&4&&-1<Rc.indexOf(a)){for(;null!==e;){var f=Cb(e);null!==f&&Ec(f);f=Yc(a,b,c,d);null===f&&hd(a,b,d,id,c);if(f===e)break;e=f}null!==e&&d.stopPropagation()}else hd(a,b,d,null,c)}}var id=null;
function Yc(a,b,c,d){id=null;a=xb(d);a=Wc(a);if(null!==a)if(b=Vb(a),null===b)a=null;else if(c=b.tag,13===c){a=Wb(b);if(null!==a)return a;a=null}else if(3===c){if(b.stateNode.current.memoizedState.isDehydrated)return 3===b.tag?b.stateNode.containerInfo:null;a=null}else b!==a&&(a=null);id=a;return null}
function jd(a){switch(a){case "cancel":case "click":case "close":case "contextmenu":case "copy":case "cut":case "auxclick":case "dblclick":case "dragend":case "dragstart":case "drop":case "focusin":case "focusout":case "input":case "invalid":case "keydown":case "keypress":case "keyup":case "mousedown":case "mouseup":case "paste":case "pause":case "play":case "pointercancel":case "pointerdown":case "pointerup":case "ratechange":case "reset":case "resize":case "seeked":case "submit":case "touchcancel":case "touchend":case "touchstart":case "volumechange":case "change":case "selectionchange":case "textInput":case "compositionstart":case "compositionend":case "compositionupdate":case "beforeblur":case "afterblur":case "beforeinput":case "blur":case "fullscreenchange":case "focus":case "hashchange":case "popstate":case "select":case "selectstart":return 1;case "drag":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "mousemove":case "mouseout":case "mouseover":case "pointermove":case "pointerout":case "pointerover":case "scroll":case "toggle":case "touchmove":case "wheel":case "mouseenter":case "mouseleave":case "pointerenter":case "pointerleave":return 4;
case "message":switch(ec()){case fc:return 1;case gc:return 4;case hc:case ic:return 16;case jc:return 536870912;default:return 16}default:return 16}}var kd=null,ld=null,md=null;function nd(){if(md)return md;var a,b=ld,c=b.length,d,e="value"in kd?kd.value:kd.textContent,f=e.length;for(a=0;a<c&&b[a]===e[a];a++);var g=c-a;for(d=1;d<=g&&b[c-d]===e[f-d];d++);return md=e.slice(a,1<d?1-d:void 0)}
function od(a){var b=a.keyCode;"charCode"in a?(a=a.charCode,0===a&&13===b&&(a=13)):a=b;10===a&&(a=13);return 32<=a||13===a?a:0}function pd(){return!0}function qd(){return!1}
function rd(a){function b(b,d,e,f,g){this._reactName=b;this._targetInst=e;this.type=d;this.nativeEvent=f;this.target=g;this.currentTarget=null;for(var c in a)a.hasOwnProperty(c)&&(b=a[c],this[c]=b?b(f):f[c]);this.isDefaultPrevented=(null!=f.defaultPrevented?f.defaultPrevented:!1===f.returnValue)?pd:qd;this.isPropagationStopped=qd;return this}A(b.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():"unknown"!==typeof a.returnValue&&
(a.returnValue=!1),this.isDefaultPrevented=pd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():"unknown"!==typeof a.cancelBubble&&(a.cancelBubble=!0),this.isPropagationStopped=pd)},persist:function(){},isPersistent:pd});return b}
var sd={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},td=rd(sd),ud=A({},sd,{view:0,detail:0}),vd=rd(ud),wd,xd,yd,Ad=A({},ud,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zd,button:0,buttons:0,relatedTarget:function(a){return void 0===a.relatedTarget?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){if("movementX"in
a)return a.movementX;a!==yd&&(yd&&"mousemove"===a.type?(wd=a.screenX-yd.screenX,xd=a.screenY-yd.screenY):xd=wd=0,yd=a);return wd},movementY:function(a){return"movementY"in a?a.movementY:xd}}),Bd=rd(Ad),Cd=A({},Ad,{dataTransfer:0}),Dd=rd(Cd),Ed=A({},ud,{relatedTarget:0}),Fd=rd(Ed),Gd=A({},sd,{animationName:0,elapsedTime:0,pseudoElement:0}),Hd=rd(Gd),Id=A({},sd,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Jd=rd(Id),Kd=A({},sd,{data:0}),Ld=rd(Kd),Md={Esc:"Escape",
Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",
119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Od={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pd(a){var b=this.nativeEvent;return b.getModifierState?b.getModifierState(a):(a=Od[a])?!!b[a]:!1}function zd(){return Pd}
var Qd=A({},ud,{key:function(a){if(a.key){var b=Md[a.key]||a.key;if("Unidentified"!==b)return b}return"keypress"===a.type?(a=od(a),13===a?"Enter":String.fromCharCode(a)):"keydown"===a.type||"keyup"===a.type?Nd[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zd,charCode:function(a){return"keypress"===a.type?od(a):0},keyCode:function(a){return"keydown"===a.type||"keyup"===a.type?a.keyCode:0},which:function(a){return"keypress"===
a.type?od(a):"keydown"===a.type||"keyup"===a.type?a.keyCode:0}}),Rd=rd(Qd),Sd=A({},Ad,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=rd(Sd),Ud=A({},ud,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zd}),Vd=rd(Ud),Wd=A({},sd,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=rd(Wd),Yd=A({},Ad,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},
deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),Zd=rd(Yd),$d=[9,13,27,32],ae=ia&&"CompositionEvent"in window,be=null;ia&&"documentMode"in document&&(be=document.documentMode);var ce=ia&&"TextEvent"in window&&!be,de=ia&&(!ae||be&&8<be&&11>=be),ee=String.fromCharCode(32),fe=!1;
function ge(a,b){switch(a){case "keyup":return-1!==$d.indexOf(b.keyCode);case "keydown":return 229!==b.keyCode;case "keypress":case "mousedown":case "focusout":return!0;default:return!1}}function he(a){a=a.detail;return"object"===typeof a&&"data"in a?a.data:null}var ie=!1;function je(a,b){switch(a){case "compositionend":return he(b);case "keypress":if(32!==b.which)return null;fe=!0;return ee;case "textInput":return a=b.data,a===ee&&fe?null:a;default:return null}}
function ke(a,b){if(ie)return"compositionend"===a||!ae&&ge(a,b)?(a=nd(),md=ld=kd=null,ie=!1,a):null;switch(a){case "paste":return null;case "keypress":if(!(b.ctrlKey||b.altKey||b.metaKey)||b.ctrlKey&&b.altKey){if(b.char&&1<b.char.length)return b.char;if(b.which)return String.fromCharCode(b.which)}return null;case "compositionend":return de&&"ko"!==b.locale?null:b.data;default:return null}}
var le={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function me(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return"input"===b?!!le[a.type]:"textarea"===b?!0:!1}function ne(a,b,c,d){Eb(d);b=oe(b,"onChange");0<b.length&&(c=new td("onChange","change",null,c,d),a.push({event:c,listeners:b}))}var pe=null,qe=null;function re(a){se(a,0)}function te(a){var b=ue(a);if(Wa(b))return a}
function ve(a,b){if("change"===a)return b}var we=!1;if(ia){var xe;if(ia){var ye="oninput"in document;if(!ye){var ze=document.createElement("div");ze.setAttribute("oninput","return;");ye="function"===typeof ze.oninput}xe=ye}else xe=!1;we=xe&&(!document.documentMode||9<document.documentMode)}function Ae(){pe&&(pe.detachEvent("onpropertychange",Be),qe=pe=null)}function Be(a){if("value"===a.propertyName&&te(qe)){var b=[];ne(b,qe,a,xb(a));Jb(re,b)}}
function Ce(a,b,c){"focusin"===a?(Ae(),pe=b,qe=c,pe.attachEvent("onpropertychange",Be)):"focusout"===a&&Ae()}function De(a){if("selectionchange"===a||"keyup"===a||"keydown"===a)return te(qe)}function Ee(a,b){if("click"===a)return te(b)}function Fe(a,b){if("input"===a||"change"===a)return te(b)}function Ge(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}var He="function"===typeof Object.is?Object.is:Ge;
function Ie(a,b){if(He(a,b))return!0;if("object"!==typeof a||null===a||"object"!==typeof b||null===b)return!1;var c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return!1;for(d=0;d<c.length;d++){var e=c[d];if(!ja.call(b,e)||!He(a[e],b[e]))return!1}return!0}function Je(a){for(;a&&a.firstChild;)a=a.firstChild;return a}
function Ke(a,b){var c=Je(a);a=0;for(var d;c;){if(3===c.nodeType){d=a+c.textContent.length;if(a<=b&&d>=b)return{node:c,offset:b-a};a=d}a:{for(;c;){if(c.nextSibling){c=c.nextSibling;break a}c=c.parentNode}c=void 0}c=Je(c)}}function Le(a,b){return a&&b?a===b?!0:a&&3===a.nodeType?!1:b&&3===b.nodeType?Le(a,b.parentNode):"contains"in a?a.contains(b):a.compareDocumentPosition?!!(a.compareDocumentPosition(b)&16):!1:!1}
function Me(){for(var a=window,b=Xa();b instanceof a.HTMLIFrameElement;){try{var c="string"===typeof b.contentWindow.location.href}catch(d){c=!1}if(c)a=b.contentWindow;else break;b=Xa(a.document)}return b}function Ne(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return b&&("input"===b&&("text"===a.type||"search"===a.type||"tel"===a.type||"url"===a.type||"password"===a.type)||"textarea"===b||"true"===a.contentEditable)}
function Oe(a){var b=Me(),c=a.focusedElem,d=a.selectionRange;if(b!==c&&c&&c.ownerDocument&&Le(c.ownerDocument.documentElement,c)){if(null!==d&&Ne(c))if(b=d.start,a=d.end,void 0===a&&(a=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(a,c.value.length);else if(a=(b=c.ownerDocument||document)&&b.defaultView||window,a.getSelection){a=a.getSelection();var e=c.textContent.length,f=Math.min(d.start,e);d=void 0===d.end?f:Math.min(d.end,e);!a.extend&&f>d&&(e=d,d=f,f=e);e=Ke(c,f);var g=Ke(c,
d);e&&g&&(1!==a.rangeCount||a.anchorNode!==e.node||a.anchorOffset!==e.offset||a.focusNode!==g.node||a.focusOffset!==g.offset)&&(b=b.createRange(),b.setStart(e.node,e.offset),a.removeAllRanges(),f>d?(a.addRange(b),a.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),a.addRange(b)))}b=[];for(a=c;a=a.parentNode;)1===a.nodeType&&b.push({element:a,left:a.scrollLeft,top:a.scrollTop});"function"===typeof c.focus&&c.focus();for(c=0;c<b.length;c++)a=b[c],a.element.scrollLeft=a.left,a.element.scrollTop=a.top}}
var Pe=ia&&"documentMode"in document&&11>=document.documentMode,Qe=null,Re=null,Se=null,Te=!1;
function Ue(a,b,c){var d=c.window===c?c.document:9===c.nodeType?c:c.ownerDocument;Te||null==Qe||Qe!==Xa(d)||(d=Qe,"selectionStart"in d&&Ne(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Se&&Ie(Se,d)||(Se=d,d=oe(Re,"onSelect"),0<d.length&&(b=new td("onSelect","select",null,b,c),a.push({event:b,listeners:d}),b.target=Qe)))}
function Ve(a,b){var c={};c[a.toLowerCase()]=b.toLowerCase();c["Webkit"+a]="webkit"+b;c["Moz"+a]="moz"+b;return c}var We={animationend:Ve("Animation","AnimationEnd"),animationiteration:Ve("Animation","AnimationIteration"),animationstart:Ve("Animation","AnimationStart"),transitionend:Ve("Transition","TransitionEnd")},Xe={},Ye={};
ia&&(Ye=document.createElement("div").style,"AnimationEvent"in window||(delete We.animationend.animation,delete We.animationiteration.animation,delete We.animationstart.animation),"TransitionEvent"in window||delete We.transitionend.transition);function Ze(a){if(Xe[a])return Xe[a];if(!We[a])return a;var b=We[a],c;for(c in b)if(b.hasOwnProperty(c)&&c in Ye)return Xe[a]=b[c];return a}var $e=Ze("animationend"),af=Ze("animationiteration"),bf=Ze("animationstart"),cf=Ze("transitionend"),df=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a,b){df.set(a,b);fa(b,[a])}for(var gf=0;gf<ef.length;gf++){var hf=ef[gf],jf=hf.toLowerCase(),kf=hf[0].toUpperCase()+hf.slice(1);ff(jf,"on"+kf)}ff($e,"onAnimationEnd");ff(af,"onAnimationIteration");ff(bf,"onAnimationStart");ff("dblclick","onDoubleClick");ff("focusin","onFocus");ff("focusout","onBlur");ff(cf,"onTransitionEnd");ha("onMouseEnter",["mouseout","mouseover"]);ha("onMouseLeave",["mouseout","mouseover"]);ha("onPointerEnter",["pointerout","pointerover"]);
ha("onPointerLeave",["pointerout","pointerover"]);fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fa("onBeforeInput",["compositionend","keypress","textInput","paste"]);fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lf="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mf=new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a,b,c){var d=a.type||"unknown-event";a.currentTarget=c;Ub(d,b,void 0,a);a.currentTarget=null}
function se(a,b){b=0!==(b&4);for(var c=0;c<a.length;c++){var d=a[c],e=d.event;d=d.listeners;a:{var f=void 0;if(b)for(var g=d.length-1;0<=g;g--){var h=d[g],k=h.instance,l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k}else for(g=0;g<d.length;g++){h=d[g];k=h.instance;l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k}}}if(Qb)throw a=Rb,Qb=!1,Rb=null,a;}
function D(a,b){var c=b[of];void 0===c&&(c=b[of]=new Set);var d=a+"__bubble";c.has(d)||(pf(b,a,2,!1),c.add(d))}function qf(a,b,c){var d=0;b&&(d|=4);pf(c,a,d,b)}var rf="_reactListening"+Math.random().toString(36).slice(2);function sf(a){if(!a[rf]){a[rf]=!0;da.forEach(function(b){"selectionchange"!==b&&(mf.has(b)||qf(b,!1,a),qf(b,!0,a))});var b=9===a.nodeType?a:a.ownerDocument;null===b||b[rf]||(b[rf]=!0,qf("selectionchange",!1,b))}}
function pf(a,b,c,d){switch(jd(b)){case 1:var e=ed;break;case 4:e=gd;break;default:e=fd}c=e.bind(null,b,c,a);e=void 0;!Lb||"touchstart"!==b&&"touchmove"!==b&&"wheel"!==b||(e=!0);d?void 0!==e?a.addEventListener(b,c,{capture:!0,passive:e}):a.addEventListener(b,c,!0):void 0!==e?a.addEventListener(b,c,{passive:e}):a.addEventListener(b,c,!1)}
function hd(a,b,c,d,e){var f=d;if(0===(b&1)&&0===(b&2)&&null!==d)a:for(;;){if(null===d)return;var g=d.tag;if(3===g||4===g){var h=d.stateNode.containerInfo;if(h===e||8===h.nodeType&&h.parentNode===e)break;if(4===g)for(g=d.return;null!==g;){var k=g.tag;if(3===k||4===k)if(k=g.stateNode.containerInfo,k===e||8===k.nodeType&&k.parentNode===e)return;g=g.return}for(;null!==h;){g=Wc(h);if(null===g)return;k=g.tag;if(5===k||6===k){d=f=g;continue a}h=h.parentNode}}d=d.return}Jb(function(){var d=f,e=xb(c),g=[];
a:{var h=df.get(a);if(void 0!==h){var k=td,n=a;switch(a){case "keypress":if(0===od(c))break a;case "keydown":case "keyup":k=Rd;break;case "focusin":n="focus";k=Fd;break;case "focusout":n="blur";k=Fd;break;case "beforeblur":case "afterblur":k=Fd;break;case "click":if(2===c.button)break a;case "auxclick":case "dblclick":case "mousedown":case "mousemove":case "mouseup":case "mouseout":case "mouseover":case "contextmenu":k=Bd;break;case "drag":case "dragend":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "dragstart":case "drop":k=
Dd;break;case "touchcancel":case "touchend":case "touchmove":case "touchstart":k=Vd;break;case $e:case af:case bf:k=Hd;break;case cf:k=Xd;break;case "scroll":k=vd;break;case "wheel":k=Zd;break;case "copy":case "cut":case "paste":k=Jd;break;case "gotpointercapture":case "lostpointercapture":case "pointercancel":case "pointerdown":case "pointermove":case "pointerout":case "pointerover":case "pointerup":k=Td}var t=0!==(b&4),J=!t&&"scroll"===a,x=t?null!==h?h+"Capture":null:h;t=[];for(var w=d,u;null!==
w;){u=w;var F=u.stateNode;5===u.tag&&null!==F&&(u=F,null!==x&&(F=Kb(w,x),null!=F&&t.push(tf(w,F,u))));if(J)break;w=w.return}0<t.length&&(h=new k(h,n,null,c,e),g.push({event:h,listeners:t}))}}if(0===(b&7)){a:{h="mouseover"===a||"pointerover"===a;k="mouseout"===a||"pointerout"===a;if(h&&c!==wb&&(n=c.relatedTarget||c.fromElement)&&(Wc(n)||n[uf]))break a;if(k||h){h=e.window===e?e:(h=e.ownerDocument)?h.defaultView||h.parentWindow:window;if(k){if(n=c.relatedTarget||c.toElement,k=d,n=n?Wc(n):null,null!==
n&&(J=Vb(n),n!==J||5!==n.tag&&6!==n.tag))n=null}else k=null,n=d;if(k!==n){t=Bd;F="onMouseLeave";x="onMouseEnter";w="mouse";if("pointerout"===a||"pointerover"===a)t=Td,F="onPointerLeave",x="onPointerEnter",w="pointer";J=null==k?h:ue(k);u=null==n?h:ue(n);h=new t(F,w+"leave",k,c,e);h.target=J;h.relatedTarget=u;F=null;Wc(e)===d&&(t=new t(x,w+"enter",n,c,e),t.target=u,t.relatedTarget=J,F=t);J=F;if(k&&n)b:{t=k;x=n;w=0;for(u=t;u;u=vf(u))w++;u=0;for(F=x;F;F=vf(F))u++;for(;0<w-u;)t=vf(t),w--;for(;0<u-w;)x=
vf(x),u--;for(;w--;){if(t===x||null!==x&&t===x.alternate)break b;t=vf(t);x=vf(x)}t=null}else t=null;null!==k&&wf(g,h,k,t,!1);null!==n&&null!==J&&wf(g,J,n,t,!0)}}}a:{h=d?ue(d):window;k=h.nodeName&&h.nodeName.toLowerCase();if("select"===k||"input"===k&&"file"===h.type)var na=ve;else if(me(h))if(we)na=Fe;else{na=De;var xa=Ce}else(k=h.nodeName)&&"input"===k.toLowerCase()&&("checkbox"===h.type||"radio"===h.type)&&(na=Ee);if(na&&(na=na(a,d))){ne(g,na,c,e);break a}xa&&xa(a,h,d);"focusout"===a&&(xa=h._wrapperState)&&
xa.controlled&&"number"===h.type&&cb(h,"number",h.value)}xa=d?ue(d):window;switch(a){case "focusin":if(me(xa)||"true"===xa.contentEditable)Qe=xa,Re=d,Se=null;break;case "focusout":Se=Re=Qe=null;break;case "mousedown":Te=!0;break;case "contextmenu":case "mouseup":case "dragend":Te=!1;Ue(g,c,e);break;case "selectionchange":if(Pe)break;case "keydown":case "keyup":Ue(g,c,e)}var $a;if(ae)b:{switch(a){case "compositionstart":var ba="onCompositionStart";break b;case "compositionend":ba="onCompositionEnd";
break b;case "compositionupdate":ba="onCompositionUpdate";break b}ba=void 0}else ie?ge(a,c)&&(ba="onCompositionEnd"):"keydown"===a&&229===c.keyCode&&(ba="onCompositionStart");ba&&(de&&"ko"!==c.locale&&(ie||"onCompositionStart"!==ba?"onCompositionEnd"===ba&&ie&&($a=nd()):(kd=e,ld="value"in kd?kd.value:kd.textContent,ie=!0)),xa=oe(d,ba),0<xa.length&&(ba=new Ld(ba,a,null,c,e),g.push({event:ba,listeners:xa}),$a?ba.data=$a:($a=he(c),null!==$a&&(ba.data=$a))));if($a=ce?je(a,c):ke(a,c))d=oe(d,"onBeforeInput"),
0<d.length&&(e=new Ld("onBeforeInput","beforeinput",null,c,e),g.push({event:e,listeners:d}),e.data=$a)}se(g,b)})}function tf(a,b,c){return{instance:a,listener:b,currentTarget:c}}function oe(a,b){for(var c=b+"Capture",d=[];null!==a;){var e=a,f=e.stateNode;5===e.tag&&null!==f&&(e=f,f=Kb(a,c),null!=f&&d.unshift(tf(a,f,e)),f=Kb(a,b),null!=f&&d.push(tf(a,f,e)));a=a.return}return d}function vf(a){if(null===a)return null;do a=a.return;while(a&&5!==a.tag);return a?a:null}
function wf(a,b,c,d,e){for(var f=b._reactName,g=[];null!==c&&c!==d;){var h=c,k=h.alternate,l=h.stateNode;if(null!==k&&k===d)break;5===h.tag&&null!==l&&(h=l,e?(k=Kb(c,f),null!=k&&g.unshift(tf(c,k,h))):e||(k=Kb(c,f),null!=k&&g.push(tf(c,k,h))));c=c.return}0!==g.length&&a.push({event:b,listeners:g})}var xf=/\r\n?/g,yf=/\u0000|\uFFFD/g;function zf(a){return("string"===typeof a?a:""+a).replace(xf,"\n").replace(yf,"")}function Af(a,b,c){b=zf(b);if(zf(a)!==b&&c)throw Error(p(425));}function Bf(){}
var Cf=null,Df=null;function Ef(a,b){return"textarea"===a||"noscript"===a||"string"===typeof b.children||"number"===typeof b.children||"object"===typeof b.dangerouslySetInnerHTML&&null!==b.dangerouslySetInnerHTML&&null!=b.dangerouslySetInnerHTML.__html}
var Ff="function"===typeof setTimeout?setTimeout:void 0,Gf="function"===typeof clearTimeout?clearTimeout:void 0,Hf="function"===typeof Promise?Promise:void 0,Jf="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof Hf?function(a){return Hf.resolve(null).then(a).catch(If)}:Ff;function If(a){setTimeout(function(){throw a;})}
function Kf(a,b){var c=b,d=0;do{var e=c.nextSibling;a.removeChild(c);if(e&&8===e.nodeType)if(c=e.data,"/$"===c){if(0===d){a.removeChild(e);bd(b);return}d--}else"$"!==c&&"$?"!==c&&"$!"!==c||d++;c=e}while(c);bd(b)}function Lf(a){for(;null!=a;a=a.nextSibling){var b=a.nodeType;if(1===b||3===b)break;if(8===b){b=a.data;if("$"===b||"$!"===b||"$?"===b)break;if("/$"===b)return null}}return a}
function Mf(a){a=a.previousSibling;for(var b=0;a;){if(8===a.nodeType){var c=a.data;if("$"===c||"$!"===c||"$?"===c){if(0===b)return a;b--}else"/$"===c&&b++}a=a.previousSibling}return null}var Nf=Math.random().toString(36).slice(2),Of="__reactFiber$"+Nf,Pf="__reactProps$"+Nf,uf="__reactContainer$"+Nf,of="__reactEvents$"+Nf,Qf="__reactListeners$"+Nf,Rf="__reactHandles$"+Nf;
function Wc(a){var b=a[Of];if(b)return b;for(var c=a.parentNode;c;){if(b=c[uf]||c[Of]){c=b.alternate;if(null!==b.child||null!==c&&null!==c.child)for(a=Mf(a);null!==a;){if(c=a[Of])return c;a=Mf(a)}return b}a=c;c=a.parentNode}return null}function Cb(a){a=a[Of]||a[uf];return!a||5!==a.tag&&6!==a.tag&&13!==a.tag&&3!==a.tag?null:a}function ue(a){if(5===a.tag||6===a.tag)return a.stateNode;throw Error(p(33));}function Db(a){return a[Pf]||null}var Sf=[],Tf=-1;function Uf(a){return{current:a}}
function E(a){0>Tf||(a.current=Sf[Tf],Sf[Tf]=null,Tf--)}function G(a,b){Tf++;Sf[Tf]=a.current;a.current=b}var Vf={},H=Uf(Vf),Wf=Uf(!1),Xf=Vf;function Yf(a,b){var c=a.type.contextTypes;if(!c)return Vf;var d=a.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===b)return d.__reactInternalMemoizedMaskedChildContext;var e={},f;for(f in c)e[f]=b[f];d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=b,a.__reactInternalMemoizedMaskedChildContext=e);return e}
function Zf(a){a=a.childContextTypes;return null!==a&&void 0!==a}function $f(){E(Wf);E(H)}function ag(a,b,c){if(H.current!==Vf)throw Error(p(168));G(H,b);G(Wf,c)}function bg(a,b,c){var d=a.stateNode;b=b.childContextTypes;if("function"!==typeof d.getChildContext)return c;d=d.getChildContext();for(var e in d)if(!(e in b))throw Error(p(108,Ra(a)||"Unknown",e));return A({},c,d)}
function cg(a){a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||Vf;Xf=H.current;G(H,a);G(Wf,Wf.current);return!0}function dg(a,b,c){var d=a.stateNode;if(!d)throw Error(p(169));c?(a=bg(a,b,Xf),d.__reactInternalMemoizedMergedChildContext=a,E(Wf),E(H),G(H,a)):E(Wf);G(Wf,c)}var eg=null,fg=!1,gg=!1;function hg(a){null===eg?eg=[a]:eg.push(a)}function ig(a){fg=!0;hg(a)}
function jg(){if(!gg&&null!==eg){gg=!0;var a=0,b=C;try{var c=eg;for(C=1;a<c.length;a++){var d=c[a];do d=d(!0);while(null!==d)}eg=null;fg=!1}catch(e){throw null!==eg&&(eg=eg.slice(a+1)),ac(fc,jg),e;}finally{C=b,gg=!1}}return null}var kg=[],lg=0,mg=null,ng=0,og=[],pg=0,qg=null,rg=1,sg="";function tg(a,b){kg[lg++]=ng;kg[lg++]=mg;mg=a;ng=b}
function ug(a,b,c){og[pg++]=rg;og[pg++]=sg;og[pg++]=qg;qg=a;var d=rg;a=sg;var e=32-oc(d)-1;d&=~(1<<e);c+=1;var f=32-oc(b)+e;if(30<f){var g=e-e%5;f=(d&(1<<g)-1).toString(32);d>>=g;e-=g;rg=1<<32-oc(b)+e|c<<e|d;sg=f+a}else rg=1<<f|c<<e|d,sg=a}function vg(a){null!==a.return&&(tg(a,1),ug(a,1,0))}function wg(a){for(;a===mg;)mg=kg[--lg],kg[lg]=null,ng=kg[--lg],kg[lg]=null;for(;a===qg;)qg=og[--pg],og[pg]=null,sg=og[--pg],og[pg]=null,rg=og[--pg],og[pg]=null}var xg=null,yg=null,I=!1,zg=null;
function Ag(a,b){var c=Bg(5,null,null,0);c.elementType="DELETED";c.stateNode=b;c.return=a;b=a.deletions;null===b?(a.deletions=[c],a.flags|=16):b.push(c)}
function Cg(a,b){switch(a.tag){case 5:var c=a.type;b=1!==b.nodeType||c.toLowerCase()!==b.nodeName.toLowerCase()?null:b;return null!==b?(a.stateNode=b,xg=a,yg=Lf(b.firstChild),!0):!1;case 6:return b=""===a.pendingProps||3!==b.nodeType?null:b,null!==b?(a.stateNode=b,xg=a,yg=null,!0):!1;case 13:return b=8!==b.nodeType?null:b,null!==b?(c=null!==qg?{id:rg,overflow:sg}:null,a.memoizedState={dehydrated:b,treeContext:c,retryLane:1073741824},c=Bg(18,null,null,0),c.stateNode=b,c.return=a,a.child=c,xg=a,yg=
null,!0):!1;default:return!1}}function Dg(a){return 0!==(a.mode&1)&&0===(a.flags&128)}function Eg(a){if(I){var b=yg;if(b){var c=b;if(!Cg(a,b)){if(Dg(a))throw Error(p(418));b=Lf(c.nextSibling);var d=xg;b&&Cg(a,b)?Ag(d,c):(a.flags=a.flags&-4097|2,I=!1,xg=a)}}else{if(Dg(a))throw Error(p(418));a.flags=a.flags&-4097|2;I=!1;xg=a}}}function Fg(a){for(a=a.return;null!==a&&5!==a.tag&&3!==a.tag&&13!==a.tag;)a=a.return;xg=a}
function Gg(a){if(a!==xg)return!1;if(!I)return Fg(a),I=!0,!1;var b;(b=3!==a.tag)&&!(b=5!==a.tag)&&(b=a.type,b="head"!==b&&"body"!==b&&!Ef(a.type,a.memoizedProps));if(b&&(b=yg)){if(Dg(a))throw Hg(),Error(p(418));for(;b;)Ag(a,b),b=Lf(b.nextSibling)}Fg(a);if(13===a.tag){a=a.memoizedState;a=null!==a?a.dehydrated:null;if(!a)throw Error(p(317));a:{a=a.nextSibling;for(b=0;a;){if(8===a.nodeType){var c=a.data;if("/$"===c){if(0===b){yg=Lf(a.nextSibling);break a}b--}else"$"!==c&&"$!"!==c&&"$?"!==c||b++}a=a.nextSibling}yg=
null}}else yg=xg?Lf(a.stateNode.nextSibling):null;return!0}function Hg(){for(var a=yg;a;)a=Lf(a.nextSibling)}function Ig(){yg=xg=null;I=!1}function Jg(a){null===zg?zg=[a]:zg.push(a)}var Kg=ua.ReactCurrentBatchConfig;
function Lg(a,b,c){a=c.ref;if(null!==a&&"function"!==typeof a&&"object"!==typeof a){if(c._owner){c=c._owner;if(c){if(1!==c.tag)throw Error(p(309));var d=c.stateNode}if(!d)throw Error(p(147,a));var e=d,f=""+a;if(null!==b&&null!==b.ref&&"function"===typeof b.ref&&b.ref._stringRef===f)return b.ref;b=function(a){var b=e.refs;null===a?delete b[f]:b[f]=a};b._stringRef=f;return b}if("string"!==typeof a)throw Error(p(284));if(!c._owner)throw Error(p(290,a));}return a}
function Mg(a,b){a=Object.prototype.toString.call(b);throw Error(p(31,"[object Object]"===a?"object with keys {"+Object.keys(b).join(", ")+"}":a));}function Ng(a){var b=a._init;return b(a._payload)}
function Og(a){function b(b,c){if(a){var d=b.deletions;null===d?(b.deletions=[c],b.flags|=16):d.push(c)}}function c(c,d){if(!a)return null;for(;null!==d;)b(c,d),d=d.sibling;return null}function d(a,b){for(a=new Map;null!==b;)null!==b.key?a.set(b.key,b):a.set(b.index,b),b=b.sibling;return a}function e(a,b){a=Pg(a,b);a.index=0;a.sibling=null;return a}function f(b,c,d){b.index=d;if(!a)return b.flags|=1048576,c;d=b.alternate;if(null!==d)return d=d.index,d<c?(b.flags|=2,c):d;b.flags|=2;return c}function g(b){a&&
null===b.alternate&&(b.flags|=2);return b}function h(a,b,c,d){if(null===b||6!==b.tag)return b=Qg(c,a.mode,d),b.return=a,b;b=e(b,c);b.return=a;return b}function k(a,b,c,d){var f=c.type;if(f===ya)return m(a,b,c.props.children,d,c.key);if(null!==b&&(b.elementType===f||"object"===typeof f&&null!==f&&f.$$typeof===Ha&&Ng(f)===b.type))return d=e(b,c.props),d.ref=Lg(a,b,c),d.return=a,d;d=Rg(c.type,c.key,c.props,null,a.mode,d);d.ref=Lg(a,b,c);d.return=a;return d}function l(a,b,c,d){if(null===b||4!==b.tag||
b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation)return b=Sg(c,a.mode,d),b.return=a,b;b=e(b,c.children||[]);b.return=a;return b}function m(a,b,c,d,f){if(null===b||7!==b.tag)return b=Tg(c,a.mode,d,f),b.return=a,b;b=e(b,c);b.return=a;return b}function q(a,b,c){if("string"===typeof b&&""!==b||"number"===typeof b)return b=Qg(""+b,a.mode,c),b.return=a,b;if("object"===typeof b&&null!==b){switch(b.$$typeof){case va:return c=Rg(b.type,b.key,b.props,null,a.mode,c),
c.ref=Lg(a,null,b),c.return=a,c;case wa:return b=Sg(b,a.mode,c),b.return=a,b;case Ha:var d=b._init;return q(a,d(b._payload),c)}if(eb(b)||Ka(b))return b=Tg(b,a.mode,c,null),b.return=a,b;Mg(a,b)}return null}function r(a,b,c,d){var e=null!==b?b.key:null;if("string"===typeof c&&""!==c||"number"===typeof c)return null!==e?null:h(a,b,""+c,d);if("object"===typeof c&&null!==c){switch(c.$$typeof){case va:return c.key===e?k(a,b,c,d):null;case wa:return c.key===e?l(a,b,c,d):null;case Ha:return e=c._init,r(a,
b,e(c._payload),d)}if(eb(c)||Ka(c))return null!==e?null:m(a,b,c,d,null);Mg(a,c)}return null}function y(a,b,c,d,e){if("string"===typeof d&&""!==d||"number"===typeof d)return a=a.get(c)||null,h(b,a,""+d,e);if("object"===typeof d&&null!==d){switch(d.$$typeof){case va:return a=a.get(null===d.key?c:d.key)||null,k(b,a,d,e);case wa:return a=a.get(null===d.key?c:d.key)||null,l(b,a,d,e);case Ha:var f=d._init;return y(a,b,c,f(d._payload),e)}if(eb(d)||Ka(d))return a=a.get(c)||null,m(b,a,d,e,null);Mg(b,d)}return null}
function n(e,g,h,k){for(var l=null,m=null,u=g,w=g=0,x=null;null!==u&&w<h.length;w++){u.index>w?(x=u,u=null):x=u.sibling;var n=r(e,u,h[w],k);if(null===n){null===u&&(u=x);break}a&&u&&null===n.alternate&&b(e,u);g=f(n,g,w);null===m?l=n:m.sibling=n;m=n;u=x}if(w===h.length)return c(e,u),I&&tg(e,w),l;if(null===u){for(;w<h.length;w++)u=q(e,h[w],k),null!==u&&(g=f(u,g,w),null===m?l=u:m.sibling=u,m=u);I&&tg(e,w);return l}for(u=d(e,u);w<h.length;w++)x=y(u,e,w,h[w],k),null!==x&&(a&&null!==x.alternate&&u.delete(null===
x.key?w:x.key),g=f(x,g,w),null===m?l=x:m.sibling=x,m=x);a&&u.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function t(e,g,h,k){var l=Ka(h);if("function"!==typeof l)throw Error(p(150));h=l.call(h);if(null==h)throw Error(p(151));for(var u=l=null,m=g,w=g=0,x=null,n=h.next();null!==m&&!n.done;w++,n=h.next()){m.index>w?(x=m,m=null):x=m.sibling;var t=r(e,m,n.value,k);if(null===t){null===m&&(m=x);break}a&&m&&null===t.alternate&&b(e,m);g=f(t,g,w);null===u?l=t:u.sibling=t;u=t;m=x}if(n.done)return c(e,
m),I&&tg(e,w),l;if(null===m){for(;!n.done;w++,n=h.next())n=q(e,n.value,k),null!==n&&(g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);I&&tg(e,w);return l}for(m=d(e,m);!n.done;w++,n=h.next())n=y(m,e,w,n.value,k),null!==n&&(a&&null!==n.alternate&&m.delete(null===n.key?w:n.key),g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);a&&m.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function J(a,d,f,h){"object"===typeof f&&null!==f&&f.type===ya&&null===f.key&&(f=f.props.children);if("object"===typeof f&&null!==f){switch(f.$$typeof){case va:a:{for(var k=
f.key,l=d;null!==l;){if(l.key===k){k=f.type;if(k===ya){if(7===l.tag){c(a,l.sibling);d=e(l,f.props.children);d.return=a;a=d;break a}}else if(l.elementType===k||"object"===typeof k&&null!==k&&k.$$typeof===Ha&&Ng(k)===l.type){c(a,l.sibling);d=e(l,f.props);d.ref=Lg(a,l,f);d.return=a;a=d;break a}c(a,l);break}else b(a,l);l=l.sibling}f.type===ya?(d=Tg(f.props.children,a.mode,h,f.key),d.return=a,a=d):(h=Rg(f.type,f.key,f.props,null,a.mode,h),h.ref=Lg(a,d,f),h.return=a,a=h)}return g(a);case wa:a:{for(l=f.key;null!==
d;){if(d.key===l)if(4===d.tag&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){c(a,d.sibling);d=e(d,f.children||[]);d.return=a;a=d;break a}else{c(a,d);break}else b(a,d);d=d.sibling}d=Sg(f,a.mode,h);d.return=a;a=d}return g(a);case Ha:return l=f._init,J(a,d,l(f._payload),h)}if(eb(f))return n(a,d,f,h);if(Ka(f))return t(a,d,f,h);Mg(a,f)}return"string"===typeof f&&""!==f||"number"===typeof f?(f=""+f,null!==d&&6===d.tag?(c(a,d.sibling),d=e(d,f),d.return=a,a=d):
(c(a,d),d=Qg(f,a.mode,h),d.return=a,a=d),g(a)):c(a,d)}return J}var Ug=Og(!0),Vg=Og(!1),Wg=Uf(null),Xg=null,Yg=null,Zg=null;function $g(){Zg=Yg=Xg=null}function ah(a){var b=Wg.current;E(Wg);a._currentValue=b}function bh(a,b,c){for(;null!==a;){var d=a.alternate;(a.childLanes&b)!==b?(a.childLanes|=b,null!==d&&(d.childLanes|=b)):null!==d&&(d.childLanes&b)!==b&&(d.childLanes|=b);if(a===c)break;a=a.return}}
function ch(a,b){Xg=a;Zg=Yg=null;a=a.dependencies;null!==a&&null!==a.firstContext&&(0!==(a.lanes&b)&&(dh=!0),a.firstContext=null)}function eh(a){var b=a._currentValue;if(Zg!==a)if(a={context:a,memoizedValue:b,next:null},null===Yg){if(null===Xg)throw Error(p(308));Yg=a;Xg.dependencies={lanes:0,firstContext:a}}else Yg=Yg.next=a;return b}var fh=null;function gh(a){null===fh?fh=[a]:fh.push(a)}
function hh(a,b,c,d){var e=b.interleaved;null===e?(c.next=c,gh(b)):(c.next=e.next,e.next=c);b.interleaved=c;return ih(a,d)}function ih(a,b){a.lanes|=b;var c=a.alternate;null!==c&&(c.lanes|=b);c=a;for(a=a.return;null!==a;)a.childLanes|=b,c=a.alternate,null!==c&&(c.childLanes|=b),c=a,a=a.return;return 3===c.tag?c.stateNode:null}var jh=!1;function kh(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}
function lh(a,b){a=a.updateQueue;b.updateQueue===a&&(b.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects})}function mh(a,b){return{eventTime:a,lane:b,tag:0,payload:null,callback:null,next:null}}
function nh(a,b,c){var d=a.updateQueue;if(null===d)return null;d=d.shared;if(0!==(K&2)){var e=d.pending;null===e?b.next=b:(b.next=e.next,e.next=b);d.pending=b;return ih(a,c)}e=d.interleaved;null===e?(b.next=b,gh(d)):(b.next=e.next,e.next=b);d.interleaved=b;return ih(a,c)}function oh(a,b,c){b=b.updateQueue;if(null!==b&&(b=b.shared,0!==(c&4194240))){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c)}}
function ph(a,b){var c=a.updateQueue,d=a.alternate;if(null!==d&&(d=d.updateQueue,c===d)){var e=null,f=null;c=c.firstBaseUpdate;if(null!==c){do{var g={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};null===f?e=f=g:f=f.next=g;c=c.next}while(null!==c);null===f?e=f=b:f=f.next=b}else e=f=b;c={baseState:d.baseState,firstBaseUpdate:e,lastBaseUpdate:f,shared:d.shared,effects:d.effects};a.updateQueue=c;return}a=c.lastBaseUpdate;null===a?c.firstBaseUpdate=b:a.next=
b;c.lastBaseUpdate=b}
function qh(a,b,c,d){var e=a.updateQueue;jh=!1;var f=e.firstBaseUpdate,g=e.lastBaseUpdate,h=e.shared.pending;if(null!==h){e.shared.pending=null;var k=h,l=k.next;k.next=null;null===g?f=l:g.next=l;g=k;var m=a.alternate;null!==m&&(m=m.updateQueue,h=m.lastBaseUpdate,h!==g&&(null===h?m.firstBaseUpdate=l:h.next=l,m.lastBaseUpdate=k))}if(null!==f){var q=e.baseState;g=0;m=l=k=null;h=f;do{var r=h.lane,y=h.eventTime;if((d&r)===r){null!==m&&(m=m.next={eventTime:y,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,
next:null});a:{var n=a,t=h;r=b;y=c;switch(t.tag){case 1:n=t.payload;if("function"===typeof n){q=n.call(y,q,r);break a}q=n;break a;case 3:n.flags=n.flags&-65537|128;case 0:n=t.payload;r="function"===typeof n?n.call(y,q,r):n;if(null===r||void 0===r)break a;q=A({},q,r);break a;case 2:jh=!0}}null!==h.callback&&0!==h.lane&&(a.flags|=64,r=e.effects,null===r?e.effects=[h]:r.push(h))}else y={eventTime:y,lane:r,tag:h.tag,payload:h.payload,callback:h.callback,next:null},null===m?(l=m=y,k=q):m=m.next=y,g|=r;
h=h.next;if(null===h)if(h=e.shared.pending,null===h)break;else r=h,h=r.next,r.next=null,e.lastBaseUpdate=r,e.shared.pending=null}while(1);null===m&&(k=q);e.baseState=k;e.firstBaseUpdate=l;e.lastBaseUpdate=m;b=e.shared.interleaved;if(null!==b){e=b;do g|=e.lane,e=e.next;while(e!==b)}else null===f&&(e.shared.lanes=0);rh|=g;a.lanes=g;a.memoizedState=q}}
function sh(a,b,c){a=b.effects;b.effects=null;if(null!==a)for(b=0;b<a.length;b++){var d=a[b],e=d.callback;if(null!==e){d.callback=null;d=c;if("function"!==typeof e)throw Error(p(191,e));e.call(d)}}}var th={},uh=Uf(th),vh=Uf(th),wh=Uf(th);function xh(a){if(a===th)throw Error(p(174));return a}
function yh(a,b){G(wh,b);G(vh,a);G(uh,th);a=b.nodeType;switch(a){case 9:case 11:b=(b=b.documentElement)?b.namespaceURI:lb(null,"");break;default:a=8===a?b.parentNode:b,b=a.namespaceURI||null,a=a.tagName,b=lb(b,a)}E(uh);G(uh,b)}function zh(){E(uh);E(vh);E(wh)}function Ah(a){xh(wh.current);var b=xh(uh.current);var c=lb(b,a.type);b!==c&&(G(vh,a),G(uh,c))}function Bh(a){vh.current===a&&(E(uh),E(vh))}var L=Uf(0);
function Ch(a){for(var b=a;null!==b;){if(13===b.tag){var c=b.memoizedState;if(null!==c&&(c=c.dehydrated,null===c||"$?"===c.data||"$!"===c.data))return b}else if(19===b.tag&&void 0!==b.memoizedProps.revealOrder){if(0!==(b.flags&128))return b}else if(null!==b.child){b.child.return=b;b=b.child;continue}if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return null;b=b.return}b.sibling.return=b.return;b=b.sibling}return null}var Dh=[];
function Eh(){for(var a=0;a<Dh.length;a++)Dh[a]._workInProgressVersionPrimary=null;Dh.length=0}var Fh=ua.ReactCurrentDispatcher,Gh=ua.ReactCurrentBatchConfig,Hh=0,M=null,N=null,O=null,Ih=!1,Jh=!1,Kh=0,Lh=0;function P(){throw Error(p(321));}function Mh(a,b){if(null===b)return!1;for(var c=0;c<b.length&&c<a.length;c++)if(!He(a[c],b[c]))return!1;return!0}
function Nh(a,b,c,d,e,f){Hh=f;M=b;b.memoizedState=null;b.updateQueue=null;b.lanes=0;Fh.current=null===a||null===a.memoizedState?Oh:Ph;a=c(d,e);if(Jh){f=0;do{Jh=!1;Kh=0;if(25<=f)throw Error(p(301));f+=1;O=N=null;b.updateQueue=null;Fh.current=Qh;a=c(d,e)}while(Jh)}Fh.current=Rh;b=null!==N&&null!==N.next;Hh=0;O=N=M=null;Ih=!1;if(b)throw Error(p(300));return a}function Sh(){var a=0!==Kh;Kh=0;return a}
function Th(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===O?M.memoizedState=O=a:O=O.next=a;return O}function Uh(){if(null===N){var a=M.alternate;a=null!==a?a.memoizedState:null}else a=N.next;var b=null===O?M.memoizedState:O.next;if(null!==b)O=b,N=a;else{if(null===a)throw Error(p(310));N=a;a={memoizedState:N.memoizedState,baseState:N.baseState,baseQueue:N.baseQueue,queue:N.queue,next:null};null===O?M.memoizedState=O=a:O=O.next=a}return O}
function Vh(a,b){return"function"===typeof b?b(a):b}
function Wh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=N,e=d.baseQueue,f=c.pending;if(null!==f){if(null!==e){var g=e.next;e.next=f.next;f.next=g}d.baseQueue=e=f;c.pending=null}if(null!==e){f=e.next;d=d.baseState;var h=g=null,k=null,l=f;do{var m=l.lane;if((Hh&m)===m)null!==k&&(k=k.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),d=l.hasEagerState?l.eagerState:a(d,l.action);else{var q={lane:m,action:l.action,hasEagerState:l.hasEagerState,
eagerState:l.eagerState,next:null};null===k?(h=k=q,g=d):k=k.next=q;M.lanes|=m;rh|=m}l=l.next}while(null!==l&&l!==f);null===k?g=d:k.next=h;He(d,b.memoizedState)||(dh=!0);b.memoizedState=d;b.baseState=g;b.baseQueue=k;c.lastRenderedState=d}a=c.interleaved;if(null!==a){e=a;do f=e.lane,M.lanes|=f,rh|=f,e=e.next;while(e!==a)}else null===e&&(c.lanes=0);return[b.memoizedState,c.dispatch]}
function Xh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=c.dispatch,e=c.pending,f=b.memoizedState;if(null!==e){c.pending=null;var g=e=e.next;do f=a(f,g.action),g=g.next;while(g!==e);He(f,b.memoizedState)||(dh=!0);b.memoizedState=f;null===b.baseQueue&&(b.baseState=f);c.lastRenderedState=f}return[f,d]}function Yh(){}
function Zh(a,b){var c=M,d=Uh(),e=b(),f=!He(d.memoizedState,e);f&&(d.memoizedState=e,dh=!0);d=d.queue;$h(ai.bind(null,c,d,a),[a]);if(d.getSnapshot!==b||f||null!==O&&O.memoizedState.tag&1){c.flags|=2048;bi(9,ci.bind(null,c,d,e,b),void 0,null);if(null===Q)throw Error(p(349));0!==(Hh&30)||di(c,b,e)}return e}function di(a,b,c){a.flags|=16384;a={getSnapshot:b,value:c};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.stores=[a]):(c=b.stores,null===c?b.stores=[a]:c.push(a))}
function ci(a,b,c,d){b.value=c;b.getSnapshot=d;ei(b)&&fi(a)}function ai(a,b,c){return c(function(){ei(b)&&fi(a)})}function ei(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!He(a,c)}catch(d){return!0}}function fi(a){var b=ih(a,1);null!==b&&gi(b,a,1,-1)}
function hi(a){var b=Th();"function"===typeof a&&(a=a());b.memoizedState=b.baseState=a;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vh,lastRenderedState:a};b.queue=a;a=a.dispatch=ii.bind(null,M,a);return[b.memoizedState,a]}
function bi(a,b,c,d){a={tag:a,create:b,destroy:c,deps:d,next:null};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.lastEffect=a.next=a):(c=b.lastEffect,null===c?b.lastEffect=a.next=a:(d=c.next,c.next=a,a.next=d,b.lastEffect=a));return a}function ji(){return Uh().memoizedState}function ki(a,b,c,d){var e=Th();M.flags|=a;e.memoizedState=bi(1|b,c,void 0,void 0===d?null:d)}
function li(a,b,c,d){var e=Uh();d=void 0===d?null:d;var f=void 0;if(null!==N){var g=N.memoizedState;f=g.destroy;if(null!==d&&Mh(d,g.deps)){e.memoizedState=bi(b,c,f,d);return}}M.flags|=a;e.memoizedState=bi(1|b,c,f,d)}function mi(a,b){return ki(8390656,8,a,b)}function $h(a,b){return li(2048,8,a,b)}function ni(a,b){return li(4,2,a,b)}function oi(a,b){return li(4,4,a,b)}
function pi(a,b){if("function"===typeof b)return a=a(),b(a),function(){b(null)};if(null!==b&&void 0!==b)return a=a(),b.current=a,function(){b.current=null}}function qi(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return li(4,4,pi.bind(null,b,a),c)}function ri(){}function si(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];c.memoizedState=[a,b];return a}
function ti(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];a=a();c.memoizedState=[a,b];return a}function ui(a,b,c){if(0===(Hh&21))return a.baseState&&(a.baseState=!1,dh=!0),a.memoizedState=c;He(c,b)||(c=yc(),M.lanes|=c,rh|=c,a.baseState=!0);return b}function vi(a,b){var c=C;C=0!==c&&4>c?c:4;a(!0);var d=Gh.transition;Gh.transition={};try{a(!1),b()}finally{C=c,Gh.transition=d}}function wi(){return Uh().memoizedState}
function xi(a,b,c){var d=yi(a);c={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(zi(a))Ai(b,c);else if(c=hh(a,b,c,d),null!==c){var e=R();gi(c,a,d,e);Bi(c,b,d)}}
function ii(a,b,c){var d=yi(a),e={lane:d,action:c,hasEagerState:!1,eagerState:null,next:null};if(zi(a))Ai(b,e);else{var f=a.alternate;if(0===a.lanes&&(null===f||0===f.lanes)&&(f=b.lastRenderedReducer,null!==f))try{var g=b.lastRenderedState,h=f(g,c);e.hasEagerState=!0;e.eagerState=h;if(He(h,g)){var k=b.interleaved;null===k?(e.next=e,gh(b)):(e.next=k.next,k.next=e);b.interleaved=e;return}}catch(l){}finally{}c=hh(a,b,e,d);null!==c&&(e=R(),gi(c,a,d,e),Bi(c,b,d))}}
function zi(a){var b=a.alternate;return a===M||null!==b&&b===M}function Ai(a,b){Jh=Ih=!0;var c=a.pending;null===c?b.next=b:(b.next=c.next,c.next=b);a.pending=b}function Bi(a,b,c){if(0!==(c&4194240)){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c)}}
var Rh={readContext:eh,useCallback:P,useContext:P,useEffect:P,useImperativeHandle:P,useInsertionEffect:P,useLayoutEffect:P,useMemo:P,useReducer:P,useRef:P,useState:P,useDebugValue:P,useDeferredValue:P,useTransition:P,useMutableSource:P,useSyncExternalStore:P,useId:P,unstable_isNewReconciler:!1},Oh={readContext:eh,useCallback:function(a,b){Th().memoizedState=[a,void 0===b?null:b];return a},useContext:eh,useEffect:mi,useImperativeHandle:function(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return ki(4194308,
4,pi.bind(null,b,a),c)},useLayoutEffect:function(a,b){return ki(4194308,4,a,b)},useInsertionEffect:function(a,b){return ki(4,2,a,b)},useMemo:function(a,b){var c=Th();b=void 0===b?null:b;a=a();c.memoizedState=[a,b];return a},useReducer:function(a,b,c){var d=Th();b=void 0!==c?c(b):b;d.memoizedState=d.baseState=b;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:b};d.queue=a;a=a.dispatch=xi.bind(null,M,a);return[d.memoizedState,a]},useRef:function(a){var b=
Th();a={current:a};return b.memoizedState=a},useState:hi,useDebugValue:ri,useDeferredValue:function(a){return Th().memoizedState=a},useTransition:function(){var a=hi(!1),b=a[0];a=vi.bind(null,a[1]);Th().memoizedState=a;return[b,a]},useMutableSource:function(){},useSyncExternalStore:function(a,b,c){var d=M,e=Th();if(I){if(void 0===c)throw Error(p(407));c=c()}else{c=b();if(null===Q)throw Error(p(349));0!==(Hh&30)||di(d,b,c)}e.memoizedState=c;var f={value:c,getSnapshot:b};e.queue=f;mi(ai.bind(null,d,
f,a),[a]);d.flags|=2048;bi(9,ci.bind(null,d,f,c,b),void 0,null);return c},useId:function(){var a=Th(),b=Q.identifierPrefix;if(I){var c=sg;var d=rg;c=(d&~(1<<32-oc(d)-1)).toString(32)+c;b=":"+b+"R"+c;c=Kh++;0<c&&(b+="H"+c.toString(32));b+=":"}else c=Lh++,b=":"+b+"r"+c.toString(32)+":";return a.memoizedState=b},unstable_isNewReconciler:!1},Ph={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Wh,useRef:ji,useState:function(){return Wh(Vh)},
useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return ui(b,N.memoizedState,a)},useTransition:function(){var a=Wh(Vh)[0],b=Uh().memoizedState;return[a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:!1},Qh={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Xh,useRef:ji,useState:function(){return Xh(Vh)},useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return null===
N?b.memoizedState=a:ui(b,N.memoizedState,a)},useTransition:function(){var a=Xh(Vh)[0],b=Uh().memoizedState;return[a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:!1};function Ci(a,b){if(a&&a.defaultProps){b=A({},b);a=a.defaultProps;for(var c in a)void 0===b[c]&&(b[c]=a[c]);return b}return b}function Di(a,b,c,d){b=a.memoizedState;c=c(d,b);c=null===c||void 0===c?b:A({},b,c);a.memoizedState=c;0===a.lanes&&(a.updateQueue.baseState=c)}
var Ei={isMounted:function(a){return(a=a._reactInternals)?Vb(a)===a:!1},enqueueSetState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e))},enqueueReplaceState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.tag=1;f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e))},enqueueForceUpdate:function(a,b){a=a._reactInternals;var c=R(),d=
yi(a),e=mh(c,d);e.tag=2;void 0!==b&&null!==b&&(e.callback=b);b=nh(a,e,d);null!==b&&(gi(b,a,d,c),oh(b,a,d))}};function Fi(a,b,c,d,e,f,g){a=a.stateNode;return"function"===typeof a.shouldComponentUpdate?a.shouldComponentUpdate(d,f,g):b.prototype&&b.prototype.isPureReactComponent?!Ie(c,d)||!Ie(e,f):!0}
function Gi(a,b,c){var d=!1,e=Vf;var f=b.contextType;"object"===typeof f&&null!==f?f=eh(f):(e=Zf(b)?Xf:H.current,d=b.contextTypes,f=(d=null!==d&&void 0!==d)?Yf(a,e):Vf);b=new b(c,f);a.memoizedState=null!==b.state&&void 0!==b.state?b.state:null;b.updater=Ei;a.stateNode=b;b._reactInternals=a;d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=e,a.__reactInternalMemoizedMaskedChildContext=f);return b}
function Hi(a,b,c,d){a=b.state;"function"===typeof b.componentWillReceiveProps&&b.componentWillReceiveProps(c,d);"function"===typeof b.UNSAFE_componentWillReceiveProps&&b.UNSAFE_componentWillReceiveProps(c,d);b.state!==a&&Ei.enqueueReplaceState(b,b.state,null)}
function Ii(a,b,c,d){var e=a.stateNode;e.props=c;e.state=a.memoizedState;e.refs={};kh(a);var f=b.contextType;"object"===typeof f&&null!==f?e.context=eh(f):(f=Zf(b)?Xf:H.current,e.context=Yf(a,f));e.state=a.memoizedState;f=b.getDerivedStateFromProps;"function"===typeof f&&(Di(a,b,f,c),e.state=a.memoizedState);"function"===typeof b.getDerivedStateFromProps||"function"===typeof e.getSnapshotBeforeUpdate||"function"!==typeof e.UNSAFE_componentWillMount&&"function"!==typeof e.componentWillMount||(b=e.state,
"function"===typeof e.componentWillMount&&e.componentWillMount(),"function"===typeof e.UNSAFE_componentWillMount&&e.UNSAFE_componentWillMount(),b!==e.state&&Ei.enqueueReplaceState(e,e.state,null),qh(a,c,e,d),e.state=a.memoizedState);"function"===typeof e.componentDidMount&&(a.flags|=4194308)}function Ji(a,b){try{var c="",d=b;do c+=Pa(d),d=d.return;while(d);var e=c}catch(f){e="\nError generating stack: "+f.message+"\n"+f.stack}return{value:a,source:b,stack:e,digest:null}}
function Ki(a,b,c){return{value:a,source:null,stack:null!=c?c:null,digest:null!=b?b:null}}function Li(a,b){try{console.error(b.value)}catch(c){setTimeout(function(){throw c;})}}var Mi="function"===typeof WeakMap?WeakMap:Map;function Ni(a,b,c){c=mh(-1,c);c.tag=3;c.payload={element:null};var d=b.value;c.callback=function(){Oi||(Oi=!0,Pi=d);Li(a,b)};return c}
function Qi(a,b,c){c=mh(-1,c);c.tag=3;var d=a.type.getDerivedStateFromError;if("function"===typeof d){var e=b.value;c.payload=function(){return d(e)};c.callback=function(){Li(a,b)}}var f=a.stateNode;null!==f&&"function"===typeof f.componentDidCatch&&(c.callback=function(){Li(a,b);"function"!==typeof d&&(null===Ri?Ri=new Set([this]):Ri.add(this));var c=b.stack;this.componentDidCatch(b.value,{componentStack:null!==c?c:""})});return c}
function Si(a,b,c){var d=a.pingCache;if(null===d){d=a.pingCache=new Mi;var e=new Set;d.set(b,e)}else e=d.get(b),void 0===e&&(e=new Set,d.set(b,e));e.has(c)||(e.add(c),a=Ti.bind(null,a,b,c),b.then(a,a))}function Ui(a){do{var b;if(b=13===a.tag)b=a.memoizedState,b=null!==b?null!==b.dehydrated?!0:!1:!0;if(b)return a;a=a.return}while(null!==a);return null}
function Vi(a,b,c,d,e){if(0===(a.mode&1))return a===b?a.flags|=65536:(a.flags|=128,c.flags|=131072,c.flags&=-52805,1===c.tag&&(null===c.alternate?c.tag=17:(b=mh(-1,1),b.tag=2,nh(c,b,1))),c.lanes|=1),a;a.flags|=65536;a.lanes=e;return a}var Wi=ua.ReactCurrentOwner,dh=!1;function Xi(a,b,c,d){b.child=null===a?Vg(b,null,c,d):Ug(b,a.child,c,d)}
function Yi(a,b,c,d,e){c=c.render;var f=b.ref;ch(b,e);d=Nh(a,b,c,d,f,e);c=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&c&&vg(b);b.flags|=1;Xi(a,b,d,e);return b.child}
function $i(a,b,c,d,e){if(null===a){var f=c.type;if("function"===typeof f&&!aj(f)&&void 0===f.defaultProps&&null===c.compare&&void 0===c.defaultProps)return b.tag=15,b.type=f,bj(a,b,f,d,e);a=Rg(c.type,null,d,b,b.mode,e);a.ref=b.ref;a.return=b;return b.child=a}f=a.child;if(0===(a.lanes&e)){var g=f.memoizedProps;c=c.compare;c=null!==c?c:Ie;if(c(g,d)&&a.ref===b.ref)return Zi(a,b,e)}b.flags|=1;a=Pg(f,d);a.ref=b.ref;a.return=b;return b.child=a}
function bj(a,b,c,d,e){if(null!==a){var f=a.memoizedProps;if(Ie(f,d)&&a.ref===b.ref)if(dh=!1,b.pendingProps=d=f,0!==(a.lanes&e))0!==(a.flags&131072)&&(dh=!0);else return b.lanes=a.lanes,Zi(a,b,e)}return cj(a,b,c,d,e)}
function dj(a,b,c){var d=b.pendingProps,e=d.children,f=null!==a?a.memoizedState:null;if("hidden"===d.mode)if(0===(b.mode&1))b.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(ej,fj),fj|=c;else{if(0===(c&1073741824))return a=null!==f?f.baseLanes|c:c,b.lanes=b.childLanes=1073741824,b.memoizedState={baseLanes:a,cachePool:null,transitions:null},b.updateQueue=null,G(ej,fj),fj|=a,null;b.memoizedState={baseLanes:0,cachePool:null,transitions:null};d=null!==f?f.baseLanes:c;G(ej,fj);fj|=d}else null!==
f?(d=f.baseLanes|c,b.memoizedState=null):d=c,G(ej,fj),fj|=d;Xi(a,b,e,c);return b.child}function gj(a,b){var c=b.ref;if(null===a&&null!==c||null!==a&&a.ref!==c)b.flags|=512,b.flags|=2097152}function cj(a,b,c,d,e){var f=Zf(c)?Xf:H.current;f=Yf(b,f);ch(b,e);c=Nh(a,b,c,d,f,e);d=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&d&&vg(b);b.flags|=1;Xi(a,b,c,e);return b.child}
function hj(a,b,c,d,e){if(Zf(c)){var f=!0;cg(b)}else f=!1;ch(b,e);if(null===b.stateNode)ij(a,b),Gi(b,c,d),Ii(b,c,d,e),d=!0;else if(null===a){var g=b.stateNode,h=b.memoizedProps;g.props=h;var k=g.context,l=c.contextType;"object"===typeof l&&null!==l?l=eh(l):(l=Zf(c)?Xf:H.current,l=Yf(b,l));var m=c.getDerivedStateFromProps,q="function"===typeof m||"function"===typeof g.getSnapshotBeforeUpdate;q||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||
(h!==d||k!==l)&&Hi(b,g,d,l);jh=!1;var r=b.memoizedState;g.state=r;qh(b,d,g,e);k=b.memoizedState;h!==d||r!==k||Wf.current||jh?("function"===typeof m&&(Di(b,c,m,d),k=b.memoizedState),(h=jh||Fi(b,c,h,d,r,k,l))?(q||"function"!==typeof g.UNSAFE_componentWillMount&&"function"!==typeof g.componentWillMount||("function"===typeof g.componentWillMount&&g.componentWillMount(),"function"===typeof g.UNSAFE_componentWillMount&&g.UNSAFE_componentWillMount()),"function"===typeof g.componentDidMount&&(b.flags|=4194308)):
("function"===typeof g.componentDidMount&&(b.flags|=4194308),b.memoizedProps=d,b.memoizedState=k),g.props=d,g.state=k,g.context=l,d=h):("function"===typeof g.componentDidMount&&(b.flags|=4194308),d=!1)}else{g=b.stateNode;lh(a,b);h=b.memoizedProps;l=b.type===b.elementType?h:Ci(b.type,h);g.props=l;q=b.pendingProps;r=g.context;k=c.contextType;"object"===typeof k&&null!==k?k=eh(k):(k=Zf(c)?Xf:H.current,k=Yf(b,k));var y=c.getDerivedStateFromProps;(m="function"===typeof y||"function"===typeof g.getSnapshotBeforeUpdate)||
"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==q||r!==k)&&Hi(b,g,d,k);jh=!1;r=b.memoizedState;g.state=r;qh(b,d,g,e);var n=b.memoizedState;h!==q||r!==n||Wf.current||jh?("function"===typeof y&&(Di(b,c,y,d),n=b.memoizedState),(l=jh||Fi(b,c,l,d,r,n,k)||!1)?(m||"function"!==typeof g.UNSAFE_componentWillUpdate&&"function"!==typeof g.componentWillUpdate||("function"===typeof g.componentWillUpdate&&g.componentWillUpdate(d,n,k),"function"===typeof g.UNSAFE_componentWillUpdate&&
g.UNSAFE_componentWillUpdate(d,n,k)),"function"===typeof g.componentDidUpdate&&(b.flags|=4),"function"===typeof g.getSnapshotBeforeUpdate&&(b.flags|=1024)):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),b.memoizedProps=d,b.memoizedState=n),g.props=d,g.state=n,g.context=k,d=l):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===
a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),d=!1)}return jj(a,b,c,d,f,e)}
function jj(a,b,c,d,e,f){gj(a,b);var g=0!==(b.flags&128);if(!d&&!g)return e&&dg(b,c,!1),Zi(a,b,f);d=b.stateNode;Wi.current=b;var h=g&&"function"!==typeof c.getDerivedStateFromError?null:d.render();b.flags|=1;null!==a&&g?(b.child=Ug(b,a.child,null,f),b.child=Ug(b,null,h,f)):Xi(a,b,h,f);b.memoizedState=d.state;e&&dg(b,c,!0);return b.child}function kj(a){var b=a.stateNode;b.pendingContext?ag(a,b.pendingContext,b.pendingContext!==b.context):b.context&&ag(a,b.context,!1);yh(a,b.containerInfo)}
function lj(a,b,c,d,e){Ig();Jg(e);b.flags|=256;Xi(a,b,c,d);return b.child}var mj={dehydrated:null,treeContext:null,retryLane:0};function nj(a){return{baseLanes:a,cachePool:null,transitions:null}}
function oj(a,b,c){var d=b.pendingProps,e=L.current,f=!1,g=0!==(b.flags&128),h;(h=g)||(h=null!==a&&null===a.memoizedState?!1:0!==(e&2));if(h)f=!0,b.flags&=-129;else if(null===a||null!==a.memoizedState)e|=1;G(L,e&1);if(null===a){Eg(b);a=b.memoizedState;if(null!==a&&(a=a.dehydrated,null!==a))return 0===(b.mode&1)?b.lanes=1:"$!"===a.data?b.lanes=8:b.lanes=1073741824,null;g=d.children;a=d.fallback;return f?(d=b.mode,f=b.child,g={mode:"hidden",children:g},0===(d&1)&&null!==f?(f.childLanes=0,f.pendingProps=
g):f=pj(g,d,0,null),a=Tg(a,d,c,null),f.return=b,a.return=b,f.sibling=a,b.child=f,b.child.memoizedState=nj(c),b.memoizedState=mj,a):qj(b,g)}e=a.memoizedState;if(null!==e&&(h=e.dehydrated,null!==h))return rj(a,b,g,d,h,e,c);if(f){f=d.fallback;g=b.mode;e=a.child;h=e.sibling;var k={mode:"hidden",children:d.children};0===(g&1)&&b.child!==e?(d=b.child,d.childLanes=0,d.pendingProps=k,b.deletions=null):(d=Pg(e,k),d.subtreeFlags=e.subtreeFlags&14680064);null!==h?f=Pg(h,f):(f=Tg(f,g,c,null),f.flags|=2);f.return=
b;d.return=b;d.sibling=f;b.child=d;d=f;f=b.child;g=a.child.memoizedState;g=null===g?nj(c):{baseLanes:g.baseLanes|c,cachePool:null,transitions:g.transitions};f.memoizedState=g;f.childLanes=a.childLanes&~c;b.memoizedState=mj;return d}f=a.child;a=f.sibling;d=Pg(f,{mode:"visible",children:d.children});0===(b.mode&1)&&(d.lanes=c);d.return=b;d.sibling=null;null!==a&&(c=b.deletions,null===c?(b.deletions=[a],b.flags|=16):c.push(a));b.child=d;b.memoizedState=null;return d}
function qj(a,b){b=pj({mode:"visible",children:b},a.mode,0,null);b.return=a;return a.child=b}function sj(a,b,c,d){null!==d&&Jg(d);Ug(b,a.child,null,c);a=qj(b,b.pendingProps.children);a.flags|=2;b.memoizedState=null;return a}
function rj(a,b,c,d,e,f,g){if(c){if(b.flags&256)return b.flags&=-257,d=Ki(Error(p(422))),sj(a,b,g,d);if(null!==b.memoizedState)return b.child=a.child,b.flags|=128,null;f=d.fallback;e=b.mode;d=pj({mode:"visible",children:d.children},e,0,null);f=Tg(f,e,g,null);f.flags|=2;d.return=b;f.return=b;d.sibling=f;b.child=d;0!==(b.mode&1)&&Ug(b,a.child,null,g);b.child.memoizedState=nj(g);b.memoizedState=mj;return f}if(0===(b.mode&1))return sj(a,b,g,null);if("$!"===e.data){d=e.nextSibling&&e.nextSibling.dataset;
if(d)var h=d.dgst;d=h;f=Error(p(419));d=Ki(f,d,void 0);return sj(a,b,g,d)}h=0!==(g&a.childLanes);if(dh||h){d=Q;if(null!==d){switch(g&-g){case 4:e=2;break;case 16:e=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:e=32;break;case 536870912:e=268435456;break;default:e=0}e=0!==(e&(d.suspendedLanes|g))?0:e;
0!==e&&e!==f.retryLane&&(f.retryLane=e,ih(a,e),gi(d,a,e,-1))}tj();d=Ki(Error(p(421)));return sj(a,b,g,d)}if("$?"===e.data)return b.flags|=128,b.child=a.child,b=uj.bind(null,a),e._reactRetry=b,null;a=f.treeContext;yg=Lf(e.nextSibling);xg=b;I=!0;zg=null;null!==a&&(og[pg++]=rg,og[pg++]=sg,og[pg++]=qg,rg=a.id,sg=a.overflow,qg=b);b=qj(b,d.children);b.flags|=4096;return b}function vj(a,b,c){a.lanes|=b;var d=a.alternate;null!==d&&(d.lanes|=b);bh(a.return,b,c)}
function wj(a,b,c,d,e){var f=a.memoizedState;null===f?a.memoizedState={isBackwards:b,rendering:null,renderingStartTime:0,last:d,tail:c,tailMode:e}:(f.isBackwards=b,f.rendering=null,f.renderingStartTime=0,f.last=d,f.tail=c,f.tailMode=e)}
function xj(a,b,c){var d=b.pendingProps,e=d.revealOrder,f=d.tail;Xi(a,b,d.children,c);d=L.current;if(0!==(d&2))d=d&1|2,b.flags|=128;else{if(null!==a&&0!==(a.flags&128))a:for(a=b.child;null!==a;){if(13===a.tag)null!==a.memoizedState&&vj(a,c,b);else if(19===a.tag)vj(a,c,b);else if(null!==a.child){a.child.return=a;a=a.child;continue}if(a===b)break a;for(;null===a.sibling;){if(null===a.return||a.return===b)break a;a=a.return}a.sibling.return=a.return;a=a.sibling}d&=1}G(L,d);if(0===(b.mode&1))b.memoizedState=
null;else switch(e){case "forwards":c=b.child;for(e=null;null!==c;)a=c.alternate,null!==a&&null===Ch(a)&&(e=c),c=c.sibling;c=e;null===c?(e=b.child,b.child=null):(e=c.sibling,c.sibling=null);wj(b,!1,e,c,f);break;case "backwards":c=null;e=b.child;for(b.child=null;null!==e;){a=e.alternate;if(null!==a&&null===Ch(a)){b.child=e;break}a=e.sibling;e.sibling=c;c=e;e=a}wj(b,!0,c,null,f);break;case "together":wj(b,!1,null,null,void 0);break;default:b.memoizedState=null}return b.child}
function ij(a,b){0===(b.mode&1)&&null!==a&&(a.alternate=null,b.alternate=null,b.flags|=2)}function Zi(a,b,c){null!==a&&(b.dependencies=a.dependencies);rh|=b.lanes;if(0===(c&b.childLanes))return null;if(null!==a&&b.child!==a.child)throw Error(p(153));if(null!==b.child){a=b.child;c=Pg(a,a.pendingProps);b.child=c;for(c.return=b;null!==a.sibling;)a=a.sibling,c=c.sibling=Pg(a,a.pendingProps),c.return=b;c.sibling=null}return b.child}
function yj(a,b,c){switch(b.tag){case 3:kj(b);Ig();break;case 5:Ah(b);break;case 1:Zf(b.type)&&cg(b);break;case 4:yh(b,b.stateNode.containerInfo);break;case 10:var d=b.type._context,e=b.memoizedProps.value;G(Wg,d._currentValue);d._currentValue=e;break;case 13:d=b.memoizedState;if(null!==d){if(null!==d.dehydrated)return G(L,L.current&1),b.flags|=128,null;if(0!==(c&b.child.childLanes))return oj(a,b,c);G(L,L.current&1);a=Zi(a,b,c);return null!==a?a.sibling:null}G(L,L.current&1);break;case 19:d=0!==(c&
b.childLanes);if(0!==(a.flags&128)){if(d)return xj(a,b,c);b.flags|=128}e=b.memoizedState;null!==e&&(e.rendering=null,e.tail=null,e.lastEffect=null);G(L,L.current);if(d)break;else return null;case 22:case 23:return b.lanes=0,dj(a,b,c)}return Zi(a,b,c)}var zj,Aj,Bj,Cj;
zj=function(a,b){for(var c=b.child;null!==c;){if(5===c.tag||6===c.tag)a.appendChild(c.stateNode);else if(4!==c.tag&&null!==c.child){c.child.return=c;c=c.child;continue}if(c===b)break;for(;null===c.sibling;){if(null===c.return||c.return===b)return;c=c.return}c.sibling.return=c.return;c=c.sibling}};Aj=function(){};
Bj=function(a,b,c,d){var e=a.memoizedProps;if(e!==d){a=b.stateNode;xh(uh.current);var f=null;switch(c){case "input":e=Ya(a,e);d=Ya(a,d);f=[];break;case "select":e=A({},e,{value:void 0});d=A({},d,{value:void 0});f=[];break;case "textarea":e=gb(a,e);d=gb(a,d);f=[];break;default:"function"!==typeof e.onClick&&"function"===typeof d.onClick&&(a.onclick=Bf)}ub(c,d);var g;c=null;for(l in e)if(!d.hasOwnProperty(l)&&e.hasOwnProperty(l)&&null!=e[l])if("style"===l){var h=e[l];for(g in h)h.hasOwnProperty(g)&&
(c||(c={}),c[g]="")}else"dangerouslySetInnerHTML"!==l&&"children"!==l&&"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&"autoFocus"!==l&&(ea.hasOwnProperty(l)?f||(f=[]):(f=f||[]).push(l,null));for(l in d){var k=d[l];h=null!=e?e[l]:void 0;if(d.hasOwnProperty(l)&&k!==h&&(null!=k||null!=h))if("style"===l)if(h){for(g in h)!h.hasOwnProperty(g)||k&&k.hasOwnProperty(g)||(c||(c={}),c[g]="");for(g in k)k.hasOwnProperty(g)&&h[g]!==k[g]&&(c||(c={}),c[g]=k[g])}else c||(f||(f=[]),f.push(l,
c)),c=k;else"dangerouslySetInnerHTML"===l?(k=k?k.__html:void 0,h=h?h.__html:void 0,null!=k&&h!==k&&(f=f||[]).push(l,k)):"children"===l?"string"!==typeof k&&"number"!==typeof k||(f=f||[]).push(l,""+k):"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&(ea.hasOwnProperty(l)?(null!=k&&"onScroll"===l&&D("scroll",a),f||h===k||(f=[])):(f=f||[]).push(l,k))}c&&(f=f||[]).push("style",c);var l=f;if(b.updateQueue=l)b.flags|=4}};Cj=function(a,b,c,d){c!==d&&(b.flags|=4)};
function Dj(a,b){if(!I)switch(a.tailMode){case "hidden":b=a.tail;for(var c=null;null!==b;)null!==b.alternate&&(c=b),b=b.sibling;null===c?a.tail=null:c.sibling=null;break;case "collapsed":c=a.tail;for(var d=null;null!==c;)null!==c.alternate&&(d=c),c=c.sibling;null===d?b||null===a.tail?a.tail=null:a.tail.sibling=null:d.sibling=null}}
function S(a){var b=null!==a.alternate&&a.alternate.child===a.child,c=0,d=0;if(b)for(var e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags&14680064,d|=e.flags&14680064,e.return=a,e=e.sibling;else for(e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags,d|=e.flags,e.return=a,e=e.sibling;a.subtreeFlags|=d;a.childLanes=c;return b}
function Ej(a,b,c){var d=b.pendingProps;wg(b);switch(b.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return S(b),null;case 1:return Zf(b.type)&&$f(),S(b),null;case 3:d=b.stateNode;zh();E(Wf);E(H);Eh();d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null);if(null===a||null===a.child)Gg(b)?b.flags|=4:null===a||a.memoizedState.isDehydrated&&0===(b.flags&256)||(b.flags|=1024,null!==zg&&(Fj(zg),zg=null));Aj(a,b);S(b);return null;case 5:Bh(b);var e=xh(wh.current);
c=b.type;if(null!==a&&null!=b.stateNode)Bj(a,b,c,d,e),a.ref!==b.ref&&(b.flags|=512,b.flags|=2097152);else{if(!d){if(null===b.stateNode)throw Error(p(166));S(b);return null}a=xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.type;var f=b.memoizedProps;d[Of]=b;d[Pf]=f;a=0!==(b.mode&1);switch(c){case "dialog":D("cancel",d);D("close",d);break;case "iframe":case "object":case "embed":D("load",d);break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],d);break;case "source":D("error",d);break;case "img":case "image":case "link":D("error",
d);D("load",d);break;case "details":D("toggle",d);break;case "input":Za(d,f);D("invalid",d);break;case "select":d._wrapperState={wasMultiple:!!f.multiple};D("invalid",d);break;case "textarea":hb(d,f),D("invalid",d)}ub(c,f);e=null;for(var g in f)if(f.hasOwnProperty(g)){var h=f[g];"children"===g?"string"===typeof h?d.textContent!==h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,h,a),e=["children",h]):"number"===typeof h&&d.textContent!==""+h&&(!0!==f.suppressHydrationWarning&&Af(d.textContent,
h,a),e=["children",""+h]):ea.hasOwnProperty(g)&&null!=h&&"onScroll"===g&&D("scroll",d)}switch(c){case "input":Va(d);db(d,f,!0);break;case "textarea":Va(d);jb(d);break;case "select":case "option":break;default:"function"===typeof f.onClick&&(d.onclick=Bf)}d=e;b.updateQueue=d;null!==d&&(b.flags|=4)}else{g=9===e.nodeType?e:e.ownerDocument;"http://www.w3.org/1999/xhtml"===a&&(a=kb(c));"http://www.w3.org/1999/xhtml"===a?"script"===c?(a=g.createElement("div"),a.innerHTML="<script>\x3c/script>",a=a.removeChild(a.firstChild)):
"string"===typeof d.is?a=g.createElement(c,{is:d.is}):(a=g.createElement(c),"select"===c&&(g=a,d.multiple?g.multiple=!0:d.size&&(g.size=d.size))):a=g.createElementNS(a,c);a[Of]=b;a[Pf]=d;zj(a,b,!1,!1);b.stateNode=a;a:{g=vb(c,d);switch(c){case "dialog":D("cancel",a);D("close",a);e=d;break;case "iframe":case "object":case "embed":D("load",a);e=d;break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],a);e=d;break;case "source":D("error",a);e=d;break;case "img":case "image":case "link":D("error",
a);D("load",a);e=d;break;case "details":D("toggle",a);e=d;break;case "input":Za(a,d);e=Ya(a,d);D("invalid",a);break;case "option":e=d;break;case "select":a._wrapperState={wasMultiple:!!d.multiple};e=A({},d,{value:void 0});D("invalid",a);break;case "textarea":hb(a,d);e=gb(a,d);D("invalid",a);break;default:e=d}ub(c,e);h=e;for(f in h)if(h.hasOwnProperty(f)){var k=h[f];"style"===f?sb(a,k):"dangerouslySetInnerHTML"===f?(k=k?k.__html:void 0,null!=k&&nb(a,k)):"children"===f?"string"===typeof k?("textarea"!==
c||""!==k)&&ob(a,k):"number"===typeof k&&ob(a,""+k):"suppressContentEditableWarning"!==f&&"suppressHydrationWarning"!==f&&"autoFocus"!==f&&(ea.hasOwnProperty(f)?null!=k&&"onScroll"===f&&D("scroll",a):null!=k&&ta(a,f,k,g))}switch(c){case "input":Va(a);db(a,d,!1);break;case "textarea":Va(a);jb(a);break;case "option":null!=d.value&&a.setAttribute("value",""+Sa(d.value));break;case "select":a.multiple=!!d.multiple;f=d.value;null!=f?fb(a,!!d.multiple,f,!1):null!=d.defaultValue&&fb(a,!!d.multiple,d.defaultValue,
!0);break;default:"function"===typeof e.onClick&&(a.onclick=Bf)}switch(c){case "button":case "input":case "select":case "textarea":d=!!d.autoFocus;break a;case "img":d=!0;break a;default:d=!1}}d&&(b.flags|=4)}null!==b.ref&&(b.flags|=512,b.flags|=2097152)}S(b);return null;case 6:if(a&&null!=b.stateNode)Cj(a,b,a.memoizedProps,d);else{if("string"!==typeof d&&null===b.stateNode)throw Error(p(166));c=xh(wh.current);xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.memoizedProps;d[Of]=b;if(f=d.nodeValue!==c)if(a=
xg,null!==a)switch(a.tag){case 3:Af(d.nodeValue,c,0!==(a.mode&1));break;case 5:!0!==a.memoizedProps.suppressHydrationWarning&&Af(d.nodeValue,c,0!==(a.mode&1))}f&&(b.flags|=4)}else d=(9===c.nodeType?c:c.ownerDocument).createTextNode(d),d[Of]=b,b.stateNode=d}S(b);return null;case 13:E(L);d=b.memoizedState;if(null===a||null!==a.memoizedState&&null!==a.memoizedState.dehydrated){if(I&&null!==yg&&0!==(b.mode&1)&&0===(b.flags&128))Hg(),Ig(),b.flags|=98560,f=!1;else if(f=Gg(b),null!==d&&null!==d.dehydrated){if(null===
a){if(!f)throw Error(p(318));f=b.memoizedState;f=null!==f?f.dehydrated:null;if(!f)throw Error(p(317));f[Of]=b}else Ig(),0===(b.flags&128)&&(b.memoizedState=null),b.flags|=4;S(b);f=!1}else null!==zg&&(Fj(zg),zg=null),f=!0;if(!f)return b.flags&65536?b:null}if(0!==(b.flags&128))return b.lanes=c,b;d=null!==d;d!==(null!==a&&null!==a.memoizedState)&&d&&(b.child.flags|=8192,0!==(b.mode&1)&&(null===a||0!==(L.current&1)?0===T&&(T=3):tj()));null!==b.updateQueue&&(b.flags|=4);S(b);return null;case 4:return zh(),
Aj(a,b),null===a&&sf(b.stateNode.containerInfo),S(b),null;case 10:return ah(b.type._context),S(b),null;case 17:return Zf(b.type)&&$f(),S(b),null;case 19:E(L);f=b.memoizedState;if(null===f)return S(b),null;d=0!==(b.flags&128);g=f.rendering;if(null===g)if(d)Dj(f,!1);else{if(0!==T||null!==a&&0!==(a.flags&128))for(a=b.child;null!==a;){g=Ch(a);if(null!==g){b.flags|=128;Dj(f,!1);d=g.updateQueue;null!==d&&(b.updateQueue=d,b.flags|=4);b.subtreeFlags=0;d=c;for(c=b.child;null!==c;)f=c,a=d,f.flags&=14680066,
g=f.alternate,null===g?(f.childLanes=0,f.lanes=a,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,f.updateQueue=g.updateQueue,f.type=g.type,a=g.dependencies,f.dependencies=null===a?null:{lanes:a.lanes,firstContext:a.firstContext}),c=c.sibling;G(L,L.current&1|2);return b.child}a=
a.sibling}null!==f.tail&&B()>Gj&&(b.flags|=128,d=!0,Dj(f,!1),b.lanes=4194304)}else{if(!d)if(a=Ch(g),null!==a){if(b.flags|=128,d=!0,c=a.updateQueue,null!==c&&(b.updateQueue=c,b.flags|=4),Dj(f,!0),null===f.tail&&"hidden"===f.tailMode&&!g.alternate&&!I)return S(b),null}else 2*B()-f.renderingStartTime>Gj&&1073741824!==c&&(b.flags|=128,d=!0,Dj(f,!1),b.lanes=4194304);f.isBackwards?(g.sibling=b.child,b.child=g):(c=f.last,null!==c?c.sibling=g:b.child=g,f.last=g)}if(null!==f.tail)return b=f.tail,f.rendering=
b,f.tail=b.sibling,f.renderingStartTime=B(),b.sibling=null,c=L.current,G(L,d?c&1|2:c&1),b;S(b);return null;case 22:case 23:return Hj(),d=null!==b.memoizedState,null!==a&&null!==a.memoizedState!==d&&(b.flags|=8192),d&&0!==(b.mode&1)?0!==(fj&1073741824)&&(S(b),b.subtreeFlags&6&&(b.flags|=8192)):S(b),null;case 24:return null;case 25:return null}throw Error(p(156,b.tag));}
function Ij(a,b){wg(b);switch(b.tag){case 1:return Zf(b.type)&&$f(),a=b.flags,a&65536?(b.flags=a&-65537|128,b):null;case 3:return zh(),E(Wf),E(H),Eh(),a=b.flags,0!==(a&65536)&&0===(a&128)?(b.flags=a&-65537|128,b):null;case 5:return Bh(b),null;case 13:E(L);a=b.memoizedState;if(null!==a&&null!==a.dehydrated){if(null===b.alternate)throw Error(p(340));Ig()}a=b.flags;return a&65536?(b.flags=a&-65537|128,b):null;case 19:return E(L),null;case 4:return zh(),null;case 10:return ah(b.type._context),null;case 22:case 23:return Hj(),
null;case 24:return null;default:return null}}var Jj=!1,U=!1,Kj="function"===typeof WeakSet?WeakSet:Set,V=null;function Lj(a,b){var c=a.ref;if(null!==c)if("function"===typeof c)try{c(null)}catch(d){W(a,b,d)}else c.current=null}function Mj(a,b,c){try{c()}catch(d){W(a,b,d)}}var Nj=!1;
function Oj(a,b){Cf=dd;a=Me();if(Ne(a)){if("selectionStart"in a)var c={start:a.selectionStart,end:a.selectionEnd};else a:{c=(c=a.ownerDocument)&&c.defaultView||window;var d=c.getSelection&&c.getSelection();if(d&&0!==d.rangeCount){c=d.anchorNode;var e=d.anchorOffset,f=d.focusNode;d=d.focusOffset;try{c.nodeType,f.nodeType}catch(F){c=null;break a}var g=0,h=-1,k=-1,l=0,m=0,q=a,r=null;b:for(;;){for(var y;;){q!==c||0!==e&&3!==q.nodeType||(h=g+e);q!==f||0!==d&&3!==q.nodeType||(k=g+d);3===q.nodeType&&(g+=
q.nodeValue.length);if(null===(y=q.firstChild))break;r=q;q=y}for(;;){if(q===a)break b;r===c&&++l===e&&(h=g);r===f&&++m===d&&(k=g);if(null!==(y=q.nextSibling))break;q=r;r=q.parentNode}q=y}c=-1===h||-1===k?null:{start:h,end:k}}else c=null}c=c||{start:0,end:0}}else c=null;Df={focusedElem:a,selectionRange:c};dd=!1;for(V=b;null!==V;)if(b=V,a=b.child,0!==(b.subtreeFlags&1028)&&null!==a)a.return=b,V=a;else for(;null!==V;){b=V;try{var n=b.alternate;if(0!==(b.flags&1024))switch(b.tag){case 0:case 11:case 15:break;
case 1:if(null!==n){var t=n.memoizedProps,J=n.memoizedState,x=b.stateNode,w=x.getSnapshotBeforeUpdate(b.elementType===b.type?t:Ci(b.type,t),J);x.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var u=b.stateNode.containerInfo;1===u.nodeType?u.textContent="":9===u.nodeType&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(p(163));}}catch(F){W(b,b.return,F)}a=b.sibling;if(null!==a){a.return=b.return;V=a;break}V=b.return}n=Nj;Nj=!1;return n}
function Pj(a,b,c){var d=b.updateQueue;d=null!==d?d.lastEffect:null;if(null!==d){var e=d=d.next;do{if((e.tag&a)===a){var f=e.destroy;e.destroy=void 0;void 0!==f&&Mj(b,c,f)}e=e.next}while(e!==d)}}function Qj(a,b){b=b.updateQueue;b=null!==b?b.lastEffect:null;if(null!==b){var c=b=b.next;do{if((c.tag&a)===a){var d=c.create;c.destroy=d()}c=c.next}while(c!==b)}}function Rj(a){var b=a.ref;if(null!==b){var c=a.stateNode;switch(a.tag){case 5:a=c;break;default:a=c}"function"===typeof b?b(a):b.current=a}}
function Sj(a){var b=a.alternate;null!==b&&(a.alternate=null,Sj(b));a.child=null;a.deletions=null;a.sibling=null;5===a.tag&&(b=a.stateNode,null!==b&&(delete b[Of],delete b[Pf],delete b[of],delete b[Qf],delete b[Rf]));a.stateNode=null;a.return=null;a.dependencies=null;a.memoizedProps=null;a.memoizedState=null;a.pendingProps=null;a.stateNode=null;a.updateQueue=null}function Tj(a){return 5===a.tag||3===a.tag||4===a.tag}
function Uj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Tj(a.return))return null;a=a.return}a.sibling.return=a.return;for(a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(a.flags&2)continue a;if(null===a.child||4===a.tag)continue a;else a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}
function Vj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?8===c.nodeType?c.parentNode.insertBefore(a,b):c.insertBefore(a,b):(8===c.nodeType?(b=c.parentNode,b.insertBefore(a,c)):(b=c,b.appendChild(a)),c=c._reactRootContainer,null!==c&&void 0!==c||null!==b.onclick||(b.onclick=Bf));else if(4!==d&&(a=a.child,null!==a))for(Vj(a,b,c),a=a.sibling;null!==a;)Vj(a,b,c),a=a.sibling}
function Wj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?c.insertBefore(a,b):c.appendChild(a);else if(4!==d&&(a=a.child,null!==a))for(Wj(a,b,c),a=a.sibling;null!==a;)Wj(a,b,c),a=a.sibling}var X=null,Xj=!1;function Yj(a,b,c){for(c=c.child;null!==c;)Zj(a,b,c),c=c.sibling}
function Zj(a,b,c){if(lc&&"function"===typeof lc.onCommitFiberUnmount)try{lc.onCommitFiberUnmount(kc,c)}catch(h){}switch(c.tag){case 5:U||Lj(c,b);case 6:var d=X,e=Xj;X=null;Yj(a,b,c);X=d;Xj=e;null!==X&&(Xj?(a=X,c=c.stateNode,8===a.nodeType?a.parentNode.removeChild(c):a.removeChild(c)):X.removeChild(c.stateNode));break;case 18:null!==X&&(Xj?(a=X,c=c.stateNode,8===a.nodeType?Kf(a.parentNode,c):1===a.nodeType&&Kf(a,c),bd(a)):Kf(X,c.stateNode));break;case 4:d=X;e=Xj;X=c.stateNode.containerInfo;Xj=!0;
Yj(a,b,c);X=d;Xj=e;break;case 0:case 11:case 14:case 15:if(!U&&(d=c.updateQueue,null!==d&&(d=d.lastEffect,null!==d))){e=d=d.next;do{var f=e,g=f.destroy;f=f.tag;void 0!==g&&(0!==(f&2)?Mj(c,b,g):0!==(f&4)&&Mj(c,b,g));e=e.next}while(e!==d)}Yj(a,b,c);break;case 1:if(!U&&(Lj(c,b),d=c.stateNode,"function"===typeof d.componentWillUnmount))try{d.props=c.memoizedProps,d.state=c.memoizedState,d.componentWillUnmount()}catch(h){W(c,b,h)}Yj(a,b,c);break;case 21:Yj(a,b,c);break;case 22:c.mode&1?(U=(d=U)||null!==
c.memoizedState,Yj(a,b,c),U=d):Yj(a,b,c);break;default:Yj(a,b,c)}}function ak(a){var b=a.updateQueue;if(null!==b){a.updateQueue=null;var c=a.stateNode;null===c&&(c=a.stateNode=new Kj);b.forEach(function(b){var d=bk.bind(null,a,b);c.has(b)||(c.add(b),b.then(d,d))})}}
function ck(a,b){var c=b.deletions;if(null!==c)for(var d=0;d<c.length;d++){var e=c[d];try{var f=a,g=b,h=g;a:for(;null!==h;){switch(h.tag){case 5:X=h.stateNode;Xj=!1;break a;case 3:X=h.stateNode.containerInfo;Xj=!0;break a;case 4:X=h.stateNode.containerInfo;Xj=!0;break a}h=h.return}if(null===X)throw Error(p(160));Zj(f,g,e);X=null;Xj=!1;var k=e.alternate;null!==k&&(k.return=null);e.return=null}catch(l){W(e,b,l)}}if(b.subtreeFlags&12854)for(b=b.child;null!==b;)dk(b,a),b=b.sibling}
function dk(a,b){var c=a.alternate,d=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:ck(b,a);ek(a);if(d&4){try{Pj(3,a,a.return),Qj(3,a)}catch(t){W(a,a.return,t)}try{Pj(5,a,a.return)}catch(t){W(a,a.return,t)}}break;case 1:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);break;case 5:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);if(a.flags&32){var e=a.stateNode;try{ob(e,"")}catch(t){W(a,a.return,t)}}if(d&4&&(e=a.stateNode,null!=e)){var f=a.memoizedProps,g=null!==c?c.memoizedProps:f,h=a.type,k=a.updateQueue;
a.updateQueue=null;if(null!==k)try{"input"===h&&"radio"===f.type&&null!=f.name&&ab(e,f);vb(h,g);var l=vb(h,f);for(g=0;g<k.length;g+=2){var m=k[g],q=k[g+1];"style"===m?sb(e,q):"dangerouslySetInnerHTML"===m?nb(e,q):"children"===m?ob(e,q):ta(e,m,q,l)}switch(h){case "input":bb(e,f);break;case "textarea":ib(e,f);break;case "select":var r=e._wrapperState.wasMultiple;e._wrapperState.wasMultiple=!!f.multiple;var y=f.value;null!=y?fb(e,!!f.multiple,y,!1):r!==!!f.multiple&&(null!=f.defaultValue?fb(e,!!f.multiple,
f.defaultValue,!0):fb(e,!!f.multiple,f.multiple?[]:"",!1))}e[Pf]=f}catch(t){W(a,a.return,t)}}break;case 6:ck(b,a);ek(a);if(d&4){if(null===a.stateNode)throw Error(p(162));e=a.stateNode;f=a.memoizedProps;try{e.nodeValue=f}catch(t){W(a,a.return,t)}}break;case 3:ck(b,a);ek(a);if(d&4&&null!==c&&c.memoizedState.isDehydrated)try{bd(b.containerInfo)}catch(t){W(a,a.return,t)}break;case 4:ck(b,a);ek(a);break;case 13:ck(b,a);ek(a);e=a.child;e.flags&8192&&(f=null!==e.memoizedState,e.stateNode.isHidden=f,!f||
null!==e.alternate&&null!==e.alternate.memoizedState||(fk=B()));d&4&&ak(a);break;case 22:m=null!==c&&null!==c.memoizedState;a.mode&1?(U=(l=U)||m,ck(b,a),U=l):ck(b,a);ek(a);if(d&8192){l=null!==a.memoizedState;if((a.stateNode.isHidden=l)&&!m&&0!==(a.mode&1))for(V=a,m=a.child;null!==m;){for(q=V=m;null!==V;){r=V;y=r.child;switch(r.tag){case 0:case 11:case 14:case 15:Pj(4,r,r.return);break;case 1:Lj(r,r.return);var n=r.stateNode;if("function"===typeof n.componentWillUnmount){d=r;c=r.return;try{b=d,n.props=
b.memoizedProps,n.state=b.memoizedState,n.componentWillUnmount()}catch(t){W(d,c,t)}}break;case 5:Lj(r,r.return);break;case 22:if(null!==r.memoizedState){gk(q);continue}}null!==y?(y.return=r,V=y):gk(q)}m=m.sibling}a:for(m=null,q=a;;){if(5===q.tag){if(null===m){m=q;try{e=q.stateNode,l?(f=e.style,"function"===typeof f.setProperty?f.setProperty("display","none","important"):f.display="none"):(h=q.stateNode,k=q.memoizedProps.style,g=void 0!==k&&null!==k&&k.hasOwnProperty("display")?k.display:null,h.style.display=
rb("display",g))}catch(t){W(a,a.return,t)}}}else if(6===q.tag){if(null===m)try{q.stateNode.nodeValue=l?"":q.memoizedProps}catch(t){W(a,a.return,t)}}else if((22!==q.tag&&23!==q.tag||null===q.memoizedState||q===a)&&null!==q.child){q.child.return=q;q=q.child;continue}if(q===a)break a;for(;null===q.sibling;){if(null===q.return||q.return===a)break a;m===q&&(m=null);q=q.return}m===q&&(m=null);q.sibling.return=q.return;q=q.sibling}}break;case 19:ck(b,a);ek(a);d&4&&ak(a);break;case 21:break;default:ck(b,
a),ek(a)}}function ek(a){var b=a.flags;if(b&2){try{a:{for(var c=a.return;null!==c;){if(Tj(c)){var d=c;break a}c=c.return}throw Error(p(160));}switch(d.tag){case 5:var e=d.stateNode;d.flags&32&&(ob(e,""),d.flags&=-33);var f=Uj(a);Wj(a,f,e);break;case 3:case 4:var g=d.stateNode.containerInfo,h=Uj(a);Vj(a,h,g);break;default:throw Error(p(161));}}catch(k){W(a,a.return,k)}a.flags&=-3}b&4096&&(a.flags&=-4097)}function hk(a,b,c){V=a;ik(a,b,c)}
function ik(a,b,c){for(var d=0!==(a.mode&1);null!==V;){var e=V,f=e.child;if(22===e.tag&&d){var g=null!==e.memoizedState||Jj;if(!g){var h=e.alternate,k=null!==h&&null!==h.memoizedState||U;h=Jj;var l=U;Jj=g;if((U=k)&&!l)for(V=e;null!==V;)g=V,k=g.child,22===g.tag&&null!==g.memoizedState?jk(e):null!==k?(k.return=g,V=k):jk(e);for(;null!==f;)V=f,ik(f,b,c),f=f.sibling;V=e;Jj=h;U=l}kk(a,b,c)}else 0!==(e.subtreeFlags&8772)&&null!==f?(f.return=e,V=f):kk(a,b,c)}}
function kk(a){for(;null!==V;){var b=V;if(0!==(b.flags&8772)){var c=b.alternate;try{if(0!==(b.flags&8772))switch(b.tag){case 0:case 11:case 15:U||Qj(5,b);break;case 1:var d=b.stateNode;if(b.flags&4&&!U)if(null===c)d.componentDidMount();else{var e=b.elementType===b.type?c.memoizedProps:Ci(b.type,c.memoizedProps);d.componentDidUpdate(e,c.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var f=b.updateQueue;null!==f&&sh(b,f,d);break;case 3:var g=b.updateQueue;if(null!==g){c=null;if(null!==b.child)switch(b.child.tag){case 5:c=
b.child.stateNode;break;case 1:c=b.child.stateNode}sh(b,g,c)}break;case 5:var h=b.stateNode;if(null===c&&b.flags&4){c=h;var k=b.memoizedProps;switch(b.type){case "button":case "input":case "select":case "textarea":k.autoFocus&&c.focus();break;case "img":k.src&&(c.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===b.memoizedState){var l=b.alternate;if(null!==l){var m=l.memoizedState;if(null!==m){var q=m.dehydrated;null!==q&&bd(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;
default:throw Error(p(163));}U||b.flags&512&&Rj(b)}catch(r){W(b,b.return,r)}}if(b===a){V=null;break}c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return}}function gk(a){for(;null!==V;){var b=V;if(b===a){V=null;break}var c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return}}
function jk(a){for(;null!==V;){var b=V;try{switch(b.tag){case 0:case 11:case 15:var c=b.return;try{Qj(4,b)}catch(k){W(b,c,k)}break;case 1:var d=b.stateNode;if("function"===typeof d.componentDidMount){var e=b.return;try{d.componentDidMount()}catch(k){W(b,e,k)}}var f=b.return;try{Rj(b)}catch(k){W(b,f,k)}break;case 5:var g=b.return;try{Rj(b)}catch(k){W(b,g,k)}}}catch(k){W(b,b.return,k)}if(b===a){V=null;break}var h=b.sibling;if(null!==h){h.return=b.return;V=h;break}V=b.return}}
var lk=Math.ceil,mk=ua.ReactCurrentDispatcher,nk=ua.ReactCurrentOwner,ok=ua.ReactCurrentBatchConfig,K=0,Q=null,Y=null,Z=0,fj=0,ej=Uf(0),T=0,pk=null,rh=0,qk=0,rk=0,sk=null,tk=null,fk=0,Gj=Infinity,uk=null,Oi=!1,Pi=null,Ri=null,vk=!1,wk=null,xk=0,yk=0,zk=null,Ak=-1,Bk=0;function R(){return 0!==(K&6)?B():-1!==Ak?Ak:Ak=B()}
function yi(a){if(0===(a.mode&1))return 1;if(0!==(K&2)&&0!==Z)return Z&-Z;if(null!==Kg.transition)return 0===Bk&&(Bk=yc()),Bk;a=C;if(0!==a)return a;a=window.event;a=void 0===a?16:jd(a.type);return a}function gi(a,b,c,d){if(50<yk)throw yk=0,zk=null,Error(p(185));Ac(a,c,d);if(0===(K&2)||a!==Q)a===Q&&(0===(K&2)&&(qk|=c),4===T&&Ck(a,Z)),Dk(a,d),1===c&&0===K&&0===(b.mode&1)&&(Gj=B()+500,fg&&jg())}
function Dk(a,b){var c=a.callbackNode;wc(a,b);var d=uc(a,a===Q?Z:0);if(0===d)null!==c&&bc(c),a.callbackNode=null,a.callbackPriority=0;else if(b=d&-d,a.callbackPriority!==b){null!=c&&bc(c);if(1===b)0===a.tag?ig(Ek.bind(null,a)):hg(Ek.bind(null,a)),Jf(function(){0===(K&6)&&jg()}),c=null;else{switch(Dc(d)){case 1:c=fc;break;case 4:c=gc;break;case 16:c=hc;break;case 536870912:c=jc;break;default:c=hc}c=Fk(c,Gk.bind(null,a))}a.callbackPriority=b;a.callbackNode=c}}
function Gk(a,b){Ak=-1;Bk=0;if(0!==(K&6))throw Error(p(327));var c=a.callbackNode;if(Hk()&&a.callbackNode!==c)return null;var d=uc(a,a===Q?Z:0);if(0===d)return null;if(0!==(d&30)||0!==(d&a.expiredLanes)||b)b=Ik(a,d);else{b=d;var e=K;K|=2;var f=Jk();if(Q!==a||Z!==b)uk=null,Gj=B()+500,Kk(a,b);do try{Lk();break}catch(h){Mk(a,h)}while(1);$g();mk.current=f;K=e;null!==Y?b=0:(Q=null,Z=0,b=T)}if(0!==b){2===b&&(e=xc(a),0!==e&&(d=e,b=Nk(a,e)));if(1===b)throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;if(6===b)Ck(a,d);
else{e=a.current.alternate;if(0===(d&30)&&!Ok(e)&&(b=Ik(a,d),2===b&&(f=xc(a),0!==f&&(d=f,b=Nk(a,f))),1===b))throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;a.finishedWork=e;a.finishedLanes=d;switch(b){case 0:case 1:throw Error(p(345));case 2:Pk(a,tk,uk);break;case 3:Ck(a,d);if((d&130023424)===d&&(b=fk+500-B(),10<b)){if(0!==uc(a,0))break;e=a.suspendedLanes;if((e&d)!==d){R();a.pingedLanes|=a.suspendedLanes&e;break}a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),b);break}Pk(a,tk,uk);break;case 4:Ck(a,d);if((d&4194240)===
d)break;b=a.eventTimes;for(e=-1;0<d;){var g=31-oc(d);f=1<<g;g=b[g];g>e&&(e=g);d&=~f}d=e;d=B()-d;d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3E3>d?3E3:4320>d?4320:1960*lk(d/1960))-d;if(10<d){a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),d);break}Pk(a,tk,uk);break;case 5:Pk(a,tk,uk);break;default:throw Error(p(329));}}}Dk(a,B());return a.callbackNode===c?Gk.bind(null,a):null}
function Nk(a,b){var c=sk;a.current.memoizedState.isDehydrated&&(Kk(a,b).flags|=256);a=Ik(a,b);2!==a&&(b=tk,tk=c,null!==b&&Fj(b));return a}function Fj(a){null===tk?tk=a:tk.push.apply(tk,a)}
function Ok(a){for(var b=a;;){if(b.flags&16384){var c=b.updateQueue;if(null!==c&&(c=c.stores,null!==c))for(var d=0;d<c.length;d++){var e=c[d],f=e.getSnapshot;e=e.value;try{if(!He(f(),e))return!1}catch(g){return!1}}}c=b.child;if(b.subtreeFlags&16384&&null!==c)c.return=b,b=c;else{if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return!0;b=b.return}b.sibling.return=b.return;b=b.sibling}}return!0}
function Ck(a,b){b&=~rk;b&=~qk;a.suspendedLanes|=b;a.pingedLanes&=~b;for(a=a.expirationTimes;0<b;){var c=31-oc(b),d=1<<c;a[c]=-1;b&=~d}}function Ek(a){if(0!==(K&6))throw Error(p(327));Hk();var b=uc(a,0);if(0===(b&1))return Dk(a,B()),null;var c=Ik(a,b);if(0!==a.tag&&2===c){var d=xc(a);0!==d&&(b=d,c=Nk(a,d))}if(1===c)throw c=pk,Kk(a,0),Ck(a,b),Dk(a,B()),c;if(6===c)throw Error(p(345));a.finishedWork=a.current.alternate;a.finishedLanes=b;Pk(a,tk,uk);Dk(a,B());return null}
function Qk(a,b){var c=K;K|=1;try{return a(b)}finally{K=c,0===K&&(Gj=B()+500,fg&&jg())}}function Rk(a){null!==wk&&0===wk.tag&&0===(K&6)&&Hk();var b=K;K|=1;var c=ok.transition,d=C;try{if(ok.transition=null,C=1,a)return a()}finally{C=d,ok.transition=c,K=b,0===(K&6)&&jg()}}function Hj(){fj=ej.current;E(ej)}
function Kk(a,b){a.finishedWork=null;a.finishedLanes=0;var c=a.timeoutHandle;-1!==c&&(a.timeoutHandle=-1,Gf(c));if(null!==Y)for(c=Y.return;null!==c;){var d=c;wg(d);switch(d.tag){case 1:d=d.type.childContextTypes;null!==d&&void 0!==d&&$f();break;case 3:zh();E(Wf);E(H);Eh();break;case 5:Bh(d);break;case 4:zh();break;case 13:E(L);break;case 19:E(L);break;case 10:ah(d.type._context);break;case 22:case 23:Hj()}c=c.return}Q=a;Y=a=Pg(a.current,null);Z=fj=b;T=0;pk=null;rk=qk=rh=0;tk=sk=null;if(null!==fh){for(b=
0;b<fh.length;b++)if(c=fh[b],d=c.interleaved,null!==d){c.interleaved=null;var e=d.next,f=c.pending;if(null!==f){var g=f.next;f.next=e;d.next=g}c.pending=d}fh=null}return a}
function Mk(a,b){do{var c=Y;try{$g();Fh.current=Rh;if(Ih){for(var d=M.memoizedState;null!==d;){var e=d.queue;null!==e&&(e.pending=null);d=d.next}Ih=!1}Hh=0;O=N=M=null;Jh=!1;Kh=0;nk.current=null;if(null===c||null===c.return){T=1;pk=b;Y=null;break}a:{var f=a,g=c.return,h=c,k=b;b=Z;h.flags|=32768;if(null!==k&&"object"===typeof k&&"function"===typeof k.then){var l=k,m=h,q=m.tag;if(0===(m.mode&1)&&(0===q||11===q||15===q)){var r=m.alternate;r?(m.updateQueue=r.updateQueue,m.memoizedState=r.memoizedState,
m.lanes=r.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Ui(g);if(null!==y){y.flags&=-257;Vi(y,g,h,f,b);y.mode&1&&Si(f,l,b);b=y;k=l;var n=b.updateQueue;if(null===n){var t=new Set;t.add(k);b.updateQueue=t}else n.add(k);break a}else{if(0===(b&1)){Si(f,l,b);tj();break a}k=Error(p(426))}}else if(I&&h.mode&1){var J=Ui(g);if(null!==J){0===(J.flags&65536)&&(J.flags|=256);Vi(J,g,h,f,b);Jg(Ji(k,h));break a}}f=k=Ji(k,h);4!==T&&(T=2);null===sk?sk=[f]:sk.push(f);f=g;do{switch(f.tag){case 3:f.flags|=65536;
b&=-b;f.lanes|=b;var x=Ni(f,k,b);ph(f,x);break a;case 1:h=k;var w=f.type,u=f.stateNode;if(0===(f.flags&128)&&("function"===typeof w.getDerivedStateFromError||null!==u&&"function"===typeof u.componentDidCatch&&(null===Ri||!Ri.has(u)))){f.flags|=65536;b&=-b;f.lanes|=b;var F=Qi(f,h,b);ph(f,F);break a}}f=f.return}while(null!==f)}Sk(c)}catch(na){b=na;Y===c&&null!==c&&(Y=c=c.return);continue}break}while(1)}function Jk(){var a=mk.current;mk.current=Rh;return null===a?Rh:a}
function tj(){if(0===T||3===T||2===T)T=4;null===Q||0===(rh&268435455)&&0===(qk&268435455)||Ck(Q,Z)}function Ik(a,b){var c=K;K|=2;var d=Jk();if(Q!==a||Z!==b)uk=null,Kk(a,b);do try{Tk();break}catch(e){Mk(a,e)}while(1);$g();K=c;mk.current=d;if(null!==Y)throw Error(p(261));Q=null;Z=0;return T}function Tk(){for(;null!==Y;)Uk(Y)}function Lk(){for(;null!==Y&&!cc();)Uk(Y)}function Uk(a){var b=Vk(a.alternate,a,fj);a.memoizedProps=a.pendingProps;null===b?Sk(a):Y=b;nk.current=null}
function Sk(a){var b=a;do{var c=b.alternate;a=b.return;if(0===(b.flags&32768)){if(c=Ej(c,b,fj),null!==c){Y=c;return}}else{c=Ij(c,b);if(null!==c){c.flags&=32767;Y=c;return}if(null!==a)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;else{T=6;Y=null;return}}b=b.sibling;if(null!==b){Y=b;return}Y=b=a}while(null!==b);0===T&&(T=5)}function Pk(a,b,c){var d=C,e=ok.transition;try{ok.transition=null,C=1,Wk(a,b,c,d)}finally{ok.transition=e,C=d}return null}
function Wk(a,b,c,d){do Hk();while(null!==wk);if(0!==(K&6))throw Error(p(327));c=a.finishedWork;var e=a.finishedLanes;if(null===c)return null;a.finishedWork=null;a.finishedLanes=0;if(c===a.current)throw Error(p(177));a.callbackNode=null;a.callbackPriority=0;var f=c.lanes|c.childLanes;Bc(a,f);a===Q&&(Y=Q=null,Z=0);0===(c.subtreeFlags&2064)&&0===(c.flags&2064)||vk||(vk=!0,Fk(hc,function(){Hk();return null}));f=0!==(c.flags&15990);if(0!==(c.subtreeFlags&15990)||f){f=ok.transition;ok.transition=null;
var g=C;C=1;var h=K;K|=4;nk.current=null;Oj(a,c);dk(c,a);Oe(Df);dd=!!Cf;Df=Cf=null;a.current=c;hk(c,a,e);dc();K=h;C=g;ok.transition=f}else a.current=c;vk&&(vk=!1,wk=a,xk=e);f=a.pendingLanes;0===f&&(Ri=null);mc(c.stateNode,d);Dk(a,B());if(null!==b)for(d=a.onRecoverableError,c=0;c<b.length;c++)e=b[c],d(e.value,{componentStack:e.stack,digest:e.digest});if(Oi)throw Oi=!1,a=Pi,Pi=null,a;0!==(xk&1)&&0!==a.tag&&Hk();f=a.pendingLanes;0!==(f&1)?a===zk?yk++:(yk=0,zk=a):yk=0;jg();return null}
function Hk(){if(null!==wk){var a=Dc(xk),b=ok.transition,c=C;try{ok.transition=null;C=16>a?16:a;if(null===wk)var d=!1;else{a=wk;wk=null;xk=0;if(0!==(K&6))throw Error(p(331));var e=K;K|=4;for(V=a.current;null!==V;){var f=V,g=f.child;if(0!==(V.flags&16)){var h=f.deletions;if(null!==h){for(var k=0;k<h.length;k++){var l=h[k];for(V=l;null!==V;){var m=V;switch(m.tag){case 0:case 11:case 15:Pj(8,m,f)}var q=m.child;if(null!==q)q.return=m,V=q;else for(;null!==V;){m=V;var r=m.sibling,y=m.return;Sj(m);if(m===
l){V=null;break}if(null!==r){r.return=y;V=r;break}V=y}}}var n=f.alternate;if(null!==n){var t=n.child;if(null!==t){n.child=null;do{var J=t.sibling;t.sibling=null;t=J}while(null!==t)}}V=f}}if(0!==(f.subtreeFlags&2064)&&null!==g)g.return=f,V=g;else b:for(;null!==V;){f=V;if(0!==(f.flags&2048))switch(f.tag){case 0:case 11:case 15:Pj(9,f,f.return)}var x=f.sibling;if(null!==x){x.return=f.return;V=x;break b}V=f.return}}var w=a.current;for(V=w;null!==V;){g=V;var u=g.child;if(0!==(g.subtreeFlags&2064)&&null!==
u)u.return=g,V=u;else b:for(g=w;null!==V;){h=V;if(0!==(h.flags&2048))try{switch(h.tag){case 0:case 11:case 15:Qj(9,h)}}catch(na){W(h,h.return,na)}if(h===g){V=null;break b}var F=h.sibling;if(null!==F){F.return=h.return;V=F;break b}V=h.return}}K=e;jg();if(lc&&"function"===typeof lc.onPostCommitFiberRoot)try{lc.onPostCommitFiberRoot(kc,a)}catch(na){}d=!0}return d}finally{C=c,ok.transition=b}}return!1}function Xk(a,b,c){b=Ji(c,b);b=Ni(a,b,1);a=nh(a,b,1);b=R();null!==a&&(Ac(a,1,b),Dk(a,b))}
function W(a,b,c){if(3===a.tag)Xk(a,a,c);else for(;null!==b;){if(3===b.tag){Xk(b,a,c);break}else if(1===b.tag){var d=b.stateNode;if("function"===typeof b.type.getDerivedStateFromError||"function"===typeof d.componentDidCatch&&(null===Ri||!Ri.has(d))){a=Ji(c,a);a=Qi(b,a,1);b=nh(b,a,1);a=R();null!==b&&(Ac(b,1,a),Dk(b,a));break}}b=b.return}}
function Ti(a,b,c){var d=a.pingCache;null!==d&&d.delete(b);b=R();a.pingedLanes|=a.suspendedLanes&c;Q===a&&(Z&c)===c&&(4===T||3===T&&(Z&130023424)===Z&&500>B()-fk?Kk(a,0):rk|=c);Dk(a,b)}function Yk(a,b){0===b&&(0===(a.mode&1)?b=1:(b=sc,sc<<=1,0===(sc&130023424)&&(sc=4194304)));var c=R();a=ih(a,b);null!==a&&(Ac(a,b,c),Dk(a,c))}function uj(a){var b=a.memoizedState,c=0;null!==b&&(c=b.retryLane);Yk(a,c)}
function bk(a,b){var c=0;switch(a.tag){case 13:var d=a.stateNode;var e=a.memoizedState;null!==e&&(c=e.retryLane);break;case 19:d=a.stateNode;break;default:throw Error(p(314));}null!==d&&d.delete(b);Yk(a,c)}var Vk;
Vk=function(a,b,c){if(null!==a)if(a.memoizedProps!==b.pendingProps||Wf.current)dh=!0;else{if(0===(a.lanes&c)&&0===(b.flags&128))return dh=!1,yj(a,b,c);dh=0!==(a.flags&131072)?!0:!1}else dh=!1,I&&0!==(b.flags&1048576)&&ug(b,ng,b.index);b.lanes=0;switch(b.tag){case 2:var d=b.type;ij(a,b);a=b.pendingProps;var e=Yf(b,H.current);ch(b,c);e=Nh(null,b,d,a,e,c);var f=Sh();b.flags|=1;"object"===typeof e&&null!==e&&"function"===typeof e.render&&void 0===e.$$typeof?(b.tag=1,b.memoizedState=null,b.updateQueue=
null,Zf(d)?(f=!0,cg(b)):f=!1,b.memoizedState=null!==e.state&&void 0!==e.state?e.state:null,kh(b),e.updater=Ei,b.stateNode=e,e._reactInternals=b,Ii(b,d,a,c),b=jj(null,b,d,!0,f,c)):(b.tag=0,I&&f&&vg(b),Xi(null,b,e,c),b=b.child);return b;case 16:d=b.elementType;a:{ij(a,b);a=b.pendingProps;e=d._init;d=e(d._payload);b.type=d;e=b.tag=Zk(d);a=Ci(d,a);switch(e){case 0:b=cj(null,b,d,a,c);break a;case 1:b=hj(null,b,d,a,c);break a;case 11:b=Yi(null,b,d,a,c);break a;case 14:b=$i(null,b,d,Ci(d.type,a),c);break a}throw Error(p(306,
d,""));}return b;case 0:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),cj(a,b,d,e,c);case 1:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),hj(a,b,d,e,c);case 3:a:{kj(b);if(null===a)throw Error(p(387));d=b.pendingProps;f=b.memoizedState;e=f.element;lh(a,b);qh(b,d,null,c);var g=b.memoizedState;d=g.element;if(f.isDehydrated)if(f={element:d,isDehydrated:!1,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},b.updateQueue.baseState=
f,b.memoizedState=f,b.flags&256){e=Ji(Error(p(423)),b);b=lj(a,b,d,c,e);break a}else if(d!==e){e=Ji(Error(p(424)),b);b=lj(a,b,d,c,e);break a}else for(yg=Lf(b.stateNode.containerInfo.firstChild),xg=b,I=!0,zg=null,c=Vg(b,null,d,c),b.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else{Ig();if(d===e){b=Zi(a,b,c);break a}Xi(a,b,d,c)}b=b.child}return b;case 5:return Ah(b),null===a&&Eg(b),d=b.type,e=b.pendingProps,f=null!==a?a.memoizedProps:null,g=e.children,Ef(d,e)?g=null:null!==f&&Ef(d,f)&&(b.flags|=32),
gj(a,b),Xi(a,b,g,c),b.child;case 6:return null===a&&Eg(b),null;case 13:return oj(a,b,c);case 4:return yh(b,b.stateNode.containerInfo),d=b.pendingProps,null===a?b.child=Ug(b,null,d,c):Xi(a,b,d,c),b.child;case 11:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),Yi(a,b,d,e,c);case 7:return Xi(a,b,b.pendingProps,c),b.child;case 8:return Xi(a,b,b.pendingProps.children,c),b.child;case 12:return Xi(a,b,b.pendingProps.children,c),b.child;case 10:a:{d=b.type._context;e=b.pendingProps;f=b.memoizedProps;
g=e.value;G(Wg,d._currentValue);d._currentValue=g;if(null!==f)if(He(f.value,g)){if(f.children===e.children&&!Wf.current){b=Zi(a,b,c);break a}}else for(f=b.child,null!==f&&(f.return=b);null!==f;){var h=f.dependencies;if(null!==h){g=f.child;for(var k=h.firstContext;null!==k;){if(k.context===d){if(1===f.tag){k=mh(-1,c&-c);k.tag=2;var l=f.updateQueue;if(null!==l){l=l.shared;var m=l.pending;null===m?k.next=k:(k.next=m.next,m.next=k);l.pending=k}}f.lanes|=c;k=f.alternate;null!==k&&(k.lanes|=c);bh(f.return,
c,b);h.lanes|=c;break}k=k.next}}else if(10===f.tag)g=f.type===b.type?null:f.child;else if(18===f.tag){g=f.return;if(null===g)throw Error(p(341));g.lanes|=c;h=g.alternate;null!==h&&(h.lanes|=c);bh(g,c,b);g=f.sibling}else g=f.child;if(null!==g)g.return=f;else for(g=f;null!==g;){if(g===b){g=null;break}f=g.sibling;if(null!==f){f.return=g.return;g=f;break}g=g.return}f=g}Xi(a,b,e.children,c);b=b.child}return b;case 9:return e=b.type,d=b.pendingProps.children,ch(b,c),e=eh(e),d=d(e),b.flags|=1,Xi(a,b,d,c),
b.child;case 14:return d=b.type,e=Ci(d,b.pendingProps),e=Ci(d.type,e),$i(a,b,d,e,c);case 15:return bj(a,b,b.type,b.pendingProps,c);case 17:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),ij(a,b),b.tag=1,Zf(d)?(a=!0,cg(b)):a=!1,ch(b,c),Gi(b,d,e),Ii(b,d,e,c),jj(null,b,d,!0,a,c);case 19:return xj(a,b,c);case 22:return dj(a,b,c)}throw Error(p(156,b.tag));};function Fk(a,b){return ac(a,b)}
function $k(a,b,c,d){this.tag=a;this.key=c;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=b;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=d;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null}function Bg(a,b,c,d){return new $k(a,b,c,d)}function aj(a){a=a.prototype;return!(!a||!a.isReactComponent)}
function Zk(a){if("function"===typeof a)return aj(a)?1:0;if(void 0!==a&&null!==a){a=a.$$typeof;if(a===Da)return 11;if(a===Ga)return 14}return 2}
function Pg(a,b){var c=a.alternate;null===c?(c=Bg(a.tag,b,a.key,a.mode),c.elementType=a.elementType,c.type=a.type,c.stateNode=a.stateNode,c.alternate=a,a.alternate=c):(c.pendingProps=b,c.type=a.type,c.flags=0,c.subtreeFlags=0,c.deletions=null);c.flags=a.flags&14680064;c.childLanes=a.childLanes;c.lanes=a.lanes;c.child=a.child;c.memoizedProps=a.memoizedProps;c.memoizedState=a.memoizedState;c.updateQueue=a.updateQueue;b=a.dependencies;c.dependencies=null===b?null:{lanes:b.lanes,firstContext:b.firstContext};
c.sibling=a.sibling;c.index=a.index;c.ref=a.ref;return c}
function Rg(a,b,c,d,e,f){var g=2;d=a;if("function"===typeof a)aj(a)&&(g=1);else if("string"===typeof a)g=5;else a:switch(a){case ya:return Tg(c.children,e,f,b);case za:g=8;e|=8;break;case Aa:return a=Bg(12,c,b,e|2),a.elementType=Aa,a.lanes=f,a;case Ea:return a=Bg(13,c,b,e),a.elementType=Ea,a.lanes=f,a;case Fa:return a=Bg(19,c,b,e),a.elementType=Fa,a.lanes=f,a;case Ia:return pj(c,e,f,b);default:if("object"===typeof a&&null!==a)switch(a.$$typeof){case Ba:g=10;break a;case Ca:g=9;break a;case Da:g=11;
break a;case Ga:g=14;break a;case Ha:g=16;d=null;break a}throw Error(p(130,null==a?a:typeof a,""));}b=Bg(g,c,b,e);b.elementType=a;b.type=d;b.lanes=f;return b}function Tg(a,b,c,d){a=Bg(7,a,d,b);a.lanes=c;return a}function pj(a,b,c,d){a=Bg(22,a,d,b);a.elementType=Ia;a.lanes=c;a.stateNode={isHidden:!1};return a}function Qg(a,b,c){a=Bg(6,a,null,b);a.lanes=c;return a}
function Sg(a,b,c){b=Bg(4,null!==a.children?a.children:[],a.key,b);b.lanes=c;b.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation};return b}
function al(a,b,c,d,e){this.tag=b;this.containerInfo=a;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=0;this.eventTimes=zc(0);this.expirationTimes=zc(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=zc(0);this.identifierPrefix=d;this.onRecoverableError=e;this.mutableSourceEagerHydrationData=
null}function bl(a,b,c,d,e,f,g,h,k){a=new al(a,b,c,h,k);1===b?(b=1,!0===f&&(b|=8)):b=0;f=Bg(3,null,null,b);a.current=f;f.stateNode=a;f.memoizedState={element:d,isDehydrated:c,cache:null,transitions:null,pendingSuspenseBoundaries:null};kh(f);return a}function cl(a,b,c){var d=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:wa,key:null==d?null:""+d,children:a,containerInfo:b,implementation:c}}
function dl(a){if(!a)return Vf;a=a._reactInternals;a:{if(Vb(a)!==a||1!==a.tag)throw Error(p(170));var b=a;do{switch(b.tag){case 3:b=b.stateNode.context;break a;case 1:if(Zf(b.type)){b=b.stateNode.__reactInternalMemoizedMergedChildContext;break a}}b=b.return}while(null!==b);throw Error(p(171));}if(1===a.tag){var c=a.type;if(Zf(c))return bg(a,c,b)}return b}
function el(a,b,c,d,e,f,g,h,k){a=bl(c,d,!0,a,e,f,g,h,k);a.context=dl(null);c=a.current;d=R();e=yi(c);f=mh(d,e);f.callback=void 0!==b&&null!==b?b:null;nh(c,f,e);a.current.lanes=e;Ac(a,e,d);Dk(a,d);return a}function fl(a,b,c,d){var e=b.current,f=R(),g=yi(e);c=dl(c);null===b.context?b.context=c:b.pendingContext=c;b=mh(f,g);b.payload={element:a};d=void 0===d?null:d;null!==d&&(b.callback=d);a=nh(e,b,g);null!==a&&(gi(a,e,g,f),oh(a,e,g));return g}
function gl(a){a=a.current;if(!a.child)return null;switch(a.child.tag){case 5:return a.child.stateNode;default:return a.child.stateNode}}function hl(a,b){a=a.memoizedState;if(null!==a&&null!==a.dehydrated){var c=a.retryLane;a.retryLane=0!==c&&c<b?c:b}}function il(a,b){hl(a,b);(a=a.alternate)&&hl(a,b)}function jl(){return null}var kl="function"===typeof reportError?reportError:function(a){console.error(a)};function ll(a){this._internalRoot=a}
ml.prototype.render=ll.prototype.render=function(a){var b=this._internalRoot;if(null===b)throw Error(p(409));fl(a,b,null,null)};ml.prototype.unmount=ll.prototype.unmount=function(){var a=this._internalRoot;if(null!==a){this._internalRoot=null;var b=a.containerInfo;Rk(function(){fl(null,a,null,null)});b[uf]=null}};function ml(a){this._internalRoot=a}
ml.prototype.unstable_scheduleHydration=function(a){if(a){var b=Hc();a={blockedOn:null,target:a,priority:b};for(var c=0;c<Qc.length&&0!==b&&b<Qc[c].priority;c++);Qc.splice(c,0,a);0===c&&Vc(a)}};function nl(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType)}function ol(a){return!(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType&&(8!==a.nodeType||" react-mount-point-unstable "!==a.nodeValue))}function pl(){}
function ql(a,b,c,d,e){if(e){if("function"===typeof d){var f=d;d=function(){var a=gl(g);f.call(a)}}var g=el(b,d,a,0,null,!1,!1,"",pl);a._reactRootContainer=g;a[uf]=g.current;sf(8===a.nodeType?a.parentNode:a);Rk();return g}for(;e=a.lastChild;)a.removeChild(e);if("function"===typeof d){var h=d;d=function(){var a=gl(k);h.call(a)}}var k=bl(a,0,!1,null,null,!1,!1,"",pl);a._reactRootContainer=k;a[uf]=k.current;sf(8===a.nodeType?a.parentNode:a);Rk(function(){fl(b,k,c,d)});return k}
function rl(a,b,c,d,e){var f=c._reactRootContainer;if(f){var g=f;if("function"===typeof e){var h=e;e=function(){var a=gl(g);h.call(a)}}fl(b,g,a,e)}else g=ql(c,b,a,e,d);return gl(g)}Ec=function(a){switch(a.tag){case 3:var b=a.stateNode;if(b.current.memoizedState.isDehydrated){var c=tc(b.pendingLanes);0!==c&&(Cc(b,c|1),Dk(b,B()),0===(K&6)&&(Gj=B()+500,jg()))}break;case 13:Rk(function(){var b=ih(a,1);if(null!==b){var c=R();gi(b,a,1,c)}}),il(a,1)}};
Fc=function(a){if(13===a.tag){var b=ih(a,134217728);if(null!==b){var c=R();gi(b,a,134217728,c)}il(a,134217728)}};Gc=function(a){if(13===a.tag){var b=yi(a),c=ih(a,b);if(null!==c){var d=R();gi(c,a,b,d)}il(a,b)}};Hc=function(){return C};Ic=function(a,b){var c=C;try{return C=a,b()}finally{C=c}};
yb=function(a,b,c){switch(b){case "input":bb(a,c);b=c.name;if("radio"===c.type&&null!=b){for(c=a;c.parentNode;)c=c.parentNode;c=c.querySelectorAll("input[name="+JSON.stringify(""+b)+'][type="radio"]');for(b=0;b<c.length;b++){var d=c[b];if(d!==a&&d.form===a.form){var e=Db(d);if(!e)throw Error(p(90));Wa(d);bb(d,e)}}}break;case "textarea":ib(a,c);break;case "select":b=c.value,null!=b&&fb(a,!!c.multiple,b,!1)}};Gb=Qk;Hb=Rk;
var sl={usingClientEntryPoint:!1,Events:[Cb,ue,Db,Eb,Fb,Qk]},tl={findFiberByHostInstance:Wc,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"};
var ul={bundleType:tl.bundleType,version:tl.version,rendererPackageName:tl.rendererPackageName,rendererConfig:tl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ua.ReactCurrentDispatcher,findHostInstanceByFiber:function(a){a=Zb(a);return null===a?null:a.stateNode},findFiberByHostInstance:tl.findFiberByHostInstance||
jl,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{kc=vl.inject(ul),lc=vl}catch(a){}}exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sl;
exports.createPortal=function(a,b){var c=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!nl(b))throw Error(p(200));return cl(a,b,null,c)};exports.createRoot=function(a,b){if(!nl(a))throw Error(p(299));var c=!1,d="",e=kl;null!==b&&void 0!==b&&(!0===b.unstable_strictMode&&(c=!0),void 0!==b.identifierPrefix&&(d=b.identifierPrefix),void 0!==b.onRecoverableError&&(e=b.onRecoverableError));b=bl(a,1,!1,null,null,c,!1,d,e);a[uf]=b.current;sf(8===a.nodeType?a.parentNode:a);return new ll(b)};
exports.findDOMNode=function(a){if(null==a)return null;if(1===a.nodeType)return a;var b=a._reactInternals;if(void 0===b){if("function"===typeof a.render)throw Error(p(188));a=Object.keys(a).join(",");throw Error(p(268,a));}a=Zb(b);a=null===a?null:a.stateNode;return a};exports.flushSync=function(a){return Rk(a)};exports.hydrate=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,!0,c)};
exports.hydrateRoot=function(a,b,c){if(!nl(a))throw Error(p(405));var d=null!=c&&c.hydratedSources||null,e=!1,f="",g=kl;null!==c&&void 0!==c&&(!0===c.unstable_strictMode&&(e=!0),void 0!==c.identifierPrefix&&(f=c.identifierPrefix),void 0!==c.onRecoverableError&&(g=c.onRecoverableError));b=el(b,null,a,1,null!=c?c:null,e,!1,f,g);a[uf]=b.current;sf(a);if(d)for(a=0;a<d.length;a++)c=d[a],e=c._getVersion,e=e(c._source),null==b.mutableSourceEagerHydrationData?b.mutableSourceEagerHydrationData=[c,e]:b.mutableSourceEagerHydrationData.push(c,
e);return new ml(b)};exports.render=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,!1,c)};exports.unmountComponentAtNode=function(a){if(!ol(a))throw Error(p(40));return a._reactRootContainer?(Rk(function(){rl(null,null,a,!1,function(){a._reactRootContainer=null;a[uf]=null})}),!0):!1};exports.unstable_batchedUpdates=Qk;
exports.unstable_renderSubtreeIntoContainer=function(a,b,c,d){if(!ol(c))throw Error(p(200));if(null==a||void 0===a._reactInternals)throw Error(p(38));return rl(a,b,c,!1,d)};exports.version="18.3.1-next-f1338f8080-20240426";


/***/ },

/***/ 5338
(__unused_webpack_module, exports, __webpack_require__) {



var m = __webpack_require__(961);
if (true) {
  exports.createRoot = m.createRoot;
  exports.hydrateRoot = m.hydrateRoot;
} else // removed by dead control flow
{ var i; }


/***/ },

/***/ 961
(module, __unused_webpack_exports, __webpack_require__) {



function checkDCE() {
  /* global __REACT_DEVTOOLS_GLOBAL_HOOK__ */
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === 'undefined' ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== 'function'
  ) {
    return;
  }
  if (false) // removed by dead control flow
{}
  try {
    // Verify that the code above has been dead code eliminated (DCE'd).
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    // DevTools shouldn't crash React, no matter what.
    // We should still report in case we break this code.
    console.error(err);
  }
}

if (true) {
  // DCE check should happen before ReactDOM bundle executes so that
  // DevTools can report bad minification during injection.
  checkDCE();
  module.exports = __webpack_require__(2551);
} else // removed by dead control flow
{}


/***/ },

/***/ 2286
(__unused_webpack_module, exports) {

/**
 * @license React
 * react-jsx-dev-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var a=Symbol.for("react.fragment");exports.Fragment=a;exports.jsxDEV=void 0;


/***/ },

/***/ 1020
(__unused_webpack_module, exports, __webpack_require__) {

/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f=__webpack_require__(6540),k=Symbol.for("react.element"),l=Symbol.for("react.fragment"),m=Object.prototype.hasOwnProperty,n=f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p={key:!0,ref:!0,__self:!0,__source:!0};
function q(c,a,g){var b,d={},e=null,h=null;void 0!==g&&(e=""+g);void 0!==a.key&&(e=""+a.key);void 0!==a.ref&&(h=a.ref);for(b in a)m.call(a,b)&&!p.hasOwnProperty(b)&&(d[b]=a[b]);if(c&&c.defaultProps)for(b in a=c.defaultProps,a)void 0===d[b]&&(d[b]=a[b]);return{$$typeof:k,type:c,key:e,ref:h,props:d,_owner:n.current}}exports.Fragment=l;exports.jsx=q;exports.jsxs=q;


/***/ },

/***/ 5287
(__unused_webpack_module, exports) {

/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l=Symbol.for("react.element"),n=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),t=Symbol.for("react.provider"),u=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),z=Symbol.iterator;function A(a){if(null===a||"object"!==typeof a)return null;a=z&&a[z]||a["@@iterator"];return"function"===typeof a?a:null}
var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,D={};function E(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}E.prototype.isReactComponent={};
E.prototype.setState=function(a,b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState")};E.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function F(){}F.prototype=E.prototype;function G(a,b,e){this.props=a;this.context=b;this.refs=D;this.updater=e||B}var H=G.prototype=new F;
H.constructor=G;C(H,E.prototype);H.isPureReactComponent=!0;var I=Array.isArray,J=Object.prototype.hasOwnProperty,K={current:null},L={key:!0,ref:!0,__self:!0,__source:!0};
function M(a,b,e){var d,c={},k=null,h=null;if(null!=b)for(d in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(k=""+b.key),b)J.call(b,d)&&!L.hasOwnProperty(d)&&(c[d]=b[d]);var g=arguments.length-2;if(1===g)c.children=e;else if(1<g){for(var f=Array(g),m=0;m<g;m++)f[m]=arguments[m+2];c.children=f}if(a&&a.defaultProps)for(d in g=a.defaultProps,g)void 0===c[d]&&(c[d]=g[d]);return{$$typeof:l,type:a,key:k,ref:h,props:c,_owner:K.current}}
function N(a,b){return{$$typeof:l,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}function O(a){return"object"===typeof a&&null!==a&&a.$$typeof===l}function escape(a){var b={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(a){return b[a]})}var P=/\/+/g;function Q(a,b){return"object"===typeof a&&null!==a&&null!=a.key?escape(""+a.key):b.toString(36)}
function R(a,b,e,d,c){var k=typeof a;if("undefined"===k||"boolean"===k)a=null;var h=!1;if(null===a)h=!0;else switch(k){case "string":case "number":h=!0;break;case "object":switch(a.$$typeof){case l:case n:h=!0}}if(h)return h=a,c=c(h),a=""===d?"."+Q(h,0):d,I(c)?(e="",null!=a&&(e=a.replace(P,"$&/")+"/"),R(c,b,e,"",function(a){return a})):null!=c&&(O(c)&&(c=N(c,e+(!c.key||h&&h.key===c.key?"":(""+c.key).replace(P,"$&/")+"/")+a)),b.push(c)),1;h=0;d=""===d?".":d+":";if(I(a))for(var g=0;g<a.length;g++){k=
a[g];var f=d+Q(k,g);h+=R(k,b,e,f,c)}else if(f=A(a),"function"===typeof f)for(a=f.call(a),g=0;!(k=a.next()).done;)k=k.value,f=d+Q(k,g++),h+=R(k,b,e,f,c);else if("object"===k)throw b=String(a),Error("Objects are not valid as a React child (found: "+("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}
function S(a,b,e){if(null==a)return a;var d=[],c=0;R(a,d,"","",function(a){return b.call(e,a,c++)});return d}function T(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b});-1===a._status&&(a._status=0,a._result=b)}if(1===a._status)return a._result.default;throw a._result;}
var U={current:null},V={transition:null},W={ReactCurrentDispatcher:U,ReactCurrentBatchConfig:V,ReactCurrentOwner:K};function X(){throw Error("act(...) is not supported in production builds of React.");}
exports.Children={map:S,forEach:function(a,b,e){S(a,function(){b.apply(this,arguments)},e)},count:function(a){var b=0;S(a,function(){b++});return b},toArray:function(a){return S(a,function(a){return a})||[]},only:function(a){if(!O(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};exports.Component=E;exports.Fragment=p;exports.Profiler=r;exports.PureComponent=G;exports.StrictMode=q;exports.Suspense=w;
exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W;exports.act=X;
exports.cloneElement=function(a,b,e){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var d=C({},a.props),c=a.key,k=a.ref,h=a._owner;if(null!=b){void 0!==b.ref&&(k=b.ref,h=K.current);void 0!==b.key&&(c=""+b.key);if(a.type&&a.type.defaultProps)var g=a.type.defaultProps;for(f in b)J.call(b,f)&&!L.hasOwnProperty(f)&&(d[f]=void 0===b[f]&&void 0!==g?g[f]:b[f])}var f=arguments.length-2;if(1===f)d.children=e;else if(1<f){g=Array(f);
for(var m=0;m<f;m++)g[m]=arguments[m+2];d.children=g}return{$$typeof:l,type:a.type,key:c,ref:k,props:d,_owner:h}};exports.createContext=function(a){a={$$typeof:u,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:t,_context:a};return a.Consumer=a};exports.createElement=M;exports.createFactory=function(a){var b=M.bind(null,a);b.type=a;return b};exports.createRef=function(){return{current:null}};
exports.forwardRef=function(a){return{$$typeof:v,render:a}};exports.isValidElement=O;exports.lazy=function(a){return{$$typeof:y,_payload:{_status:-1,_result:a},_init:T}};exports.memo=function(a,b){return{$$typeof:x,type:a,compare:void 0===b?null:b}};exports.startTransition=function(a){var b=V.transition;V.transition={};try{a()}finally{V.transition=b}};exports.unstable_act=X;exports.useCallback=function(a,b){return U.current.useCallback(a,b)};exports.useContext=function(a){return U.current.useContext(a)};
exports.useDebugValue=function(){};exports.useDeferredValue=function(a){return U.current.useDeferredValue(a)};exports.useEffect=function(a,b){return U.current.useEffect(a,b)};exports.useId=function(){return U.current.useId()};exports.useImperativeHandle=function(a,b,e){return U.current.useImperativeHandle(a,b,e)};exports.useInsertionEffect=function(a,b){return U.current.useInsertionEffect(a,b)};exports.useLayoutEffect=function(a,b){return U.current.useLayoutEffect(a,b)};
exports.useMemo=function(a,b){return U.current.useMemo(a,b)};exports.useReducer=function(a,b,e){return U.current.useReducer(a,b,e)};exports.useRef=function(a){return U.current.useRef(a)};exports.useState=function(a){return U.current.useState(a)};exports.useSyncExternalStore=function(a,b,e){return U.current.useSyncExternalStore(a,b,e)};exports.useTransition=function(){return U.current.useTransition()};exports.version="18.3.1";


/***/ },

/***/ 6540
(module, __unused_webpack_exports, __webpack_require__) {



if (true) {
  module.exports = __webpack_require__(5287);
} else // removed by dead control flow
{}


/***/ },

/***/ 5446
(module, __unused_webpack_exports, __webpack_require__) {



if (true) {
  module.exports = __webpack_require__(2286);
} else // removed by dead control flow
{}


/***/ },

/***/ 4848
(module, __unused_webpack_exports, __webpack_require__) {



if (true) {
  module.exports = __webpack_require__(1020);
} else // removed by dead control flow
{}


/***/ },

/***/ 7463
(__unused_webpack_module, exports) {

/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function f(a,b){var c=a.length;a.push(b);a:for(;0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break a}}function h(a){return 0===a.length?null:a[0]}function k(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;a:for(var d=0,e=a.length,w=e>>>1;d<w;){var m=2*(d+1)-1,C=a[m],n=m+1,x=a[n];if(0>g(C,c))n<e&&0>g(x,C)?(a[d]=x,a[n]=c,d=n):(a[d]=C,a[m]=c,d=m);else if(n<e&&0>g(x,c))a[d]=x,a[n]=c,d=n;else break a}}return b}
function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if("object"===typeof performance&&"function"===typeof performance.now){var l=performance;exports.unstable_now=function(){return l.now()}}else{var p=Date,q=p.now();exports.unstable_now=function(){return p.now()-q}}var r=[],t=[],u=1,v=null,y=3,z=!1,A=!1,B=!1,D="function"===typeof setTimeout?setTimeout:null,E="function"===typeof clearTimeout?clearTimeout:null,F="undefined"!==typeof setImmediate?setImmediate:null;
"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function G(a){for(var b=h(t);null!==b;){if(null===b.callback)k(t);else if(b.startTime<=a)k(t),b.sortIndex=b.expirationTime,f(r,b);else break;b=h(t)}}function H(a){B=!1;G(a);if(!A)if(null!==h(r))A=!0,I(J);else{var b=h(t);null!==b&&K(H,b.startTime-a)}}
function J(a,b){A=!1;B&&(B=!1,E(L),L=-1);z=!0;var c=y;try{G(b);for(v=h(r);null!==v&&(!(v.expirationTime>b)||a&&!M());){var d=v.callback;if("function"===typeof d){v.callback=null;y=v.priorityLevel;var e=d(v.expirationTime<=b);b=exports.unstable_now();"function"===typeof e?v.callback=e:v===h(r)&&k(r);G(b)}else k(r);v=h(r)}if(null!==v)var w=!0;else{var m=h(t);null!==m&&K(H,m.startTime-b);w=!1}return w}finally{v=null,y=c,z=!1}}var N=!1,O=null,L=-1,P=5,Q=-1;
function M(){return exports.unstable_now()-Q<P?!1:!0}function R(){if(null!==O){var a=exports.unstable_now();Q=a;var b=!0;try{b=O(!0,a)}finally{b?S():(N=!1,O=null)}}else N=!1}var S;if("function"===typeof F)S=function(){F(R)};else if("undefined"!==typeof MessageChannel){var T=new MessageChannel,U=T.port2;T.port1.onmessage=R;S=function(){U.postMessage(null)}}else S=function(){D(R,0)};function I(a){O=a;N||(N=!0,S())}function K(a,b){L=D(function(){a(exports.unstable_now())},b)}
exports.unstable_IdlePriority=5;exports.unstable_ImmediatePriority=1;exports.unstable_LowPriority=4;exports.unstable_NormalPriority=3;exports.unstable_Profiling=null;exports.unstable_UserBlockingPriority=2;exports.unstable_cancelCallback=function(a){a.callback=null};exports.unstable_continueExecution=function(){A||z||(A=!0,I(J))};
exports.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<a?Math.floor(1E3/a):5};exports.unstable_getCurrentPriorityLevel=function(){return y};exports.unstable_getFirstCallbackNode=function(){return h(r)};exports.unstable_next=function(a){switch(y){case 1:case 2:case 3:var b=3;break;default:b=y}var c=y;y=b;try{return a()}finally{y=c}};exports.unstable_pauseExecution=function(){};
exports.unstable_requestPaint=function(){};exports.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=y;y=a;try{return b()}finally{y=c}};
exports.unstable_scheduleCallback=function(a,b,c){var d=exports.unstable_now();"object"===typeof c&&null!==c?(c=c.delay,c="number"===typeof c&&0<c?d+c:d):c=d;switch(a){case 1:var e=-1;break;case 2:e=250;break;case 5:e=1073741823;break;case 4:e=1E4;break;default:e=5E3}e=c+e;a={id:u++,callback:b,priorityLevel:a,startTime:c,expirationTime:e,sortIndex:-1};c>d?(a.sortIndex=c,f(t,a),null===h(r)&&a===h(t)&&(B?(E(L),L=-1):B=!0,K(H,c-d))):(a.sortIndex=e,f(r,a),A||z||(A=!0,I(J)));return a};
exports.unstable_shouldYield=M;exports.unstable_wrapCallback=function(a){var b=y;return function(){var c=y;y=b;try{return a.apply(this,arguments)}finally{y=c}}};


/***/ },

/***/ 9982
(module, __unused_webpack_exports, __webpack_require__) {



if (true) {
  module.exports = __webpack_require__(7463);
} else // removed by dead control flow
{}


/***/ },

/***/ 7353
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $: () => (/* binding */ TIMELINE_PLAYHEAD_COLOR),
/* harmony export */   $3: () => (/* binding */ SERVER_DISCONNECTED_SHADOW),
/* harmony export */   $F: () => (/* binding */ BLACK_ALPHA_50),
/* harmony export */   $t: () => (/* binding */ NOTIFICATION_BORDER),
/* harmony export */   A0: () => (/* binding */ FOCUS_BOX_SHADOW),
/* harmony export */   A4: () => (/* binding */ TIMELINE_DROP_BLUE_ALPHA_16),
/* harmony export */   A_: () => (/* binding */ TIMELINE_DROP_BLUE_ALPHA_12),
/* harmony export */   Aj: () => (/* binding */ WHITE_ALPHA_60),
/* harmony export */   Aq: () => (/* binding */ WHITE_ALPHA_80),
/* harmony export */   Av: () => (/* binding */ getBackgroundFromHoverState),
/* harmony export */   Ax: () => (/* binding */ BLACK_ALPHA_40),
/* harmony export */   Bp: () => (/* binding */ WHITE_ALPHA_90),
/* harmony export */   C4: () => (/* binding */ WHITE_HEX),
/* harmony export */   DJ: () => (/* binding */ TIMELINE_MARQUEE_BLUE_ALPHA_16),
/* harmony export */   Df: () => (/* binding */ WHITE_ALPHA_70),
/* harmony export */   Dx: () => (/* binding */ COLOR_PICKER_ALPHA_TRANSPARENT),
/* harmony export */   EP: () => (/* binding */ FONT_FAMILY_ERROR_COLOR),
/* harmony export */   ER: () => (/* binding */ PRISM_TEXT_COLOR),
/* harmony export */   EX: () => (/* binding */ TIMELINE_SELECTED_LABEL_BACKGROUND_COLOR),
/* harmony export */   Fl: () => (/* binding */ INTERACTIVE_TEXT),
/* harmony export */   GX: () => (/* binding */ WHITE_ALPHA_40),
/* harmony export */   Hc: () => (/* binding */ TIMELINE_BLUE),
/* harmony export */   J$: () => (/* binding */ SELECTED_GUIDE),
/* harmony export */   JG: () => (/* binding */ BORDER_TIMELINE_MARQUEE_BLUE),
/* harmony export */   JT: () => (/* binding */ WHITE_ALPHA_50),
/* harmony export */   Ju: () => (/* binding */ COLOR_PICKER_SATURATION_BLACK_GRADIENT),
/* harmony export */   Jz: () => (/* binding */ COLOR_PICKER_SATURATION_VALUE_GRADIENT),
/* harmony export */   Ku: () => (/* binding */ COLOR_PICKER_CHECKER_BACKGROUND_COLOR),
/* harmony export */   M: () => (/* binding */ PRISM_SELECTOR_COLOR),
/* harmony export */   M7: () => (/* binding */ INPUT_BACKGROUND),
/* harmony export */   Nh: () => (/* binding */ PRISM_BACKGROUND),
/* harmony export */   Nn: () => (/* binding */ BORDER_TRANSPARENT_2PX),
/* harmony export */   Ob: () => (/* binding */ PRISM_REGEX_COLOR),
/* harmony export */   Ol: () => (/* binding */ CURRENT_COLOR),
/* harmony export */   P1: () => (/* binding */ PRISM_LINE_HIGHLIGHT_BORDER_COLOR),
/* harmony export */   P8: () => (/* binding */ COLOR_PICKER_HANDLE_SHADOW),
/* harmony export */   QZ: () => (/* binding */ COMPUTED_VALUE_COLOR),
/* harmony export */   RF: () => (/* binding */ LIGHT_COLOR),
/* harmony export */   Rd: () => (/* binding */ TIMELINE_BACKGROUND_COLOR),
/* harmony export */   Rv: () => (/* binding */ WHITE_ALPHA_72),
/* harmony export */   S5: () => (/* binding */ INFO_BLUE),
/* harmony export */   SC: () => (/* binding */ WHITE_ALPHA_06),
/* harmony export */   Sn: () => (/* binding */ WHITE_ALPHA_08),
/* harmony export */   T0: () => (/* binding */ INFO_BLUE_BACKGROUND),
/* harmony export */   TB: () => (/* binding */ WHITE_ALPHA_12),
/* harmony export */   TE: () => (/* binding */ RULER_COLOR),
/* harmony export */   TH: () => (/* binding */ BORDER_WHITE_ALPHA_20),
/* harmony export */   TM: () => (/* binding */ WHITE_ALPHA_25),
/* harmony export */   Tn: () => (/* binding */ LOOPED_INDICATOR_DROP_SHADOW),
/* harmony export */   UD: () => (/* binding */ BLACK_ALPHA_22),
/* harmony export */   UE: () => (/* binding */ WHITE),
/* harmony export */   UH: () => (/* binding */ RED),
/* harmony export */   Uc: () => (/* binding */ PRISM_KEYWORD_COLOR),
/* harmony export */   Uv: () => (/* binding */ BLACK),
/* harmony export */   VU: () => (/* binding */ SERVER_DISCONNECTED_BACKGROUND),
/* harmony export */   W3: () => (/* binding */ WHITE_ALPHA_35),
/* harmony export */   WY: () => (/* binding */ BORDER_WHITE_ALPHA_12),
/* harmony export */   XB: () => (/* binding */ SHADOW_BLACK_ALPHA_50_TOWARDS_BOTTOM),
/* harmony export */   XO: () => (/* binding */ PRISM_LINE_HIGHLIGHT_BACKGROUND),
/* harmony export */   Xf: () => (/* binding */ SHADOW_BLACK_ALPHA_50_TOWARDS_TOP),
/* harmony export */   Y$: () => (/* binding */ UNSELECTED_GUIDE),
/* harmony export */   ZV: () => (/* binding */ BLACK_ALPHA_85),
/* harmony export */   Ze: () => (/* binding */ BLUE_HOVERED),
/* harmony export */   Zk: () => (/* binding */ WHITE_ALPHA_05),
/* harmony export */   _9: () => (/* binding */ ERROR_CODE_FRAME_BACKGROUND),
/* harmony export */   _B: () => (/* binding */ SELECTED_OUTLINE_SNAP_COLOR),
/* harmony export */   _Y: () => (/* binding */ TIMELINE_NEGATIVE_START_BACKGROUND_COLOR),
/* harmony export */   _s: () => (/* binding */ WHITE_ALPHA_15),
/* harmony export */   _u: () => (/* binding */ WHITE_ALPHA_20),
/* harmony export */   a4: () => (/* binding */ PRISM_COMMENT_COLOR),
/* harmony export */   ab: () => (/* binding */ BORDER_TIMELINE_DROP_BLUE),
/* harmony export */   at: () => (/* binding */ PRISM_STRING_COLOR),
/* harmony export */   bR: () => (/* binding */ BORDER_INFO_BLUE),
/* harmony export */   br: () => (/* binding */ WHITE_ALPHA_30),
/* harmony export */   bw: () => (/* binding */ COLOR_PICKER_HUE_GRADIENT),
/* harmony export */   cC: () => (/* binding */ BLACK_ALPHA_60),
/* harmony export */   cx: () => (/* binding */ SELECTED_OUTLINE_DROP_SHADOW),
/* harmony export */   ei: () => (/* binding */ BORDER_WHITE_2PX),
/* harmony export */   er: () => (/* binding */ BLUE_DISABLED),
/* harmony export */   ev: () => (/* binding */ BLACK_HEX),
/* harmony export */   f1: () => (/* binding */ SELECTED_BACKGROUND),
/* harmony export */   ft: () => (/* binding */ BLUE),
/* harmony export */   g9: () => (/* binding */ CURRENT_COLOR_LOWERCASE),
/* harmony export */   gu: () => (/* binding */ PRISM_NUMBER_COLOR),
/* harmony export */   h4: () => (/* binding */ BACKGROUND),
/* harmony export */   hP: () => (/* binding */ WHITE_ALPHA_10),
/* harmony export */   hf: () => (/* binding */ LIGHT_TEXT),
/* harmony export */   hw: () => (/* binding */ FAIL_COLOR),
/* harmony export */   "if": () => (/* binding */ PRISM_INLINE_COLOR),
/* harmony export */   ig: () => (/* binding */ SELECTED_OUTLINE_UV_DROP_SHADOW),
/* harmony export */   is: () => (/* binding */ ERROR_MESSAGE_MASK_IMAGE),
/* harmony export */   jU: () => (/* binding */ LINE_COLOR),
/* harmony export */   jc: () => (/* binding */ NOTIFICATION_BACKGROUND),
/* harmony export */   ji: () => (/* binding */ PRIMARY_BUTTON_BACKGROUND),
/* harmony export */   lJ: () => (/* binding */ CHECKERBOARD_BACKGROUND_IMAGE),
/* harmony export */   lR: () => (/* binding */ BACKGROUND_HEX),
/* harmony export */   lV: () => (/* binding */ BACKGROUND__TRANSPARENT),
/* harmony export */   lc: () => (/* binding */ DIVIDER_BORDER),
/* harmony export */   ld: () => (/* binding */ LIGHT_GRAY),
/* harmony export */   m7: () => (/* binding */ SPLITTER_COLOR),
/* harmony export */   nR: () => (/* binding */ PRISM_CLASS_NAME_COLOR),
/* harmony export */   nj: () => (/* binding */ TRANSPARENT),
/* harmony export */   no: () => (/* binding */ NOTIFICATION_SHADOW),
/* harmony export */   nz: () => (/* binding */ ERROR_CODE_FRAME_LINE_BACKGROUND),
/* harmony export */   p8: () => (/* binding */ RENDER_STATUS_BACKGROUND),
/* harmony export */   pj: () => (/* binding */ WARNING_COLOR),
/* harmony export */   pl: () => (/* binding */ getDividerColor),
/* harmony export */   pv: () => (/* binding */ PRISM_FUNCTION_COLOR),
/* harmony export */   qD: () => (/* binding */ TIMELINE_TRACK_SEPARATOR),
/* harmony export */   r5: () => (/* binding */ SUBTLE_DIVIDER_BORDER),
/* harmony export */   rG: () => (/* binding */ TIMELINE_SELECTED_BACKGROUND_COLOR),
/* harmony export */   sq: () => (/* binding */ ERROR_LINK_COLOR),
/* harmony export */   t9: () => (/* binding */ BORDER_BLACK),
/* harmony export */   tj: () => (/* binding */ PRISM_VARIABLE_COLOR),
/* harmony export */   u3: () => (/* binding */ TAB_HOVER_BACKGROUND),
/* harmony export */   u9: () => (/* binding */ COLOR_PICKER_CHECKER_BACKGROUND_IMAGE),
/* harmony export */   vu: () => (/* binding */ COLOR_PICKER_POPUP_SHADOW),
/* harmony export */   vx: () => (/* binding */ TIMELINE_CAPTIONS_GRADIENT),
/* harmony export */   wg: () => (/* binding */ TIMELINE_NEGATIVE_START_BORDER_COLOR),
/* harmony export */   wn: () => (/* binding */ TEXT_SELECTION_BACKGROUND),
/* harmony export */   xA: () => (/* binding */ PRISM_CONTROL_FLOW_COLOR),
/* harmony export */   xB: () => (/* binding */ BLACK_ALPHA_30),
/* harmony export */   xm: () => (/* binding */ SHADOW_BLACK),
/* harmony export */   yG: () => (/* binding */ TIMELINE_AUDIO_GRADIENT),
/* harmony export */   zG: () => (/* binding */ BORDER_BLACK_ALPHA_60),
/* harmony export */   zQ: () => (/* binding */ TIMELINE_VIDEO_GRADIENT),
/* harmony export */   zd: () => (/* binding */ WHITE_ALPHA_45)
/* harmony export */ });
// src/helpers/colors.ts
var BLACK = "var(--remotion-studio-black)";
var WHITE = "var(--remotion-studio-white)";
var RED = "var(--remotion-studio-red)";
var TRANSPARENT = "var(--remotion-studio-transparent)";
var CURRENT_COLOR = "var(--remotion-studio-current-color)";
var CURRENT_COLOR_LOWERCASE = "var(--remotion-studio-current-color)";
var WHITE_HEX = "var(--remotion-studio-white)";
var BLACK_HEX = "var(--remotion-studio-black)";
var BACKGROUND = "var(--remotion-studio-background)";
var BACKGROUND_HEX = "var(--remotion-studio-background)";
var BACKGROUND__TRANSPARENT = "var(--remotion-studio-background-transparent)";
var INPUT_BACKGROUND = "var(--remotion-studio-input-background)";
var TAB_HOVER_BACKGROUND = "var(--remotion-studio-tab-hover-background)";
var LIGHT_COLOR = "var(--remotion-studio-light-color)";
var SELECTED_BACKGROUND = "var(--remotion-studio-white-alpha-15)";
var TEXT_SELECTION_BACKGROUND = "var(--remotion-studio-text-selection-background)";
var LIGHT_TEXT = "var(--remotion-studio-light-text)";
var COMPUTED_VALUE_COLOR = "var(--remotion-studio-computed-value-color)";
var RULER_COLOR = "var(--remotion-studio-ruler-color)";
var WHITE_ALPHA_05 = "var(--remotion-studio-white-alpha-05)";
var WHITE_ALPHA_06 = "var(--remotion-studio-white-alpha-06)";
var WHITE_ALPHA_08 = "var(--remotion-studio-white-alpha-08)";
var WHITE_ALPHA_10 = "var(--remotion-studio-white-alpha-10)";
var WHITE_ALPHA_12 = "var(--remotion-studio-white-alpha-12)";
var WHITE_ALPHA_15 = "var(--remotion-studio-white-alpha-15)";
var WHITE_ALPHA_20 = "var(--remotion-studio-white-alpha-20)";
var WHITE_ALPHA_25 = "var(--remotion-studio-white-alpha-25)";
var WHITE_ALPHA_30 = "var(--remotion-studio-white-alpha-30)";
var WHITE_ALPHA_35 = "var(--remotion-studio-white-alpha-35)";
var WHITE_ALPHA_40 = "var(--remotion-studio-white-alpha-40)";
var WHITE_ALPHA_45 = "var(--remotion-studio-white-alpha-45)";
var WHITE_ALPHA_50 = "var(--remotion-studio-white-alpha-50)";
var WHITE_ALPHA_60 = "var(--remotion-studio-white-alpha-60)";
var WHITE_ALPHA_70 = "var(--remotion-studio-white-alpha-70)";
var WHITE_ALPHA_72 = "var(--remotion-studio-white-alpha-72)";
var WHITE_ALPHA_80 = "var(--remotion-studio-white-alpha-80)";
var WHITE_ALPHA_90 = "var(--remotion-studio-white-alpha-90)";
var BLACK_ALPHA_28 = "var(--remotion-studio-black-alpha-28)";
var BLACK_ALPHA_30 = "var(--remotion-studio-black-alpha-30)";
var BLACK_ALPHA_40 = "var(--remotion-studio-black-alpha-40)";
var BLACK_ALPHA_50 = "var(--remotion-studio-black-alpha-50)";
var BLACK_ALPHA_60 = "var(--remotion-studio-black-alpha-60)";
var BLACK_ALPHA_80 = "var(--remotion-studio-black-alpha-80)";
var BLACK_ALPHA_85 = "var(--remotion-studio-black-alpha-85)";
var BLACK_ALPHA_90 = "var(--remotion-studio-black-alpha-90)";
var BLACK_OPAQUE = "var(--remotion-studio-black)";
var SELECTED_HOVER_BACKGROUND = "var(--remotion-studio-white-alpha-25)";
var FAIL_COLOR = "var(--remotion-studio-fail-color)";
var WARNING_COLOR = "var(--remotion-studio-warning-color)";
var BLUE = "var(--remotion-studio-blue)";
var PRIMARY_BUTTON_BACKGROUND = "var(--remotion-studio-primary-button-background)";
var INTERACTIVE_TEXT = "var(--remotion-studio-interactive-text)";
var BLUE_HOVERED = "var(--remotion-studio-blue-hovered)";
var BLUE_DISABLED = "var(--remotion-studio-blue-disabled)";
var UNSELECTED_GUIDE = "var(--remotion-studio-unselected-guide)";
var SELECTED_GUIDE = "var(--remotion-studio-selected-guide)";
var LINE_COLOR = "var(--remotion-studio-line-color)";
var getDividerColor = (classicColor) => `var(--remotion-studio-divider-color, ${classicColor})`;
var SPLITTER_COLOR = getDividerColor("var(--remotion-studio-splitter-color)");
var TIMELINE_TRACK_SEPARATOR = getDividerColor("var(--remotion-studio-timeline-track-separator)");
var LIGHT_GRAY = "var(--remotion-studio-light-gray)";
var NOTIFICATION_BACKGROUND = "var(--remotion-studio-notification-background)";
var RENDER_STATUS_BACKGROUND = "var(--remotion-studio-render-status-background)";
var ERROR_CODE_FRAME_BACKGROUND = "var(--remotion-studio-error-code-frame-background)";
var ERROR_CODE_FRAME_LINE_BACKGROUND = "var(--remotion-studio-error-code-frame-line-background)";
var ERROR_LINK_COLOR = "var(--remotion-studio-error-link-color)";
var INFO_BLUE = "var(--remotion-studio-info-blue)";
var SERVER_DISCONNECTED_BACKGROUND = "var(--remotion-studio-server-disconnected-background)";
var TIMELINE_BACKGROUND_COLOR = "var(--remotion-studio-timeline-background-color)";
var TIMELINE_NEGATIVE_START_BACKGROUND_COLOR = "var(--remotion-studio-timeline-negative-start-background-color)";
var TIMELINE_NEGATIVE_START_BORDER_COLOR = "var(--remotion-studio-timeline-negative-start-border-color)";
var TIMELINE_SELECTED_BACKGROUND_COLOR = "var(--remotion-studio-timeline-selected-background-color)";
var TIMELINE_SELECTED_LABEL_BACKGROUND_COLOR = "var(--remotion-studio-timeline-selected-label-background-color)";
var TIMELINE_BLUE = "var(--remotion-studio-timeline-blue)";
var TIMELINE_PLAYHEAD_COLOR = "var(--remotion-studio-timeline-playhead-color)";
var TIMELINE_DROP_BLUE_ALPHA_12 = "var(--remotion-studio-timeline-drop-blue-alpha-12)";
var TIMELINE_DROP_BLUE_ALPHA_16 = "var(--remotion-studio-timeline-drop-blue-alpha-16)";
var TIMELINE_DROP_BLUE_ALPHA_75 = "var(--remotion-studio-timeline-drop-blue-alpha-75)";
var TIMELINE_MARQUEE_BLUE_ALPHA_16 = "var(--remotion-studio-timeline-marquee-blue-alpha-16)";
var TIMELINE_MARQUEE_BLUE_ALPHA_75 = "var(--remotion-studio-timeline-marquee-blue-alpha-75)";
var INFO_BLUE_BACKGROUND = "var(--remotion-studio-info-blue-background)";
var FOCUS_COLOR = "var(--remotion-studio-focus-color)";
var COLOR_PICKER_CHECKER_COLOR = "var(--remotion-studio-color-picker-checker-color)";
var INFO_BLUE_BORDER_COLOR = "var(--remotion-studio-info-blue-border-color)";
var BLACK_ALPHA_22 = "var(--remotion-studio-black-alpha-22)";
var FONT_FAMILY_ERROR_COLOR = "var(--remotion-studio-font-family-error-color)";
var SELECTED_OUTLINE_SNAP_COLOR = "var(--remotion-studio-selected-outline-snap-color)";
var PRISM_TEXT_COLOR = "var(--remotion-studio-prism-text-color)";
var PRISM_BACKGROUND = "var(--remotion-studio-prism-background)";
var PRISM_INLINE_COLOR = "var(--remotion-studio-prism-inline-color)";
var PRISM_KEYWORD_COLOR = "var(--remotion-studio-prism-keyword-color)";
var PRISM_VARIABLE_COLOR = "var(--remotion-studio-prism-variable-color)";
var PRISM_COMMENT_COLOR = "var(--remotion-studio-prism-comment-color)";
var PRISM_NUMBER_COLOR = "var(--remotion-studio-prism-number-color)";
var PRISM_STRING_COLOR = "var(--remotion-studio-prism-string-color)";
var PRISM_CONTROL_FLOW_COLOR = "var(--remotion-studio-prism-control-flow-color)";
var PRISM_FUNCTION_COLOR = "var(--remotion-studio-prism-function-color)";
var PRISM_REGEX_COLOR = "var(--remotion-studio-prism-regex-color)";
var PRISM_CLASS_NAME_COLOR = "var(--remotion-studio-prism-class-name-color)";
var PRISM_SELECTOR_COLOR = "var(--remotion-studio-prism-selector-color)";
var PRISM_LINE_HIGHLIGHT_BACKGROUND = "var(--remotion-studio-prism-line-highlight-background)";
var PRISM_LINE_HIGHLIGHT_BORDER_COLOR = "var(--remotion-studio-prism-line-highlight-border-color)";
var DIVIDER_BORDER = `1px solid ${getDividerColor(BLACK)}`;
var SUBTLE_DIVIDER_BORDER = `1px solid ${getDividerColor(WHITE_ALPHA_12)}`;
var BORDER_BLACK = `1px solid ${BLACK_HEX}`;
var BORDER_WHITE_2PX = `2px solid ${WHITE_HEX}`;
var BORDER_TRANSPARENT_2PX = `2px solid ${TRANSPARENT}`;
var BORDER_BLACK_ALPHA_60 = `1px solid ${BLACK_ALPHA_60}`;
var BORDER_WHITE_ALPHA_12 = `1px solid ${WHITE_ALPHA_12}`;
var BORDER_WHITE_ALPHA_20 = `1px solid ${WHITE_ALPHA_20}`;
var BORDER_INFO_BLUE = `1px solid ${INFO_BLUE_BORDER_COLOR}`;
var BORDER_TIMELINE_DROP_BLUE = `1px solid ${TIMELINE_DROP_BLUE_ALPHA_75}`;
var BORDER_TIMELINE_MARQUEE_BLUE = `1px solid ${TIMELINE_MARQUEE_BLUE_ALPHA_75}`;
var SHADOW_BLACK = `0 0 4px ${BLACK}`;
var SHADOW_BLACK_ALPHA_50_TOWARDS_BOTTOM = `0 2px 8px ${BLACK_ALPHA_50}`;
var SHADOW_BLACK_ALPHA_50_TOWARDS_TOP = `0 -2px 8px ${BLACK_ALPHA_50}`;
var NOTIFICATION_SHADOW = `0 2px 3px ${BLACK_OPAQUE}`;
var SERVER_DISCONNECTED_SHADOW = `0 2px 4px ${BLACK_ALPHA_40}`;
var COLOR_PICKER_POPUP_SHADOW = `0 4px 16px ${BLACK_ALPHA_50}`;
var COLOR_PICKER_HANDLE_SHADOW = `0 0 0 1px ${BLACK_ALPHA_60}`;
var NOTIFICATION_BORDER = `0.25px solid ${WHITE_ALPHA_10}`;
var FOCUS_BOX_SHADOW = `inset 1px 1px ${FOCUS_COLOR}, inset -1px -1px ${FOCUS_COLOR}, ` + `inset 1px -1px ${FOCUS_COLOR}, inset -1px 1px ${FOCUS_COLOR}`;
var CHECKERBOARD_BACKGROUND_IMAGE = `
     linear-gradient(
        45deg,
        ${WHITE_ALPHA_15} 25%,
        ${TRANSPARENT} 25%
      ),
      linear-gradient(135deg, ${WHITE_ALPHA_15} 25%, ${TRANSPARENT} 25%),
      linear-gradient(45deg, ${TRANSPARENT} 75%, ${WHITE_ALPHA_15} 75%),
      linear-gradient(135deg, ${TRANSPARENT} 75%, ${WHITE_ALPHA_15} 75%)
    `;
var COLOR_PICKER_CHECKER_BACKGROUND_IMAGE = `linear-gradient(45deg, ${COLOR_PICKER_CHECKER_COLOR} 25%, ${TRANSPARENT} 25%), ` + `linear-gradient(-45deg, ${COLOR_PICKER_CHECKER_COLOR} 25%, ${TRANSPARENT} 25%), ` + `linear-gradient(45deg, ${TRANSPARENT} 75%, ${COLOR_PICKER_CHECKER_COLOR} 75%), ` + `linear-gradient(-45deg, ${TRANSPARENT} 75%, ${COLOR_PICKER_CHECKER_COLOR} 75%)`;
var COLOR_PICKER_CHECKER_BACKGROUND_COLOR = "var(--remotion-studio-color-picker-checker-background-color)";
var COLOR_PICKER_SATURATION_VALUE_GRADIENT = `linear-gradient(to right, ${WHITE_HEX}, ${TRANSPARENT})`;
var COLOR_PICKER_SATURATION_BLACK_GRADIENT = `linear-gradient(to top, ${BLACK_HEX}, ${TRANSPARENT})`;
var COLOR_PICKER_ALPHA_TRANSPARENT = "var(--remotion-studio-transparent)";
var COLOR_PICKER_HUE_GRADIENT = "var(--remotion-studio-color-picker-hue-gradient)";
var ERROR_MESSAGE_MASK_IMAGE = `linear-gradient(to bottom, ${WHITE} 60%, ${TRANSPARENT})`;
var SELECTED_OUTLINE_DROP_SHADOW = `drop-shadow(0 0 1px ${WHITE_ALPHA_20})`;
var SELECTED_OUTLINE_UV_DROP_SHADOW = `drop-shadow(0 1px 2px ${BLACK_ALPHA_28})`;
var LOOPED_INDICATOR_DROP_SHADOW = `drop-shadow(0 0 2px ${BLACK_ALPHA_90}) ` + `drop-shadow(0 1px 2px ${BLACK_ALPHA_80})`;
var TIMELINE_AUDIO_GRADIENT = "var(--remotion-studio-timeline-audio-gradient)";
var TIMELINE_VIDEO_GRADIENT = "var(--remotion-studio-timeline-video-gradient)";
var TIMELINE_CAPTIONS_GRADIENT = "var(--remotion-studio-timeline-captions-gradient)";
var getBackgroundFromHoverState = ({
  selected,
  hovered
}) => {
  if (selected) {
    if (hovered) {
      return SELECTED_HOVER_BACKGROUND;
    }
    return SELECTED_BACKGROUND;
  }
  if (hovered) {
    return WHITE_ALPHA_06;
  }
  return TRANSPARENT;
};




/***/ },

/***/ 7079
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   B: () => (/* binding */ studioCssVariables),
/* harmony export */   V: () => (/* binding */ applyStudioHighContrast)
/* harmony export */ });
// src/helpers/studio-css-variables.ts
var studioCssVariables = `
:where(:root) {
  --remotion-studio-black: black;
  --remotion-studio-white: white;
  --remotion-studio-red: red;
  --remotion-studio-transparent: transparent;
  --remotion-studio-current-color: currentColor;
  --remotion-studio-background: rgb(31,36,40);
  --remotion-studio-background-transparent: rgba(31,36,40, 0);
  --remotion-studio-input-background: #2f363d;
  --remotion-studio-tab-hover-background: #232629;
  --remotion-studio-light-color: #ddd;
  --remotion-studio-light-text: #BCBDBF;
  --remotion-studio-computed-value-color: var(--remotion-studio-white-alpha-40);
  --remotion-studio-explorer-shortcut-opacity: 0.6;
  --remotion-studio-ruler-color: #808080;
  --remotion-studio-white-alpha-05: rgba(255, 255, 255, 0.05);
  --remotion-studio-white-alpha-06: rgba(255, 255, 255, 0.06);
  --remotion-studio-white-alpha-08: rgba(255, 255, 255, 0.08);
  --remotion-studio-white-alpha-10: rgba(255, 255, 255, 0.1);
  --remotion-studio-white-alpha-12: rgba(255, 255, 255, 0.12);
  --remotion-studio-white-alpha-15: rgba(255, 255, 255, 0.15);
  --remotion-studio-white-alpha-20: rgba(255, 255, 255, 0.2);
  --remotion-studio-white-alpha-25: rgba(255, 255, 255, 0.25);
  --remotion-studio-white-alpha-30: rgba(255, 255, 255, 0.3);
  --remotion-studio-white-alpha-35: rgba(255, 255, 255, 0.35);
  --remotion-studio-white-alpha-40: rgba(255, 255, 255, 0.4);
  --remotion-studio-white-alpha-45: rgba(255, 255, 255, 0.45);
  --remotion-studio-white-alpha-50: rgba(255, 255, 255, 0.5);
  --remotion-studio-white-alpha-60: rgba(255, 255, 255, 0.6);
  --remotion-studio-white-alpha-70: rgba(255, 255, 255, 0.7);
  --remotion-studio-white-alpha-72: rgba(255, 255, 255, 0.72);
  --remotion-studio-text-selection-background: #4e4e4e;
  --remotion-studio-white-alpha-80: rgba(255, 255, 255, 0.8);
  --remotion-studio-white-alpha-90: rgba(255, 255, 255, 0.9);
  --remotion-studio-black-alpha-28: rgba(0, 0, 0, 0.28);
  --remotion-studio-black-alpha-30: rgba(0, 0, 0, 0.3);
  --remotion-studio-black-alpha-40: rgba(0, 0, 0, 0.4);
  --remotion-studio-black-alpha-50: rgba(0, 0, 0, 0.5);
  --remotion-studio-black-alpha-60: rgba(0, 0, 0, 0.6);
  --remotion-studio-black-alpha-80: rgba(0, 0, 0, 0.8);
  --remotion-studio-black-alpha-85: rgba(0, 0, 0, 0.85);
  --remotion-studio-black-alpha-90: rgba(0, 0, 0, 0.9);
  --remotion-studio-fail-color: #ff3232;
  --remotion-studio-warning-color: #f1c40f;
  --remotion-studio-blue: #0b84f3;
  --remotion-studio-primary-button-background: var(--remotion-studio-blue);
  --remotion-studio-interactive-text: var(--remotion-studio-blue);
  --remotion-studio-blue-hovered: #4da3f7;
  --remotion-studio-blue-disabled: #284f73;
  --remotion-studio-unselected-guide: #7e1219;
  --remotion-studio-selected-guide: #d22d3a;
  --remotion-studio-line-color: #363A3E;
  --remotion-studio-splitter-color: var(--remotion-studio-black);
  --remotion-studio-timeline-track-separator: #13161B;
  --remotion-studio-light-gray: #ccc;
  --remotion-studio-keyboard-shortcut-key-color: #eee;
  --remotion-studio-notification-background: #111111;
  --remotion-studio-render-status-background: #222;
  --remotion-studio-error-code-frame-background: #070707;
  --remotion-studio-error-code-frame-line-background: #121212;
  --remotion-studio-error-link-color: #58a6ff;
  --remotion-studio-info-blue: #60a5fa;
  --remotion-studio-server-disconnected-background: #e74c3c;
  --remotion-studio-timeline-background-color: #15181B;
  --remotion-studio-timeline-negative-start-background-color: #2C2F32;
  --remotion-studio-timeline-negative-start-border-color: #414446;
  --remotion-studio-timeline-selected-background-color: #3B3F42;
  --remotion-studio-timeline-selected-label-background-color: #B0B0B0;
  --remotion-studio-timeline-blue: #0b84ff;
  --remotion-studio-timeline-playhead-color: #f02c00;
  --remotion-studio-timeline-drop-blue-alpha-12: rgba(0, 155, 255, 0.12);
  --remotion-studio-timeline-drop-blue-alpha-16: rgba(0, 155, 255, 0.16);
  --remotion-studio-timeline-drop-blue-alpha-75: rgba(0, 155, 255, 0.75);
  --remotion-studio-timeline-marquee-blue-alpha-16: rgba(70, 130, 255, 0.16);
  --remotion-studio-timeline-marquee-blue-alpha-75: rgba(70, 130, 255, 0.75);
  --remotion-studio-easing-selected-background: rgba(11, 132, 243, 0.18);
  --remotion-studio-info-blue-background: rgba(59, 130, 246, 0.15);
  --remotion-studio-color-picker-checker-background-color: var(--remotion-studio-background);
  --remotion-studio-color-picker-hue-gradient: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);
  --remotion-studio-timeline-audio-gradient: linear-gradient(rgb(16 171 58), rgb(43 165 63) 60%);
  --remotion-studio-timeline-video-gradient: linear-gradient(to top, #8e44ad, #9b59b6);
  --remotion-studio-timeline-captions-gradient: linear-gradient(to top, #b96516, #cc7828);
  --remotion-studio-focus-color: #555;
  --remotion-studio-color-picker-checker-color: var(--remotion-studio-white-alpha-15);
  --remotion-studio-info-blue-border-color: rgba(59, 130, 246, 0.4);
  --remotion-studio-black-alpha-22: rgba(0, 0, 0, 0.22);
  --remotion-studio-font-family-error-color: #ff8a8a;
  --remotion-studio-selected-outline-snap-color: #ff00ff;
  --remotion-studio-prism-text-color: #d4d4d4;
  --remotion-studio-prism-background: #1e1e1e;
  --remotion-studio-prism-inline-color: #db4c69;
  --remotion-studio-prism-keyword-color: #569cd6;
  --remotion-studio-prism-variable-color: #9cdcfe;
  --remotion-studio-prism-comment-color: #6a9955;
  --remotion-studio-prism-number-color: #b5cea8;
  --remotion-studio-prism-string-color: #ce9178;
  --remotion-studio-prism-control-flow-color: #c586c0;
  --remotion-studio-prism-function-color: #dcdcaa;
  --remotion-studio-prism-regex-color: #d16969;
  --remotion-studio-prism-class-name-color: #4ec9b0;
  --remotion-studio-prism-selector-color: #d7ba7d;
  --remotion-studio-prism-line-highlight-background: #f7ebc6;
  --remotion-studio-prism-line-highlight-border-color: #f7d87c;
}

html[data-remotion-high-contrast] {
  --remotion-studio-background: #101214;
  --remotion-studio-background-transparent: rgba(16, 18, 20, 0);
  --remotion-studio-light-text: #eee;
  --remotion-studio-computed-value-color: var(--remotion-studio-light-text);
  --remotion-studio-explorer-shortcut-opacity: 1;
  --remotion-studio-interactive-text: var(--remotion-studio-info-blue);
  --remotion-studio-primary-button-background: #0976da;
  --remotion-studio-ruler-color: #ccc;
  --remotion-studio-line-color: #85898d;
  --remotion-studio-splitter-color: var(--remotion-studio-line-color);
  --remotion-studio-timeline-track-separator: #85898d;
  --remotion-studio-focus-color: #ffe066;
  --remotion-studio-info-blue: #a6d8ff;
}
`;
var applyStudioHighContrast = (enabled) => {
  document.documentElement.toggleAttribute("data-remotion-high-contrast", enabled);
};




/***/ },

/***/ 3482
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* unused harmony export setBundleModeAndUpdate */
/* harmony import */ var _index_79qbzw1y_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7353);
/* harmony import */ var _index_ety3p0fq_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7079);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6540);
/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5338);
/* harmony import */ var remotion__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(3947);
/* harmony import */ var remotion_no_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(9382);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(4848);



// src/renderEntry.tsx





var currentBundleMode = {
  type: "index"
};
var setBundleMode = (state) => {
  currentBundleMode = state;
};
var getBundleMode = () => {
  return currentBundleMode;
};
remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.CSSUtils.injectCSS(_index_ety3p0fq_mjs__WEBPACK_IMPORTED_MODULE_1__/* .studioCssVariables */ .B);
remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.CSSUtils.injectCSS(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.CSSUtils.makeDefaultPreviewCSS(null, _index_79qbzw1y_mjs__WEBPACK_IMPORTED_MODULE_0__/* .BACKGROUND_HEX */ .lR));
var getCanSerializeDefaultProps = (object) => {
  try {
    const str = JSON.stringify(object);
    return str.length < 256 * 1024 * 1024 * 0.9;
  } catch (err) {
    if (err.message.includes("Invalid string length")) {
      return false;
    }
    throw err;
  }
};
var isInHeadlessBrowser = () => {
  return typeof window.remotion_puppeteerTimeout !== "undefined";
};
var DelayedSpinner = () => {
  const [show, setShow] = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    const timeout = setTimeout(() => {
      setShow(true);
    }, 2000);
    return () => {
      clearTimeout(timeout);
    };
  }, []);
  if (!show) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.AbsoluteFillElement, {
    style: {
      justifyContent: "center",
      alignItems: "center",
      fontSize: 13,
      opacity: 0.6,
      color: _index_79qbzw1y_mjs__WEBPACK_IMPORTED_MODULE_0__/* .WHITE */ .UE,
      fontFamily: "Helvetica, Arial, sans-serif"
    },
    children: "Loading Studio"
  });
};
var GetVideoComposition = ({ state }) => {
  const { compositions, currentCompositionMetadata, canvasContent } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useContext)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.CompositionManager);
  const { setCanvasContent } = (0,react__WEBPACK_IMPORTED_MODULE_2__.useContext)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.CompositionSetters);
  const portalContainer = (0,react__WEBPACK_IMPORTED_MODULE_2__.useRef)(null);
  const { delayRender, continueRender } = (0,remotion__WEBPACK_IMPORTED_MODULE_4__.useDelayRender)();
  const handle = (0,react__WEBPACK_IMPORTED_MODULE_2__.useRef)(null);
  const isReady = (0,react__WEBPACK_IMPORTED_MODULE_2__.useRef)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useLayoutEffect)(() => {
    if (isReady.current) {
      return;
    }
    const newHandle = delayRender(`Waiting for Composition "${state.compositionName}"`);
    handle.current = newHandle;
    return () => {
      continueRender(newHandle);
      handle.current = null;
    };
  }, [continueRender, delayRender, state.compositionName]);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    if (compositions.length === 0) {
      return;
    }
    const foundComposition = compositions.find((c) => c.id === state.compositionName);
    if (!foundComposition) {
      throw new Error(`Found no composition with the name ${state.compositionName}. The following compositions were found instead: ${compositions.map((c) => c.id).join(", ")}. All compositions must have their ID calculated deterministically and must be mounted at the same time.`);
    }
    setCanvasContent({
      type: "composition",
      compositionId: foundComposition.id
    });
  }, [compositions, state, currentCompositionMetadata, setCanvasContent]);
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    if (!canvasContent) {
      return;
    }
    const { current } = portalContainer;
    if (!current) {
      throw new Error("portal did not render");
    }
    current.appendChild(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.portalNode());
    isReady.current = true;
    if (handle.current !== null) {
      continueRender(handle.current);
      handle.current = null;
    }
    return () => {
      current.removeChild(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.portalNode());
    };
  }, [canvasContent, continueRender]);
  if (!currentCompositionMetadata) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
    ref: portalContainer,
    id: "remotion-canvas",
    style: {
      width: currentCompositionMetadata.width,
      height: currentCompositionMetadata.height,
      display: "flex",
      backgroundColor: _index_79qbzw1y_mjs__WEBPACK_IMPORTED_MODULE_0__/* .TRANSPARENT */ .nj
    }
  });
};
var CompositionRootContexts = ({ children }) => {
  const [mediaEnabled, setMediaEnabled] = (0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(() => ({
    videoEnabled: window.remotion_videoEnabled,
    audioEnabled: window.remotion_audioEnabled
  }));
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useLayoutEffect)(() => {
    window.remotion_setMediaEnabled = (videoEnabled, audioEnabled) => {
      window.remotion_videoEnabled = videoEnabled;
      window.remotion_audioEnabled = audioEnabled;
      const handle = (0,remotion__WEBPACK_IMPORTED_MODULE_4__.delayRender)(`Setting videoEnabled to ${videoEnabled} and audioEnabled to ${audioEnabled}`);
      let asyncUpdate = true;
      setMediaEnabled((previous) => {
        if (previous.videoEnabled === videoEnabled && previous.audioEnabled === audioEnabled) {
          asyncUpdate = false;
          return previous;
        }
        return { videoEnabled, audioEnabled };
      });
      if (asyncUpdate) {
        requestAnimationFrame(() => (0,remotion__WEBPACK_IMPORTED_MODULE_4__.continueRender)(handle));
      } else {
        (0,remotion__WEBPACK_IMPORTED_MODULE_4__.continueRender)(handle);
      }
    };
  }, []);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.RemotionRootContexts, {
    frameState: null,
    audioEnabled: mediaEnabled.audioEnabled,
    videoEnabled: mediaEnabled.videoEnabled,
    logLevel: window.remotion_logLevel ?? "info",
    numberOfAudioTags: 0,
    audioLatencyHint: window.remotion_audioLatencyHint ?? "playback",
    previewSampleRate: window.remotion_sampleRate,
    audioContextMode: "suspend-when-idle",
    children
  });
};
var DEFAULT_ROOT_COMPONENT_TIMEOUT = 1e4;
var waitForRootHandle = (0,remotion__WEBPACK_IMPORTED_MODULE_4__.delayRender)("Loading root component - See https://remotion.dev/docs/troubleshooting/loading-root-component if you experience a timeout", {
  timeoutInMilliseconds: typeof window === "undefined" ? DEFAULT_ROOT_COMPONENT_TIMEOUT : window.remotion_puppeteerTimeout ?? DEFAULT_ROOT_COMPONENT_TIMEOUT
});
var videoContainer = document.getElementById("video-container");
var root = null;
var getRootForElement = () => {
  if (root) {
    return root;
  }
  root = react_dom_client__WEBPACK_IMPORTED_MODULE_3__.createRoot(videoContainer);
  return root;
};
var renderToDOM = (content) => {
  if (!react_dom_client__WEBPACK_IMPORTED_MODULE_3__.createRoot) {
    if (remotion_no_react__WEBPACK_IMPORTED_MODULE_5__/* .NoReactInternals */ .JC.ENABLE_V5_BREAKING_CHANGES) {
      throw new Error("Remotion 5.0 does only support React 18+. However, ReactDOM.createRoot() is undefined.");
    }
    react_dom_client__WEBPACK_IMPORTED_MODULE_3__.render(content, videoContainer);
    return;
  }
  getRootForElement().render(content);
};
var renderContent = (Root) => {
  const bundleMode = getBundleMode();
  if (bundleMode.type === "composition") {
    const markup = /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.CompositionManagerProvider, {
      initialCanvasContent: null,
      onlyRenderComposition: bundleMode.compositionName,
      currentCompositionMetadata: {
        props: remotion_no_react__WEBPACK_IMPORTED_MODULE_5__/* .NoReactInternals */ .JC.deserializeJSONWithSpecialTypes(bundleMode.serializedResolvedPropsWithSchema),
        durationInFrames: bundleMode.compositionDurationInFrames,
        fps: bundleMode.compositionFps,
        height: bundleMode.compositionHeight,
        width: bundleMode.compositionWidth,
        defaultCodec: bundleMode.compositionDefaultCodec,
        defaultOutName: bundleMode.compositionDefaultOutName,
        defaultVideoImageFormat: bundleMode.compositionDefaultVideoImageFormat,
        defaultPixelFormat: bundleMode.compositionDefaultPixelFormat,
        defaultProResProfile: bundleMode.compositionDefaultProResProfile,
        defaultSampleRate: bundleMode.compositionDefaultSampleRate
      },
      initialCompositions: [],
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(CompositionRootContexts, {
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.RenderAssetManagerProvider, {
          collectAssets: null,
          children: [
            /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(Root, {}),
            /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(GetVideoComposition, {
              state: bundleMode
            })
          ]
        })
      })
    });
    renderToDOM(markup);
  }
  if (bundleMode.type === "evaluation") {
    (0,remotion__WEBPACK_IMPORTED_MODULE_4__.getInputProps)();
    const markup = /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.CompositionManagerProvider, {
      initialCanvasContent: null,
      onlyRenderComposition: null,
      currentCompositionMetadata: null,
      initialCompositions: [],
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.RemotionRootContexts, {
        frameState: null,
        audioEnabled: window.remotion_audioEnabled,
        videoEnabled: window.remotion_videoEnabled,
        logLevel: window.remotion_logLevel ?? "info",
        numberOfAudioTags: 0,
        audioLatencyHint: window.remotion_audioLatencyHint ?? "playback",
        previewSampleRate: window.remotion_sampleRate,
        audioContextMode: "suspend-when-idle",
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.RenderAssetManagerProvider, {
          collectAssets: null,
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(Root, {})
        })
      })
    });
    renderToDOM(markup);
  }
  if (bundleMode.type === "index") {
    if (isInHeadlessBrowser()) {
      return;
    }
    renderToDOM(/* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(DelayedSpinner, {})
    }));
    Promise.all(/* import() */[__webpack_require__.e(4716), __webpack_require__.e(6428), __webpack_require__.e(4226)]).then(__webpack_require__.bind(__webpack_require__, 6428)).then(({ StudioInternals }) => {
      window.remotion_isStudio = true;
      window.remotion_isReadOnlyStudio = true;
      window.remotion_inputProps = "{}";
      window.remotion_enableSequenceStackTraces?.();
      renderToDOM(/* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(StudioInternals.Studio, {
        readOnly: true,
        rootComponent: Root
      }));
    }).catch((err) => {
      renderToDOM(/* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        children: [
          "Failed to load Remotion Studio: ",
          err.message
        ]
      }));
    });
  }
};
remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.waitForRoot((Root) => {
  renderContent(Root);
  (0,remotion__WEBPACK_IMPORTED_MODULE_4__.continueRender)(waitForRootHandle);
});
var setBundleModeAndUpdate = (state) => {
  setBundleMode(state);
  const delay = (0,remotion__WEBPACK_IMPORTED_MODULE_4__.delayRender)("Waiting for root component to load - See https://remotion.dev/docs/troubleshooting/loading-root-component if you experience a timeout");
  remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.waitForRoot((Root) => {
    renderContent(Root);
    requestAnimationFrame(() => {
      (0,remotion__WEBPACK_IMPORTED_MODULE_4__.continueRender)(delay);
    });
  });
};
if (typeof window !== "undefined") {
  const getUnevaluatedComps = () => {
    if (!remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.getRoot()) {
      throw new Error("registerRoot() was never called. 1. Make sure you specified the correct entrypoint for your bundle. 2. If your registerRoot() call is deferred, use the delayRender/continueRender pattern to tell Remotion to wait.");
    }
    if (!remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.compositionsRef.current) {
      throw new Error("Unexpectedly did not have a CompositionManager");
    }
    const compositions = remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.compositionsRef.current.getCompositions();
    const canSerializeDefaultProps = getCanSerializeDefaultProps(compositions);
    if (!canSerializeDefaultProps) {
      remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.Log.warn({ logLevel: window.remotion_logLevel ?? "info", tag: null }, "defaultProps are too big to serialize - trying to find the problematic composition...");
      remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.Log.warn({ logLevel: window.remotion_logLevel ?? "info", tag: null }, "Serialization:", compositions);
      for (const comp of compositions) {
        if (!getCanSerializeDefaultProps(comp)) {
          throw new Error(`defaultProps too big - could not serialize - the defaultProps of composition with ID ${comp.id} - the object that was passed to defaultProps was too big. Learn how to mitigate this error by visiting https://remotion.dev/docs/troubleshooting/serialize-defaultprops`);
        }
      }
      remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.Log.warn({ logLevel: window.remotion_logLevel ?? "info", tag: null }, "Could not single out a problematic composition -  The composition list as a whole is too big to serialize.");
      throw new Error("defaultProps too big - Could not serialize - an object that was passed to defaultProps was too big. Learn how to mitigate this error by visiting https://remotion.dev/docs/troubleshooting/serialize-defaultprops");
    }
    return compositions;
  };
  window.getStaticCompositions = () => {
    const compositions = getUnevaluatedComps();
    const inputProps = typeof window === "undefined" || (0,remotion__WEBPACK_IMPORTED_MODULE_4__.getRemotionEnvironment)().isPlayer ? {} : (0,remotion__WEBPACK_IMPORTED_MODULE_4__.getInputProps)() ?? {};
    return Promise.all(compositions.map(async (c) => {
      const handle = (0,remotion__WEBPACK_IMPORTED_MODULE_4__.delayRender)(`Running calculateMetadata() for composition ${c.id}. If you didn't want to evaluate this composition, use "selectComposition()" instead of "getCompositions()"`);
      const originalProps = {
        ...c.defaultProps ?? {},
        ...inputProps ?? {}
      };
      const comp = remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.resolveVideoConfig({
        calculateMetadata: c.calculateMetadata,
        compositionDurationInFrames: c.durationInFrames ?? null,
        compositionFps: c.fps ?? null,
        compositionHeight: c.height ?? null,
        compositionWidth: c.width ?? null,
        signal: new AbortController().signal,
        inputProps: originalProps,
        defaultProps: c.defaultProps ?? {},
        compositionId: c.id,
        schema: c.schema ?? null
      });
      const resolved = await Promise.resolve(comp);
      (0,remotion__WEBPACK_IMPORTED_MODULE_4__.continueRender)(handle);
      const { props, defaultProps, ...data } = resolved;
      return {
        ...data,
        serializedResolvedPropsWithCustomSchema: remotion_no_react__WEBPACK_IMPORTED_MODULE_5__/* .NoReactInternals */ .JC.serializeJSONWithSpecialTypes({
          data: props,
          indent: undefined,
          staticBase: null
        }).serializedString,
        serializedDefaultPropsWithCustomSchema: remotion_no_react__WEBPACK_IMPORTED_MODULE_5__/* .NoReactInternals */ .JC.serializeJSONWithSpecialTypes({
          data: defaultProps,
          indent: undefined,
          staticBase: null
        }).serializedString
      };
    }));
  };
  window.remotion_getCompositionNames = () => {
    return getUnevaluatedComps().map((c) => c.id);
  };
  window.remotion_calculateComposition = async (compId) => {
    const compositions = getUnevaluatedComps();
    const selectedComp = compositions.find((c) => c.id === compId);
    if (!selectedComp) {
      throw new Error(`Could not find composition with ID ${compId}. Available compositions: ${compositions.map((c) => c.id).join(", ")}`);
    }
    const abortController = new AbortController;
    const handle = (0,remotion__WEBPACK_IMPORTED_MODULE_4__.delayRender)(`Running the calculateMetadata() function for composition ${compId}`);
    const inputProps = typeof window === "undefined" || (0,remotion__WEBPACK_IMPORTED_MODULE_4__.getRemotionEnvironment)().isPlayer ? {} : (0,remotion__WEBPACK_IMPORTED_MODULE_4__.getInputProps)() ?? {};
    const originalProps = {
      ...selectedComp.defaultProps ?? {},
      ...inputProps ?? {}
    };
    const prom = await Promise.resolve(remotion__WEBPACK_IMPORTED_MODULE_4__.Internals.resolveVideoConfig({
      calculateMetadata: selectedComp.calculateMetadata,
      compositionDurationInFrames: selectedComp.durationInFrames ?? null,
      compositionFps: selectedComp.fps ?? null,
      compositionHeight: selectedComp.height ?? null,
      compositionWidth: selectedComp.width ?? null,
      inputProps: originalProps,
      signal: abortController.signal,
      defaultProps: selectedComp.defaultProps ?? {},
      compositionId: selectedComp.id,
      schema: selectedComp.schema ?? null
    }));
    (0,remotion__WEBPACK_IMPORTED_MODULE_4__.continueRender)(handle);
    const { props, defaultProps, ...data } = prom;
    return {
      ...data,
      serializedResolvedPropsWithCustomSchema: remotion_no_react__WEBPACK_IMPORTED_MODULE_5__/* .NoReactInternals */ .JC.serializeJSONWithSpecialTypes({
        data: props,
        indent: undefined,
        staticBase: null
      }).serializedString,
      serializedDefaultPropsWithCustomSchema: remotion_no_react__WEBPACK_IMPORTED_MODULE_5__/* .NoReactInternals */ .JC.serializeJSONWithSpecialTypes({
        data: defaultProps,
        indent: undefined,
        staticBase: null
      }).serializedString
    };
  };
  window.remotion_setBundleMode = setBundleModeAndUpdate;
}



/***/ },

/***/ 1220
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $0: () => (/* binding */ trimAfterField),
/* harmony export */   $7: () => (/* binding */ sequenceSchemaWithoutFrom),
/* harmony export */   $t: () => (/* binding */ getRemotionEnvironment2),
/* harmony export */   C6: () => (/* binding */ getAbsoluteSrc),
/* harmony export */   CE: () => (/* binding */ getMediaTime),
/* harmony export */   Cu: () => (/* binding */ getExpectedMediaFrameUncorrected),
/* harmony export */   D0: () => (/* binding */ validateDefaultAndInputProps),
/* harmony export */   DA: () => (/* binding */ evaluateSourceNumericValue),
/* harmony export */   Ex: () => (/* binding */ borderSchema),
/* harmony export */   FC: () => (/* binding */ captionsSchema),
/* harmony export */   FU: () => (/* binding */ FILE_TOKEN),
/* harmony export */   Fp: () => (/* binding */ validateCodec),
/* harmony export */   Gj: () => (/* binding */ getOffthreadVideoSource),
/* harmony export */   Gu: () => (/* binding */ ENABLE_V5_BREAKING_CHANGES),
/* harmony export */   IO: () => (/* binding */ baseSchemaWithoutPlaybackRate),
/* harmony export */   Iu: () => (/* binding */ backgroundSchema),
/* harmony export */   Jo: () => (/* binding */ sequenceTimingSchema),
/* harmony export */   Jt: () => (/* binding */ fromField),
/* harmony export */   KC: () => (/* binding */ extendSchemaWithSequenceName),
/* harmony export */   Ks: () => (/* binding */ evaluateSourcePropStatuses),
/* harmony export */   Nc: () => (/* binding */ NoReactInternals2),
/* harmony export */   QE: () => (/* binding */ spring2),
/* harmony export */   SL: () => (/* binding */ DELAY_RENDER_RETRY_TOKEN),
/* harmony export */   Sd: () => (/* binding */ sequenceVisualStyleSchema),
/* harmony export */   Sk: () => (/* binding */ resolveFileTokenToUrl),
/* harmony export */   Tj: () => (/* binding */ sequenceCropSchema),
/* harmony export */   UI: () => (/* binding */ sequenceStyleSchema),
/* harmony export */   W0: () => (/* binding */ svgPaintSchema),
/* harmony export */   Ws: () => (/* binding */ assertValidInterpolatePosterizeOption2),
/* harmony export */   Wy: () => (/* binding */ random2),
/* harmony export */   XK: () => (/* binding */ sequenceSchema),
/* harmony export */   Z1: () => (/* binding */ validatePreferredEffectBackend),
/* harmony export */   Z4: () => (/* binding */ sequencePremountSchema),
/* harmony export */   Zc: () => (/* binding */ validateAudioContextMode),
/* harmony export */   Zu: () => (/* binding */ textSchema),
/* harmony export */   _6: () => (/* binding */ DELAY_RENDER_RETRIES_LEFT),
/* harmony export */   _Q: () => (/* binding */ sequenceSchemaDefaultLayoutNone),
/* harmony export */   _x: () => (/* binding */ interpolateColors2),
/* harmony export */   a7: () => (/* binding */ bezier),
/* harmony export */   bF: () => (/* binding */ validateRenderAsset),
/* harmony export */   c7: () => (/* binding */ measureSpring2),
/* harmony export */   c_: () => (/* binding */ deserializeJSONWithSpecialTypes),
/* harmony export */   cq: () => (/* binding */ interpolate2),
/* harmony export */   eA: () => (/* binding */ evaluateSourcePropStatusesWithCallbacks),
/* harmony export */   fJ: () => (/* binding */ validateDimension),
/* harmony export */   iF: () => (/* binding */ DEFAULT_SEQUENCE_ACTIVITY_LIMIT),
/* harmony export */   ib: () => (/* binding */ svgStrokeSchema),
/* harmony export */   k7: () => (/* binding */ DELAY_RENDER_CALLSTACK_TOKEN),
/* harmony export */   ky: () => (/* binding */ Easing2),
/* harmony export */   lL: () => (/* binding */ hiddenField),
/* harmony export */   lY: () => (/* binding */ DELAY_RENDER_CLEAR_TOKEN),
/* harmony export */   mS: () => (/* binding */ assertValidInterpolateEasingOption2),
/* harmony export */   oN: () => (/* binding */ premountSchema),
/* harmony export */   oP: () => (/* binding */ transformSchema),
/* harmony export */   oU: () => (/* binding */ freezeField),
/* harmony export */   p$: () => (/* binding */ DEFAULT_PREMOUNT_IN_SECONDS),
/* harmony export */   pp: () => (/* binding */ resolveV5Default),
/* harmony export */   qd: () => (/* binding */ borderRadiusSchema),
/* harmony export */   qm: () => (/* binding */ cropSchema),
/* harmony export */   rU: () => (/* binding */ prepareNumericInterpolation),
/* harmony export */   rv: () => (/* binding */ loopField),
/* harmony export */   s1: () => (/* binding */ durationInFramesField),
/* harmony export */   sz: () => (/* binding */ serializeThenDeserializeInStudio),
/* harmony export */   t5: () => (/* binding */ baseSchema),
/* harmony export */   vN: () => (/* binding */ truthy),
/* harmony export */   wI: () => (/* binding */ validateDurationInFrames),
/* harmony export */   wq: () => (/* binding */ validateFps),
/* harmony export */   yJ: () => (/* binding */ findPropsToDelete),
/* harmony export */   zT: () => (/* binding */ childrenSchema)
/* harmony export */ });
// src/truthy.ts
function truthy(value) {
  return Boolean(value);
}

// src/get-remotion-environment.ts
function getNodeEnvString() {
  return ["NOD", "E_EN", "V"].join("");
}
var getEnvString = () => {
  return ["e", "nv"].join("");
};
var getRemotionEnvironment2 = () => {
  const isPlayer = typeof window !== "undefined" && window.remotion_isPlayer;
  const isRendering = typeof window !== "undefined" && typeof window.process !== "undefined" && typeof window.process.env !== "undefined" && (window.process[getEnvString()][getNodeEnvString()] === "test" || window.process[getEnvString()][getNodeEnvString()] === "production" && typeof window !== "undefined" && typeof window.remotion_puppeteerTimeout !== "undefined");
  const isStudio = typeof window !== "undefined" && window.remotion_isStudio;
  const isReadOnlyStudio = typeof window !== "undefined" && window.remotion_isReadOnlyStudio;
  return {
    isStudio,
    isRendering,
    isPlayer,
    isReadOnlyStudio,
    isClientSideRendering: false
  };
};

// src/input-props-serialization.ts
var DATE_TOKEN = "remotion-date:";
var FILE_TOKEN = "remotion-file:";
var serializeJSONWithSpecialTypes = ({
  data,
  indent,
  staticBase
}) => {
  let customDateUsed = false;
  let customFileUsed = false;
  let mapUsed = false;
  let setUsed = false;
  try {
    const serializedString = JSON.stringify(data, function(key, value) {
      const item = this[key];
      if (item instanceof Date) {
        customDateUsed = true;
        return `${DATE_TOKEN}${item.toISOString()}`;
      }
      if (item instanceof Map) {
        mapUsed = true;
        return value;
      }
      if (item instanceof Set) {
        setUsed = true;
        return value;
      }
      if (typeof item === "string" && staticBase !== null && staticBase !== "" && item.startsWith(staticBase)) {
        customFileUsed = true;
        return `${FILE_TOKEN}${item.replace(staticBase + "/", "")}`;
      }
      return value;
    }, indent);
    return { serializedString, customDateUsed, customFileUsed, mapUsed, setUsed };
  } catch (err) {
    throw new Error("Could not serialize the passed input props to JSON: " + err.message);
  }
};
var resolveFileTokenToUrl = (value) => {
  const encodedName = value.replace(FILE_TOKEN, "");
  let name = encodedName;
  try {
    name = encodedName.split("/").map(decodeURIComponent).join("/");
  } catch {}
  const matchingStaticFile = window.remotion_staticFiles?.find((file) => file.name === name);
  if (matchingStaticFile) {
    return matchingStaticFile.src;
  }
  return `${window.remotion_staticBase}/${encodedName}`;
};
var deserializeJSONWithSpecialTypes = (data) => {
  return JSON.parse(data, (_, value) => {
    if (typeof value === "string" && value.startsWith(DATE_TOKEN)) {
      return new Date(value.replace(DATE_TOKEN, ""));
    }
    if (typeof value === "string" && value.startsWith(FILE_TOKEN)) {
      return resolveFileTokenToUrl(value);
    }
    return value;
  });
};
var serializeThenDeserialize = (props) => {
  return deserializeJSONWithSpecialTypes(serializeJSONWithSpecialTypes({
    data: props,
    indent: 2,
    staticBase: window.remotion_staticBase
  }).serializedString);
};
var serializeThenDeserializeInStudio = (props) => {
  if (getRemotionEnvironment2().isStudio) {
    return serializeThenDeserialize(props);
  }
  return props;
};

// src/validation/validate-default-props.ts
var validateDefaultAndInputProps = (defaultProps, name, compositionId) => {
  if (defaultProps === undefined || defaultProps === null) {
    return;
  }
  if (typeof defaultProps !== "object") {
    throw new Error(`"${name}" must be an object, but you passed a value of type ${typeof defaultProps}`);
  }
  if (Array.isArray(defaultProps)) {
    throw new Error(`"${name}" must be an object, an array was passed ${compositionId ? `for composition "${compositionId}"` : ""}`);
  }
};

// src/validation/validate-dimensions.ts
function validateDimension(amount, nameOfProp, location) {
  if (typeof amount !== "number") {
    throw new Error(`The "${nameOfProp}" prop ${location} must be a number, but you passed a value of type ${typeof amount}`);
  }
  if (isNaN(amount)) {
    throw new TypeError(`The "${nameOfProp}" prop ${location} must not be NaN, but is NaN.`);
  }
  if (!Number.isFinite(amount)) {
    throw new TypeError(`The "${nameOfProp}" prop ${location} must be finite, but is ${amount}.`);
  }
  if (amount % 1 !== 0) {
    throw new TypeError(`The "${nameOfProp}" prop ${location} must be an integer, but is ${amount}.`);
  }
  if (amount <= 0) {
    throw new TypeError(`The "${nameOfProp}" prop ${location} must be positive, but got ${amount}.`);
  }
}

// src/validation/validate-duration-in-frames.ts
function validateDurationInFrames(durationInFrames, options) {
  const { allowFloats, component } = options;
  if (typeof durationInFrames === "undefined") {
    throw new Error(`The "durationInFrames" prop ${component} is missing.`);
  }
  if (typeof durationInFrames !== "number") {
    throw new Error(`The "durationInFrames" prop ${component} must be a number, but you passed a value of type ${typeof durationInFrames}`);
  }
  if (durationInFrames <= 0) {
    throw new TypeError(`The "durationInFrames" prop ${component} must be positive, but got ${durationInFrames}.`);
  }
  if (!Number.isFinite(durationInFrames)) {
    throw new TypeError(`The "durationInFrames" prop ${component} must be finite, but got ${durationInFrames}.`);
  }
  if (!allowFloats && durationInFrames % 1 !== 0) {
    throw new TypeError(`The "durationInFrames" prop ${component} must be an integer, but got ${durationInFrames}.`);
  }
}

// src/validation/validate-fps.ts
function validateFps(fps, location, isGif) {
  if (typeof fps !== "number") {
    throw new Error(`"fps" must be a number, but you passed a value of type ${typeof fps} ${location}`);
  }
  if (!Number.isFinite(fps)) {
    throw new Error(`"fps" must be a finite, but you passed ${fps} ${location}`);
  }
  if (isNaN(fps)) {
    throw new Error(`"fps" must not be NaN, but got ${fps} ${location}`);
  }
  if (fps <= 0) {
    throw new TypeError(`"fps" must be positive, but got ${fps} ${location}`);
  }
  if (isGif && fps > 50) {
    throw new TypeError(`The FPS for a GIF cannot be higher than 50. Use the --every-nth-frame option to lower the FPS: https://remotion.dev/docs/render-as-gif`);
  }
}

// src/delay-render-constants.ts
var DELAY_RENDER_CALLSTACK_TOKEN = "The delayRender was called:";
var DELAY_RENDER_RETRIES_LEFT = "Retries left: ";
var DELAY_RENDER_RETRY_TOKEN = "- Rendering the frame will be retried.";
var DELAY_RENDER_CLEAR_TOKEN = "handle was cleared after";

// src/v5-flag.ts
var ENABLE_V5_BREAKING_CHANGES = false;
var resolveV5Default = (value) => {
  return value ?? ENABLE_V5_BREAKING_CHANGES;
};

// src/default-premount-in-seconds.ts
var DEFAULT_PREMOUNT_IN_SECONDS = ENABLE_V5_BREAKING_CHANGES ? 2 : 0;
var DEFAULT_STUDIO_PREMOUNT_IN_SECONDS = 2;
var validateDefaultPremountInSeconds = (value) => {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new TypeError(`defaultPremountInSeconds must be a finite, non-negative number, but got ${String(value)}.`);
  }
};

// src/sequence-activity-defaults.ts
var DEFAULT_SEQUENCE_ACTIVITY_LIMIT = Infinity;

// src/interactivity-schema.ts
var captionsSchema = {
  captions: {
    type: "remotion-captions",
    default: undefined,
    description: "Captions",
    keyframable: false
  }
};
var transformSchema = {
  "style.transformOrigin": {
    type: "transform-origin",
    step: 1,
    default: "50% 50%",
    description: "Origin"
  },
  "style.translate": {
    type: "translate",
    step: 1,
    default: "0px 0px",
    description: "Offset"
  },
  "style.scale": {
    type: "scale",
    max: 100,
    step: 0.01,
    default: 1,
    description: "Scale",
    defaultKeyframeOutput: "perceptual-scale"
  },
  "style.rotate": {
    type: "rotation-css",
    step: 1,
    default: "0deg",
    description: "Rotation"
  },
  "style.opacity": {
    type: "number",
    min: 0,
    max: 1,
    step: 0.01,
    default: 1,
    description: "Opacity",
    hiddenFromList: false
  }
};
var sequenceVisualStyleSchema = transformSchema;
var textSchema = {
  "style.color": {
    type: "color",
    default: undefined,
    description: "Color"
  },
  "style.fontFamily": {
    type: "font-family",
    default: undefined,
    description: "Font family",
    keyframable: false
  },
  "style.fontSize": {
    type: "number",
    default: undefined,
    min: 0,
    step: 1,
    description: "Font size",
    hiddenFromList: false
  },
  "style.lineHeight": {
    type: "number",
    default: undefined,
    min: 0,
    step: 0.05,
    description: "Line height",
    hiddenFromList: false
  },
  "style.fontWeight": {
    type: "font-weight",
    default: 400,
    description: "Font weight"
  },
  "style.fontStyle": {
    type: "enum",
    default: "normal",
    description: "Font style",
    variants: {
      normal: {},
      italic: {},
      oblique: {}
    }
  },
  "style.textAlign": {
    type: "enum",
    default: "left",
    description: "Text align",
    variants: {
      left: {},
      center: {},
      right: {},
      justify: {},
      start: {},
      end: {}
    }
  },
  "style.letterSpacing": {
    type: "number",
    default: undefined,
    step: 0.1,
    description: "Letter spacing",
    hiddenFromList: false
  }
};
var borderSchema = {
  "style.borderWidth": {
    type: "number",
    default: undefined,
    min: 0,
    step: 1,
    description: "Border width",
    hiddenFromList: false
  },
  "style.borderStyle": {
    type: "enum",
    default: "none",
    description: "Border style",
    variants: {
      none: {},
      hidden: {},
      solid: {},
      dashed: {},
      dotted: {},
      double: {},
      groove: {},
      ridge: {},
      inset: {},
      outset: {}
    }
  },
  "style.borderColor": {
    type: "color",
    default: undefined,
    description: "Border color"
  }
};
var borderRadiusSchema = {
  "style.borderRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Border radius",
    hiddenFromList: false,
    keyframable: true
  },
  "style.borderTopLeftRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Top left radius",
    hiddenFromList: false
  },
  "style.borderTopRightRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Top right radius",
    hiddenFromList: false
  },
  "style.borderBottomRightRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Bottom right radius",
    hiddenFromList: false
  },
  "style.borderBottomLeftRadius": {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    description: "Bottom left radius",
    hiddenFromList: false
  }
};
var backgroundSchema = {
  "style.backgroundColor": {
    type: "color",
    default: "transparent",
    description: "Color"
  }
};
var svgColorSchema = {
  color: {
    type: "color",
    default: undefined,
    description: "Current color"
  }
};
var svgStrokeSchema = {
  ...svgColorSchema,
  stroke: {
    type: "color",
    default: "none",
    description: "Stroke"
  },
  strokeWidth: {
    type: "number",
    default: 1,
    description: "Stroke width",
    min: 0,
    step: 1,
    hiddenFromList: false
  }
};
var svgPaintSchema = {
  fill: {
    type: "color",
    default: undefined,
    description: "Fill"
  },
  ...svgStrokeSchema
};
var childrenSchema = {
  children: {
    type: "string",
    default: "",
    description: "Text",
    keyframable: false
  }
};
var premountSchema = {
  premountFor: {
    type: "number",
    default: undefined,
    description: "Premount For",
    min: 0,
    step: 1,
    hiddenFromList: false,
    keyframable: false
  },
  postmountFor: {
    type: "number",
    default: 0,
    min: 0,
    step: 1,
    hiddenFromList: true,
    keyframable: false
  }
};
var sequencePremountSchema = {
  ...premountSchema
};
var cropSchema = {
  cropLeft: {
    type: "number",
    default: 0,
    description: "Crop left",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: false,
    keyframable: true
  },
  cropRight: {
    type: "number",
    default: 0,
    description: "Crop right",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: false,
    keyframable: true
  },
  cropTop: {
    type: "number",
    default: 0,
    description: "Crop top",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: false,
    keyframable: true
  },
  cropBottom: {
    type: "number",
    default: 0,
    description: "Crop bottom",
    min: 0,
    max: 1,
    step: 0.01,
    hiddenFromList: false,
    keyframable: true
  }
};
var sequenceCropSchema = cropSchema;
var sequenceStyleSchema = {
  ...sequenceCropSchema,
  ...transformSchema,
  ...backgroundSchema,
  ...borderSchema,
  ...borderRadiusSchema
};
var hiddenField = {
  type: "boolean",
  default: false,
  description: "Hidden"
};
var showInTimelineField = {
  type: "hidden"
};
var sequenceNameField = {
  type: "hidden"
};
var extendSchemaWithSequenceName = (schema) => {
  return {
    name: sequenceNameField,
    ...schema
  };
};
var durationInFramesField = {
  type: "number",
  default: undefined,
  min: 1,
  step: 1,
  hiddenFromList: true
};
var fromField = {
  type: "number",
  default: 0,
  step: 1,
  hiddenFromList: true
};
var trimBeforeField = {
  type: "number",
  default: 0,
  min: 0,
  step: 1,
  hiddenFromList: true
};
var sequenceTimingSchema = {
  from: {
    ...fromField,
    description: "From",
    hiddenFromList: false,
    keyframable: false
  },
  durationInFrames: {
    ...durationInFramesField,
    description: "Duration",
    hiddenFromList: false,
    keyframable: false
  },
  trimBefore: {
    ...trimBeforeField,
    description: "Trim before",
    hiddenFromList: false,
    keyframable: false
  }
};
var trimAfterField = {
  type: "number",
  default: undefined,
  min: 1,
  step: 1,
  hiddenFromList: true
};
var loopField = {
  type: "boolean",
  default: false,
  description: "Loop",
  keyframable: false
};
var freezeField = {
  type: "number",
  default: null,
  step: 1,
  hiddenFromList: true
};
var playbackRateField = {
  type: "number",
  default: 1,
  min: 0.01,
  step: 0.1,
  description: "Playback rate",
  hiddenFromList: false,
  keyframable: false
};
var baseSchema = {
  durationInFrames: durationInFramesField,
  from: fromField,
  trimBefore: trimBeforeField,
  playbackRate: playbackRateField,
  freeze: freezeField,
  hidden: hiddenField,
  name: sequenceNameField,
  showInTimeline: showInTimelineField
};
var baseSchemaWithoutPlaybackRate = {
  durationInFrames: durationInFramesField,
  from: fromField,
  trimBefore: trimBeforeField,
  freeze: freezeField,
  hidden: hiddenField,
  name: sequenceNameField,
  showInTimeline: showInTimelineField
};
var sequenceSchema = {
  ...baseSchema,
  layout: {
    type: "enum",
    default: "absolute-fill",
    description: "Layout",
    variants: {
      "absolute-fill": sequenceStyleSchema,
      none: {}
    }
  }
};
var baseSchemaWithoutFrom = {
  durationInFrames: durationInFramesField,
  trimBefore: trimBeforeField,
  playbackRate: playbackRateField,
  freeze: freezeField,
  hidden: hiddenField,
  name: sequenceNameField,
  showInTimeline: showInTimelineField
};
var sequenceSchemaWithoutFrom = {
  ...baseSchemaWithoutFrom,
  layout: sequenceSchema.layout
};
var sequenceSchemaDefaultLayoutNone = {
  ...sequenceSchema,
  layout: {
    ...sequenceSchema.layout,
    default: "none"
  }
};

// src/evaluate-source-expressions.ts
var evaluateSourceNumericValue = (expression, config) => {
  if (typeof expression === "number") {
    return expression;
  }
  if (expression.type === "literal") {
    return expression.value;
  }
  if (expression.type === "binary") {
    const left = evaluateSourceNumericValue(expression.left, config);
    const right = evaluateSourceNumericValue(expression.right, config);
    switch (expression.operator) {
      case "+":
        return left + right;
      case "-":
        return left - right;
      case "*":
        return left * right;
      case "/":
        return left / right;
      default:
        throw new Error("Unknown source expression operator");
    }
  }
  const value = expression.binding.type === "constant" ? expression.binding.value : config?.[expression.binding.field] ?? NaN;
  if (expression.type === "video-config-multiplication") {
    return value * expression.multiplier;
  }
  if (expression.type === "video-config-subtraction") {
    return value - expression.subtrahend;
  }
  return value;
};
var evaluatedProps = new WeakMap;
var resolveSourcePropStatuses = (props, config, includeCallbacks) => {
  const configKey = (includeCallbacks ? "callback:" : "") + (config === null ? "" : `${config.durationInFrames}:${config.fps}:${config.width}:${config.height}`);
  const cached = evaluatedProps.get(props) ?? new Map;
  const existing = cached.get(configKey);
  if (existing)
    return existing;
  const result = Object.fromEntries(Object.entries(props).map(([key, status]) => {
    if (status.status === "computed") {
      return [key, status];
    }
    if (!includeCallbacks && status.status === "keyframed" && status.keyframeSyntax === "frame-callback") {
      return [key, { status: "computed" }];
    }
    const adjustment = status.keyframeDisplayOffsetAdjustment === null ? null : evaluateSourceNumericValue(status.keyframeDisplayOffsetAdjustment, config);
    const rate = evaluateSourceNumericValue(status.keyframePlaybackRateAdjustment ?? 1, config);
    if (adjustment !== null && !Number.isFinite(adjustment) || !Number.isFinite(rate) || rate <= 0) {
      return [key, { status: "computed" }];
    }
    const timing = {
      keyframeDisplayOffsetAdjustment: adjustment,
      ...status.keyframePlaybackRateAdjustment === undefined ? {} : { keyframePlaybackRateAdjustment: rate }
    };
    if (status.status === "static") {
      const value = status.numericExpression === undefined ? status.codeValue : evaluateSourceNumericValue(status.numericExpression, config);
      return [
        key,
        status.numericExpression !== undefined && !Number.isFinite(value) ? { status: "computed" } : { ...status, ...timing, codeValue: value }
      ];
    }
    const keyframes = status.keyframes.map((keyframe) => ({
      ...keyframe,
      frame: evaluateSourceNumericValue(keyframe.frame, config)
    }));
    if (keyframes.some((keyframe, index) => !Number.isFinite(keyframe.frame) || index > 0 && keyframe.frame <= keyframes[index - 1].frame)) {
      return [key, { status: "computed" }];
    }
    return [
      key,
      {
        ...status,
        keyframeSyntax: status.keyframeSyntax ?? "expression",
        ...timing,
        keyframes
      }
    ];
  }));
  cached.set(configKey, result);
  if (cached.size > 8)
    cached.delete(cached.keys().next().value);
  evaluatedProps.set(props, cached);
  return result;
};
var evaluateSourcePropStatuses = (props, config) => resolveSourcePropStatuses(props, config, false);
var evaluateSourcePropStatusesWithCallbacks = (props, config) => resolveSourcePropStatuses(props, config, true);

// src/find-props-to-delete.ts
var findPropsToDelete = ({
  schema,
  key,
  value
}) => {
  const fieldSchema = schema[key];
  if (!fieldSchema) {
    throw new Error("Key " + JSON.stringify(key) + " not found in schema");
  }
  if (typeof value !== "string") {
    throw new Error("Value must be a string, but is " + JSON.stringify(value));
  }
  if (fieldSchema.type !== "enum") {
    throw new Error("Key " + JSON.stringify(key) + " is not an enum");
  }
  const currentVariant = fieldSchema.variants[value];
  if (!currentVariant) {
    throw new Error("Value for " + JSON.stringify(key) + " must be one of " + Object.keys(fieldSchema.variants).map((v) => JSON.stringify(v)).join(", ") + ", got " + JSON.stringify(value));
  }
  const otherVariants = Object.keys(fieldSchema.variants).filter((v) => v !== value);
  const otherKeys = new Set;
  for (const variant of otherVariants) {
    const otherVariant = fieldSchema.variants[variant];
    const keys = Object.keys(otherVariant);
    for (const k of keys) {
      otherKeys.add(k);
    }
  }
  return [...otherKeys];
};

// src/bezier.ts
var NEWTON_ITERATIONS = 4;
var NEWTON_MIN_SLOPE = 0.001;
var SUBDIVISION_PRECISION = 0.0000001;
var SUBDIVISION_MAX_ITERATIONS = 10;
var kSplineTableSize = 11;
var kSampleStepSize = 1 / (kSplineTableSize - 1);
var float32ArraySupported = typeof Float32Array === "function";
function a(aA1, aA2) {
  return 1 - 3 * aA2 + 3 * aA1;
}
function b(aA1, aA2) {
  return 3 * aA2 - 6 * aA1;
}
function c(aA1) {
  return 3 * aA1;
}
function calcBezier(aT, aA1, aA2) {
  return ((a(aA1, aA2) * aT + b(aA1, aA2)) * aT + c(aA1)) * aT;
}
function getSlope(aT, aA1, aA2) {
  return 3 * a(aA1, aA2) * aT * aT + 2 * b(aA1, aA2) * aT + c(aA1);
}
function binarySubdivide({
  aX,
  _aA,
  _aB,
  mX1,
  mX2
}) {
  let currentX;
  let currentT;
  let i = 0;
  let aA = _aA;
  let aB = _aB;
  do {
    currentT = aA + (aB - aA) / 2;
    currentX = calcBezier(currentT, mX1, mX2) - aX;
    if (currentX > 0) {
      aB = currentT;
    } else {
      aA = currentT;
    }
  } while (Math.abs(currentX) > SUBDIVISION_PRECISION && ++i < SUBDIVISION_MAX_ITERATIONS);
  return currentT;
}
function newtonRaphsonIterate(aX, _aGuessT, mX1, mX2) {
  let aGuessT = _aGuessT;
  for (let i = 0;i < NEWTON_ITERATIONS; ++i) {
    const currentSlope = getSlope(aGuessT, mX1, mX2);
    if (currentSlope === 0) {
      return aGuessT;
    }
    const currentX = calcBezier(aGuessT, mX1, mX2) - aX;
    aGuessT -= currentX / currentSlope;
  }
  return aGuessT;
}
function bezier(mX1, mY1, mX2, mY2) {
  if (!(mX1 >= 0 && mX1 <= 1 && mX2 >= 0 && mX2 <= 1)) {
    throw new Error("bezier x values must be in [0, 1] range");
  }
  const sampleValues = float32ArraySupported ? new Float32Array(kSplineTableSize) : new Array(kSplineTableSize);
  if (mX1 !== mY1 || mX2 !== mY2) {
    for (let i = 0;i < kSplineTableSize; ++i) {
      sampleValues[i] = calcBezier(i * kSampleStepSize, mX1, mX2);
    }
  }
  function getTForX(aX) {
    let intervalStart = 0;
    let currentSample = 1;
    const lastSample = kSplineTableSize - 1;
    for (;currentSample !== lastSample && sampleValues[currentSample] <= aX; ++currentSample) {
      intervalStart += kSampleStepSize;
    }
    --currentSample;
    const dist = (aX - sampleValues[currentSample]) / (sampleValues[currentSample + 1] - sampleValues[currentSample]);
    const guessForT = intervalStart + dist * kSampleStepSize;
    const initialSlope = getSlope(guessForT, mX1, mX2);
    if (initialSlope >= NEWTON_MIN_SLOPE) {
      return newtonRaphsonIterate(aX, guessForT, mX1, mX2);
    }
    if (initialSlope === 0) {
      return guessForT;
    }
    return binarySubdivide({
      aX,
      _aA: intervalStart,
      _aB: intervalStart + kSampleStepSize,
      mX1,
      mX2
    });
  }
  return function(x) {
    const clampedX = Math.min(1, Math.max(0, x));
    if (mX1 === mY1 && mX2 === mY2) {
      return clampedX;
    }
    if (clampedX === 0) {
      return 0;
    }
    if (clampedX === 1) {
      return 1;
    }
    return calcBezier(getTForX(clampedX), mY1, mY2);
  };
}

// src/normalize-number.ts
var normalizeNumber = (value) => {
  return Math.round(value * 1e6) / 1e6;
};

// src/interpolate.ts
var angleUnits = new Set(["deg", "rad", "grad", "turn"]);
var lengthUnits = new Set([
  "%",
  "cap",
  "ch",
  "cm",
  "cqb",
  "cqh",
  "cqi",
  "cqmax",
  "cqmin",
  "cqw",
  "dvh",
  "dvw",
  "em",
  "ex",
  "ic",
  "in",
  "lh",
  "lvh",
  "lvw",
  "mm",
  "pc",
  "pt",
  "px",
  "q",
  "rem",
  "rlh",
  "svh",
  "svw",
  "vb",
  "vh",
  "vi",
  "vmax",
  "vmin",
  "vw"
]);
var cssNumberRegex = /^([+-]?(?:\d+\.?\d*|\.\d+))([a-zA-Z%]+)?$/;
var transformOriginKeywords = new Set([
  "left",
  "center",
  "right",
  "top",
  "bottom"
]);
var transformOriginKeywordOptions = (keyword) => {
  if (keyword === "left") {
    return [{ axis: "x", value: { value: 0, unit: "%" } }];
  }
  if (keyword === "right") {
    return [{ axis: "x", value: { value: 100, unit: "%" } }];
  }
  if (keyword === "top") {
    return [{ axis: "y", value: { value: 0, unit: "%" } }];
  }
  if (keyword === "bottom") {
    return [{ axis: "y", value: { value: 100, unit: "%" } }];
  }
  return [
    { axis: "x", value: { value: 50, unit: "%" } },
    { axis: "y", value: { value: 50, unit: "%" } }
  ];
};
var transformOriginCenter = { value: 50, unit: "%" };
var stringifyNumber = (value) => {
  return String(normalizeNumber(value));
};

class UnsupportedStringInterpolationValueError extends TypeError {
}
var parseStringInterpolationComponent = (component, value) => {
  const match = cssNumberRegex.exec(component);
  if (match === null) {
    throw new UnsupportedStringInterpolationValueError(`Cannot interpolate "${value}" because "${component}" is not a supported scale, translate, or rotate value`);
  }
  const unit = match[2] ?? null;
  const numberValue = Number(match[1]);
  if (!Number.isFinite(numberValue)) {
    throw new TypeError(`Cannot interpolate "${value}" because "${component}" is not finite`);
  }
  if (unit === null) {
    return { kind: "scale", value: numberValue, unit: null };
  }
  if (angleUnits.has(unit)) {
    return { kind: "rotate", value: numberValue, unit };
  }
  if (lengthUnits.has(unit)) {
    return { kind: "translate", value: numberValue, unit };
  }
  throw new TypeError(`Cannot interpolate "${value}" because "${unit}" is not a supported translate or rotate unit`);
};
var parseTransformOriginLengthPercentage = ({
  component,
  value,
  allowPercentage
}) => {
  const match = cssNumberRegex.exec(component);
  if (match === null) {
    throw new TypeError(`Cannot interpolate "${value}" because "${component}" is not a supported transform-origin ${allowPercentage ? "length-percentage" : "z length"}`);
  }
  const unit = match[2] ?? null;
  const numberValue = Number(match[1]);
  if (!Number.isFinite(numberValue)) {
    throw new TypeError(`Cannot interpolate "${value}" because "${component}" is not finite`);
  }
  if (unit === null || !lengthUnits.has(unit) || !allowPercentage && unit === "%") {
    throw new TypeError(`Cannot interpolate "${value}" because "${component}" is not a supported transform-origin ${allowPercentage ? "length-percentage" : "z length"}`);
  }
  return { value: numberValue, unit };
};
var parseTransformOriginToken = (component, value) => {
  const lower = component.toLowerCase();
  if (transformOriginKeywords.has(lower)) {
    return { type: "keyword", keyword: lower };
  }
  return {
    type: "length-percentage",
    parsed: parseTransformOriginLengthPercentage({
      component,
      value,
      allowPercentage: true
    })
  };
};
var parseTwoTransformOriginKeywords = (first, second, value) => {
  const candidates = [];
  for (const firstOption of transformOriginKeywordOptions(first)) {
    for (const secondOption of transformOriginKeywordOptions(second)) {
      if (firstOption.axis === secondOption.axis) {
        continue;
      }
      candidates.push(firstOption.axis === "x" ? [firstOption.value, secondOption.value] : [secondOption.value, firstOption.value]);
    }
  }
  if (candidates.length === 0) {
    throw new TypeError(`Cannot interpolate "${value}" because "${first} ${second}" is not a valid transform-origin keyword pair`);
  }
  return candidates[0];
};
var parseTransformOriginXY = (parts, value) => {
  if (parts.length === 1) {
    const token = parseTransformOriginToken(parts[0], value);
    if (token.type === "length-percentage") {
      return [token.parsed, transformOriginCenter];
    }
    if (token.keyword === "top" || token.keyword === "bottom") {
      return [
        transformOriginCenter,
        transformOriginKeywordOptions(token.keyword)[0].value
      ];
    }
    return [
      transformOriginKeywordOptions(token.keyword)[0].value,
      transformOriginCenter
    ];
  }
  const first = parseTransformOriginToken(parts[0], value);
  const second = parseTransformOriginToken(parts[1], value);
  if (first.type === "length-percentage" && second.type === "length-percentage") {
    return [first.parsed, second.parsed];
  }
  if (first.type === "keyword" && second.type === "keyword") {
    return parseTwoTransformOriginKeywords(first.keyword, second.keyword, value);
  }
  const keyword = first.type === "keyword" ? first : second.type === "keyword" ? second : null;
  const length = first.type === "length-percentage" ? first.parsed : second.type === "length-percentage" ? second.parsed : null;
  if (keyword === null || length === null) {
    throw new Error("Expected a keyword and a length-percentage value");
  }
  const keywordIsFirst = first.type === "keyword";
  if (keyword.keyword === "left" || keyword.keyword === "right") {
    if (!keywordIsFirst) {
      throw new TypeError(`Cannot interpolate "${value}" because horizontal transform-origin keywords must come before a length-percentage value`);
    }
    return [transformOriginKeywordOptions(keyword.keyword)[0].value, length];
  }
  if (keyword.keyword === "top" || keyword.keyword === "bottom") {
    return [length, transformOriginKeywordOptions(keyword.keyword)[0].value];
  }
  return keywordIsFirst ? [transformOriginCenter, length] : [length, transformOriginCenter];
};
var parseTransformOriginValue = (output, parts) => {
  const [x, y] = parseTransformOriginXY(parts.slice(0, 2), output);
  const z = parts[2] === undefined ? { value: 0, unit: null } : parseTransformOriginLengthPercentage({
    component: parts[2],
    value: output,
    allowPercentage: false
  });
  return {
    kind: "translate",
    values: [x.value, y.value, z.value, 0],
    units: [x.unit, y.unit, z.unit, null],
    dimensions: parts[2] === undefined ? 2 : 3,
    axisRotation: false
  };
};
var parseAxisRotationValue = (output) => {
  const parts = output.trim().split(/\s+/);
  const keywordAxis = parts.length === 2 ? parts[0].toLowerCase() : null;
  if (keywordAxis === "x" || keywordAxis === "y" || keywordAxis === "z") {
    const keywordAngle = parseStringInterpolationComponent(parts[1], output);
    if (keywordAngle.kind !== "rotate") {
      return null;
    }
    return {
      kind: "rotate",
      values: keywordAxis === "x" ? [1, 0, 0, keywordAngle.value] : keywordAxis === "y" ? [0, 1, 0, keywordAngle.value] : [0, 0, 1, keywordAngle.value],
      units: [null, null, null, keywordAngle.unit],
      dimensions: 4,
      axisRotation: true
    };
  }
  if (parts.length !== 4) {
    return null;
  }
  const axis = parts.slice(0, 3).map(Number);
  if (!axis.every(Number.isFinite)) {
    return null;
  }
  const vectorAngle = parseStringInterpolationComponent(parts[3], output);
  if (vectorAngle.kind !== "rotate") {
    return null;
  }
  return {
    kind: "rotate",
    values: [axis[0], axis[1], axis[2], vectorAngle.value],
    units: [null, null, null, vectorAngle.unit],
    dimensions: 4,
    axisRotation: true
  };
};
var parseStringInterpolationValue = (output, outputType) => {
  if (typeof output === "number") {
    if (!Number.isFinite(output)) {
      throw new Error(`outputRange must contain only finite numbers, but got [${output}]`);
    }
    return {
      kind: "scale",
      values: [output, output, 1, 0],
      units: [null, null, null, null],
      dimensions: 1,
      axisRotation: false
    };
  }
  if (outputType === "transform-origin") {
    const transformOriginParts = output.trim().split(/\s+/);
    if (transformOriginParts.length < 1 || transformOriginParts.length > 3 || transformOriginParts[0] === "") {
      throw new TypeError(`String outputRange values must contain 1 to 3 components, but got "${output}"`);
    }
    return parseTransformOriginValue(output, transformOriginParts);
  }
  const axisRotation = parseAxisRotationValue(output);
  if (axisRotation !== null) {
    if (outputType !== undefined && outputType !== "rotate") {
      throw new TypeError(`Cannot interpolate "${output}" as ${outputType} because it is a rotate value`);
    }
    return axisRotation;
  }
  const parts = output.trim().split(/\s+/);
  if (parts.length < 1 || parts.length > 3 || parts[0] === "") {
    const ErrorType = outputType === undefined && parts.some((part) => !cssNumberRegex.test(part) && !transformOriginKeywords.has(part.toLowerCase())) ? UnsupportedStringInterpolationValueError : TypeError;
    throw new ErrorType(`String outputRange values must contain 1 to 3 components, but got "${output}"`);
  }
  if (parts.some((part) => transformOriginKeywords.has(part.toLowerCase()))) {
    if (outputType !== undefined) {
      throw new TypeError(`Cannot interpolate "${output}" as ${outputType} because it is a transform-origin value`);
    }
    return parseTransformOriginValue(output, parts);
  }
  const parsed = parts.map((part) => parseStringInterpolationComponent(part, output));
  const [{ kind }] = parsed;
  for (const part of parsed) {
    if (part.kind !== kind) {
      throw new TypeError(`Cannot interpolate "${output}" because it mixes ${kind} and ${part.kind} values`);
    }
  }
  if (outputType !== undefined && outputType !== kind) {
    throw new TypeError(`Cannot interpolate "${output}" as ${outputType} because it is a ${kind} value`);
  }
  if (kind === "scale") {
    const x = parsed[0].value;
    const y = parsed[1]?.value ?? x;
    const z = parsed[2]?.value ?? 1;
    return {
      kind,
      values: [x, y, z, 0],
      units: [null, null, null, null],
      dimensions: parsed.length,
      axisRotation: false
    };
  }
  return {
    kind,
    values: [parsed[0].value, parsed[1]?.value ?? 0, parsed[2]?.value ?? 0, 0],
    units: [
      parsed[0].unit,
      parsed[1]?.unit ?? null,
      parsed[2]?.unit ?? null,
      null
    ],
    dimensions: parsed.length,
    axisRotation: false
  };
};
var serializeStringInterpolationValue = ({
  kind,
  values,
  units,
  dimensions,
  axisRotation
}) => {
  if (axisRotation) {
    return `${stringifyNumber(values[0])} ${stringifyNumber(values[1])} ${stringifyNumber(values[2])} ${stringifyNumber(values[3])}${units[3]}`;
  }
  if (kind === "scale") {
    return values.slice(0, dimensions).map((value) => stringifyNumber(value)).join(" ");
  }
  return values.slice(0, dimensions).map((value, index) => `${stringifyNumber(value)}${units[index]}`).join(" ");
};
var toSignedArea = (scale) => {
  if (scale === 0) {
    return 0;
  }
  return Math.sign(scale) * scale * scale;
};
var fromSignedArea = (area) => {
  if (area === 0) {
    return 0;
  }
  return Math.sign(area) * Math.sqrt(Math.abs(area));
};
function interpolateFunction(input, inputRange, outputRange, options) {
  const { extrapolateLeft, extrapolateRight, easing, output } = options;
  let result = input;
  const [inputMin, inputMax] = inputRange;
  const [outputMin, outputMax] = outputRange;
  if (result < inputMin) {
    if (extrapolateLeft === "identity") {
      return result;
    }
    if (extrapolateLeft === "clamp") {
      result = inputMin;
    } else if (extrapolateLeft === "wrap") {
      const range = inputMax - inputMin;
      result = ((result - inputMin) % range + range) % range + inputMin;
    } else if (extrapolateLeft === "extend") {}
  }
  if (result > inputMax) {
    if (extrapolateRight === "identity") {
      return result;
    }
    if (extrapolateRight === "clamp") {
      result = inputMax;
    } else if (extrapolateRight === "wrap") {
      const range = inputMax - inputMin;
      result = ((result - inputMin) % range + range) % range + inputMin;
    } else if (extrapolateRight === "extend") {}
  }
  if (outputMin === outputMax) {
    return outputMin;
  }
  result = (result - inputMin) / (inputMax - inputMin);
  result = easing(result);
  if (output === "perceptual-scale") {
    const signedAreaMin = toSignedArea(outputMin);
    const signedAreaMax = toSignedArea(outputMax);
    result = fromSignedArea(result * (signedAreaMax - signedAreaMin) + signedAreaMin);
  } else {
    result = result * (outputMax - outputMin) + outputMin;
  }
  return result;
}
function findRange(input, inputRange) {
  let i;
  for (i = 1;i < inputRange.length - 1; ++i) {
    if (inputRange[i] >= input) {
      break;
    }
  }
  return i - 1;
}
var defaultEasing = (num) => num;
var resolveOutputOption = (output) => {
  return output ?? "linear";
};
var shouldExtendRightForEasing = (easing) => {
  return easing.remotionShouldExtendRight === true;
};
var resolveEasingForSegment = ({
  easing,
  segmentIndex
}) => {
  if (easing === undefined) {
    return defaultEasing;
  }
  if (typeof easing === "function") {
    return easing;
  }
  return easing[segmentIndex];
};
var interpolateSegment = ({
  input,
  inputRange,
  outputRange,
  easing,
  extrapolateLeft,
  extrapolateRight,
  output
}) => {
  return interpolateFunction(input, inputRange, outputRange, {
    easing,
    extrapolateLeft,
    extrapolateRight: input > inputRange[1] && extrapolateRight === "clamp" && shouldExtendRightForEasing(easing) ? "extend" : extrapolateRight,
    output
  });
};
var getInputForInterpolation = ({
  input,
  inputRange,
  options
}) => {
  const posterizedInput = options?.posterize === undefined ? input : Math.floor(input / options.posterize) * options.posterize;
  const inputMin = inputRange[0];
  const inputMax = inputRange[inputRange.length - 1];
  if (inputRange.length === 1 || !(posterizedInput < inputMin && options?.extrapolateLeft === "wrap" || posterizedInput > inputMax && options?.extrapolateRight === "wrap")) {
    return posterizedInput;
  }
  const range = inputMax - inputMin;
  return ((posterizedInput - inputMin) % range + range) % range + inputMin;
};
var interpolateNumber = ({
  input,
  inputRange,
  outputRange,
  options
}) => {
  const output = resolveOutputOption(options?.output);
  if (inputRange.length === 1) {
    return outputRange[0];
  }
  const easingOption = options?.easing;
  let extrapolateLeft = "extend";
  if (options?.extrapolateLeft !== undefined) {
    extrapolateLeft = options.extrapolateLeft;
  }
  let extrapolateRight = "extend";
  if (options?.extrapolateRight !== undefined) {
    extrapolateRight = options.extrapolateRight;
  }
  const resolvedInput = getInputForInterpolation({
    input,
    inputRange,
    options: options ?? null
  });
  const range = findRange(resolvedInput, inputRange);
  const easing = resolveEasingForSegment({
    easing: easingOption,
    segmentIndex: range
  });
  let result = interpolateSegment({
    input: resolvedInput,
    inputRange: [inputRange[range], inputRange[range + 1]],
    outputRange: [outputRange[range], outputRange[range + 1]],
    easing,
    extrapolateLeft,
    extrapolateRight,
    output
  });
  for (let segmentIndex = 0;segmentIndex < range; segmentIndex++) {
    const previousEasing = resolveEasingForSegment({
      easing: easingOption,
      segmentIndex
    });
    if (!shouldExtendRightForEasing(previousEasing)) {
      continue;
    }
    const previousSegmentEnd = inputRange[segmentIndex + 1];
    if (resolvedInput <= previousSegmentEnd) {
      continue;
    }
    const continuedSegmentValue = interpolateSegment({
      input: resolvedInput,
      inputRange: [inputRange[segmentIndex], previousSegmentEnd],
      outputRange: [outputRange[segmentIndex], outputRange[segmentIndex + 1]],
      easing: previousEasing,
      extrapolateLeft,
      extrapolateRight: "extend",
      output
    });
    result += continuedSegmentValue - outputRange[segmentIndex + 1];
  }
  return result;
};
var interpolateString = ({
  input,
  inputRange,
  outputRange,
  options,
  outputType
}) => {
  const initiallyParsedOutputRange = outputRange.map((output) => parseStringInterpolationValue(output, outputType));
  const hasAxisRotation = initiallyParsedOutputRange.some((parsed) => parsed.axisRotation);
  const resolvedInput = getInputForInterpolation({
    input,
    inputRange,
    options: options ?? null
  });
  const segmentIndex = inputRange.length === 1 ? 0 : findRange(resolvedInput, inputRange);
  const parsedOutputRange = hasAxisRotation ? initiallyParsedOutputRange.map((parsed, index) => {
    if (parsed.kind !== "rotate") {
      return parsed;
    }
    if (parsed.axisRotation) {
      return parsed;
    }
    if (parsed.dimensions !== 1) {
      throw new TypeError("Cannot interpolate a multi-angle rotate value with an axis rotation");
    }
    const adjacentAxisRotation = parsed.values[0] === 0 ? index === 0 ? initiallyParsedOutputRange.find((candidate) => candidate.axisRotation) : index === initiallyParsedOutputRange.length - 1 ? [...initiallyParsedOutputRange].reverse().find((candidate) => candidate.axisRotation) : index === segmentIndex ? initiallyParsedOutputRange[index + 1] : index === segmentIndex + 1 ? initiallyParsedOutputRange[index - 1] : undefined : undefined;
    const axis = adjacentAxisRotation?.axisRotation ? adjacentAxisRotation.values : [0, 0, 1];
    return {
      kind: "rotate",
      values: [axis[0], axis[1], axis[2], parsed.values[0]],
      units: [null, null, null, parsed.units[0]],
      dimensions: 4,
      axisRotation: true
    };
  }) : initiallyParsedOutputRange;
  const kind = parsedOutputRange[0]?.kind;
  if (kind === undefined) {
    throw new Error("outputRange must have at least 1 element");
  }
  for (const parsed of parsedOutputRange) {
    if (parsed.kind !== kind) {
      throw new TypeError(`Cannot interpolate ${kind} values with ${parsed.kind} values`);
    }
  }
  const dimensions = Math.max(...parsedOutputRange.map((parsed) => parsed.dimensions));
  const units = [
    null,
    null,
    null,
    null
  ];
  if (kind !== "scale") {
    for (let axis = 0;axis < dimensions; axis++) {
      if (hasAxisRotation && axis < 3) {
        continue;
      }
      for (const parsed of parsedOutputRange) {
        const unit = parsed.units[axis];
        if (unit === null) {
          continue;
        }
        if (units[axis] === null) {
          units[axis] = unit;
          continue;
        }
        if (units[axis] !== unit) {
          throw new TypeError(`Cannot interpolate ${kind} values with different units on axis ${axis + 1}: ${units[axis]} and ${unit}`);
        }
      }
      if (units[axis] === null) {
        throw new TypeError(`Cannot interpolate ${kind} values because axis ${axis + 1} has no unit`);
      }
    }
  }
  const values = [0, 0, 0, 0];
  for (let axis = 0;axis < dimensions; axis++) {
    values[axis] = interpolateNumber({
      input,
      inputRange,
      outputRange: parsedOutputRange.map((parsed) => parsed.values[axis]),
      options
    });
  }
  return serializeStringInterpolationValue({
    kind,
    values,
    units,
    dimensions,
    axisRotation: hasAxisRotation
  });
};
var interpolateFontWeight = ({
  input,
  inputRange,
  outputRange,
  options
}) => {
  const normalizedOutputRange = outputRange.map((output) => {
    if (typeof output === "string") {
      const lowerCaseOutput = output.toLowerCase();
      if (lowerCaseOutput === "normal") {
        return 400;
      }
      if (lowerCaseOutput === "bold") {
        return 700;
      }
    }
    const match = typeof output === "string" ? cssNumberRegex.exec(output) : null;
    const value = typeof output === "number" ? output : match !== null && match[2] === undefined ? Number(match[1]) : Number.NaN;
    if (!Number.isFinite(value) || value < 1 || value > 1000) {
      throw new TypeError(`Cannot interpolate font weight "${output}". Expected "normal", "bold", or a number between 1 and 1000`);
    }
    return value;
  });
  return interpolateNumber({
    input,
    inputRange,
    outputRange: normalizedOutputRange,
    options
  });
};
var interpolateDiscreteValue = ({
  input,
  inputRange,
  outputRange,
  options
}) => {
  if (inputRange.length === 1) {
    return outputRange[0];
  }
  for (let segmentIndex = 0;segmentIndex < inputRange.length - 1; segmentIndex++) {
    if (resolveEasingForSegment({
      easing: options?.easing,
      segmentIndex
    }) !== Easing2.step1) {
      throw new TypeError(typeof outputRange[0] === "boolean" ? "Booleans can only be interpolated using Easing.step1" : "Non-numeric strings can only be interpolated using Easing.step1");
    }
  }
  const resolvedInput = getInputForInterpolation({
    input,
    inputRange,
    options: options ?? null
  });
  const inputMin = inputRange[0];
  const inputMax = inputRange[inputRange.length - 1];
  if (resolvedInput < inputMin) {
    if (options?.extrapolateLeft === "identity") {
      throw new TypeError(typeof outputRange[0] === "boolean" ? 'extrapolateLeft: "identity" is not supported for booleans' : 'extrapolateLeft: "identity" is not supported for non-numeric strings');
    }
    return outputRange[0];
  }
  if (resolvedInput > inputMax) {
    if (options?.extrapolateRight === "identity") {
      throw new TypeError(typeof outputRange[0] === "boolean" ? 'extrapolateRight: "identity" is not supported for booleans' : 'extrapolateRight: "identity" is not supported for non-numeric strings');
    }
    return outputRange[outputRange.length - 1];
  }
  const range = findRange(resolvedInput, inputRange);
  return resolvedInput >= inputRange[range + 1] ? outputRange[range + 1] : outputRange[range];
};
var validateTupleOutputRange = (outputRange) => {
  const dimensions = outputRange[0]?.length;
  if (dimensions === undefined) {
    throw new Error("outputRange must have at least 1 element");
  }
  if (dimensions === 0) {
    throw new TypeError("outputRange tuples must contain at least 1 number");
  }
  for (const output of outputRange) {
    if (output.length !== dimensions) {
      throw new TypeError(`outputRange tuples must all have the same length, but got ${dimensions} and ${output.length}`);
    }
    for (const value of output) {
      if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new TypeError(`outputRange tuples must contain only finite numbers, but got [${output.join(",")}]`);
      }
    }
  }
  return dimensions;
};
var interpolateTuple = ({
  input,
  inputRange,
  outputRange,
  options
}) => {
  const dimensions = validateTupleOutputRange(outputRange);
  return new Array(dimensions).fill(true).map((_, axis) => interpolateNumber({
    input,
    inputRange,
    outputRange: outputRange.map((output) => output[axis]),
    options
  }));
};
function checkValidInputRange(arr) {
  for (let i = 1;i < arr.length; ++i) {
    if (!(arr[i] > arr[i - 1])) {
      throw new Error(`inputRange must be strictly monotonically increasing but got [${arr.join(",")}]`);
    }
  }
}
function checkInfiniteRange(name, arr) {
  if (arr.length < 1) {
    throw new Error(name + " must have at least 1 element");
  }
  for (const element of arr) {
    if (typeof element !== "number") {
      throw new Error(`${name} must contain only numbers`);
    }
    if (!Number.isFinite(element)) {
      throw new Error(`${name} must contain only finite numbers, but got [${arr.join(",")}]`);
    }
  }
}
function assertValidInterpolateEasingOption2(easing, inputRangeLength) {
  if (easing === undefined) {
    return;
  }
  if (typeof easing === "function") {
    return;
  }
  const expectedLength = inputRangeLength - 1;
  if (easing.length !== expectedLength) {
    throw new Error(`When easing is an array, it must have one entry per segment between keyframes (length inputRange.length - 1 = ${expectedLength}), but got length ${easing.length}`);
  }
  for (let i = 0;i < easing.length; i++) {
    if (typeof easing[i] !== "function") {
      throw new Error(`easing[${i}] must be a function`);
    }
  }
}
function assertValidInterpolatePosterizeOption2(posterize) {
  if (posterize === undefined) {
    return;
  }
  if (typeof posterize !== "number" || !Number.isFinite(posterize) || posterize <= 0) {
    throw new Error(`posterize must be a positive finite number, but got ${posterize}`);
  }
}
function assertValidInterpolateOutputOption(output) {
  if (output === undefined || output === "linear" || output === "perceptual-scale") {
    return;
  }
  throw new Error(`output must be "linear" or "perceptual-scale", but got ${String(output)}`);
}
function assertValidInterpolateOutputType(outputType) {
  if (outputType === undefined || outputType === "font-weight" || outputType === "scale" || outputType === "translate" || outputType === "rotate" || outputType === "transform-origin") {
    return;
  }
  throw new Error(`outputType must be "font-weight", "scale", "translate", "rotate", or "transform-origin", but got ${String(outputType)}`);
}
function interpolate2(input, inputRange, outputRange, options) {
  if (typeof input === "undefined") {
    throw new Error("input can not be undefined");
  }
  if (typeof inputRange === "undefined") {
    throw new Error("inputRange can not be undefined");
  }
  if (typeof outputRange === "undefined") {
    throw new Error("outputRange can not be undefined");
  }
  if (inputRange.length !== outputRange.length) {
    throw new Error("inputRange (" + inputRange.length + ") and outputRange (" + outputRange.length + ") must have the same length");
  }
  checkInfiniteRange("inputRange", inputRange);
  checkValidInputRange(inputRange);
  assertValidInterpolateEasingOption2(options?.easing, inputRange.length);
  assertValidInterpolatePosterizeOption2(options?.posterize);
  assertValidInterpolateOutputOption(options?.output);
  assertValidInterpolateOutputType(options?.outputType);
  if (typeof input !== "number") {
    throw new TypeError("Cannot interpolate an input which is not a number");
  }
  if (!Array.isArray(outputRange)) {
    throw new Error("outputRange must contain only numbers");
  }
  const outputType = options?.outputType;
  if (outputRange.some((output) => typeof output === "boolean")) {
    if (!outputRange.every((output) => typeof output === "boolean")) {
      throw new TypeError("Boolean outputRange must contain only booleans");
    }
    if (outputType !== undefined) {
      throw new TypeError("Boolean outputRange cannot use outputType");
    }
    return interpolateDiscreteValue({
      input,
      inputRange,
      outputRange,
      options
    });
  }
  if (outputType === "font-weight") {
    if (!outputRange.every((output) => typeof output === "number" || typeof output === "string")) {
      throw new TypeError("Font weight outputRange must contain only numbers or strings");
    }
    return interpolateFontWeight({
      input,
      inputRange,
      outputRange,
      options
    });
  }
  const hasStringOutput = outputRange.some((output) => typeof output === "string");
  if (outputType !== undefined && outputType !== "scale" && !hasStringOutput) {
    throw new TypeError(`${outputType} outputRange must contain strings with the appropriate CSS units`);
  }
  if (hasStringOutput) {
    if (!outputRange.every((output) => typeof output === "string" || typeof output === "number")) {
      throw new TypeError("outputRange must contain only numbers, or supported scale, translate, and rotate strings");
    }
    try {
      return interpolateString({
        input,
        inputRange,
        outputRange,
        options,
        outputType
      });
    } catch (error) {
      if (!outputRange.every((output) => typeof output === "string")) {
        throw error;
      }
      const hasNonNumericString = outputRange.some((output) => {
        try {
          parseStringInterpolationValue(output, outputType);
          return false;
        } catch (parseError) {
          return parseError instanceof UnsupportedStringInterpolationValueError;
        }
      });
      if (!hasNonNumericString) {
        throw error;
      }
      return interpolateDiscreteValue({
        input,
        inputRange,
        outputRange,
        options
      });
    }
  }
  if (outputRange.every((output) => Array.isArray(output))) {
    return interpolateTuple({ input, inputRange, outputRange, options });
  }
  if (!outputRange.every((output) => typeof output === "number")) {
    throw new TypeError("outputRange must contain only numbers, numeric tuples, or supported scale, translate, and rotate strings");
  }
  checkInfiniteRange("outputRange", outputRange);
  return interpolateNumber({ input, inputRange, outputRange, options });
}
var prepareNumericInterpolation = ({
  inputRange,
  outputRange,
  options
}) => {
  interpolate2(inputRange[0], inputRange, outputRange, options);
  return (input) => interpolateNumber({ input, inputRange, outputRange, options });
};

// src/validate-frame.ts
var validateFrame = ({
  allowFloats,
  durationInFrames,
  frame
}) => {
  if (typeof frame === "undefined") {
    throw new TypeError(`Argument missing for parameter "frame"`);
  }
  if (typeof frame !== "number") {
    throw new TypeError(`Argument passed for "frame" is not a number: ${frame}`);
  }
  if (!Number.isFinite(frame)) {
    throw new RangeError(`Frame ${frame} is not finite`);
  }
  if (frame % 1 !== 0 && !allowFloats) {
    throw new RangeError(`Argument for frame must be an integer, but got ${frame}`);
  }
  if (frame < 0 && frame < -durationInFrames) {
    throw new RangeError(`Cannot use frame ${frame}: Duration of composition is ${durationInFrames}, therefore the lowest frame that can be rendered is ${-durationInFrames}`);
  }
  if (frame > durationInFrames - 1) {
    throw new RangeError(`Cannot use frame ${frame}: Duration of composition is ${durationInFrames}, therefore the highest frame that can be rendered is ${durationInFrames - 1}`);
  }
};

// src/validation/validation-spring-duration.ts
var validateSpringDuration = (dur) => {
  if (typeof dur === "undefined") {
    return;
  }
  if (typeof dur !== "number") {
    throw new TypeError(`A "duration" of a spring must be a "number" but is "${typeof dur}"`);
  }
  if (Number.isNaN(dur)) {
    throw new TypeError('A "duration" of a spring is NaN, which it must not be');
  }
  if (!Number.isFinite(dur)) {
    throw new TypeError('A "duration" of a spring must be finite, but is ' + dur);
  }
  if (dur <= 0) {
    throw new TypeError('A "duration" of a spring must be positive, but is ' + dur);
  }
};

// src/spring/spring-utils.ts
var defaultSpringConfig = {
  damping: 10,
  mass: 1,
  stiffness: 100,
  overshootClamping: false
};
var advanceCache = {};
function advance({
  animation,
  now,
  config
}) {
  const { toValue, lastTimestamp, current, velocity } = animation;
  const deltaTime = Math.min(now - lastTimestamp, 64);
  if (config.damping <= 0) {
    throw new Error("Spring damping must be greater than 0, otherwise the spring() animation will never end, causing an infinite loop.");
  }
  const c = config.damping;
  const m = config.mass;
  const k = config.stiffness;
  const cacheKey = [
    toValue,
    lastTimestamp,
    current,
    velocity,
    c,
    m,
    k,
    now
  ].join("-");
  if (advanceCache[cacheKey]) {
    return advanceCache[cacheKey];
  }
  const v0 = -velocity;
  const x0 = toValue - current;
  const zeta = c / (2 * Math.sqrt(k * m));
  const omega0 = Math.sqrt(k / m);
  const omega1 = omega0 * Math.sqrt(1 - zeta ** 2);
  const t = deltaTime / 1000;
  const sin1 = Math.sin(omega1 * t);
  const cos1 = Math.cos(omega1 * t);
  const underDampedEnvelope = Math.exp(-zeta * omega0 * t);
  const underDampedFrag1 = underDampedEnvelope * (sin1 * ((v0 + zeta * omega0 * x0) / omega1) + x0 * cos1);
  const underDampedPosition = toValue - underDampedFrag1;
  const underDampedVelocity = zeta * omega0 * underDampedFrag1 - underDampedEnvelope * (cos1 * (v0 + zeta * omega0 * x0) - omega1 * x0 * sin1);
  const criticallyDampedEnvelope = Math.exp(-omega0 * t);
  const criticallyDampedPosition = toValue - criticallyDampedEnvelope * (x0 + (v0 + omega0 * x0) * t);
  const criticallyDampedVelocity = criticallyDampedEnvelope * (v0 * (t * omega0 - 1) + t * x0 * omega0 * omega0);
  const animationNode = {
    toValue,
    prevPosition: current,
    lastTimestamp: now,
    current: zeta < 1 ? underDampedPosition : criticallyDampedPosition,
    velocity: zeta < 1 ? underDampedVelocity : criticallyDampedVelocity
  };
  advanceCache[cacheKey] = animationNode;
  return animationNode;
}
var calculationCache = {};
function springCalculation({
  frame,
  fps,
  config = {}
}) {
  const from = 0;
  const to = 1;
  const resolvedConfig = {
    damping: config.damping ?? defaultSpringConfig.damping,
    mass: config.mass ?? defaultSpringConfig.mass,
    stiffness: config.stiffness ?? defaultSpringConfig.stiffness,
    overshootClamping: config.overshootClamping ?? defaultSpringConfig.overshootClamping
  };
  const configKey = [
    fps,
    resolvedConfig.damping,
    resolvedConfig.mass,
    resolvedConfig.overshootClamping,
    resolvedConfig.stiffness
  ].join("-");
  const cacheKey = `${frame}-${configKey}`;
  if (calculationCache[cacheKey]) {
    return calculationCache[cacheKey];
  }
  const frameClamped = Math.max(0, frame);
  const previousFrame = Math.ceil(frameClamped) - 1;
  const previousAnimation = previousFrame >= 0 ? calculationCache[`${previousFrame}-${configKey}`] : undefined;
  let animation = previousAnimation ?? {
    lastTimestamp: 0,
    current: from,
    toValue: to,
    velocity: 0,
    prevPosition: 0
  };
  const unevenRest = frameClamped % 1;
  const startFrame = previousAnimation ? previousFrame + 1 : 0;
  for (let f = startFrame;f <= Math.floor(frameClamped); f++) {
    const time = f / fps * 1000;
    animation = advance({
      animation,
      now: time,
      config: resolvedConfig
    });
  }
  if (unevenRest > 0) {
    animation = advance({
      animation,
      now: frameClamped / fps * 1000,
      config: resolvedConfig
    });
  }
  calculationCache[cacheKey] = animation;
  return animation;
}

// src/spring/measure-spring.ts
var cache = new Map;
function measureSpring2({
  fps,
  config = {},
  threshold = 0.005
}) {
  if (typeof threshold !== "number") {
    throw new TypeError(`threshold must be a number, got ${threshold} of type ${typeof threshold}`);
  }
  if (threshold === 0) {
    return Infinity;
  }
  if (threshold === 1) {
    return 0;
  }
  if (isNaN(threshold)) {
    throw new TypeError("Threshold is NaN");
  }
  if (!Number.isFinite(threshold)) {
    throw new TypeError("Threshold is not finite");
  }
  if (threshold < 0) {
    throw new TypeError("Threshold is below 0");
  }
  const cacheKey = [
    fps,
    config.damping,
    config.mass,
    config.overshootClamping,
    config.stiffness,
    threshold
  ].join("-");
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  validateFps(fps, "to the measureSpring() function", false);
  let frame = 0;
  let finishedFrame = 0;
  const calc = () => {
    return springCalculation({
      fps,
      frame,
      config
    });
  };
  let animation = calc();
  const calcDifference = () => {
    return Math.abs(animation.current - animation.toValue);
  };
  let difference = calcDifference();
  while (difference >= threshold) {
    frame++;
    animation = calc();
    difference = calcDifference();
  }
  finishedFrame = frame;
  for (let i = 0;i < 20; i++) {
    frame++;
    animation = calc();
    difference = calcDifference();
    if (difference >= threshold) {
      i = 0;
      finishedFrame = frame + 1;
    }
  }
  cache.set(cacheKey, finishedFrame);
  return finishedFrame;
}

// src/spring/index.ts
function spring2({
  frame: passedFrame,
  fps,
  config = {},
  from = 0,
  to = 1,
  durationInFrames: passedDurationInFrames,
  durationRestThreshold,
  delay = 0,
  reverse = false
}) {
  validateSpringDuration(passedDurationInFrames);
  validateFrame({
    frame: passedFrame,
    durationInFrames: Infinity,
    allowFloats: true
  });
  validateFps(fps, "to spring()", false);
  const needsToCalculateNaturalDuration = reverse || typeof passedDurationInFrames !== "undefined";
  const naturalDuration = needsToCalculateNaturalDuration ? measureSpring2({
    fps,
    config,
    threshold: durationRestThreshold
  }) : undefined;
  const naturalDurationGetter = needsToCalculateNaturalDuration ? {
    get: () => naturalDuration
  } : {
    get: () => {
      throw new Error("did not calculate natural duration, this is an error with Remotion. Please report");
    }
  };
  const reverseProcessed = reverse ? (passedDurationInFrames ?? naturalDurationGetter.get()) - passedFrame : passedFrame;
  const delayProcessed = reverseProcessed + (reverse ? delay : -delay);
  const durationProcessed = passedDurationInFrames === undefined ? delayProcessed : delayProcessed / (passedDurationInFrames / naturalDurationGetter.get());
  if (passedDurationInFrames && delayProcessed > passedDurationInFrames) {
    return to;
  }
  const spr = springCalculation({
    fps,
    frame: durationProcessed,
    config
  });
  const inner = config.overshootClamping ? Math.min(spr.current, 1) : spr.current;
  const interpolated = from === 0 && to === 1 ? inner : interpolate2(inner, [0, 1], [from, to]);
  return interpolated;
}

// src/easing.ts
var clampUnit = (t) => Math.min(1, Math.max(0, t));
var springEasingDurationInFrames = 30;
var easeBezier = null;

class Easing2 {
  static step0(n) {
    return n > 0 ? 1 : 0;
  }
  static step1(n) {
    return n >= 1 ? 1 : 0;
  }
  static linear(t) {
    return t;
  }
  static ease(t) {
    easeBezier ??= Easing2.bezier(0.42, 0, 1, 1);
    return easeBezier(t);
  }
  static quad(t) {
    return t * t;
  }
  static cubic(t) {
    return t * t * t;
  }
  static poly(n) {
    return (t) => t ** n;
  }
  static sin(t) {
    return 1 - Math.cos(t * Math.PI / 2);
  }
  static circle(t) {
    const u = clampUnit(t);
    return 1 - Math.sqrt(1 - u * u);
  }
  static exp(t) {
    return 2 ** (10 * (t - 1));
  }
  static elastic(bounciness = 1) {
    const p = bounciness * Math.PI;
    return (t) => 1 - Math.cos(t * Math.PI / 2) ** 3 * Math.cos(t * p);
  }
  static back(s = 1.70158) {
    return (t) => t * t * ((s + 1) * t - s);
  }
  static spring({
    allowTail = false,
    durationRestThreshold,
    ...config
  } = {}) {
    const easing = (t) => {
      if (t <= 0) {
        return 0;
      }
      if (!allowTail && t >= 1) {
        return 1;
      }
      if (allowTail) {
        return spring2({
          fps: springEasingDurationInFrames,
          frame: t * measureSpring2({
            fps: springEasingDurationInFrames,
            config,
            threshold: durationRestThreshold
          }),
          config
        });
      }
      return spring2({
        fps: springEasingDurationInFrames,
        frame: t * springEasingDurationInFrames,
        config,
        durationInFrames: springEasingDurationInFrames,
        durationRestThreshold
      });
    };
    return Object.assign(easing, {
      remotionShouldExtendRight: allowTail
    });
  }
  static bounce(t) {
    const u = clampUnit(t);
    if (u < 1 / 2.75) {
      return 7.5625 * u * u;
    }
    if (u < 2 / 2.75) {
      const t2_ = u - 1.5 / 2.75;
      return 7.5625 * t2_ * t2_ + 0.75;
    }
    if (u < 2.5 / 2.75) {
      const t2_ = u - 2.25 / 2.75;
      return 7.5625 * t2_ * t2_ + 0.9375;
    }
    const t2 = u - 2.625 / 2.75;
    return 7.5625 * t2 * t2 + 0.984375;
  }
  static bezier(x1, y1, x2, y2) {
    return bezier(x1, y1, x2, y2);
  }
  static in(easing) {
    return easing;
  }
  static out(easing) {
    return (t) => 1 - easing(1 - t);
  }
  static inOut(easing) {
    return (t) => {
      if (t < 0.5) {
        return easing(t * 2) / 2;
      }
      return 1 - easing((1 - t) * 2) / 2;
    };
  }
}

// src/interpolate-colors.ts
var NUMBER = "[-+]?\\d*\\.?\\d+";
var PERCENTAGE = NUMBER + "%";
function call(...args) {
  return "\\(\\s*(" + args.join(")\\s*,\\s*(") + ")\\s*\\)";
}
var MODERN_VALUE = "(?:none|[-+]?\\d*\\.?\\d+(?:%|deg|rad|grad|turn)?)";
function modernColorCall(name) {
  return new RegExp(name + "\\(\\s*(" + MODERN_VALUE + ")\\s+(" + MODERN_VALUE + ")\\s+(" + MODERN_VALUE + ")(?:\\s*\\/\\s*(" + MODERN_VALUE + "))?\\s*\\)");
}
var cachedMatchers = {
  rgb: undefined,
  rgba: undefined,
  hsl: undefined,
  hsla: undefined,
  hex3: undefined,
  hex4: undefined,
  hex5: undefined,
  hex6: undefined,
  hex8: undefined,
  oklch: undefined,
  oklab: undefined,
  lab: undefined,
  lch: undefined,
  hwb: undefined
};
function getMatchers() {
  if (cachedMatchers.rgb === undefined) {
    cachedMatchers.rgb = new RegExp("rgb" + call(NUMBER, NUMBER, NUMBER));
    cachedMatchers.rgba = new RegExp("rgba" + call(NUMBER, NUMBER, NUMBER, NUMBER));
    cachedMatchers.hsl = new RegExp("hsl" + call(NUMBER, PERCENTAGE, PERCENTAGE));
    cachedMatchers.hsla = new RegExp("hsla" + call(NUMBER, PERCENTAGE, PERCENTAGE, NUMBER));
    cachedMatchers.hex3 = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/;
    cachedMatchers.hex4 = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/;
    cachedMatchers.hex6 = /^#([0-9a-fA-F]{6})$/;
    cachedMatchers.hex8 = /^#([0-9a-fA-F]{8})$/;
    cachedMatchers.oklch = modernColorCall("oklch");
    cachedMatchers.oklab = modernColorCall("oklab");
    cachedMatchers.lab = modernColorCall("lab");
    cachedMatchers.lch = modernColorCall("lch");
    cachedMatchers.hwb = modernColorCall("hwb");
  }
  return cachedMatchers;
}
function hue2rgb(p, q, t) {
  if (t < 0) {
    t += 1;
  }
  if (t > 1) {
    t -= 1;
  }
  if (t < 1 / 6) {
    return p + (q - p) * 6 * t;
  }
  if (t < 1 / 2) {
    return q;
  }
  if (t < 2 / 3) {
    return p + (q - p) * (2 / 3 - t) * 6;
  }
  return p;
}
function hslToRgb(h, s, l) {
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const r = hue2rgb(p, q, h + 1 / 3);
  const g = hue2rgb(p, q, h);
  const b = hue2rgb(p, q, h - 1 / 3);
  return Math.round(r * 255) << 24 | Math.round(g * 255) << 16 | Math.round(b * 255) << 8;
}
function parse255(str) {
  const int = Math.round(Number.parseFloat(str));
  if (int < 0) {
    return 0;
  }
  if (int > 255) {
    return 255;
  }
  return int;
}
function parse360(str) {
  const int = Number.parseFloat(str);
  return (int % 360 + 360) % 360 / 360;
}
function parse1(str) {
  const num = Number.parseFloat(str);
  if (num < 0) {
    return 0;
  }
  if (num > 1) {
    return 255;
  }
  return Math.round(num * 255);
}
function parsePercentage(str) {
  const int = Number.parseFloat(str);
  if (int < 0) {
    return 0;
  }
  if (int > 100) {
    return 1;
  }
  return int / 100;
}
function parseModernComponent(str, percentScale) {
  if (str === "none")
    return 0;
  if (str.endsWith("%")) {
    return Number.parseFloat(str) / 100 * percentScale;
  }
  return Number.parseFloat(str);
}
function parseHueAngle(str) {
  if (str === "none")
    return 0;
  let degrees = Number.parseFloat(str);
  if (str.endsWith("grad")) {
    degrees *= 0.9;
  } else if (str.endsWith("rad")) {
    degrees = degrees * 180 / Math.PI;
  } else if (str.endsWith("turn")) {
    degrees *= 360;
  }
  const normalized = degrees % 360;
  return normalized < 0 ? (normalized + 360) % 360 : normalized;
}
function parseModernAlpha(str) {
  if (str === undefined || str === "none")
    return 1;
  if (str.endsWith("%")) {
    return Math.max(0, Math.min(1, Number.parseFloat(str) / 100));
  }
  return Math.max(0, Math.min(1, Number.parseFloat(str)));
}
function linearToSrgb(c) {
  if (c <= 0.0031308)
    return 12.92 * c;
  return 1.055 * c ** (1 / 2.4) - 0.055;
}
function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}
function rgbFloatToInt(r, g, b, alpha) {
  const ri = Math.round(clamp01(r) * 255);
  const gi = Math.round(clamp01(g) * 255);
  const bi = Math.round(clamp01(b) * 255);
  const ai = Math.round(clamp01(alpha) * 255);
  return (ri << 24 | gi << 16 | bi << 8 | ai) >>> 0;
}
function oklabToSrgb(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  const rLin = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return [linearToSrgb(rLin), linearToSrgb(gLin), linearToSrgb(bLin)];
}
function labToSrgb(L, a, b) {
  const epsilon = 216 / 24389;
  const kappa = 24389 / 27;
  const Xn = 0.95047;
  const Yn = 1;
  const Zn = 1.08883;
  const fy = (L + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;
  const fx3 = fx * fx * fx;
  const fz3 = fz * fz * fz;
  const xr = fx3 > epsilon ? fx3 : (116 * fx - 16) / kappa;
  const yr = L > kappa * epsilon ? ((L + 16) / 116) ** 3 : L / kappa;
  const zr = fz3 > epsilon ? fz3 : (116 * fz - 16) / kappa;
  const X = xr * Xn;
  const Y = yr * Yn;
  const Z = zr * Zn;
  const rLin = 3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z;
  const gLin = -0.969266 * X + 1.8760108 * Y + 0.041556 * Z;
  const bLin = 0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z;
  return [linearToSrgb(rLin), linearToSrgb(gLin), linearToSrgb(bLin)];
}
function hwbToSrgb(h, w, bk) {
  if (w + bk >= 1) {
    const gray = w / (w + bk);
    return [gray, gray, gray];
  }
  const q = 1;
  const p = 0;
  const r = hue2rgb(p, q, h + 1 / 3);
  const g = hue2rgb(p, q, h);
  const bl = hue2rgb(p, q, h - 1 / 3);
  const factor = 1 - w - bk;
  return [r * factor + w, g * factor + w, bl * factor + w];
}
var colorNames = {
  transparent: 0,
  aliceblue: 4042850303,
  antiquewhite: 4209760255,
  aqua: 16777215,
  aquamarine: 2147472639,
  azure: 4043309055,
  beige: 4126530815,
  bisque: 4293182719,
  black: 255,
  blanchedalmond: 4293643775,
  blue: 65535,
  blueviolet: 2318131967,
  brown: 2771004159,
  burlywood: 3736635391,
  burntsienna: 3934150143,
  cadetblue: 1604231423,
  chartreuse: 2147418367,
  chocolate: 3530104575,
  coral: 4286533887,
  cornflowerblue: 1687547391,
  cornsilk: 4294499583,
  crimson: 3692313855,
  cyan: 16777215,
  darkblue: 35839,
  darkcyan: 9145343,
  darkgoldenrod: 3095792639,
  darkgray: 2846468607,
  darkgreen: 6553855,
  darkgrey: 2846468607,
  darkkhaki: 3182914559,
  darkmagenta: 2332068863,
  darkolivegreen: 1433087999,
  darkorange: 4287365375,
  darkorchid: 2570243327,
  darkred: 2332033279,
  darksalmon: 3918953215,
  darkseagreen: 2411499519,
  darkslateblue: 1211993087,
  darkslategray: 793726975,
  darkslategrey: 793726975,
  darkturquoise: 13554175,
  darkviolet: 2483082239,
  deeppink: 4279538687,
  deepskyblue: 12582911,
  dimgray: 1768516095,
  dimgrey: 1768516095,
  dodgerblue: 512819199,
  firebrick: 2988581631,
  floralwhite: 4294635775,
  forestgreen: 579543807,
  fuchsia: 4278255615,
  gainsboro: 3705462015,
  ghostwhite: 4177068031,
  gold: 4292280575,
  goldenrod: 3668254975,
  gray: 2155905279,
  green: 8388863,
  greenyellow: 2919182335,
  grey: 2155905279,
  honeydew: 4043305215,
  hotpink: 4285117695,
  indianred: 3445382399,
  indigo: 1258324735,
  ivory: 4294963455,
  khaki: 4041641215,
  lavender: 3873897215,
  lavenderblush: 4293981695,
  lawngreen: 2096890111,
  lemonchiffon: 4294626815,
  lightblue: 2916673279,
  lightcoral: 4034953471,
  lightcyan: 3774873599,
  lightgoldenrodyellow: 4210742015,
  lightgray: 3553874943,
  lightgreen: 2431553791,
  lightgrey: 3553874943,
  lightpink: 4290167295,
  lightsalmon: 4288707327,
  lightseagreen: 548580095,
  lightskyblue: 2278488831,
  lightslategray: 2005441023,
  lightslategrey: 2005441023,
  lightsteelblue: 2965692159,
  lightyellow: 4294959359,
  lime: 16711935,
  limegreen: 852308735,
  linen: 4210091775,
  magenta: 4278255615,
  maroon: 2147483903,
  mediumaquamarine: 1724754687,
  mediumblue: 52735,
  mediumorchid: 3126187007,
  mediumpurple: 2473647103,
  mediumseagreen: 1018393087,
  mediumslateblue: 2070474495,
  mediumspringgreen: 16423679,
  mediumturquoise: 1221709055,
  mediumvioletred: 3340076543,
  midnightblue: 421097727,
  mintcream: 4127193855,
  mistyrose: 4293190143,
  moccasin: 4293178879,
  navajowhite: 4292783615,
  navy: 33023,
  oldlace: 4260751103,
  olive: 2155872511,
  olivedrab: 1804477439,
  orange: 4289003775,
  orangered: 4282712319,
  orchid: 3664828159,
  palegoldenrod: 4008225535,
  palegreen: 2566625535,
  paleturquoise: 2951671551,
  palevioletred: 3681588223,
  papayawhip: 4293907967,
  peachpuff: 4292524543,
  peru: 3448061951,
  pink: 4290825215,
  plum: 3718307327,
  powderblue: 2967529215,
  purple: 2147516671,
  rebeccapurple: 1714657791,
  red: 4278190335,
  rosybrown: 3163525119,
  royalblue: 1097458175,
  saddlebrown: 2336560127,
  salmon: 4202722047,
  sandybrown: 4104413439,
  seagreen: 780883967,
  seashell: 4294307583,
  sienna: 2689740287,
  silver: 3233857791,
  skyblue: 2278484991,
  slateblue: 1784335871,
  slategray: 1887473919,
  slategrey: 1887473919,
  snow: 4294638335,
  springgreen: 16744447,
  steelblue: 1182971135,
  tan: 3535047935,
  teal: 8421631,
  thistle: 3636451583,
  tomato: 4284696575,
  turquoise: 1088475391,
  violet: 4001558271,
  wheat: 4125012991,
  white: 4294967295,
  whitesmoke: 4126537215,
  yellow: 4294902015,
  yellowgreen: 2597139199
};
function normalizeColor(color) {
  const matchers = getMatchers();
  let match;
  if (matchers.hex6) {
    if (match = matchers.hex6.exec(color)) {
      return Number.parseInt(match[1] + "ff", 16) >>> 0;
    }
  }
  if (colorNames[color] !== undefined) {
    return colorNames[color];
  }
  if (matchers.rgb) {
    if (match = matchers.rgb.exec(color)) {
      return (parse255(match[1]) << 24 | parse255(match[2]) << 16 | parse255(match[3]) << 8 | 255) >>> 0;
    }
  }
  if (matchers.rgba) {
    if (match = matchers.rgba.exec(color)) {
      return (parse255(match[1]) << 24 | parse255(match[2]) << 16 | parse255(match[3]) << 8 | parse1(match[4])) >>> 0;
    }
  }
  if (matchers.hex3) {
    if (match = matchers.hex3.exec(color)) {
      return Number.parseInt(match[1] + match[1] + match[2] + match[2] + match[3] + match[3] + "ff", 16) >>> 0;
    }
  }
  if (matchers.hex8) {
    if (match = matchers.hex8.exec(color)) {
      return Number.parseInt(match[1], 16) >>> 0;
    }
  }
  if (matchers.hex4) {
    if (match = matchers.hex4.exec(color)) {
      return Number.parseInt(match[1] + match[1] + match[2] + match[2] + match[3] + match[3] + match[4] + match[4], 16) >>> 0;
    }
  }
  if (matchers.hsl) {
    if (match = matchers.hsl.exec(color)) {
      return (hslToRgb(parse360(match[1]), parsePercentage(match[2]), parsePercentage(match[3])) | 255) >>> 0;
    }
  }
  if (matchers.hsla) {
    if (match = matchers.hsla.exec(color)) {
      return (hslToRgb(parse360(match[1]), parsePercentage(match[2]), parsePercentage(match[3])) | parse1(match[4])) >>> 0;
    }
  }
  if (matchers.oklch) {
    if (match = matchers.oklch.exec(color)) {
      const L = parseModernComponent(match[1], 1);
      const C = parseModernComponent(match[2], 0.4);
      const H = parseHueAngle(match[3]);
      const alpha = parseModernAlpha(match[4]);
      const hRad = H * Math.PI / 180;
      const [r, g, b] = oklabToSrgb(L, C * Math.cos(hRad), C * Math.sin(hRad));
      return rgbFloatToInt(r, g, b, alpha);
    }
  }
  if (matchers.oklab) {
    if (match = matchers.oklab.exec(color)) {
      const L = parseModernComponent(match[1], 1);
      const a = parseModernComponent(match[2], 0.4);
      const b = parseModernComponent(match[3], 0.4);
      const alpha = parseModernAlpha(match[4]);
      const [r, g, bl] = oklabToSrgb(L, a, b);
      return rgbFloatToInt(r, g, bl, alpha);
    }
  }
  if (matchers.lab) {
    if (match = matchers.lab.exec(color)) {
      const L = parseModernComponent(match[1], 100);
      const a = parseModernComponent(match[2], 125);
      const b = parseModernComponent(match[3], 125);
      const alpha = parseModernAlpha(match[4]);
      const [r, g, bl] = labToSrgb(L, a, b);
      return rgbFloatToInt(r, g, bl, alpha);
    }
  }
  if (matchers.lch) {
    if (match = matchers.lch.exec(color)) {
      const L = parseModernComponent(match[1], 100);
      const C = parseModernComponent(match[2], 150);
      const H = parseHueAngle(match[3]);
      const alpha = parseModernAlpha(match[4]);
      const hRad = H * Math.PI / 180;
      const [r, g, bl] = labToSrgb(L, C * Math.cos(hRad), C * Math.sin(hRad));
      return rgbFloatToInt(r, g, bl, alpha);
    }
  }
  if (matchers.hwb) {
    if (match = matchers.hwb.exec(color)) {
      const H = parseHueAngle(match[1]);
      const W = parseModernComponent(match[2], 1);
      const B = parseModernComponent(match[3], 1);
      const alpha = parseModernAlpha(match[4]);
      const [r, g, bl] = hwbToSrgb(H / 360, W, B);
      return rgbFloatToInt(r, g, bl, alpha);
    }
  }
  throw new Error(`invalid color string ${color} provided`);
}
var opacity = (c) => {
  return (c >> 24 & 255) / 255;
};
var red = (c) => {
  return c >> 16 & 255;
};
var green = (c) => {
  return c >> 8 & 255;
};
var blue = (c) => {
  return c & 255;
};
var rgbaColor = (r, g, b, alpha) => {
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
function processColor(color) {
  const normalizedColor = normalizeColor(color);
  return (normalizedColor << 24 | normalizedColor >>> 8) >>> 0;
}
var interpolateColorsRGB = (value, inputRange, colors, options) => {
  const [r, g, b, a] = [red, green, blue, opacity].map((f) => {
    const unrounded = interpolate2(value, inputRange, colors.map((c) => f(c)), {
      easing: options?.easing,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      posterize: options?.posterize
    });
    if (f === opacity) {
      return Number(unrounded.toFixed(3));
    }
    return Math.round(unrounded);
  });
  return rgbaColor(r, g, b, a);
};
var interpolateColors2 = (input, inputRange, outputRange, options) => {
  if (typeof input === "undefined") {
    throw new TypeError("input can not be undefined");
  }
  if (typeof inputRange === "undefined") {
    throw new TypeError("inputRange can not be undefined");
  }
  if (typeof outputRange === "undefined") {
    throw new TypeError("outputRange can not be undefined");
  }
  if (inputRange.length !== outputRange.length) {
    throw new TypeError("inputRange (" + inputRange.length + " values provided) and outputRange (" + outputRange.length + " values provided) must have the same length");
  }
  const processedOutputRange = outputRange.map((c) => processColor(c));
  return interpolateColorsRGB(input, inputRange, processedOutputRange, options);
};

// src/effects/validate-preferred-effect-backend.ts
var validatePreferredEffectBackend = (value) => {
  if (value !== "auto" && value !== "webgpu" && value !== "webgl2" && value !== "2d") {
    throw new TypeError(`preferredEffectBackend must be "auto", "webgpu", "webgl2" or "2d", got ${String(value)}`);
  }
  return value;
};

// src/validation/validate-artifact.ts
var validateArtifactFilename = (filename) => {
  if (typeof filename !== "string") {
    throw new TypeError(`The "filename" must be a string, but you passed a value of type ${typeof filename}`);
  }
  if (filename.trim() === "") {
    throw new Error("The `filename` must not be empty");
  }
  if (!filename.match(/^([0-9a-zA-Z-!_.*'()/:&$@=;+,?]+)$/)) {
    throw new Error('The `filename` must match "/^([0-9a-zA-Z-!_.*\'()/:&$@=;+,?]+)$/". Use forward slashes only, even on Windows.');
  }
  if (filename.startsWith("/") || /^[a-z]:/i.test(filename) || filename.split("/").includes("..")) {
    throw new Error("The `filename` must be a relative path without `..` segments.");
  }
};
var validateContent = (content) => {
  if (typeof content !== "string" && !(content instanceof Uint8Array)) {
    throw new TypeError(`The "content" must be a string or Uint8Array, but you passed a value of type ${typeof content}`);
  }
  if (typeof content === "string" && content.trim() === "") {
    throw new Error("The `content` must not be empty");
  }
};
var validateRenderAsset = (artifact) => {
  if (artifact.type !== "artifact") {
    return;
  }
  validateArtifactFilename(artifact.filename);
  if (artifact.contentType === "thumbnail") {
    return;
  }
  validateContent(artifact.content);
};

// src/absolute-src.ts
var getAbsoluteSrc = (relativeSrc) => {
  if (typeof window === "undefined") {
    return relativeSrc;
  }
  if (relativeSrc.startsWith("http://") || relativeSrc.startsWith("https://") || relativeSrc.startsWith("file://") || relativeSrc.startsWith("blob:") || relativeSrc.startsWith("data:")) {
    return relativeSrc;
  }
  return new URL(relativeSrc, document.baseURI).href;
};

// src/audio/audio-context-mode.ts
var validateAudioContextMode = (value) => {
  if (value !== "suspend-when-idle" && value !== "keep-alive") {
    throw new TypeError(`audioContextMode must be "suspend-when-idle" or "keep-alive", got ${String(value)}`);
  }
  return value;
};

// src/video/get-current-time.ts
var getExpectedMediaFrameUncorrected = ({
  frame,
  playbackRate,
  startFrom
}) => {
  return interpolate2(frame, [-1, startFrom, startFrom + 1], [-1, startFrom, startFrom + playbackRate]);
};
var getMediaTime = ({
  fps,
  frame,
  playbackRate,
  startFrom
}) => {
  const expectedFrame = getExpectedMediaFrameUncorrected({
    frame,
    playbackRate,
    startFrom
  });
  const msPerFrame = 1000 / fps;
  return expectedFrame * msPerFrame / 1000;
};

// src/random.ts
function mulberry32(a) {
  let t = a + 1831565813;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function hashCode(str) {
  let i = 0;
  let chr = 0;
  let hash = 0;
  for (i = 0;i < str.length; i++) {
    chr = str.charCodeAt(i);
    hash = (hash << 5) - hash + chr;
    hash |= 0;
  }
  return hash;
}
var random2 = (seed, dummy) => {
  if (dummy !== undefined) {
    throw new TypeError("random() takes only one argument");
  }
  if (seed === null) {
    return Math.random();
  }
  if (typeof seed === "string") {
    return mulberry32(hashCode(seed));
  }
  if (typeof seed === "number") {
    return mulberry32(seed * 10000000000);
  }
  throw new Error("random() argument must be a number or a string");
};

// src/codec.ts
var validCodecs = [
  "h264",
  "h265",
  "vp8",
  "vp9",
  "av1",
  "mp3",
  "aac",
  "wav",
  "prores",
  "h264-mkv",
  "h264-ts",
  "gif"
];

// src/validation/validate-default-codec.ts
function validateCodec(defaultCodec, location, name) {
  if (typeof defaultCodec === "undefined") {
    return;
  }
  if (typeof defaultCodec !== "string") {
    throw new TypeError(`The "${name}" prop ${location} must be a string, but you passed a value of type ${typeof defaultCodec}.`);
  }
  if (!validCodecs.includes(defaultCodec)) {
    throw new Error(`The "${name}" prop ${location} must be one of ${validCodecs.join(", ")}, but you passed ${defaultCodec}.`);
  }
}

// src/video/offthread-video-source.ts
var getOffthreadVideoSource = ({
  src,
  transparent,
  currentTime,
  toneMapped
}) => {
  return `http://localhost:${window.remotion_proxyPort}/proxy?src=${encodeURIComponent(getAbsoluteSrc(src))}&time=${encodeURIComponent(Math.max(0, currentTime))}&transparent=${String(transparent)}&toneMapped=${String(toneMapped)}`;
};

// src/get-loop-display-segments.ts
var getLoopDisplaySegments = ({
  displayDurationInFrames,
  displayOffsetInFrames,
  loopDurationInFrames
}) => {
  if (!Number.isFinite(displayDurationInFrames) || displayDurationInFrames <= 0 || !Number.isFinite(displayOffsetInFrames) || !Number.isFinite(loopDurationInFrames) || loopDurationInFrames <= 0) {
    return [];
  }
  const displayEndInFrames = displayOffsetInFrames + displayDurationInFrames;
  const firstLoopIndex = Math.floor(displayOffsetInFrames / loopDurationInFrames);
  const lastLoopIndex = Math.floor(displayEndInFrames / loopDurationInFrames);
  const segments = [];
  for (let loopIndex = firstLoopIndex;loopIndex <= lastLoopIndex; loopIndex++) {
    const loopStartInFrames = loopIndex * loopDurationInFrames;
    const segmentStart = Math.max(displayOffsetInFrames, loopStartInFrames);
    const segmentEnd = Math.min(displayEndInFrames, loopStartInFrames + loopDurationInFrames);
    const durationInFrames = segmentEnd - segmentStart;
    if (durationInFrames <= 0) {
      continue;
    }
    segments.push({
      loopIndex,
      absoluteOffsetInFrames: segmentStart,
      loopOffsetInFrames: segmentStart - loopStartInFrames,
      durationInFrames
    });
  }
  return segments;
};
// src/font-face-registry.ts
var registeredFontFaces = [];
var fontDataByUrl = new Map;
var fetchFontData = (fontUrl) => {
  const cached = fontDataByUrl.get(fontUrl);
  if (cached) {
    return cached;
  }
  const promise = fetch(fontUrl).then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load font ${JSON.stringify(fontUrl)}: ${response.status} ${response.statusText}`);
    }
    return response.arrayBuffer();
  }).catch((error) => {
    fontDataByUrl.delete(fontUrl);
    throw error;
  });
  fontDataByUrl.set(fontUrl, promise);
  return promise;
};
var registerFontFace = (fontFace) => {
  if (registeredFontFaces.some((registered) => registered.ascentOverride === fontFace.ascentOverride && registered.descentOverride === fontFace.descentOverride && registered.display === fontFace.display && registered.featureSettings === fontFace.featureSettings && registered.fontFamily === fontFace.fontFamily && registered.fontUrl === fontFace.fontUrl && registered.format === fontFace.format && registered.lineGapOverride === fontFace.lineGapOverride && registered.style === fontFace.style && registered.weight === fontFace.weight && registered.stretch === fontFace.stretch && registered.unicodeRange === fontFace.unicodeRange && registered.variant === fontFace.variant)) {
    return;
  }
  registeredFontFaces.push(fontFace);
};
var getRegisteredFontFaces = () => {
  return registeredFontFaces.slice();
};
var pendingFontLoads = new Set;
var startFontLoad = () => {
  let resolve;
  let reject;
  const load = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  load.catch(() => {
    return;
  });
  pendingFontLoads.add(load);
  return {
    finish: () => {
      pendingFontLoads.delete(load);
      resolve();
    },
    fail: (error) => {
      pendingFontLoads.delete(load);
      reject(error);
    }
  };
};
var getPendingFontLoads = () => {
  return [...pendingFontLoads];
};

// src/prores-profile.ts
var proResProfileOptions = [
  "4444-xq",
  "4444",
  "hq",
  "standard",
  "light",
  "proxy"
];

// src/scale-value.ts
var defaultScaleValue = [1, 1, 1];
var parseScaleString = (value) => {
  const parts = value.trim().split(/\s+/);
  if (parts.length < 1 || parts.length > 3 || parts[0] === "") {
    return null;
  }
  const parsed = parts.map((part) => Number(part));
  if (!parsed.every((part) => Number.isFinite(part))) {
    return null;
  }
  const x = parsed[0];
  const y = parsed[1] ?? x;
  const z = parsed[2] ?? 1;
  return [x, y, z];
};
var parseValidScaleValue = (value) => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? [value, value, 1] : null;
  }
  if (typeof value === "string") {
    return parseScaleString(value);
  }
  return null;
};
var parseScaleValue = (value) => {
  return parseValidScaleValue(value) ?? defaultScaleValue;
};
var serializeScaleValue = ([x, y, z]) => {
  const normalizedX = normalizeNumber(x);
  const normalizedY = normalizeNumber(y);
  const normalizedZ = normalizeNumber(z);
  if (normalizedX === normalizedY && normalizedZ === 1) {
    return normalizedX;
  }
  if (normalizedZ === 1) {
    return `${normalizedX} ${normalizedY}`;
  }
  return `${normalizedX} ${normalizedY} ${normalizedZ}`;
};

// src/validate-selected-frames.ts
var validateSelectedFrames = ({
  frames,
  durationInFrames
}) => {
  if (!Array.isArray(frames)) {
    throw new TypeError("The `frames` option must be an array of frame numbers.");
  }
  if (frames.length === 0) {
    throw new TypeError("The `frames` option must contain at least one frame.");
  }
  for (const frame of frames) {
    if (typeof frame !== "number") {
      throw new TypeError(`The \`frames\` option must contain only numbers, but got ${typeof frame}.`);
    }
    if (!Number.isFinite(frame)) {
      throw new TypeError(`The \`frames\` option must contain only finite numbers, but got ${frame}.`);
    }
    if (!Number.isInteger(frame)) {
      throw new TypeError(`The \`frames\` option must contain only integers, but got ${frame}.`);
    }
    if (frame < 0) {
      throw new TypeError(`The \`frames\` option must contain only non-negative numbers, but got ${frame}.`);
    }
    if (durationInFrames !== null && frame >= durationInFrames) {
      throw new RangeError(`Frame ${frame} is out of range, must be between 0 and ${durationInFrames - 1}.`);
    }
  }
  const uniqueFrames = new Set(frames);
  if (uniqueFrames.size !== frames.length) {
    throw new TypeError("The `frames` option must not contain duplicate frames.");
  }
  return [...frames].sort((a, b) => a - b);
};

// src/no-react.ts
var NoReactInternals2 = {
  getLoopDisplaySegments,
  validateAudioContextMode,
  validatePreferredEffectBackend,
  DEFAULT_PREMOUNT_IN_SECONDS,
  DEFAULT_STUDIO_PREMOUNT_IN_SECONDS,
  DEFAULT_SEQUENCE_ACTIVITY_LIMIT,
  validateDefaultPremountInSeconds,
  evaluateSourceNumericValue,
  evaluateSourcePropStatuses,
  evaluateSourcePropStatusesWithCallbacks,
  processColor,
  truthy,
  validateFps,
  validateDimension,
  validateDurationInFrames,
  validateDefaultAndInputProps,
  validateFrame,
  validateSelectedFrames,
  validateArtifactFilename,
  serializeJSONWithSpecialTypes,
  bundleName: "bundle.js",
  bundleMapName: "bundle.js.map",
  deserializeJSONWithSpecialTypes,
  DELAY_RENDER_CALLSTACK_TOKEN,
  DELAY_RENDER_RETRY_TOKEN,
  DELAY_RENDER_CLEAR_TOKEN,
  DELAY_RENDER_ATTEMPT_TOKEN: DELAY_RENDER_RETRIES_LEFT,
  getOffthreadVideoSource,
  getExpectedMediaFrameUncorrected,
  ENABLE_V5_BREAKING_CHANGES,
  MIN_NODE_VERSION: ENABLE_V5_BREAKING_CHANGES ? 22 : 16,
  MIN_BUN_VERSION: ENABLE_V5_BREAKING_CHANGES ? "1.1.3" : "1.0.3",
  MIN_ESLINT_VERSION: ENABLE_V5_BREAKING_CHANGES ? "8.57.0" : "7.15.0",
  colorNames,
  DATE_TOKEN,
  FILE_TOKEN,
  validateCodec,
  proResProfileOptions,
  findPropsToDelete,
  sequenceSchema,
  parseScaleValue,
  serializeScaleValue,
  getRegisteredFontFaces,
  registerFontFace,
  fetchFontData,
  startFontLoad,
  getPendingFontLoads
};




/***/ },

/***/ 3947
(__webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbsoluteFill: () => (/* binding */ AbsoluteFill),
/* harmony export */   AnimatedImage: () => (/* binding */ AnimatedImage),
/* harmony export */   Artifact: () => (/* binding */ Artifact),
/* harmony export */   Audio: () => (/* binding */ Audio),
/* harmony export */   CanvasImage: () => (/* binding */ CanvasImage),
/* harmony export */   Composition: () => (/* binding */ Composition),
/* harmony export */   Config: () => (/* binding */ Config),
/* harmony export */   Easing: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.ky),
/* harmony export */   Experimental: () => (/* binding */ Experimental),
/* harmony export */   Folder: () => (/* binding */ Folder),
/* harmony export */   FolderContext: () => (/* binding */ FolderContext),
/* harmony export */   Freeze: () => (/* binding */ Freeze),
/* harmony export */   HTML_IN_CANVAS_UNSUPPORTED_MESSAGE: () => (/* binding */ HTML_IN_CANVAS_UNSUPPORTED_MESSAGE),
/* harmony export */   Html5Audio: () => (/* binding */ Html5Audio),
/* harmony export */   Html5Video: () => (/* binding */ Html5Video),
/* harmony export */   HtmlInCanvas: () => (/* binding */ HtmlInCanvas),
/* harmony export */   IFrame: () => (/* binding */ IFrame),
/* harmony export */   Img: () => (/* binding */ Img),
/* harmony export */   Interactive: () => (/* binding */ Interactive),
/* harmony export */   Internals: () => (/* binding */ Internals),
/* harmony export */   Loop: () => (/* binding */ Loop),
/* harmony export */   Marker: () => (/* binding */ Marker),
/* harmony export */   MediaPlaybackError: () => (/* binding */ MediaPlaybackError),
/* harmony export */   OffthreadVideo: () => (/* binding */ OffthreadVideo),
/* harmony export */   Sequence: () => (/* binding */ Sequence),
/* harmony export */   Series: () => (/* binding */ Series),
/* harmony export */   Solid: () => (/* binding */ Solid),
/* harmony export */   Still: () => (/* binding */ Still),
/* harmony export */   Track: () => (/* binding */ Track),
/* harmony export */   VERSION: () => (/* binding */ VERSION),
/* harmony export */   Video: () => (/* binding */ Video),
/* harmony export */   absoluteFillSchema: () => (/* binding */ absoluteFillSchema),
/* harmony export */   assertValidInterpolateEasingOption: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.mS),
/* harmony export */   assertValidInterpolatePosterizeOption: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.Ws),
/* harmony export */   cancelRender: () => (/* binding */ cancelRender),
/* harmony export */   continueRender: () => (/* binding */ continueRender),
/* harmony export */   createEffect: () => (/* binding */ createEffect),
/* harmony export */   createEffectImplementation: () => (/* binding */ createEffectImplementation),
/* harmony export */   delayRender: () => (/* binding */ delayRender),
/* harmony export */   getHtmlInCanvasUnsupportedMessage: () => (/* binding */ getHtmlInCanvasUnsupportedMessage),
/* harmony export */   getInputProps: () => (/* binding */ getInputProps),
/* harmony export */   getRemotionEnvironment: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.$t),
/* harmony export */   getStaticFiles: () => (/* binding */ getStaticFiles),
/* harmony export */   interpolate: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.cq),
/* harmony export */   interpolateColors: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__._x),
/* harmony export */   isHtmlInCanvasSupported: () => (/* binding */ isHtmlInCanvasSupported),
/* harmony export */   measureSpring: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.c7),
/* harmony export */   prefetch: () => (/* binding */ prefetch),
/* harmony export */   random: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.Wy),
/* harmony export */   registerRoot: () => (/* binding */ registerRoot),
/* harmony export */   spring: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.QE),
/* harmony export */   staticFile: () => (/* binding */ staticFile),
/* harmony export */   useBufferState: () => (/* binding */ useBufferState),
/* harmony export */   useCurrentFrame: () => (/* binding */ useCurrentFrame),
/* harmony export */   useCurrentScale: () => (/* binding */ useCurrentScale),
/* harmony export */   useDelayRender: () => (/* binding */ useDelayRender),
/* harmony export */   useIsInsideNonPremountFreeze: () => (/* binding */ useIsInsideNonPremountFreeze),
/* harmony export */   usePixelDensity: () => (/* binding */ usePixelDensity),
/* harmony export */   useRemotionEnvironment: () => (/* binding */ useRemotionEnvironment),
/* harmony export */   useVideoConfig: () => (/* binding */ useVideoConfig),
/* harmony export */   watchStaticFile: () => (/* binding */ watchStaticFile)
/* harmony export */ });
/* harmony import */ var _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1220);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6540);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(961);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4848);

var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// src/timeline-position-state.ts
var exports_timeline_position_state = {};
__export(exports_timeline_position_state, {
  clampFrameToCompositionRange: () => clampFrameToCompositionRange,
  getFrameForComposition: () => getFrameForComposition,
  getInitialFrameState: () => getInitialFrameState,
  persistCurrentFrame: () => persistCurrentFrame,
  useAbsoluteTimelinePosition: () => useAbsoluteTimelinePosition,
  useBuffering: () => useBuffering,
  useIsInsideFreeze: () => useIsInsideFreeze,
  usePlaybackRate: () => usePlaybackRate,
  usePlaying: () => usePlaying,
  useTimelineContext: () => useTimelineContext,
  useTimelinePosition: () => useTimelinePosition,
  useTimelinePositionWithOptionalSubscription: () => useTimelinePositionWithOptionalSubscription,
  useTimelineSeekFrame: () => useTimelineSeekFrame,
  useTimelineSetFrameWithoutSeek: () => useTimelineSetFrameWithoutSeek
});

// src/default-css.ts
var exports_default_css = {};
__export(exports_default_css, {
  OBJECTFIT_CONTAIN_CLASS_NAME: () => OBJECTFIT_CONTAIN_CLASS_NAME,
  injectCSS: () => injectCSS,
  makeDefaultPreviewCSS: () => makeDefaultPreviewCSS
});

// src/_check-rsc.ts

if (typeof react__WEBPACK_IMPORTED_MODULE_1__.createContext !== "function") {
  const err = [
    'Remotion requires React.createContext, but it is "undefined".',
    'If you are in a React Server Component, turn it into a client component by adding "use client" at the top of the file.',
    "",
    "Before:",
    '  import {useCurrentFrame} from "remotion";',
    "",
    "After:",
    '  "use client";',
    '  import {useCurrentFrame} from "remotion";'
  ];
  throw new Error(err.join(`
`));
}

// src/Clipper.tsx
var Clipper = () => {
  throw new Error("<Clipper> has been removed as of Remotion v4.0.228. The native clipping APIs were experimental and subject to removal at any time. We removed them because they were sparingly used and made rendering often slower rather than faster.");
};

// src/Composition.tsx



// src/CanUseRemotionHooks.tsx


var CanUseRemotionHooks = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var CanUseRemotionHooksProvider = ({ children }) => {
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CanUseRemotionHooks.Provider, {
    value: true,
    children
  });
};

// src/committed-metadata.ts

var COMMITTED_METADATA_PROP = "_remotionCommitMetadata";
var COMMIT_ORDER_EVENT = "remotion:commit-order";
var COMMIT_REGISTRATION_ERROR_EVENT = "remotion:commit-registration-error";
var COMMIT_OBSERVER_INSTALLATION_MARKER = Symbol.for("remotion.commit-order-observer-installed");
var COMMIT_OBSERVER_FAILURE_MARKER = Symbol.for("remotion.commit-registration-observer-failed");
var isCommitRegistrationObserverInstalled = () => {
  if (typeof window === "undefined") {
    return false;
  }
  const hook = Reflect.get(window, "__REACT_DEVTOOLS_GLOBAL_HOOK__");
  return typeof hook === "object" && hook !== null && Reflect.get(hook, "isDisabled") !== true && Reflect.get(hook, COMMIT_OBSERVER_INSTALLATION_MARKER) === true && Reflect.get(hook, COMMIT_OBSERVER_FAILURE_MARKER) !== true;
};
var getCompositionAndFolderOrderKey = (item) => `${item.type}:${item.id}`;
var getFolderOrderId = ({
  name,
  parent
}) => [parent, name].filter(Boolean).join("/");
var withCommittedMetadata = (provider) => provider;
var CommittedMetadataProvider = withCommittedMetadata((0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null).Provider);
var CommittedMetadataInternals = {
  metadataProp: COMMITTED_METADATA_PROP,
  eventName: COMMIT_ORDER_EVENT,
  installationMarker: COMMIT_OBSERVER_INSTALLATION_MARKER,
  failureMarker: COMMIT_OBSERVER_FAILURE_MARKER,
  registrationErrorEventName: COMMIT_REGISTRATION_ERROR_EVENT
};

// src/component-identity.ts


// src/series/is-inside-series.tsx


var IsInsideSeriesContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var IsInsideSeriesContainer = ({ children }) => {
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(IsInsideSeriesContext.Provider, {
    value: true,
    children
  });
};
var IsNotInsideSeriesProvider = ({ children }) => {
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(IsInsideSeriesContext.Provider, {
    value: false,
    children
  });
};
var useRequireToBeInsideSeries = () => {
  const isInsideSeries = react__WEBPACK_IMPORTED_MODULE_1__.useContext(IsInsideSeriesContext);
  if (!isInsideSeries) {
    throw new Error("This component must be inside a <Series /> component.");
  }
};

// src/component-identity.ts
var componentIdentityResolver = null;
var setComponentIdentityResolver = (resolver) => {
  componentIdentityResolver = resolver;
};
var resolveComponentIdentity = (component) => {
  return componentIdentityResolver?.(component) ?? component;
};
var getSingleChildElement = (children) => {
  const mountedChildren = react__WEBPACK_IMPORTED_MODULE_1__.Children.toArray(children);
  if (mountedChildren.length !== 1) {
    return null;
  }
  const child = mountedChildren[0];
  if (!react__WEBPACK_IMPORTED_MODULE_1__.isValidElement(child)) {
    return null;
  }
  if (child.type === IsNotInsideSeriesProvider) {
    return getSingleChildElement(child.props.children);
  }
  if (typeof child.type !== "function" && typeof child.type !== "object") {
    return null;
  }
  return child;
};
var getSingleChildComponent = (children) => {
  const child = getSingleChildElement(children);
  return child === null ? null : resolveComponentIdentity(child.type);
};
var getSingleChildProps = (children) => {
  return getSingleChildElement(children)?.props ?? null;
};

// src/composition-registry-fallback.ts

var CompositionRegistryFallbackContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var useIsomorphicLayoutEffect = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var createEntryCleanup = (registry, identity) => {
  if (registry === null) {
    return;
  }
  return () => {
    registry.entries.delete(identity);
    registry.notifyCommit();
  };
};
var useCommittedCompositionEntry = (entry) => {
  const registry = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionRegistryFallbackContext);
  const key = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({});
  useIsomorphicLayoutEffect(() => {
    if (registry === null) {
      return;
    }
    if (entry === null) {
      registry.entries.delete(key.current);
    } else {
      registry.entries.set(key.current, entry);
    }
    registry.notifyCommit();
  }, [entry, registry]);
  useIsomorphicLayoutEffect(createEntryCleanup.bind(null, registry, key.current), [registry]);
};

// src/composition-render-error-context.ts

var CompositionRenderErrorContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  setError: () => {},
  clearError: () => {}
});

// src/CompositionErrorBoundary.tsx

var getHot = () => {
  try {
    if (false) // removed by dead control flow
{}
    return __webpack_module__.hot ?? null;
  } catch {
    return null;
  }
};

class CompositionErrorBoundary extends react__WEBPACK_IMPORTED_MODULE_1__.Component {
  state = { hasError: false };
  hmrStatusHandler = null;
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    this.props.onError(error);
    this.subscribeToHmrReset();
  }
  componentDidMount() {
    if (!this.state.hasError) {
      this.props.onClear();
    }
  }
  componentDidUpdate(_prevProps, prevState) {
    if (prevState.hasError && !this.state.hasError) {
      this.props.onClear();
    }
  }
  componentWillUnmount() {
    this.unsubscribeFromHmrReset();
  }
  subscribeToHmrReset() {
    if (this.hmrStatusHandler) {
      return;
    }
    const hot = getHot();
    if (!hot) {
      return;
    }
    const handler = (status) => {
      if (status !== "idle") {
        return;
      }
      this.unsubscribeFromHmrReset();
      this.setState({ hasError: false });
    };
    this.hmrStatusHandler = handler;
    hot.addStatusHandler(handler);
  }
  unsubscribeFromHmrReset() {
    const handler = this.hmrStatusHandler;
    if (!handler) {
      return;
    }
    this.hmrStatusHandler = null;
    const hot = getHot();
    if (!hot) {
      return;
    }
    hot.removeStatusHandler(handler);
  }
  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

// src/CompositionManagerContext.tsx

var getAssetPreviewCompositionId = (asset) => `asset:${asset}`;
var defaultCompositionManagerContext = {
  compositions: [],
  folders: [],
  currentCompositionMetadata: null,
  currentAssetMetadata: null,
  canvasContent: null
};
var CompositionManager = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(defaultCompositionManagerContext);
var CompositionManagerRefContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({ current: defaultCompositionManagerContext });
var CompositionSetters = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  setCanvasContent: () => {
    return;
  },
  setCurrentAssetMetadata: () => {
    return;
  },
  onlyRenderComposition: null
});

// src/Folder.tsx


// src/validation/validate-folder-name.ts
var getRegex = () => /^([a-zA-Z0-9-\u4E00-\u9FFF])+$/g;
var isFolderNameValid = (name) => name.match(getRegex());
var validateFolderName = (name) => {
  if (name === undefined || name === null) {
    throw new TypeError("You must pass a name to a <Folder />.");
  }
  if (typeof name !== "string") {
    throw new TypeError(`The "name" you pass into <Folder /> must be a string. Got: ${typeof name}`);
  }
  if (!isFolderNameValid(name)) {
    throw new Error(`Folder name can only contain a-z, A-Z, 0-9 and -. You passed ${name}`);
  }
};
var invalidFolderNameErrorMessage = `Folder name must match ${String(getRegex())}`;

// src/Folder.tsx

var FolderContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  folderName: null,
  parentName: null
});
var FolderContextProvider = withCommittedMetadata(FolderContext.Provider);
var Folder = (props) => {
  const { name, children } = props;
  const parent = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(FolderContext);
  const stack = props._remotionInternalStack ?? null;
  validateFolderName(name);
  const parentNameArr = [parent.parentName, parent.folderName].filter(_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .truthy */ .vN);
  const parentName = parentNameArr.length === 0 ? null : parentNameArr.join("/");
  const value = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      folderName: name,
      parentName
    };
  }, [name, parentName]);
  const registration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ name, parent: parentName, order: null, stack }), [name, parentName, stack]);
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    type: "folder",
    id: getFolderOrderId({ name, parent: parentName }),
    value: registration
  }), [name, parentName, registration]);
  useCommittedCompositionEntry(metadata);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(FolderContextProvider, {
    value,
    _remotionCommitMetadata: metadata,
    children
  });
};

// src/is-player.tsx


var IsPlayerContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var IsPlayerContextProvider = ({
  children
}) => {
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(IsPlayerContext.Provider, {
    value: true,
    children
  });
};
var useIsPlayer = () => {
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(IsPlayerContext);
};

// src/AbsoluteFillElement.tsx


var hasTailwindClassName = ({
  className,
  classPrefix,
  type
}) => {
  if (!className) {
    return false;
  }
  if (type === "exact") {
    const split = className.split(" ");
    return classPrefix.some((token) => {
      return split.some((part) => {
        return part.trim() === token || part.trim().endsWith(`:${token}`) || part.trim().endsWith(`!${token}`);
      });
    });
  }
  return classPrefix.some((prefix) => {
    return className.startsWith(prefix) || className.includes(` ${prefix}`) || className.includes(`!${prefix}`) || className.includes(`:${prefix}`);
  });
};
var AbsoluteFillElementRefForwarding = (props, ref) => {
  const { style, ...other } = props;
  const defaultStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      position: "absolute",
      top: hasTailwindClassName({
        className: other.className,
        classPrefix: ["top-", "inset-"],
        type: "prefix"
      }) ? undefined : 0,
      left: hasTailwindClassName({
        className: other.className,
        classPrefix: ["left-", "inset-"],
        type: "prefix"
      }) ? undefined : 0,
      right: hasTailwindClassName({
        className: other.className,
        classPrefix: ["right-", "inset-"],
        type: "prefix"
      }) ? undefined : 0,
      bottom: hasTailwindClassName({
        className: other.className,
        classPrefix: ["bottom-", "inset-"],
        type: "prefix"
      }) ? undefined : 0,
      width: hasTailwindClassName({
        className: other.className,
        classPrefix: ["w-"],
        type: "prefix"
      }) ? undefined : "100%",
      height: hasTailwindClassName({
        className: other.className,
        classPrefix: ["h-"],
        type: "prefix"
      }) ? undefined : "100%",
      display: hasTailwindClassName({
        className: other.className,
        classPrefix: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden"
        ],
        type: "exact"
      }) ? undefined : "flex",
      flexDirection: hasTailwindClassName({
        className: other.className,
        classPrefix: [
          "flex-row",
          "flex-col",
          "flex-row-reverse",
          "flex-col-reverse"
        ],
        type: "exact"
      }) ? undefined : "column"
    };
  }, [other.className]);
  const actualStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      ...defaultStyle,
      ...style
    };
  }, [defaultStyle, style]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
    ref,
    style: actualStyle,
    ...other
  });
};
var AbsoluteFillElement = react__WEBPACK_IMPORTED_MODULE_1__.memo((0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(AbsoluteFillElementRefForwarding));

// src/use-current-scale.ts


// src/portal-node.ts
var _portalNode = null;
var portalNodeCurrentScale = 1;
var portalNodeCurrentScaleListeners = [];
var getPortalNodeCurrentScale = () => portalNodeCurrentScale;
var subscribeToPortalNodeCurrentScale = (listener) => {
  portalNodeCurrentScaleListeners.push(listener);
  return () => {
    portalNodeCurrentScaleListeners = portalNodeCurrentScaleListeners.filter((currentListener) => currentListener !== listener);
  };
};
var setPortalNodeCurrentScale = (scale) => {
  if (portalNodeCurrentScale === scale) {
    return;
  }
  portalNodeCurrentScale = scale;
  for (const listener of portalNodeCurrentScaleListeners) {
    listener();
  }
};
var portalNode = () => {
  if (!_portalNode) {
    if (typeof document === "undefined") {
      throw new Error("Tried to call an API that only works in the browser from outside the browser");
    }
    _portalNode = document.createElement("div");
    _portalNode.style.position = "absolute";
    _portalNode.style.top = "0px";
    _portalNode.style.left = "0px";
    _portalNode.style.right = "0px";
    _portalNode.style.bottom = "0px";
    _portalNode.style.width = "100%";
    _portalNode.style.height = "100%";
    _portalNode.style.display = "flex";
    _portalNode.style.flexDirection = "column";
    const containerNode = document.createElement("div");
    containerNode.style.position = "fixed";
    containerNode.style.top = -999999 + "px";
    containerNode.appendChild(_portalNode);
    document.body.appendChild(containerNode);
  }
  return _portalNode;
};

// src/use-remotion-environment.ts


// src/remotion-environment-context.ts

var RemotionEnvironmentContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);

// src/use-remotion-environment.ts
var useRemotionEnvironment = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(RemotionEnvironmentContext);
  const [env] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)());
  return context ?? env;
};

// src/use-unsafe-video-config.ts


// src/SequenceContext.tsx

var SequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);

// src/use-video.tsx


// src/ResolveCompositionConfig.tsx


// src/input-props-override.ts
var getKey = () => {
  return `remotion_inputPropsOverride` + window.location.origin;
};
var getInputPropsOverride = () => {
  if (typeof localStorage === "undefined")
    return null;
  const override = localStorage.getItem(getKey());
  if (!override)
    return null;
  return JSON.parse(override);
};
var setInputPropsOverride = (override) => {
  if (typeof localStorage === "undefined")
    return;
  if (override === null) {
    localStorage.removeItem(getKey());
    return;
  }
  localStorage.setItem(getKey(), JSON.stringify(override));
};

// src/config/input-props.ts
var didWarnSSRImport = false;
var warnOnceSSRImport = () => {
  if (didWarnSSRImport) {
    return;
  }
  didWarnSSRImport = true;
  console.warn("Called `getInputProps()` on the server. This function is not available server-side and has returned an empty object.");
  console.warn("To hide this warning, don't call this function on the server:");
  console.warn("  typeof window === 'undefined' ? {} : getInputProps()");
};
var getInputProps = () => {
  if (typeof window === "undefined") {
    warnOnceSSRImport();
    return {};
  }
  if ((0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isPlayer) {
    throw new Error("You cannot call `getInputProps()` from a <Player>. Instead, the props are available as React props from component that you passed as `component` prop.");
  }
  const override = getInputPropsOverride();
  if (override) {
    return override;
  }
  if (typeof window === "undefined" || typeof window.remotion_inputProps === "undefined") {
    throw new Error("Cannot call `getInputProps()` - window.remotion_inputProps is not set. This API is only available if you are in the Studio, or while you are rendering server-side.");
  }
  const param = window.remotion_inputProps;
  if (!param) {
    return {};
  }
  const parsed = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .deserializeJSONWithSpecialTypes */ .c_)(param);
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDefaultAndInputProps */ .D0)(parsed, "inputProps", null);
  return parsed;
};

// src/EditorProps.tsx


var EditorPropsContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  props: {},
  updateProps: () => {
    throw new Error("Not implemented");
  }
});
var timeValueRef = react__WEBPACK_IMPORTED_MODULE_1__.createRef();
var EditorPropsProvider = ({ children }) => {
  const [props, setProps] = react__WEBPACK_IMPORTED_MODULE_1__.useState({});
  const updateProps = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(({
    defaultProps,
    id,
    newProps
  }) => {
    setProps((prev) => {
      return {
        ...prev,
        [id]: typeof newProps === "function" ? newProps(prev[id] ?? defaultProps) : newProps
      };
    });
  }, []);
  const ctx = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return { props, updateProps };
  }, [props, updateProps]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EditorPropsContext.Provider, {
    value: ctx,
    children
  });
};

// src/ResolveCompositionConfig.tsx
var ResolveCompositionContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var resolveCompositionsRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.createRef)();
var needsResolution = (composition) => {
  return Boolean(composition.calculateMetadata);
};
var useResolvedVideoConfig = (preferredCompositionId) => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(ResolveCompositionContext);
  const { props: allEditorProps } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(EditorPropsContext);
  const {
    compositions,
    canvasContent,
    currentCompositionMetadata,
    currentAssetMetadata
  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionManager);
  const currentComposition = canvasContent?.type === "composition" ? canvasContent.compositionId : null;
  const compositionId = preferredCompositionId ?? currentComposition;
  const composition = compositions.find((c) => c.id === compositionId);
  const selectedEditorProps = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return composition ? allEditorProps[composition.id] ?? {} : {};
  }, [allEditorProps, composition]);
  const env = useRemotionEnvironment();
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (preferredCompositionId === null && canvasContent?.type === "asset" && currentAssetMetadata?.asset === canvasContent.asset) {
      return {
        type: "success",
        metadataSource: null,
        result: {
          ...currentAssetMetadata,
          id: getAssetPreviewCompositionId(canvasContent.asset),
          defaultProps: {}
        }
      };
    }
    if (!composition) {
      return null;
    }
    if (currentCompositionMetadata) {
      return {
        type: "success",
        metadataSource: null,
        result: {
          ...currentCompositionMetadata,
          id: composition.id,
          defaultProps: composition.defaultProps ?? {}
        }
      };
    }
    if (!needsResolution(composition)) {
      (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(composition.durationInFrames, {
        allowFloats: false,
        component: `in <Composition id="${composition.id}">`
      });
      (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateFps */ .wq)(composition.fps, `in <Composition id="${composition.id}">`, false);
      (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDimension */ .fJ)(composition.width, "width", `in <Composition id="${composition.id}">`);
      (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDimension */ .fJ)(composition.height, "height", `in <Composition id="${composition.id}">`);
      return {
        type: "success",
        metadataSource: null,
        result: {
          width: composition.width,
          height: composition.height,
          fps: composition.fps,
          id: composition.id,
          durationInFrames: composition.durationInFrames,
          defaultProps: composition.defaultProps ?? {},
          props: {
            ...composition.defaultProps ?? {},
            ...selectedEditorProps ?? {},
            ...typeof window === "undefined" || env.isPlayer || !window.remotion_inputProps ? {} : getInputProps() ?? {}
          },
          defaultCodec: null,
          defaultOutName: null,
          defaultVideoImageFormat: null,
          defaultPixelFormat: null,
          defaultProResProfile: null,
          defaultSampleRate: null
        }
      };
    }
    if (!context) {
      return null;
    }
    if (!context[composition.id]) {
      return null;
    }
    return context[composition.id];
  }, [
    composition,
    canvasContent,
    context,
    currentAssetMetadata,
    currentCompositionMetadata,
    preferredCompositionId,
    selectedEditorProps,
    env.isPlayer
  ]);
};

// src/use-video.tsx

var AssetPreviewComposition = () => null;
var VideoContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var VideoProvider = ({ children }) => {
  const {
    canvasContent,
    compositions,
    currentCompositionMetadata,
    currentAssetMetadata
  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionManager);
  const selected = compositions.find((c) => {
    return canvasContent?.type === "composition" && c.id === canvasContent.compositionId;
  });
  const resolved = useResolvedVideoConfig(selected?.id ?? null);
  const video = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (canvasContent?.type === "asset" && currentAssetMetadata?.asset === canvasContent.asset) {
      return {
        ...currentAssetMetadata,
        id: getAssetPreviewCompositionId(canvasContent.asset),
        defaultProps: {},
        component: AssetPreviewComposition
      };
    }
    if (!resolved) {
      return null;
    }
    if (resolved.type === "error") {
      return null;
    }
    if (resolved.type === "loading") {
      return null;
    }
    if (!selected) {
      return null;
    }
    return {
      ...resolved.result,
      defaultProps: selected.defaultProps ?? {},
      id: selected.id,
      ...currentCompositionMetadata ?? {},
      component: selected.component
    };
  }, [
    canvasContent,
    currentAssetMetadata,
    currentCompositionMetadata,
    resolved,
    selected
  ]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VideoContext.Provider, {
    value: video,
    children
  });
};
var useVideo = () => {
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(VideoContext);
};

// src/use-unsafe-video-config.ts
var useUnsafeVideoConfig = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const ctxWidth = context?.width ?? null;
  const ctxHeight = context?.height ?? null;
  const ctxDuration = context?.durationInFrames ?? null;
  const video = useVideo();
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (!video) {
      return null;
    }
    const {
      id,
      durationInFrames,
      fps,
      height,
      width,
      defaultProps,
      props,
      defaultCodec,
      defaultOutName,
      defaultVideoImageFormat,
      defaultPixelFormat,
      defaultProResProfile,
      defaultSampleRate
    } = video;
    return {
      id,
      width: ctxWidth ?? width,
      height: ctxHeight ?? height,
      fps,
      durationInFrames: ctxDuration ?? durationInFrames,
      defaultProps,
      props,
      defaultCodec,
      defaultOutName,
      defaultVideoImageFormat,
      defaultPixelFormat,
      defaultProResProfile,
      defaultSampleRate
    };
  }, [ctxDuration, ctxHeight, ctxWidth, video]);
};

// src/use-current-scale.ts
var CurrentScaleContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var PreviewSizeContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  setSize: () => {
    return;
  },
  size: { size: "auto", translation: { x: 0, y: 0 } }
});
var calculateScale = ({
  canvasSize,
  compositionHeight,
  compositionWidth,
  previewSize
}) => {
  const heightRatio = canvasSize.height / compositionHeight;
  const widthRatio = canvasSize.width / compositionWidth;
  const ratio = Math.min(heightRatio, widthRatio);
  if (previewSize === "auto") {
    if (ratio === 0) {
      return 1;
    }
    return ratio;
  }
  return Number(previewSize);
};
var useCurrentScale = (options) => {
  const hasContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(CurrentScaleContext);
  const zoomContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(PreviewSizeContext);
  const config = useUnsafeVideoConfig();
  const env = useRemotionEnvironment();
  const [portalScale, setPortalScale] = react__WEBPACK_IMPORTED_MODULE_1__.useState(getPortalNodeCurrentScale);
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    const update = () => setPortalScale(getPortalNodeCurrentScale());
    update();
    return subscribeToPortalNodeCurrentScale(update);
  }, []);
  if (hasContext === null || config === null || zoomContext === null) {
    if (options?.dontThrowIfOutsideOfRemotion) {
      return 1;
    }
    if (env.isRendering) {
      return 1;
    }
    throw new Error([
      "useCurrentScale() was called outside of a Remotion context.",
      "This hook can only be called in a component that is being rendered by Remotion.",
      "If you want to this hook to return 1 outside of Remotion, pass {dontThrowIfOutsideOfRemotion: true} as an option.",
      "If you think you called this hook in a Remotion component, make sure all versions of Remotion are aligned."
    ].join(`
`));
  }
  if (hasContext.type === "scale") {
    return hasContext.scale;
  }
  return portalScale;
};

// src/loading-indicator.tsx

var rotate = {
  transform: `rotate(90deg)`
};
var ICON_SIZE = 40;
var LABEL_SIZE = 14;
var label = {
  color: "rgba(255, 255, 255, 0.8)",
  fontFamily: "sans-serif"
};
var container = {
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#1f2428"
};
var content = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  animation: "anim 2s",
  animationFillMode: "forwards"
};
var Loading = () => {
  const scale = useCurrentScale({ dontThrowIfOutsideOfRemotion: true });
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(AbsoluteFillElement, {
    style: container,
    id: "remotion-comp-loading",
    children: [
      /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("style", {
        type: "text/css",
        children: `
				@keyframes anim {
					from {
						opacity: 0
					}
					to {
						opacity: 1
					}
				}
			`
      }),
      /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        id: "remotion-comp-loading-content",
        style: content,
        children: [
          /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("svg", {
            width: ICON_SIZE / scale,
            height: ICON_SIZE / scale,
            viewBox: "-100 -100 400 400",
            style: rotate,
            children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("path", {
              fill: "#555",
              stroke: "#555",
              strokeWidth: "100",
              strokeLinejoin: "round",
              d: "M 2 172 a 196 100 0 0 0 195 5 A 196 240 0 0 0 100 2.259 A 196 240 0 0 0 2 172 z"
            })
          }),
          /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("p", {
            style: { ...label, fontSize: LABEL_SIZE / scale },
            children: [
              "Resolving ",
              "<Suspense>",
              "..."
            ]
          })
        ]
      })
    ]
  });
};

// src/use-delay-render.tsx


// src/cancel-render.ts
var getErrorStackWithMessage = (error) => {
  const stack = error.stack ?? "";
  return stack.startsWith("Error:") ? stack : `${error.message}
${stack}`;
};
var isErrorLike = (err) => {
  if (err instanceof Error) {
    return true;
  }
  if (err === null) {
    return false;
  }
  if (typeof err !== "object") {
    return false;
  }
  if (!("stack" in err)) {
    return false;
  }
  if (typeof err.stack !== "string") {
    return false;
  }
  if (!("message" in err)) {
    return false;
  }
  if (typeof err.message !== "string") {
    return false;
  }
  return true;
};
var normalizeError = (err) => {
  let error;
  if (isErrorLike(err)) {
    error = err;
    if (!error.stack) {
      error.stack = new Error(error.message).stack;
    }
  } else if (typeof err === "string") {
    error = Error(err);
  } else {
    error = Error("Rendering was cancelled");
  }
  return error;
};
var throwCancellation = (scope, error) => {
  if (scope) {
    scope.remotion_cancelledErrorObject = error;
    scope.remotion_cancelledError = getErrorStackWithMessage(error);
  }
  throw error;
};
function cancelRenderInternal(scope, err, cancellationOwner) {
  const error = normalizeError(err);
  if (cancellationOwner) {
    cancellationOwner(error);
    throw error;
  }
  return throwCancellation(scope, error);
}
function reportRenderErrorInternal(scope, err, cancellationOwner) {
  const error = normalizeError(err);
  if (cancellationOwner) {
    cancellationOwner(error);
    return;
  }
  throwCancellation(scope, error);
}
function cancelRender(err) {
  return throwCancellation(typeof window !== "undefined" ? window : undefined, normalizeError(err));
}

// src/log.ts
var logLevels = ["trace", "verbose", "info", "warn", "error"];
var getNumberForLogLevel = (level) => {
  return logLevels.indexOf(level);
};
var isEqualOrBelowLogLevel = (currentLevel, level) => {
  return getNumberForLogLevel(currentLevel) <= getNumberForLogLevel(level);
};
var transformArgs = ({
  args,
  logLevel,
  tag
}) => {
  const arr = [...args];
  if ((0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isRendering && !(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isClientSideRendering) {
    arr.unshift(Symbol.for(`__remotion_level_${logLevel}`));
  }
  if (tag && (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isRendering && !(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isClientSideRendering) {
    arr.unshift(Symbol.for(`__remotion_tag_${tag}`));
  }
  return arr;
};
var verbose = (options, ...args) => {
  if (isEqualOrBelowLogLevel(options.logLevel, "verbose")) {
    return console.debug(...transformArgs({ args, logLevel: "verbose", tag: options.tag }));
  }
};
var trace = (options, ...args) => {
  if (isEqualOrBelowLogLevel(options.logLevel, "trace")) {
    return console.debug(...transformArgs({ args, logLevel: "trace", tag: options.tag }));
  }
};
var info = (options, ...args) => {
  if (isEqualOrBelowLogLevel(options.logLevel, "info")) {
    return console.log(...transformArgs({ args, logLevel: "info", tag: options.tag }));
  }
};
var warn = (options, ...args) => {
  if (isEqualOrBelowLogLevel(options.logLevel, "warn")) {
    return console.warn(...transformArgs({ args, logLevel: "warn", tag: options.tag }));
  }
};
var error = (options, ...args) => {
  return console.error(...transformArgs({ args, logLevel: "error", tag: options.tag }));
};
var Log = {
  trace,
  verbose,
  info,
  warn,
  error
};

// src/delay-render.ts
if (typeof window !== "undefined") {
  window.remotion_renderReady = false;
  if (!window.remotion_delayRenderTimeouts) {
    window.remotion_delayRenderTimeouts = {};
  }
  window.remotion_delayRenderHandles = [];
}
var timeoutSuspensions = new WeakMap;
var getDelayRenderSuspendedTime = (scope) => {
  const state = timeoutSuspensions.get(scope);
  return state ? state.elapsed + (state.active > 0 ? Date.now() - state.startedAt : 0) : 0;
};
var suspendDelayRenderTimeout = (scope, handle) => {
  return timeoutSuspensions.get(scope)?.handles.get(handle)?.suspend() ?? (() => {});
};
var defaultTimeout = 30000;
var delayRenderInternal = ({
  scope,
  environment,
  label,
  options
}) => {
  if (typeof label !== "string" && label !== null) {
    throw new Error("The label parameter of delayRender() must be a string or undefined, got: " + JSON.stringify(label));
  }
  const handle = Math.random();
  scope.remotion_delayRenderHandles.push(handle);
  const called = Error().stack?.replace(/^Error/g, "") ?? "";
  if (environment.isRendering) {
    const timeoutToUse = Math.max(0, (options?.timeoutInMilliseconds ?? scope.remotion_puppeteerTimeout ?? defaultTimeout) - 2000);
    const retriesLeft = (options?.retries ?? 0) - (scope.remotion_attempt - 1);
    let remaining = timeoutToUse;
    let startedAt = Date.now();
    let suspensionDepth = 0;
    let registered = true;
    const state = timeoutSuspensions.get(scope) ?? {
      active: 0,
      startedAt: 0,
      elapsed: 0,
      handles: new Map
    };
    timeoutSuspensions.set(scope, state);
    const endSuspension = () => {
      state.active--;
      if (state.active === 0) {
        state.elapsed += Date.now() - state.startedAt;
      }
    };
    const cancel = () => {
      if (!registered) {
        return;
      }
      registered = false;
      if (suspensionDepth > 0) {
        endSuspension();
      }
      state.handles.delete(handle);
    };
    const onTimeout = () => {
      cancel();
      const message = [
        `A delayRender()`,
        label ? `"${label}"` : null,
        `was called but not cleared after ${timeoutToUse}ms. See https://remotion.dev/docs/timeout for help.`,
        retriesLeft > 0 ? _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DELAY_RENDER_RETRIES_LEFT */ ._6 + retriesLeft : null,
        retriesLeft > 0 ? _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DELAY_RENDER_RETRY_TOKEN */ .SL : null,
        _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DELAY_RENDER_CALLSTACK_TOKEN */ .k7,
        called
      ].filter(_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .truthy */ .vN).join(" ");
      if (environment.isClientSideRendering) {
        const error = Error(message);
        scope.remotion_cancelledErrorObject = error;
        scope.remotion_cancelledError = getErrorStackWithMessage(error);
      } else {
        cancelRenderInternal(scope, Error(message), null);
      }
    };
    scope.remotion_delayRenderTimeouts[handle] = {
      label: label ?? null,
      startTime: Date.now(),
      timeout: setTimeout(onTimeout, remaining)
    };
    state.handles.set(handle, {
      cancel,
      suspend: () => {
        if (suspensionDepth++ === 0) {
          clearTimeout(scope.remotion_delayRenderTimeouts[handle].timeout);
          remaining = Math.max(0, remaining - (Date.now() - startedAt));
          if (state.active++ === 0) {
            state.startedAt = Date.now();
          }
        }
        let resumed = false;
        return () => {
          if (resumed || !registered) {
            return;
          }
          resumed = true;
          if (--suspensionDepth === 0) {
            endSuspension();
            startedAt = Date.now();
            scope.remotion_delayRenderTimeouts[handle].timeout = setTimeout(onTimeout, remaining);
          }
        };
      }
    });
  }
  scope.remotion_renderReady = false;
  return handle;
};
var delayRender = (label, options) => {
  if (typeof window === "undefined") {
    return Math.random();
  }
  return delayRenderInternal({
    scope: window,
    environment: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)(),
    label: label ?? null,
    options: options ?? {}
  });
};
var continueRenderInternal = ({
  scope,
  handle,
  environment,
  logLevel
}) => {
  if (typeof handle === "undefined") {
    throw new TypeError("The continueRender() method must be called with a parameter that is the return value of delayRender(). No value was passed.");
  }
  if (typeof handle !== "number") {
    throw new TypeError("The parameter passed into continueRender() must be the return value of delayRender() which is a number. Got: " + JSON.stringify(handle));
  }
  const handleExists = scope.remotion_delayRenderHandles.includes(handle);
  const timeoutEntry = scope.remotion_delayRenderTimeouts[handle];
  if (handleExists && environment.isRendering && timeoutEntry) {
    const { label, startTime, timeout } = timeoutEntry;
    timeoutSuspensions.get(scope)?.handles.get(handle)?.cancel();
    clearTimeout(timeout);
    const message = [
      label ? `"${label}"` : "A handle",
      _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DELAY_RENDER_CLEAR_TOKEN */ .lY,
      `${Date.now() - startTime}ms`
    ].filter(_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .truthy */ .vN).join(" ");
    Log.verbose({ logLevel, tag: "delayRender()" }, message);
    delete scope.remotion_delayRenderTimeouts[handle];
  }
  scope.remotion_delayRenderHandles = scope.remotion_delayRenderHandles.filter((h) => h !== handle);
  if (scope.remotion_delayRenderHandles.length === 0 && scope.remotion_cancelledError === undefined) {
    scope.remotion_renderReady = true;
  }
};
var continueRender = (handle) => {
  if (typeof window === "undefined") {
    return;
  }
  continueRenderInternal({
    scope: window,
    handle,
    environment: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)(),
    logLevel: window.remotion_logLevel ?? "info"
  });
};

// src/log-level-context.tsx


var LogLevelContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  logLevel: "info",
  mountTime: 0
});
var useLogLevel = () => {
  const { logLevel } = react__WEBPACK_IMPORTED_MODULE_1__.useContext(LogLevelContext);
  if (logLevel === null) {
    throw new Error("useLogLevel must be used within a LogLevelProvider");
  }
  return logLevel;
};
var useMountTime = () => {
  const { mountTime } = react__WEBPACK_IMPORTED_MODULE_1__.useContext(LogLevelContext);
  if (mountTime === null) {
    throw new Error("useMountTime must be used within a LogLevelProvider");
  }
  return mountTime;
};

// src/use-delay-render.tsx
var CancelRenderContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var DelayRenderContextType = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var useDelayRender = () => {
  const environment = useRemotionEnvironment();
  const cancellationOwner = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CancelRenderContext);
  const scope = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DelayRenderContextType) ?? (typeof window !== "undefined" ? window : undefined);
  const logLevel = useLogLevel();
  const delayRender = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((label, options) => {
    if (!scope) {
      return Math.random();
    }
    return delayRenderInternal({
      scope,
      environment,
      label: label ?? null,
      options: options ?? {}
    });
  }, [environment, scope]);
  const continueRender = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((handle) => {
    if (!scope) {
      return;
    }
    continueRenderInternal({
      scope,
      handle,
      environment,
      logLevel
    });
  }, [environment, logLevel, scope]);
  const scopedCancelRender = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((err) => {
    return cancelRenderInternal(scope ?? (typeof window !== "undefined" ? window : undefined), err, cancellationOwner);
  }, [scope, cancellationOwner]);
  return { delayRender, continueRender, cancelRender: scopedCancelRender };
};
var useReportRenderError = () => {
  const cancellationOwner = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CancelRenderContext);
  const scope = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DelayRenderContextType) ?? (typeof window !== "undefined" ? window : undefined);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((error) => {
    reportRenderErrorInternal(scope, error, cancellationOwner);
  }, [scope, cancellationOwner]);
};

// src/use-lazy-component.ts


// src/registry-store.ts
var areRegistryEntriesEqual = (previous, next) => {
  const keys = Object.keys(previous);
  return keys.length === Object.keys(next).length && keys.every((key) => Object.prototype.hasOwnProperty.call(next, key) && Object.is(Reflect.get(previous, key), Reflect.get(next, key)));
};
var reconcileRegistryEntries = ({
  current,
  entries,
  previousDescriptors,
  previousKeys,
  nextKeys,
  getKey,
  order,
  orderProperty
}) => {
  const previousByKey = new Map(current.map((entry) => [getKey(entry), entry]));
  const next = entries.map((entry) => {
    const key = getKey(entry);
    const previous = previousByKey.get(key);
    const nextOrder = order.get(key) ?? null;
    if (previous && previousDescriptors.get(key) === entry && previous[orderProperty] === nextOrder) {
      return previous;
    }
    const registered = { ...entry, [orderProperty]: nextOrder };
    return previous && areRegistryEntriesEqual(previous, registered) ? previous : registered;
  });
  for (const entry of current) {
    const key = getKey(entry);
    if (!previousKeys.has(key) && !nextKeys.has(key)) {
      const nextOrder = order.get(key) ?? entry[orderProperty];
      next.push(entry[orderProperty] === nextOrder ? entry : { ...entry, [orderProperty]: nextOrder });
    }
  }
  return next.length === current.length && next.every((entry, index) => entry === current[index]) ? current : next;
};
var createRegistryStore = (initialSnapshot) => {
  let snapshot = initialSnapshot;
  const listeners = new Set;
  return {
    getSnapshot: () => snapshot,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    setSnapshot: (update) => {
      const next = update(snapshot);
      if (next === snapshot) {
        return;
      }
      snapshot = next;
      for (const listener of [...listeners]) {
        listener();
      }
    }
  };
};

// src/use-sync-external-store.ts

var objectIs = typeof Object.is === "function" ? Object.is : (first, second) => first === second && (first !== 0 || 1 / first === 1 / second) || Number.isNaN(first) && Number.isNaN(second);
var checkIfSnapshotChanged = (instance) => {
  try {
    return !objectIs(instance.value, instance.getSnapshot());
  } catch {
    return true;
  }
};
var useSyncExternalStoreShimClient = (subscribe, getSnapshot) => {
  const value = getSnapshot();
  if (false) // removed by dead control flow
{}
  const [{ instance }, forceUpdate] = react__WEBPACK_IMPORTED_MODULE_1__.useState({
    instance: { value, getSnapshot }
  });
  react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect(() => {
    instance.value = value;
    instance.getSnapshot = getSnapshot;
    if (checkIfSnapshotChanged(instance)) {
      forceUpdate({ instance });
    }
  }, [getSnapshot, instance, subscribe, value]);
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    if (checkIfSnapshotChanged(instance)) {
      forceUpdate({ instance });
    }
    return subscribe(() => {
      if (checkIfSnapshotChanged(instance)) {
        forceUpdate({ instance });
      }
    });
  }, [instance, subscribe]);
  react__WEBPACK_IMPORTED_MODULE_1__.useDebugValue(value);
  return value;
};
var useSyncExternalStoreShimServer = (_subscribe, getSnapshot) => getSnapshot();
var shim = typeof window === "undefined" || typeof window.document === "undefined" || typeof window.document.createElement === "undefined" ? useSyncExternalStoreShimServer : useSyncExternalStoreShimClient;
var useSyncExternalStore2 = react__WEBPACK_IMPORTED_MODULE_1__.useSyncExternalStore ?? shim;

// src/use-lazy-component.ts
var useIsomorphicLayoutEffect2 = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var createComponentWrapper = (componentStore) => {
  const Wrapper = (props) => {
    const Comp = useSyncExternalStore2(componentStore.subscribe, componentStore.getSnapshot, componentStore.getSnapshot);
    return react__WEBPACK_IMPORTED_MODULE_1__.createElement(Comp, props);
  };
  return Wrapper;
};
var useLazyComponentWithStore = ({
  compProps,
  componentName,
  noSuspense
}) => {
  const componentFromProps = "component" in compProps ? compProps.component : null;
  if (componentFromProps === undefined && typeof document !== "undefined" && !noSuspense) {
    throw new Error(`A value of \`undefined\` was passed to the \`component\` prop. Check the value you are passing to the <${componentName}/> component.`);
  }
  const lazyComponentFromProps = "lazyComponent" in compProps ? compProps.lazyComponent : null;
  const componentStore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => createRegistryStore(componentFromProps ?? null), [lazyComponentFromProps]);
  useIsomorphicLayoutEffect2(() => {
    if (componentFromProps !== null && componentFromProps !== undefined) {
      componentStore.setSnapshot(() => componentFromProps);
    }
  }, [componentFromProps, componentStore]);
  const createWrapper = createComponentWrapper;
  const Wrapper = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(createWrapper.bind(null, componentStore), [
    componentStore
  ]);
  const lazy = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if ("component" in compProps) {
      return Wrapper;
    }
    if ("lazyComponent" in compProps && typeof compProps.lazyComponent !== "undefined") {
      if (typeof compProps.lazyComponent === "undefined") {
        throw new Error(`A value of \`undefined\` was passed to the \`lazyComponent\` prop. Check the value you are passing to the <${componentName}/> component.`);
      }
      return react__WEBPACK_IMPORTED_MODULE_1__.lazy(compProps.lazyComponent);
    }
    throw new Error("You must pass either 'component' or 'lazyComponent'");
  }, [lazyComponentFromProps, componentStore, Wrapper]);
  if ("component" in compProps && (typeof document === "undefined" || noSuspense)) {
    return {
      component: compProps.component,
      componentStore,
      usesCommittedComponent: false,
      renderingOwner: compProps.component ?? null
    };
  }
  return {
    component: lazy,
    componentStore,
    usesCommittedComponent: "component" in compProps,
    renderingOwner: lazyComponentFromProps ?? null
  };
};
var useLazyComponent = (options) => {
  return useLazyComponentWithStore(options).component;
};
var useLazyComponentWithOwner = (options) => {
  const result = useLazyComponentWithStore(options);
  const committedComponent = useSyncExternalStore2(result.componentStore.subscribe, result.componentStore.getSnapshot, result.componentStore.getSnapshot);
  const renderingOwner = result.usesCommittedComponent ? committedComponent : result.renderingOwner;
  return {
    component: result.component,
    renderingOwner,
    isReplacingComponent: result.usesCommittedComponent && "component" in options.compProps && !Object.is(committedComponent, options.compProps.component)
  };
};

// src/validation/validate-composition-id.ts
var getRegex2 = () => /^([a-zA-Z0-9-\u4E00-\u9FFF])+$/g;
var isCompositionIdValid = (id) => id.match(getRegex2());
var validateCompositionId = (id) => {
  if (!isCompositionIdValid(id)) {
    throw new Error(`Composition id can only contain a-z, A-Z, 0-9, CJK characters and -. You passed ${id}`);
  }
};
var invalidCompositionErrorMessage = `Composition ID must match ${String(getRegex2())}`;

// src/Composition.tsx

var Fallback = () => {
  const { continueRender, delayRender } = useDelayRender();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const fallback = delayRender("Waiting for Root component to unsuspend");
    return () => continueRender(fallback);
  }, [continueRender, delayRender]);
  return null;
};
var InnerComposition = ({
  width,
  height,
  fps,
  durationInFrames,
  id,
  defaultProps,
  schema,
  ...compProps
}) => {
  const video = useVideo();
  const lazy = useLazyComponent({
    compProps,
    componentName: "Composition",
    noSuspense: false
  });
  const isPlayer = useIsPlayer();
  const environment = useRemotionEnvironment();
  const canUseComposition = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CanUseRemotionHooks);
  if (typeof window !== "undefined") {
    window.remotion_seenCompositionIds = Array.from(new Set([...window.remotion_seenCompositionIds ?? [], id]));
  }
  if (canUseComposition) {
    if (isPlayer) {
      throw new Error("<Composition> was mounted inside the `component` that was passed to the <Player>. See https://remotion.dev/docs/wrong-composition-mount for help.");
    }
    throw new Error("<Composition> mounted inside another composition. See https://remotion.dev/docs/wrong-composition-mount for help.");
  }
  const { folderName, parentName } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(FolderContext);
  const stack = compProps._remotionInternalStack ?? null;
  const componentFromProps = "component" in compProps ? resolveComponentIdentity(compProps.component) : null;
  const registration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (!id) {
      throw new Error("No id for composition passed.");
    }
    validateCompositionId(id);
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDefaultAndInputProps */ .D0)(defaultProps, "defaultProps", id);
    return {
      durationInFrames: durationInFrames ?? undefined,
      fps: fps ?? undefined,
      height: height ?? undefined,
      width: width ?? undefined,
      id,
      folderName,
      component: lazy,
      defaultProps: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .serializeThenDeserializeInStudio */ .sz)(defaultProps ?? {}),
      order: null,
      parentFolderName: parentName,
      componentFromProps,
      schema: schema ?? null,
      calculateMetadata: compProps.calculateMetadata ?? null,
      stack
    };
  }, [
    durationInFrames,
    fps,
    height,
    lazy,
    id,
    folderName,
    defaultProps,
    width,
    parentName,
    componentFromProps,
    schema,
    compProps.calculateMetadata,
    stack
  ]);
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ type: "composition", id, value: registration }), [id, registration]);
  useCommittedCompositionEntry(metadata);
  const resolved = useResolvedVideoConfig(id);
  const { setError: onError, clearError: onClear } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionRenderErrorContext);
  const wrapRegistration = (content) => /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CommittedMetadataProvider, {
    value: null,
    _remotionCommitMetadata: metadata,
    children: content
  });
  if (environment.isStudio && video && video.component === lazy && video.id === id) {
    const Comp = lazy;
    if (resolved === null || resolved.type !== "success" && resolved.type !== "success-and-refreshing") {
      return wrapRegistration(null);
    }
    return wrapRegistration((0,react_dom__WEBPACK_IMPORTED_MODULE_2__.createPortal)(/* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CanUseRemotionHooksProvider, {
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CompositionErrorBoundary, {
        onError,
        onClear,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Suspense, {
          fallback: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Loading, {}),
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Comp, {
            ...resolved.result.props ?? {}
          })
        })
      })
    }), portalNode()));
  }
  if (environment.isRendering && video && video.component === lazy && video.id === id) {
    const Comp = lazy;
    if (resolved === null || resolved.type !== "success" && resolved.type !== "success-and-refreshing") {
      return wrapRegistration(null);
    }
    return wrapRegistration((0,react_dom__WEBPACK_IMPORTED_MODULE_2__.createPortal)(/* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CanUseRemotionHooksProvider, {
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Suspense, {
        fallback: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Fallback, {}),
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Comp, {
          ...resolved.result.props ?? {}
        })
      })
    }), portalNode()));
  }
  return wrapRegistration(null);
};
var Composition = (props) => {
  const { onlyRenderComposition } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionSetters);
  if (onlyRenderComposition && onlyRenderComposition !== props.id) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(InnerComposition, {
    ...props
  });
};

// src/enable-sequence-stack-traces.ts
var componentsToAddStacksTo = [];
var sequenceComponent = null;
var setSequenceComponent = (component) => {
  sequenceComponent = component;
};
var getSequenceComponent = () => sequenceComponent;
var stacksByControls = new WeakMap;
var REMOTION_INTERNAL_STACK_PROP = "_remotionInternalStack";
var ORIGINAL_SOURCE_STACK_PREFIX = "studio-original://";
var originalSourceStackPattern = /\(studio-original:\/\/([^\r\n]+):(\d+):(\d+)\)/;
var makeOriginalSourceStack = ({
  fileName,
  lineNumber,
  columnNumber
}, compiledSourceHash = null) => {
  const location = `Error
    at remotionOriginalSource (${ORIGINAL_SOURCE_STACK_PREFIX}${encodeURIComponent(fileName)}:${lineNumber}:${columnNumber})`;
  return compiledSourceHash === null ? location : `${location}
    at remotionCompiledSource (remotion-source-sha256:${compiledSourceHash})`;
};
var parseOriginalSourceStack = (stack) => {
  if (!stack) {
    return null;
  }
  const match = stack.match(originalSourceStackPattern);
  if (!match) {
    return null;
  }
  return {
    fileName: decodeURIComponent(match[1]),
    line: Number(match[2]),
    column: Number(match[3])
  };
};
var getComponentsToAddStacksTo = () => componentsToAddStacksTo;
var addSequenceStackTraces = (component) => {
  componentsToAddStacksTo.push(component);
};
var setStackForControls = (controls, stack) => {
  if (stack === undefined) {
    stacksByControls.delete(controls);
    return;
  }
  stacksByControls.set(controls, stack);
};
var getStackForControls = (controls) => {
  return stacksByControls.get(controls) ?? null;
};

// src/version.ts
var VERSION = "4.0.550";

// src/multiple-versions-warning.ts
var checkMultipleRemotionVersions = () => {
  if (typeof globalThis === "undefined") {
    return;
  }
  const set = () => {
    globalThis.remotion_imported = VERSION;
    if (typeof window !== "undefined") {
      window.remotion_imported = VERSION;
    }
  };
  const alreadyImported = globalThis.remotion_imported || typeof window !== "undefined" && window.remotion_imported;
  if (alreadyImported) {
    if (alreadyImported === VERSION) {
      return;
    }
    if (typeof alreadyImported === "string" && alreadyImported.includes("webcodecs")) {
      set();
      return;
    }
    throw new TypeError(`\uD83D\uDEA8 Multiple versions of Remotion detected: ${[
      VERSION,
      typeof alreadyImported === "string" ? alreadyImported : "an older version"
    ].filter(_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .truthy */ .vN).join(" and ")}. This will cause things to break in an unexpected way.
Check that all your Remotion packages are on the same version. If your dependencies depend on Remotion, make them peer dependencies. You can also run \`npx remotion versions\` from your terminal to see which versions are mismatching.`);
  }
  set();
};

// src/Null.tsx
var Null = () => {
  throw new Error("<Null> has been removed as of Remotion v4.0.228. The native clipping APIs were experimental and subject to removal at any time. We removed them because they were sparingly used and made rendering often slower rather than faster.");
};

// src/Sequence.tsx


// src/DefaultPremountContext.ts

var DefaultPremountContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DEFAULT_PREMOUNT_IN_SECONDS */ .p$);

// src/freeze.tsx


// src/sequence-activity-context.ts

var SequenceActivityContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var SequenceActivityDormantContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var SequenceActivitySuspensionContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var SequenceActivitySettingsContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var SequenceActivityTimelineContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var SequenceActivityAbsoluteTimeContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var SequenceContent = ({ children }) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext) ? null : children;
};

// src/timeline-position-state.ts


// src/TimelineContext.tsx


// src/runtime-value-store.ts
var createRuntimeValueStore = (initialSnapshot) => {
  let snapshot = initialSnapshot;
  const listeners = new Set;
  const store = {
    getSnapshot: () => snapshot,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
  };
  return {
    store,
    setSnapshot: (newSnapshot) => {
      if (snapshot === newSnapshot) {
        return;
      }
      snapshot = newSnapshot;
      for (const listener of listeners) {
        listener(snapshot);
      }
    }
  };
};

// src/use-timeline-seek.ts

var useTimelineSeek = (setFrame) => {
  const revision = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(0);
  const listeners = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Set);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    revision,
    seekFrame: (frame) => {
      revision.current++;
      for (const listener of listeners.current) {
        listener();
      }
      setFrame(frame);
    },
    subscribe: (listener) => {
      listeners.current.add(listener);
      return () => {
        listeners.current.delete(listener);
      };
    }
  }), [setFrame]);
};

// src/TimelineContext.tsx

var missingSetTimelineContext = () => {
  throw new Error("SetTimelineContext is missing. This is likely caused by a Remotion version mismatch.");
};
var SetTimelineContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  seek: null,
  setFrameWithoutSeek: missingSetTimelineContext,
  setPlaying: missingSetTimelineContext,
  setBuffering: missingSetTimelineContext,
  subscribePlaying: () => () => {
    return;
  },
  subscribeBuffering: () => () => {
    return;
  },
  isPlaying: () => false,
  isBuffering: missingSetTimelineContext,
  frameRef: { current: {} },
  audioAndVideoTags: { current: [] }
});
var TimelineContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var PlaybackRateContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var AbsoluteTimeContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var TimelineContextProvider = ({ children, frameState }) => {
  const playingStore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => createRuntimeValueStore({ playing: false }), []);
  const bufferingStore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => createRuntimeValueStore({ buffering: false }), []);
  const [playbackRate, setPlaybackRate] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(1);
  const audioAndVideoTags = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)([]);
  const [_frame, setFrame] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => getInitialFrameState());
  const timelineSeek = useTimelineSeek(setFrame);
  const { isStudio } = useRemotionEnvironment();
  const seek = isStudio ? timelineSeek : null;
  const frame = frameState ?? _frame;
  const frameRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(frame);
  frameRef.current = frame;
  const readIsPlaying = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => playingStore.store.getSnapshot().playing, [playingStore]);
  const readIsBuffering = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => bufferingStore.store.getSnapshot().buffering, [bufferingStore]);
  const { delayRender, continueRender } = useDelayRender();
  if (typeof window !== "undefined") {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      window.remotion_setFrame = (f, composition, attempt) => {
        window.remotion_attempt = attempt;
        const id = delayRender(`Setting the current frame to ${f}`);
        let asyncUpdate = true;
        setFrame((s) => {
          const currentFrame = s[composition] ?? window.remotion_initialFrame;
          if (currentFrame === f) {
            asyncUpdate = false;
            return s;
          }
          return {
            ...s,
            [composition]: f
          };
        });
        if (asyncUpdate) {
          requestAnimationFrame(() => continueRender(id));
        } else {
          continueRender(id);
        }
      };
      window.remotion_isPlayer = false;
    }, [continueRender, delayRender]);
  }
  const timelineContextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      frame,
      isPlaying: readIsPlaying,
      isInsideFreeze: false,
      audioAndVideoTags
    };
  }, [frame, readIsPlaying]);
  const playbackRateContextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      playbackRate,
      setPlaybackRate
    };
  }, [playbackRate]);
  const setTimelineContextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      setFrameWithoutSeek: setFrame,
      seek,
      setPlaying: (updater) => {
        const current = playingStore.store.getSnapshot().playing;
        const next = typeof updater === "function" ? updater(current) : updater;
        if (current !== next) {
          playingStore.setSnapshot({ playing: next });
        }
      },
      setBuffering: (buffering) => {
        if (readIsBuffering() !== buffering) {
          bufferingStore.setSnapshot({ buffering });
        }
      },
      subscribePlaying: playingStore.store.subscribe,
      subscribeBuffering: bufferingStore.store.subscribe,
      isPlaying: readIsPlaying,
      isBuffering: readIsBuffering,
      frameRef,
      audioAndVideoTags
    };
  }, [bufferingStore, playingStore, readIsBuffering, readIsPlaying, seek]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AbsoluteTimeContext.Provider, {
    value: timelineContextValue,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PlaybackRateContext.Provider, {
      value: playbackRateContextValue,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineContext.Provider, {
        value: timelineContextValue,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SetTimelineContext.Provider, {
          value: setTimelineContextValue,
          children
        })
      })
    })
  });
};

// src/use-playing.ts

var usePlaying = () => {
  const { isPlaying } = useTimelineContext();
  const { subscribePlaying } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  return useSyncExternalStore2(subscribePlaying, isPlaying, isPlaying);
};
// src/use-buffering.ts

var useBuffering = () => {
  const { isBuffering, subscribeBuffering } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  return useSyncExternalStore2(subscribeBuffering, isBuffering, isBuffering);
};

// src/timeline-position-state.ts
var UnsubscribedTimelineContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var makeKey = () => {
  return `remotion.time-all`;
};
var persistCurrentFrame = (time) => {
  localStorage.setItem(makeKey(), JSON.stringify(time));
};
var getInitialFrameState = () => {
  const item = localStorage.getItem(makeKey()) ?? "{}";
  const obj = JSON.parse(item);
  return obj;
};
var getFrameForComposition = (composition) => {
  const item = localStorage.getItem(makeKey()) ?? "{}";
  const obj = JSON.parse(item);
  if (obj[composition] !== undefined) {
    return Number(obj[composition]);
  }
  if (typeof window === "undefined") {
    return 0;
  }
  return window.remotion_initialFrame ?? 0;
};
var clampFrameToCompositionRange = (frame, durationInFrames) => {
  return Math.max(0, Math.min(Math.max(0, durationInFrames - 1), frame));
};
var useTimelinePositionFromContext = (state) => {
  const videoConfig = useVideo();
  const env = useRemotionEnvironment();
  const dormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  if (state === null) {
    return 0;
  }
  if (!videoConfig) {
    return typeof window === "undefined" ? 0 : window.remotion_initialFrame ?? 0;
  }
  const unclamped = state.frame[videoConfig.id] ?? (env.isPlayer ? 0 : getFrameForComposition(videoConfig.id));
  return dormant ? unclamped : clampFrameToCompositionRange(unclamped, videoConfig.durationInFrames);
};
var useTimelineContext = () => {
  const dormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const state = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(dormant ? SequenceActivityTimelineContext : TimelineContext);
  if (state === null) {
    throw new Error("TimelineContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  }
  return state;
};
var usePlaybackRate = () => {
  const state = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(PlaybackRateContext);
  if (state === null) {
    throw new Error("PlaybackRateContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  }
  return state;
};
var useTimelinePosition = () => {
  const state = useTimelineContext();
  return useTimelinePositionFromContext(state);
};
var useTimelinePositionWithOptionalSubscription = (subscribe) => {
  const dormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const state = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(subscribe ? dormant ? SequenceActivityTimelineContext : TimelineContext : UnsubscribedTimelineContext);
  const frame = useTimelinePositionFromContext(state);
  if (subscribe && state === null) {
    throw new Error("TimelineContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  }
  return frame;
};
var useIsInsideFreeze = () => {
  return useTimelineContext().isInsideFreeze;
};
var useAbsoluteTimelinePosition = () => {
  const dormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const state = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(dormant ? SequenceActivityAbsoluteTimeContext : AbsoluteTimeContext);
  if (state === null) {
    throw new Error("AbsoluteTimeContext is not available. This hook must be used inside a <Player> or the Remotion Studio.");
  }
  return useTimelinePositionFromContext(state);
};
var useTimelineSetFrameWithoutSeek = () => {
  const { setFrameWithoutSeek } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  return setFrameWithoutSeek;
};
var useTimelineSeekFrame = () => {
  const { seek, setFrameWithoutSeek } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  return seek?.seekFrame ?? setFrameWithoutSeek;
};

// src/use-current-frame.ts

var useCurrentFrameWithOptionalSubscription = (subscribe) => {
  const canUseRemotionHooks = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CanUseRemotionHooks);
  const env = useRemotionEnvironment();
  if (!canUseRemotionHooks) {
    if (env.isPlayer) {
      throw new Error(`useCurrentFrame can only be called inside a component that was passed to <Player>. See: https://www.remotion.dev/docs/player/examples`);
    }
    throw new Error(`useCurrentFrame() can only be called inside a component that was registered as a composition. See https://www.remotion.dev/docs/the-fundamentals#defining-compositions`);
  }
  const frame = useTimelinePositionWithOptionalSubscription(subscribe);
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  if (!subscribe) {
    return 0;
  }
  const contextOffset = context ? context.cumulatedFrom + context.relativeFrom : 0;
  return (frame - contextOffset) * (context?.playbackRate ?? 1);
};
var useCurrentFrame = () => {
  return useCurrentFrameWithOptionalSubscription(true);
};

// src/use-video-config.ts

var useVideoConfig = () => {
  const videoConfig = useUnsafeVideoConfig();
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CanUseRemotionHooks);
  const isPlayer = useIsPlayer();
  if (!videoConfig) {
    if (typeof window !== "undefined" && window.remotion_isPlayer || isPlayer) {
      throw new Error([
        "No video config found. Likely reasons:",
        "- You are probably calling useVideoConfig() from outside the component passed to <Player />. See https://www.remotion.dev/docs/player/examples for how to set up the Player correctly.",
        "- You have multiple versions of Remotion installed which causes the React context to get lost."
      ].join("-"));
    }
    throw new Error("No video config found. You are probably calling useVideoConfig() from a component which has not been registered as a <Composition />. See https://www.remotion.dev/docs/the-fundamentals#defining-compositions for more information.");
  }
  if (!context) {
    throw new Error("Called useVideoConfig() outside a Remotion composition.");
  }
  return videoConfig;
};

// src/freeze.tsx

var NonPremountFreezeContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var useIsInsideNonPremountFreeze = () => (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(NonPremountFreezeContext);
var Freeze = ({
  frame: frameToFreeze,
  children,
  active = true,
  _remotionInternalIsPremounting = false
}) => {
  const frame = useCurrentFrame();
  const videoConfig = useVideoConfig();
  if (typeof frameToFreeze === "undefined") {
    throw new Error(`The <Freeze /> component requires a 'frame' prop, but none was passed.`);
  }
  if (typeof frameToFreeze !== "number") {
    throw new Error(`The 'frame' prop of <Freeze /> must be a number, but is of type ${typeof frameToFreeze}`);
  }
  if (Number.isNaN(frameToFreeze)) {
    throw new Error(`The 'frame' prop of <Freeze /> must be a real number, but it is NaN.`);
  }
  if (!Number.isFinite(frameToFreeze)) {
    throw new Error(`The 'frame' prop of <Freeze /> must be a finite number, but it is ${frameToFreeze}.`);
  }
  const isActive = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (typeof active === "boolean") {
      return active;
    }
    if (typeof active === "function") {
      return active(frame);
    }
  }, [active, frame]);
  const timelineContext = useTimelineContext();
  const activityDormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const isInsideNonPremountFreeze = useIsInsideNonPremountFreeze();
  const relativeFrom = sequenceContext?.relativeFrom ?? 0;
  const playbackRate = sequenceContext?.playbackRate ?? 1;
  const { audioAndVideoTags } = timelineContext;
  const frozenTimelineValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      audioAndVideoTags,
      isPlaying: () => false,
      isInsideFreeze: true,
      frame: {
        [videoConfig.id]: frameToFreeze / playbackRate + relativeFrom
      }
    };
  }, [
    audioAndVideoTags,
    videoConfig.id,
    frameToFreeze,
    relativeFrom,
    playbackRate
  ]);
  const newSequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (!sequenceContext) {
      return null;
    }
    if (!isActive) {
      return sequenceContext;
    }
    return {
      ...sequenceContext,
      cumulatedFrom: 0,
      localFrameEnd: Math.max(sequenceContext.localFrameEnd, frameToFreeze + 1)
    };
  }, [sequenceContext, isActive, frameToFreeze]);
  const providedTimeline = isActive ? frozenTimelineValue : timelineContext;
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(NonPremountFreezeContext.Provider, {
    value: isInsideNonPremountFreeze || Boolean(isActive) && !_remotionInternalIsPremounting,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineContext.Provider, {
      value: providedTimeline,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityTimelineContext.Provider, {
        value: activityDormant ? providedTimeline : null,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContext.Provider, {
          value: newSequenceContext,
          children
        })
      })
    })
  });
};

// src/get-sequence-boundary-tolerance.ts
var getSequenceBoundaryTolerance = ({
  absoluteFrame,
  cumulatedFrom,
  from,
  parentPlaybackRate,
  durationInFrames
}) => {
  return Math.min(durationInFrames / 2, Number.EPSILON * Math.max(Math.abs(absoluteFrame * parentPlaybackRate), Math.abs(cumulatedFrom * parentPlaybackRate), Math.abs(from)) * 4);
};

// src/loop/loop-context.ts

var LoopContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);

// src/resolve-sequence-duration.ts
var resolveSequenceContentDuration = ({
  durationInFrames
}) => {
  return durationInFrames ?? Infinity;
};
var resolveSequenceDuration = ({
  durationInFrames,
  playbackRate,
  loop
}) => {
  if (loop) {
    return Infinity;
  }
  return resolveSequenceContentDuration({
    durationInFrames
  }) / (playbackRate ?? 1);
};

// src/sequence-crop.ts
var clampCrop = (value) => {
  return Math.min(1, Math.max(0, value ?? 0));
};
var resolveAxis = (start, end) => {
  const resolvedStart = clampCrop(start);
  const resolvedEnd = clampCrop(end);
  if (resolvedStart + resolvedEnd > 1) {
    return [0.5, 0.5];
  }
  return [resolvedStart, resolvedEnd];
};
var resolveSequenceCrop = ({
  cropLeft,
  cropRight,
  cropTop,
  cropBottom
}) => {
  const [left, right] = resolveAxis(cropLeft, cropRight);
  const [top, bottom] = resolveAxis(cropTop, cropBottom);
  return { left, right, top, bottom };
};
var getSequenceCropClipPath = ({
  left,
  right,
  top,
  bottom,
  style
}) => {
  if (left === 0 && right === 0 && top === 0 && bottom === 0) {
    return null;
  }
  const serializeRadius = (radius) => typeof radius === "number" ? `${radius}px` : radius;
  const shorthand = serializeRadius(style?.borderRadius);
  const longhands = [
    style?.borderTopLeftRadius,
    style?.borderTopRightRadius,
    style?.borderBottomRightRadius,
    style?.borderBottomLeftRadius
  ];
  const serializedBorderRadius = shorthand || (longhands.some((radius) => radius !== undefined) ? longhands.map((radius) => serializeRadius(radius) ?? "0px").join(" ") : undefined);
  const rounded = serializedBorderRadius ? ` round ${serializedBorderRadius}` : "";
  return `inset(${top * 100}% ${right * 100}% ${bottom * 100}% ${left * 100}%${rounded})`;
};
var validateSequenceCrop = (crop, componentName = "<Sequence />") => {
  for (const [name, value] of Object.entries(crop)) {
    if (value === undefined) {
      continue;
    }
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new TypeError(`The "${name}" prop of ${componentName} must be a finite number, but got ${String(value)}.`);
    }
    if (value > 100) {
      throw new RangeError(`The "${name}" prop of ${componentName} must be between 0 and 1, but got ${value}. The crop range is 0 to 1, not 0 to 100.`);
    }
  }
};

// src/sequence-outline.ts

var SequenceOutlineContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(false);
var nodesByRef = new WeakMap;
var SequenceOutlineInternals = {
  createRef: () => {
    const ref = { current: null };
    nodesByRef.set(ref, []);
    return ref;
  },
  getNodes: (ref) => {
    return nodesByRef.get(ref) ?? null;
  },
  setNodes: (ref, nodes) => {
    const previous = nodesByRef.get(ref);
    if (previous?.length === nodes.length && previous.every((node, index) => node === nodes[index])) {
      return;
    }
    ref.current = nodes.length === 1 && nodes[0].nodeType === 1 ? nodes[0] : null;
    nodesByRef.set(ref, nodes);
  }
};

// src/SequenceActivityBoundary.tsx


var suspendedActivity = { then: () => {
  return;
} };
var SuspendSequenceActivity = ({ children, dormant }) => {
  const suspended = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivitySuspensionContext);
  if (dormant && suspended) {
    throw suspendedActivity;
  }
  return children;
};
var areActivityChildrenEqual = (previous, next) => {
  if (Object.is(previous, next)) {
    return true;
  }
  if (Array.isArray(previous) && Array.isArray(next)) {
    return previous.length === next.length && previous.every((child, index) => areActivityChildrenEqual(child, next[index]));
  }
  if (!react__WEBPACK_IMPORTED_MODULE_1__.isValidElement(previous) || !react__WEBPACK_IMPORTED_MODULE_1__.isValidElement(next) || previous.type !== next.type || previous.key !== next.key) {
    return false;
  }
  const keys = Object.keys(previous.props);
  return keys.length === Object.keys(next.props).length && keys.every((key) => Object.prototype.hasOwnProperty.call(next.props, key) && (key === "children" ? areActivityChildrenEqual(previous.props.children, next.props.children) : Object.is(previous.props[key], next.props[key])));
};
var SequenceActivityContent = react__WEBPACK_IMPORTED_MODULE_1__.memo(({ children }) => children, (previous, next) => previous.dormant && next.dormant && areActivityChildrenEqual(previous.children, next.children));
var SequenceActivityBoundary = ({ children, dormant, frame }) => {
  const parentDormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const timeline = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(parentDormant ? SequenceActivityTimelineContext : TimelineContext);
  const absoluteTime = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(parentDormant ? SequenceActivityAbsoluteTimeContext : AbsoluteTimeContext);
  const { id } = useVideoConfig();
  if (timeline === null) {
    throw new Error("TimelineContext is missing");
  }
  const { audioAndVideoTags } = timeline;
  const dormantTimeline = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    frame: { [id]: frame },
    isPlaying: () => false,
    isInsideFreeze: true,
    audioAndVideoTags
  }), [audioAndVideoTags, frame, id]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityDormantContext.Provider, {
    value: dormant,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityTimelineContext.Provider, {
      value: dormant ? dormantTimeline : null,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityAbsoluteTimeContext.Provider, {
        value: dormant ? dormantTimeline : null,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineContext.Provider, {
          value: dormant ? dormantTimeline : timeline,
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AbsoluteTimeContext.Provider, {
            value: dormant ? dormantTimeline : absoluteTime,
            children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Activity, {
              mode: dormant && !parentDormant ? "hidden" : "visible",
              children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SuspendSequenceActivity, {
                dormant,
                children
              })
            })
          })
        })
      })
    })
  });
};

// src/SequenceActivityBudget.tsx


var useCommitEffect = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var createActivityBudget = () => {
  const registry = createRegistryStore(new Set);
  const candidates = new Map;
  let frame = {};
  let limit = _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DEFAULT_SEQUENCE_ACTIVITY_LIMIT */ .iF;
  let scheduled = false;
  let suspended = false;
  const schedule = () => {
    if (scheduled || suspended) {
      return;
    }
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      if (suspended) {
        return;
      }
      const ranked = [...candidates.values()].filter((candidate) => candidate.end > candidate.from).map((candidate) => {
        const currentFrame = frame[candidate.compositionId] ?? 0;
        return {
          candidate,
          distance: Math.max(0, candidate.from - currentFrame, currentFrame - candidate.end)
        };
      }).sort((a, b) => a.distance - b.distance);
      const selected = new Set;
      for (const { candidate } of ranked) {
        const ancestors = [];
        let ancestor = candidate;
        while (ancestor && !selected.has(ancestor.id)) {
          ancestors.push(ancestor.id);
          if (selected.size + ancestors.length > limit) {
            break;
          }
          ancestor = ancestor.parent === null ? undefined : candidates.get(ancestor.parent);
        }
        if (selected.size + ancestors.length > limit) {
          continue;
        }
        for (const id of ancestors) {
          selected.add(id);
        }
        if (selected.size === limit) {
          break;
        }
      }
      registry.setSnapshot((previous) => previous.size === selected.size && [...previous].every((id) => selected.has(id)) ? previous : selected);
    });
  };
  return {
    ...registry,
    setSuspended: (next) => {
      if (suspended !== next) {
        suspended = next;
        schedule();
      }
    },
    setLimit: (next) => {
      if (limit !== next) {
        limit = next;
        schedule();
      }
    },
    setFrame: (next) => {
      frame = next;
      schedule();
    },
    register: (candidate) => {
      candidates.set(candidate.id, candidate);
      schedule();
      return () => {
        candidates.delete(candidate.id);
        schedule();
      };
    }
  };
};
var ActivityBudgetContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var InactiveTimelineContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var emptySelection = new Set;
var ActivitySelectionContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(emptySelection);
var SequenceActivityBudgetProvider = ({ children }) => {
  const enabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityContext);
  const settings = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivitySettingsContext);
  const suspended = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivitySuspensionContext);
  const limit = settings?.limit ?? _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DEFAULT_SEQUENCE_ACTIVITY_LIMIT */ .iF;
  const admitting = enabled && limit > 0 && limit !== Infinity;
  const [budget] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(createActivityBudget);
  const timeline = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(admitting && !suspended ? TimelineContext : InactiveTimelineContext);
  const selected = useSyncExternalStore2(budget.subscribe, budget.getSnapshot, budget.getSnapshot);
  const admitted = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => !admitting ? emptySelection : selected.size > limit ? new Set([...selected].slice(0, limit)) : selected, [admitting, limit, selected]);
  useCommitEffect(() => {
    budget.setSuspended(suspended);
    budget.setLimit(admitting ? limit : 0);
    if (admitting && timeline !== null) {
      budget.setFrame(timeline.frame);
    }
  }, [admitting, budget, limit, suspended, timeline]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ActivityBudgetContext.Provider, {
    value: admitting ? budget : null,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ActivitySelectionContext.Provider, {
      value: admitted,
      children
    })
  });
};
var useSequenceActivityAdmission = (candidate) => {
  const budget = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(ActivityBudgetContext);
  const enabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityContext);
  const settings = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivitySettingsContext);
  const unlimited = enabled && (settings?.limit ?? _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DEFAULT_SEQUENCE_ACTIVITY_LIMIT */ .iF) === Infinity;
  const selected = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(ActivitySelectionContext);
  const id = candidate?.id ?? null;
  const parent = candidate?.parent ?? null;
  const compositionId = candidate?.compositionId ?? null;
  const from = candidate?.from ?? null;
  const end = candidate?.end ?? null;
  const committedCandidate = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => id !== null && compositionId !== null && from !== null && end !== null ? { id, parent, compositionId, from, end } : null, [id, parent, compositionId, from, end]);
  useCommitEffect(() => {
    if (budget !== null && committedCandidate !== null) {
      return budget.register(committedCandidate);
    }
  }, [budget, committedCandidate]);
  return id !== null && (unlimited || selected.has(id));
};

// src/SequenceManager.tsx


// src/sequence-registry-context.tsx

var defaultSequenceManagerActions = {
  registerSequence: () => {
    throw new Error("SequenceManagerActionsContext not initialized");
  },
  updateSequence: () => {
    throw new Error("SequenceManagerActionsContext not initialized");
  },
  unregisterSequence: () => {
    throw new Error("SequenceManagerActionsContext not initialized");
  }
};
var SequenceManagerActionsContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(defaultSequenceManagerActions);
var SequenceRegistryContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var subscribeToNoRegistry = () => () => {
  return;
};
var emptySequences = [];
var getEmptySequences = () => emptySequences;
var SequenceCommitRegistrationContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(false);
var SequenceRegistryScopeContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var useSequenceManagerSequences = () => {
  const registry = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceRegistryContext);
  return useSyncExternalStore2(registry?.subscribe ?? subscribeToNoRegistry, registry?.getSnapshot ?? getEmptySequences, registry?.getSnapshot ?? getEmptySequences);
};
var SequenceManagerRefContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext({
  current: []
});
var SequenceRegistrationContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(false);
var DisableSequenceRegistrationContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(false);
var DisableSequenceRegistrationProvider = ({ children, disabled }) => {
  const parentDisabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DisableSequenceRegistrationContext);
  return react__WEBPACK_IMPORTED_MODULE_1__.createElement(DisableSequenceRegistrationContext.Provider, { value: parentDisabled || disabled }, children);
};
// src/effects/effect-preview.tsx


var EffectPreviewContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext({
  setPreview: () => {
    return;
  },
  subscribe: () => () => {
    return;
  },
  getSnapshot: () => null
});
var EffectPreviewProvider = ({ children }) => {
  const [store] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => {
    let preview = null;
    const listeners = new Map;
    return {
      setPreview: (next) => {
        if (preview?.runtimeValues === next?.runtimeValues && preview?.effect === next?.effect) {
          return;
        }
        const previousTarget = preview?.runtimeValues;
        preview = next;
        const targets = new Set([previousTarget, next?.runtimeValues]);
        for (const target of targets) {
          if (target === undefined) {
            continue;
          }
          for (const listener of listeners.get(target) ?? []) {
            listener();
          }
        }
      },
      subscribe: (runtimeValues, listener) => {
        if (runtimeValues === null) {
          return () => {
            return;
          };
        }
        let targetListeners = listeners.get(runtimeValues);
        if (targetListeners === undefined) {
          targetListeners = new Set;
          listeners.set(runtimeValues, targetListeners);
        }
        targetListeners.add(listener);
        return () => {
          targetListeners.delete(listener);
          if (targetListeners.size === 0) {
            listeners.delete(runtimeValues);
          }
        };
      },
      getSnapshot: (runtimeValues) => preview?.runtimeValues === runtimeValues ? preview.effect : null
    };
  });
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EffectPreviewContext.Provider, {
    value: store,
    children
  });
};
var useEffectPreview = (runtimeValues) => {
  const store = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(EffectPreviewContext);
  const subscribe = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((listener) => store.subscribe(runtimeValues, listener), [runtimeValues, store]);
  const getSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => store.getSnapshot(runtimeValues), [runtimeValues, store]);
  return useSyncExternalStore2(subscribe, getSnapshot, getSnapshot);
};

// src/SequenceActivitySuspensionProvider.tsx


var SequenceActivitySuspensionProvider = ({ children }) => {
  const enabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityContext);
  const { isPlaying, subscribePlaying, seek } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  const [suspended, setSuspended] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!enabled) {
      setSuspended(false);
      return;
    }
    let timeout = null;
    const update = () => {
      setSuspended(isPlaying() || timeout !== null);
    };
    const unsubscribePlaying = subscribePlaying(update);
    const unsubscribeSeek = seek?.subscribe(() => {
      setSuspended(true);
      if (timeout !== null) {
        clearTimeout(timeout);
      }
      timeout = setTimeout(() => {
        timeout = null;
        update();
      }, 150);
    });
    update();
    return () => {
      unsubscribePlaying();
      unsubscribeSeek?.();
      if (timeout !== null) {
        clearTimeout(timeout);
      }
    };
  }, [enabled, isPlaying, seek, subscribePlaying]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivitySuspensionContext.Provider, {
    value: suspended,
    children
  });
};

// src/SequenceRegistryProvider.tsx


var useIsomorphicLayoutEffect3 = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var SequenceManagerRefProvider = withCommittedMetadata(SequenceManagerRefContext.Provider);
var SequenceRegistryProvider = ({ children }) => {
  const { isStudio } = useRemotionEnvironment();
  const logLevel = useLogLevel();
  const sequenceRegistrationEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceRegistrationContext);
  const shouldObserveCommits = isStudio || sequenceRegistrationEnabled;
  const [sequenceManagerId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const [commitRegistrationEnabled, setCommitRegistrationEnabled] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => shouldObserveCommits && isCommitRegistrationObserverInstalled());
  const observedCommitRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const rootObservationFailedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const committedRegistrationIdsRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Set);
  const committedDescriptorsRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map);
  const pendingCommittedSequencesRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map);
  const committedScopesRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map([
    [sequenceManagerId, { sequences: [], sequenceIds: [] }]
  ]));
  const registrationObserverFailedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const registrationUnmountedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const committedOrderRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const committedOrderIdsRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const [registry] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => createRegistryStore([]));
  const setSequences = registry.setSnapshot;
  const sequencesRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    get current() {
      return registry.getSnapshot();
    }
  }), [registry]);
  const onCommitSequences = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((scopeId, snapshot, sequenceIds) => {
    if (registrationObserverFailedRef.current || registrationUnmountedRef.current) {
      return;
    }
    const previousSnapshot = pendingCommittedSequencesRef.current.get(scopeId) ?? committedScopesRef.current.get(scopeId);
    if (previousSnapshot?.sequences === snapshot && previousSnapshot.sequenceIds === sequenceIds) {
      return;
    }
    const alreadyPending = pendingCommittedSequencesRef.current.size > 0;
    pendingCommittedSequencesRef.current.set(scopeId, {
      sequences: snapshot,
      sequenceIds
    });
    if (alreadyPending) {
      return;
    }
    queueMicrotask(() => {
      const pending = pendingCommittedSequencesRef.current;
      pendingCommittedSequencesRef.current = new Map;
      if (pending.size === 0 || registrationObserverFailedRef.current || registrationUnmountedRef.current) {
        return;
      }
      const previousIds = committedRegistrationIdsRef.current;
      const previousDescriptors = committedDescriptorsRef.current;
      for (const [id, scope] of pending) {
        if (id !== sequenceManagerId && scope.sequenceIds.length === 0) {
          committedScopesRef.current.delete(id);
        } else {
          committedScopesRef.current.set(id, scope);
        }
      }
      const scopes = [...committedScopesRef.current.values()];
      const sequences = scopes.flatMap((scope) => scope.sequences);
      const ids = scopes.flatMap((scope) => scope.sequenceIds);
      committedDescriptorsRef.current = new Map(sequences.map((sequence) => [sequence.id, sequence]));
      const nextIds = new Set(sequences.map((sequence) => sequence.id));
      const order = new Map(ids.map((id, index) => [id, index]));
      committedOrderIdsRef.current = ids;
      committedOrderRef.current = order;
      committedRegistrationIdsRef.current = nextIds;
      if (isStudio && logLevel === "trace") {
        for (const sequence of sequences) {
          if (!previousIds.has(sequence.id)) {
            Log.trace({ logLevel, tag: null }, `[Sequence registration] Registered "${sequence.displayName}" (${sequence.id}) after commit`, sequence);
          }
        }
      }
      setSequences((current) => reconcileRegistryEntries({
        current,
        entries: sequences,
        previousDescriptors,
        previousKeys: previousIds,
        nextKeys: nextIds,
        getKey: (sequence) => sequence.id,
        order,
        orderProperty: "timelineOrder"
      }));
    });
  }, [isStudio, logLevel, sequenceManagerId, setSequences]);
  const onCommitRootSequences = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((sequences, sequenceIds) => {
    if (!rootObservationFailedRef.current) {
      observedCommitRef.current = true;
      onCommitSequences(sequenceManagerId, sequences, sequenceIds);
    }
  }, [onCommitSequences, sequenceManagerId]);
  const registryScope = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    onCommitSequences,
    commitRegistrationRequested: shouldObserveCommits
  }), [onCommitSequences, shouldObserveCommits]);
  useIsomorphicLayoutEffect3(() => {
    if (!shouldObserveCommits) {
      return;
    }
    let unmounted = false;
    registrationUnmountedRef.current = false;
    const onRegistrationError = () => {
      if (registrationObserverFailedRef.current) {
        return;
      }
      registrationObserverFailedRef.current = true;
      pendingCommittedSequencesRef.current.clear();
      queueMicrotask(() => {
        if (registrationUnmountedRef.current) {
          return;
        }
        const previousIds = committedRegistrationIdsRef.current;
        committedRegistrationIdsRef.current = new Set;
        committedScopesRef.current.clear();
        setSequences((current) => current.filter((sequence) => !previousIds.has(sequence.id)));
        setCommitRegistrationEnabled(false);
      });
    };
    const onCommitOrder = (event) => {
      const { detail } = event;
      const managerOrder = detail.sequenceManagers.find((item) => item.managerId === sequenceManagerId);
      if (!managerOrder) {
        return;
      }
      if (commitRegistrationEnabled) {
        return;
      }
      const previousOrder = committedOrderIdsRef.current;
      if (previousOrder === managerOrder.sequenceIds || previousOrder !== null && previousOrder.length === managerOrder.sequenceIds.length && previousOrder.every((sequenceId, index) => sequenceId === managerOrder.sequenceIds[index])) {
        return;
      }
      const order = new Map(managerOrder.sequenceIds.map((sequenceId, index) => [
        sequenceId,
        index
      ]));
      committedOrderIdsRef.current = managerOrder.sequenceIds;
      committedOrderRef.current = order;
      queueMicrotask(() => {
        if (unmounted) {
          return;
        }
        setSequences((currentSequences) => {
          let changed = false;
          const nextSequences = currentSequences.map((sequence) => {
            const timelineOrder = order.get(sequence.id) ?? null;
            if (sequence.timelineOrder === timelineOrder) {
              return sequence;
            }
            changed = true;
            return { ...sequence, timelineOrder };
          });
          return changed ? nextSequences : currentSequences;
        });
      });
    };
    window.addEventListener(COMMIT_ORDER_EVENT, onCommitOrder);
    window.addEventListener(COMMIT_REGISTRATION_ERROR_EVENT, onRegistrationError);
    if (commitRegistrationEnabled) {
      queueMicrotask(() => {
        if (unmounted || observedCommitRef.current || registrationObserverFailedRef.current) {
          return;
        }
        rootObservationFailedRef.current = true;
        onCommitSequences(sequenceManagerId, [], []);
        setCommitRegistrationEnabled(false);
      });
    }
    return () => {
      unmounted = true;
      registrationUnmountedRef.current = true;
      window.removeEventListener(COMMIT_ORDER_EVENT, onCommitOrder);
      window.removeEventListener(COMMIT_REGISTRATION_ERROR_EVENT, onRegistrationError);
    };
  }, [
    shouldObserveCommits,
    sequenceManagerId,
    setSequences,
    commitRegistrationEnabled,
    onCommitSequences
  ]);
  const registerSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((seq) => {
    if (isStudio) {
      Log.trace({ logLevel, tag: null }, `[Sequence registration] Registered "${seq.displayName}" (${seq.id}) after commit`, seq);
    }
    setSequences((seqs) => {
      return [
        ...seqs,
        {
          ...seq,
          timelineOrder: committedOrderRef.current?.get(seq.id) ?? null
        }
      ];
    });
  }, [isStudio, logLevel, setSequences]);
  const updateSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((seq) => {
    setSequences((seqs) => {
      const index = seqs.findIndex((item) => item.id === seq.id);
      if (index === -1) {
        return seqs;
      }
      const updatedSequence = {
        ...seq,
        timelineOrder: committedOrderRef.current?.get(seq.id) ?? null
      };
      if (areRegistryEntriesEqual(seqs[index], updatedSequence)) {
        return seqs;
      }
      const next = [...seqs];
      next[index] = updatedSequence;
      return next;
    });
  }, [setSequences]);
  const unregisterSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((seq) => {
    setSequences((seqs) => seqs.filter((s) => s.id !== seq));
  }, [setSequences]);
  const actions = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      registerSequence,
      updateSequence,
      unregisterSequence
    };
  }, [registerSequence, unregisterSequence, updateSequence]);
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => shouldObserveCommits ? {
    type: "sequence-manager",
    id: sequenceManagerId,
    onCommit: commitRegistrationEnabled ? onCommitRootSequences : null
  } : null, [
    commitRegistrationEnabled,
    onCommitRootSequences,
    sequenceManagerId,
    shouldObserveCommits
  ]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceManagerRefProvider, {
    value: sequencesRef,
    _remotionCommitMetadata: metadata,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceRegistryScopeContext.Provider, {
      value: registryScope,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceManagerActionsContext.Provider, {
        value: actions,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceRegistryContext.Provider, {
          value: registry,
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceCommitRegistrationContext.Provider, {
            value: commitRegistrationEnabled,
            children
          })
        })
      })
    })
  });
};

// src/SequenceManager.tsx

var useIsomorphicLayoutEffect4 = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var useCommitEffect2 = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? useIsomorphicLayoutEffect4;
var VisualModeDragOverridesSubscriptionContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var ActiveFromDragOverrideKeysContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var SequenceManagerScopeProviders = ({ children, dragOverridesSubscription, fromKeys }) => {
  const { isStudio } = useRemotionEnvironment();
  const activitySettings = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivitySettingsContext);
  const commitRegistrationEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceCommitRegistrationContext);
  const manager = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceManagerActionsContext);
  const scopedDragOverridesSubscription = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ ...dragOverridesSubscription, manager }), [dragOverridesSubscription, manager]);
  const activeFromDragOverrideKeys = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ manager, keys: fromKeys }), [fromKeys, manager]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ActiveFromDragOverrideKeysContext.Provider, {
    value: activeFromDragOverrideKeys,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModeDragOverridesSubscriptionContext.Provider, {
      value: scopedDragOverridesSubscription,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityContext.Provider, {
        value: (activitySettings?.limit ?? _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DEFAULT_SEQUENCE_ACTIVITY_LIMIT */ .iF) > 0 && isStudio && commitRegistrationEnabled && typeof react__WEBPACK_IMPORTED_MODULE_1__.Activity !== "undefined",
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivitySuspensionProvider, {
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityBudgetProvider, {
            children
          })
        })
      })
    })
  });
};
var emptyDragOverrides = {};
var emptyFromOverrideKeys = new Set;
var emptyEffectDragOverrides = {};
var makeSequencePropsSubscriptionKey = (key) => {
  return `${key.absolutePath}\x00${key.nodePath.join(".")}\x00${key.sequenceKeys.join(".")}\x00${key.effectKeys.map((keys) => keys.join(".")).join(".")}`;
};
var VisualModePropStatusesContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext({
  propStatuses: {}
});
var VisualModePropStatusesRefContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext({
  current: {}
});
var VisualModePropStatusesSubscriptionContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext({
  subscribe: () => () => {
    return;
  },
  getSnapshot: () => null
});
var defaultVisualModeDragOverrides = {
  getDragOverrides: () => {
    throw new Error("VisualModeDragOverridesContext not initialized");
  },
  getEffectDragOverrides: () => {
    throw new Error("VisualModeDragOverridesContext not initialized");
  }
};
var VisualModeDragOverridesContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(defaultVisualModeDragOverrides);
var VisualModeDragOverridesRefContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext({ current: defaultVisualModeDragOverrides });
var useVisualModeSnapshot = (subscribe, getSnapshot) => {
  const dormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const [, forceUpdate] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0);
  const snapshot = useSyncExternalStore2(subscribe, getSnapshot, getSnapshot);
  useCommitEffect2(() => {
    if (!dormant) {
      return;
    }
    return subscribe(() => forceUpdate((current) => current + 1));
  }, [dormant, subscribe]);
  return snapshot;
};
var useDragOverridesForNodePath = (nodePath) => {
  const subscription = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(VisualModeDragOverridesSubscriptionContext);
  const manager = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceManagerActionsContext);
  const scopedSubscription = subscription?.manager === manager ? subscription : null;
  const key = nodePath === null ? null : makeSequencePropsSubscriptionKey(nodePath);
  const subscribe = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((listener) => scopedSubscription?.subscribe(key, listener) ?? (() => {
    return;
  }), [key, scopedSubscription]);
  const getSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => scopedSubscription?.getSnapshot(key) ?? emptyDragOverrides, [key, scopedSubscription]);
  return useVisualModeSnapshot(subscribe, getSnapshot);
};
var usePropStatusForNodePath = (nodePath) => {
  const subscription = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(VisualModePropStatusesSubscriptionContext);
  const key = nodePath === null ? null : makeSequencePropsSubscriptionKey(nodePath);
  const subscribe = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((listener) => subscription.subscribe(key, listener), [key, subscription]);
  const getSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => subscription.getSnapshot(key), [key, subscription]);
  return useVisualModeSnapshot(subscribe, getSnapshot);
};
var useActiveFromDragOverrideKeys = () => {
  const snapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(ActiveFromDragOverrideKeysContext);
  const manager = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceManagerActionsContext);
  return snapshot?.manager === manager ? snapshot.keys : emptyFromOverrideKeys;
};
var useEffectDragOverridesForNodePath = (nodePath) => {
  const subscription = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(VisualModeDragOverridesSubscriptionContext);
  const manager = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceManagerActionsContext);
  const scopedSubscription = subscription?.manager === manager ? subscription : null;
  const key = nodePath === null ? null : makeSequencePropsSubscriptionKey(nodePath);
  const subscribe = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((listener) => scopedSubscription?.subscribeEffects(key, listener) ?? (() => {
    return;
  }), [key, scopedSubscription]);
  const getSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => scopedSubscription?.getEffectSnapshot(key) ?? emptyEffectDragOverrides, [key, scopedSubscription]);
  return useVisualModeSnapshot(subscribe, getSnapshot);
};
var VisualModeSettersContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext({
  setDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  updateDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  updateDragOverridesBatch: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  remapDragOverrideFields: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  clearDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  setEffectDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  updateEffectDragOverridesBatch: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  remapEffectDragOverrideFields: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  clearEffectDragOverrides: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  setPropStatuses: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  setPropStatusesBatch: () => {
    throw new Error("VisualModeSettersContext not initialized");
  },
  remapPropStatuses: () => {
    throw new Error("VisualModeSettersContext not initialized");
  }
});
var VisualModeBatchSettersContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var effectDragOverridesKey = (nodePath, effectIndex) => `${makeSequencePropsSubscriptionKey(nodePath)}.effects.${effectIndex}`;
var SequenceManagerProvider = ({ children }) => {
  const [dragOverrideState, setDragOverrideState] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => ({
    overrides: {},
    fromKeys: new Set
  }));
  const dragOverrides = dragOverrideState.overrides;
  const dragOverridesStore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({
    snapshot: dragOverrides,
    listeners: new Map
  });
  const [effectDragOverridesState, setEffectDragOverridesState] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({});
  const effectDragOverridesStore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({
    snapshot: effectDragOverridesState,
    byNode: new Map,
    listeners: new Map
  });
  const [propStatuses, setPropStatusesMapState] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({});
  const propStatusesRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(propStatuses);
  const requestedPropStatusesRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(propStatuses);
  const propStatusListeners = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map);
  useIsomorphicLayoutEffect4(() => {
    const previous = propStatusesRef.current;
    propStatusesRef.current = propStatuses;
    for (const [key, listeners] of propStatusListeners.current) {
      if (previous[key] !== propStatuses[key]) {
        for (const listener of listeners) {
          listener();
        }
      }
    }
  }, [propStatuses]);
  const setDragOverridesBatch = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((overrides) => {
    setDragOverrideState((prevState) => {
      const prev = prevState.overrides;
      let next = null;
      let nextFromKeys = prevState.fromKeys;
      for (const { nodePath, key, value } of overrides) {
        const mapKey = makeSequencePropsSubscriptionKey(nodePath);
        const existing = (next ?? prev)[mapKey]?.[key];
        if (existing === value || existing?.type === "static" && value.type === "static" && Object.is(existing.value, value.value)) {
          continue;
        }
        if (next === null) {
          next = { ...prev };
        }
        if (next[mapKey] === prev[mapKey]) {
          next[mapKey] = { ...prev[mapKey] };
        }
        next[mapKey][key] = value;
        if (key === "from" && !nextFromKeys.has(mapKey)) {
          nextFromKeys = new Set(nextFromKeys);
          nextFromKeys.add(mapKey);
        }
      }
      return next === null ? prevState : { overrides: next, fromKeys: nextFromKeys };
    });
  }, []);
  const setDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath, key, value) => setDragOverridesBatch([{ nodePath, key, value }]), [setDragOverridesBatch]);
  const updateDragOverridesBatch = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((updates) => {
    if (updates.length === 0)
      return;
    setDragOverrideState((previous) => {
      let { overrides, fromKeys } = previous;
      for (const { nodePath, update } of updates) {
        const key = makeSequencePropsSubscriptionKey(nodePath);
        const current = overrides[key] ?? emptyDragOverrides;
        const updated = update(current);
        if (updated === current)
          continue;
        const hasOverrides = Object.keys(updated).length > 0;
        if (!hasOverrides && overrides[key] === undefined)
          continue;
        if (overrides === previous.overrides)
          overrides = { ...overrides };
        if (hasOverrides) {
          overrides[key] = updated;
        } else {
          delete overrides[key];
        }
        const hasFrom = updated.from !== undefined;
        if (fromKeys.has(key) !== hasFrom) {
          if (fromKeys === previous.fromKeys)
            fromKeys = new Set(fromKeys);
          if (hasFrom) {
            fromKeys.add(key);
          } else {
            fromKeys.delete(key);
          }
        }
      }
      return overrides === previous.overrides ? previous : { overrides, fromKeys };
    });
  }, []);
  const updateDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath, update) => updateDragOverridesBatch([{ nodePath, update }]), [updateDragOverridesBatch]);
  const remapDragOverrideFields = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((remappings) => {
    setDragOverrideState((previous) => {
      const moves = remappings.flatMap((remapping) => {
        const previousKey = makeSequencePropsSubscriptionKey(remapping.previousNodePath);
        const key = remapping.nodePath ? makeSequencePropsSubscriptionKey(remapping.nodePath) : null;
        if (previousKey === key) {
          return [];
        }
        const fields = Object.entries(remapping.fields).filter(([field, expected]) => previous.overrides[previousKey]?.[field] === expected);
        return fields.length > 0 ? [{ previousKey, key, fields }] : [];
      });
      if (moves.length === 0) {
        return previous;
      }
      const overrides = { ...previous.overrides };
      const changedKeys = new Set;
      const getMutableFields = (key) => {
        if (!changedKeys.has(key)) {
          changedKeys.add(key);
          overrides[key] = { ...overrides[key] };
        }
        return overrides[key];
      };
      for (const { previousKey, fields } of moves) {
        const source = getMutableFields(previousKey);
        for (const [field] of fields) {
          delete source[field];
        }
      }
      for (const { key, fields } of moves) {
        if (key === null) {
          continue;
        }
        for (const [field, value] of fields) {
          if (overrides[key]?.[field] !== undefined) {
            continue;
          }
          getMutableFields(key)[field] = value;
        }
      }
      let { fromKeys } = previous;
      for (const key of changedKeys) {
        const hasFrom = overrides[key].from !== undefined;
        if (Object.keys(overrides[key]).length === 0) {
          delete overrides[key];
        }
        if (fromKeys.has(key) === hasFrom) {
          continue;
        }
        if (fromKeys === previous.fromKeys) {
          fromKeys = new Set(fromKeys);
        }
        if (hasFrom) {
          fromKeys.add(key);
        } else {
          fromKeys.delete(key);
        }
      }
      return { overrides, fromKeys };
    });
  }, []);
  const subscribeDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((key, listener) => {
    if (key === null) {
      return () => {
        return;
      };
    }
    let listeners = dragOverridesStore.current.listeners.get(key);
    if (!listeners) {
      listeners = new Set;
      dragOverridesStore.current.listeners.set(key, listeners);
    }
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        dragOverridesStore.current.listeners.delete(key);
      }
    };
  }, []);
  const getDragOverridesSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((key) => {
    return key === null ? emptyDragOverrides : dragOverridesStore.current.snapshot[key] ?? emptyDragOverrides;
  }, []);
  useIsomorphicLayoutEffect4(() => {
    const previous = dragOverridesStore.current.snapshot;
    dragOverridesStore.current.snapshot = dragOverrides;
    for (const key of new Set([
      ...Object.keys(previous),
      ...Object.keys(dragOverrides)
    ])) {
      if (previous[key] !== dragOverrides[key]) {
        for (const listener of dragOverridesStore.current.listeners.get(key) ?? []) {
          listener();
        }
      }
    }
  }, [dragOverrides]);
  const subscribeEffectDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((key, listener) => {
    if (key === null) {
      return () => {
        return;
      };
    }
    let listeners = effectDragOverridesStore.current.listeners.get(key);
    if (!listeners) {
      listeners = new Set;
      effectDragOverridesStore.current.listeners.set(key, listeners);
    }
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        effectDragOverridesStore.current.listeners.delete(key);
      }
    };
  }, []);
  const getEffectDragOverridesSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((key) => {
    return key === null ? emptyEffectDragOverrides : effectDragOverridesStore.current.byNode.get(key) ?? emptyEffectDragOverrides;
  }, []);
  useIsomorphicLayoutEffect4(() => {
    const previous = effectDragOverridesStore.current.snapshot;
    const byNode = new Map(effectDragOverridesStore.current.byNode);
    const changedNodes = new Set;
    for (const flatKey of new Set([
      ...Object.keys(previous),
      ...Object.keys(effectDragOverridesState)
    ])) {
      if (previous[flatKey] === effectDragOverridesState[flatKey]) {
        continue;
      }
      const separator = flatKey.lastIndexOf(".effects.");
      if (separator === -1) {
        throw new Error("Invalid effect drag override key");
      }
      const nodeKey = flatKey.slice(0, separator);
      const effectIndex = flatKey.slice(separator + ".effects.".length);
      if (!changedNodes.has(nodeKey)) {
        byNode.set(nodeKey, { ...byNode.get(nodeKey) });
        changedNodes.add(nodeKey);
      }
      const next = byNode.get(nodeKey);
      if (effectDragOverridesState[flatKey] === undefined) {
        delete next[effectIndex];
      } else {
        next[effectIndex] = effectDragOverridesState[flatKey];
      }
    }
    for (const nodeKey of changedNodes) {
      if (Object.keys(byNode.get(nodeKey)).length === 0) {
        byNode.delete(nodeKey);
      }
    }
    effectDragOverridesStore.current.snapshot = effectDragOverridesState;
    effectDragOverridesStore.current.byNode = byNode;
    for (const nodeKey of changedNodes) {
      for (const listener of effectDragOverridesStore.current.listeners.get(nodeKey) ?? []) {
        listener();
      }
    }
  }, [effectDragOverridesState]);
  const clearDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath) => {
    setDragOverrideState((prevState) => {
      const prev = prevState.overrides;
      const key = makeSequencePropsSubscriptionKey(nodePath);
      if (!prev[key]) {
        return prevState;
      }
      const next = { ...prev };
      delete next[key];
      const nextFromKeys = prevState.fromKeys.has(key) ? new Set(prevState.fromKeys) : prevState.fromKeys;
      nextFromKeys.delete(key);
      return { overrides: next, fromKeys: nextFromKeys };
    });
  }, []);
  const setEffectDragOverridesBatch = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((overrides) => {
    setEffectDragOverridesState((prev) => {
      let next = null;
      for (const { nodePath, effectIndex, key, value } of overrides) {
        const mapKey = effectDragOverridesKey(nodePath, effectIndex);
        const existing = (next ?? prev)[mapKey]?.[key];
        if (existing === value || existing?.type === "static" && value.type === "static" && Object.is(existing.value, value.value)) {
          continue;
        }
        if (next === null) {
          next = { ...prev };
        }
        if (next[mapKey] === prev[mapKey]) {
          next[mapKey] = { ...prev[mapKey] };
        }
        next[mapKey][key] = value;
      }
      return next ?? prev;
    });
  }, []);
  const setEffectDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath, effectIndex, key, value) => setEffectDragOverridesBatch([{ nodePath, effectIndex, key, value }]), [setEffectDragOverridesBatch]);
  const updateEffectDragOverridesBatch = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((updates) => {
    if (updates.length === 0)
      return;
    setEffectDragOverridesState((previous) => {
      let next = previous;
      for (const { nodePath, effectIndex, update } of updates) {
        const key = effectDragOverridesKey(nodePath, effectIndex);
        const current = next[key] ?? emptyDragOverrides;
        const updated = update(current);
        if (updated === current)
          continue;
        const hasOverrides = Object.keys(updated).length > 0;
        if (!hasOverrides && next[key] === undefined)
          continue;
        if (next === previous)
          next = { ...previous };
        if (hasOverrides)
          next[key] = updated;
        else
          delete next[key];
      }
      return next;
    });
  }, []);
  const remapEffectDragOverrideFields = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((remappings) => {
    setEffectDragOverridesState((previous) => {
      const moves = remappings.flatMap((remapping) => {
        const previousKey = effectDragOverridesKey(remapping.previousNodePath, remapping.effectIndex);
        const key = remapping.nodePath ? effectDragOverridesKey(remapping.nodePath, remapping.effectIndex) : null;
        if (previousKey === key)
          return [];
        const fields = Object.entries(remapping.fields).filter(([field, expected]) => previous[previousKey]?.[field] === expected);
        return fields.length > 0 ? [{ previousKey, key, fields }] : [];
      });
      if (moves.length === 0)
        return previous;
      const next = { ...previous };
      const changedKeys = new Set;
      const getMutableFields = (key) => {
        if (!changedKeys.has(key)) {
          changedKeys.add(key);
          next[key] = { ...next[key] };
        }
        return next[key];
      };
      for (const { previousKey, fields } of moves) {
        const source = getMutableFields(previousKey);
        for (const [field] of fields)
          delete source[field];
      }
      for (const { key, fields } of moves) {
        if (key === null)
          continue;
        for (const [field, value] of fields) {
          if (next[key]?.[field] !== undefined)
            continue;
          getMutableFields(key)[field] = value;
        }
      }
      for (const key of changedKeys) {
        if (Object.keys(next[key]).length === 0)
          delete next[key];
      }
      return next;
    });
  }, []);
  const clearEffectDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath, effectIndex) => {
    setEffectDragOverridesState((prev) => {
      const mapKey = effectDragOverridesKey(nodePath, effectIndex);
      if (!prev[mapKey]) {
        return prev;
      }
      const next = { ...prev };
      delete next[mapKey];
      return next;
    });
  }, []);
  const updatePropStatuses = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((update) => {
    const previous = requestedPropStatusesRef.current;
    const next = update(previous);
    if (next === previous) {
      return;
    }
    requestedPropStatusesRef.current = next;
    setPropStatusesMapState(next);
  }, []);
  const setPropStatusesBatch = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((updates) => {
    if (updates.length === 0)
      return;
    updatePropStatuses((previous) => {
      let next = previous;
      for (const { nodePath, update } of updates) {
        const key = makeSequencePropsSubscriptionKey(nodePath);
        const current = next[key];
        const updated = update(current);
        if (updated === current)
          continue;
        if (next === previous)
          next = { ...previous };
        next[key] = updated;
      }
      return next;
    });
  }, [updatePropStatuses]);
  const setPropStatuses = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath, update) => setPropStatusesBatch([{ nodePath, update }]), [setPropStatusesBatch]);
  const remapPropStatuses = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((remappings) => {
    updatePropStatuses((prev) => {
      const next = { ...prev };
      for (const remapping of remappings) {
        delete next[makeSequencePropsSubscriptionKey(remapping.previousNodePath)];
      }
      for (const remapping of remappings) {
        if (remapping.nodePath !== null && remapping.result !== null) {
          next[makeSequencePropsSubscriptionKey(remapping.nodePath)] = remapping.result;
        }
      }
      return next;
    });
  }, [updatePropStatuses]);
  const dragOverridesSubscription = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    subscribe: subscribeDragOverrides,
    getSnapshot: getDragOverridesSnapshot,
    subscribeEffects: subscribeEffectDragOverrides,
    getEffectSnapshot: getEffectDragOverridesSnapshot
  }), [
    getDragOverridesSnapshot,
    getEffectDragOverridesSnapshot,
    subscribeDragOverrides,
    subscribeEffectDragOverrides
  ]);
  const getDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath) => {
    return dragOverrides[makeSequencePropsSubscriptionKey(nodePath)] ?? {};
  }, [dragOverrides]);
  const getEffectDragOverrides = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((nodePath, effectIndex) => {
    return effectDragOverridesState[effectDragOverridesKey(nodePath, effectIndex)] ?? {};
  }, [effectDragOverridesState]);
  const propStatusesContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      propStatuses
    };
  }, [propStatuses]);
  const propStatusesSubscription = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    subscribe: (key, listener) => {
      if (key === null) {
        return () => {
          return;
        };
      }
      let listeners = propStatusListeners.current.get(key);
      if (!listeners) {
        listeners = new Set;
        propStatusListeners.current.set(key, listeners);
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          propStatusListeners.current.delete(key);
        }
      };
    },
    getSnapshot: (key) => key === null ? null : requestedPropStatusesRef.current[key] ?? null
  }), []);
  const dragOverridesContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      getDragOverrides,
      getEffectDragOverrides
    };
  }, [getDragOverrides, getEffectDragOverrides]);
  const dragOverridesRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(dragOverridesContext);
  useIsomorphicLayoutEffect4(() => {
    dragOverridesRef.current = dragOverridesContext;
  }, [dragOverridesContext]);
  const settersContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      setDragOverrides,
      updateDragOverrides,
      updateDragOverridesBatch,
      remapDragOverrideFields,
      clearDragOverrides,
      setEffectDragOverrides,
      updateEffectDragOverridesBatch,
      remapEffectDragOverrideFields,
      clearEffectDragOverrides,
      setPropStatuses,
      setPropStatusesBatch,
      remapPropStatuses
    };
  }, [
    setDragOverrides,
    updateDragOverrides,
    updateDragOverridesBatch,
    remapDragOverrideFields,
    clearDragOverrides,
    setEffectDragOverrides,
    updateEffectDragOverridesBatch,
    remapEffectDragOverrideFields,
    clearEffectDragOverrides,
    setPropStatuses,
    setPropStatusesBatch,
    remapPropStatuses
  ]);
  const batchSettersContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ setDragOverridesBatch, setEffectDragOverridesBatch }), [setDragOverridesBatch, setEffectDragOverridesBatch]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceRegistryProvider, {
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EffectPreviewProvider, {
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModePropStatusesRefContext.Provider, {
        value: propStatusesRef,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModePropStatusesSubscriptionContext.Provider, {
          value: propStatusesSubscription,
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModePropStatusesContext.Provider, {
            value: propStatusesContext,
            children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceManagerScopeProviders, {
              dragOverridesSubscription,
              fromKeys: dragOverrideState.fromKeys,
              children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModeDragOverridesContext.Provider, {
                value: dragOverridesContext,
                children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModeDragOverridesRefContext.Provider, {
                  value: dragOverridesRef,
                  children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModeSettersContext.Provider, {
                    value: settersContext,
                    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModeBatchSettersContext.Provider, {
                      value: batchSettersContext,
                      children
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
};

// src/timeline-track-context.ts

var TimelineTrackContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);

// src/use-premounting.ts


// src/PremountContext.tsx

var PremountContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  premountFramesRemaining: 0
});

// src/use-premounting.ts
var usePremounting = ({
  from,
  durationInFrames,
  premountFor,
  postmountFor,
  style,
  styleWhilePremounted,
  styleWhilePostmounted,
  hideWhilePremounted
}) => {
  const parentPremountContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(PremountContext);
  const environment = useRemotionEnvironment();
  const { fps } = useVideoConfig();
  const defaultPremountInSeconds = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DefaultPremountContext);
  const effectivePremountFor = premountFor ?? Math.round(defaultPremountInSeconds * fps);
  const effectivePostmountFor = postmountFor ?? 0;
  const needsFrame = !environment.isRendering && (effectivePremountFor !== 0 || effectivePostmountFor !== 0);
  const frame = useCurrentFrameWithOptionalSubscription(needsFrame) - parentPremountContext.premountFramesRemaining;
  const endExclusive = from + durationInFrames;
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const boundaryTolerance = getSequenceBoundaryTolerance({
    absoluteFrame: useTimelinePositionWithOptionalSubscription(needsFrame),
    cumulatedFrom: sequenceContext ? sequenceContext.cumulatedFrom + sequenceContext.relativeFrom : 0,
    from,
    parentPlaybackRate: sequenceContext?.playbackRate ?? 1,
    durationInFrames
  });
  const premountingActive = !environment.isRendering && frame - from < -boundaryTolerance && frame - (from - effectivePremountFor) >= -boundaryTolerance;
  const postmountingActive = !environment.isRendering && frame - endExclusive >= -boundaryTolerance && frame - (endExclusive + effectivePostmountFor) < -boundaryTolerance;
  const isPremountingOrPostmounting = premountingActive || postmountingActive;
  const freezeFrame = premountingActive ? from : postmountingActive ? from + durationInFrames - 1 : 0;
  const premountingStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (!isPremountingOrPostmounting) {
      return style;
    }
    return {
      ...style,
      ...hideWhilePremounted === "opacity" ? { opacity: 0 } : { display: "none" },
      pointerEvents: "none",
      ...premountingActive ? styleWhilePremounted : {},
      ...postmountingActive ? styleWhilePostmounted : {}
    };
  }, [
    isPremountingOrPostmounting,
    hideWhilePremounted,
    postmountingActive,
    premountingActive,
    style,
    styleWhilePostmounted,
    styleWhilePremounted
  ]);
  return {
    effectivePremountFor,
    effectivePostmountFor,
    premountingActive,
    postmountingActive,
    isPremountingOrPostmounting,
    freezeFrame,
    premountingStyle
  };
};

// src/use-sequence-registration.ts

var useIsomorphicLayoutEffect5 = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var useSequenceRegistration = ({
  getSequence,
  id
}) => {
  const { registerSequence, unregisterSequence, updateSequence } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceManagerActionsContext);
  const registrationDisabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DisableSequenceRegistrationContext);
  const commitRegistrationEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceCommitRegistrationContext);
  const getSequenceRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(getSequence);
  useIsomorphicLayoutEffect5(() => {
    getSequenceRef.current = getSequence;
  }, [getSequence]);
  const lastRegisteredGetterRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const registrationEnabled = getSequence !== null && !registrationDisabled && !commitRegistrationEnabled;
  const registration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => commitRegistrationEnabled && !registrationDisabled && getSequence !== null ? getSequence() : null, [commitRegistrationEnabled, getSequence, registrationDisabled]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!registrationEnabled) {
      return;
    }
    const currentGetter = getSequenceRef.current;
    if (currentGetter === null) {
      throw new Error("Expected a sequence registration getter");
    }
    registerSequence(currentGetter());
    lastRegisteredGetterRef.current = currentGetter;
    return () => {
      lastRegisteredGetterRef.current = null;
      unregisterSequence(id);
    };
  }, [id, registerSequence, registrationEnabled, unregisterSequence]);
  useIsomorphicLayoutEffect5(() => {
    if (commitRegistrationEnabled || registrationDisabled || getSequence === null || lastRegisteredGetterRef.current === null || lastRegisteredGetterRef.current === getSequence) {
      return;
    }
    updateSequence(getSequence());
    lastRegisteredGetterRef.current = getSequence;
  }, [
    commitRegistrationEnabled,
    getSequence,
    registrationDisabled,
    updateSequence
  ]);
  return registration;
};

// src/with-interactivity-schema.ts


// src/delete-nested-key.ts
var deleteNestedKey = (obj, keysToRemove) => {
  for (const key of keysToRemove) {
    const parts = key.split(".");
    const parents = [obj];
    let current = obj;
    for (let i = 0;i < parts.length - 1; i++) {
      const part = parts[i];
      const next = current[part];
      if (next === undefined || next === null) {
        current = null;
        break;
      }
      current = next;
      parents.push(current);
    }
    if (current === null) {
      continue;
    }
    delete current[parts[parts.length - 1]];
    for (let i = parents.length - 1;i > 0; i--) {
      const parent = parents[i];
      if (Object.keys(parent).length === 0) {
        const parentKey = parts[i - 1];
        delete parents[i - 1][parentKey];
      } else {
        break;
      }
    }
  }
  return obj;
};

// src/flatten-schema.ts
var flattenActiveSchema = (schema, resolve) => {
  const out = {};
  for (const key of Object.keys(schema)) {
    const field = schema[key];
    if (field.type === "hidden") {
      continue;
    } else if (field.type === "enum") {
      out[key] = field;
      const current = resolve(key) ?? field.default;
      const variant = field.variants[current];
      if (variant) {
        Object.assign(out, flattenActiveSchema(variant, resolve));
      }
    } else {
      out[key] = field;
    }
  }
  return out;
};
var getFlatSchemaWithAllKeys = (schema) => {
  const out = {};
  const addKey = (key, field) => {
    if (key in out) {
      return;
    }
    out[key] = field;
  };
  for (const key of Object.keys(schema)) {
    const field = schema[key];
    addKey(key, field);
    if (field.type === "enum") {
      for (const variant of Object.values(field.variants)) {
        const flatVariant = getFlatSchemaWithAllKeys(variant);
        for (const variantKey of Object.keys(flatVariant)) {
          addKey(variantKey, flatVariant[variantKey]);
        }
      }
    }
  }
  return out;
};

// src/optimistic-sequence-deletion.ts

var deletions = new Map;
var stackToNode = new Map;
var listeners = new Set;
var empty = new Set;
var snapshot = empty;
var keyForNode = (node) => JSON.stringify([node.absolutePath, node.nodePath]);
var publish = (force = false) => {
  const next = new Set([...deletions].filter(([, value]) => value.deleted).map(([key]) => key));
  if (!force && next.size === snapshot.size && [...next].every((key) => snapshot.has(key))) {
    return;
  }
  snapshot = next.size === 0 ? empty : next;
  for (const listener of listeners) {
    listener();
  }
};
var subscribe = (listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
var usePendingSequenceDeletions = () => {
  const environment = useRemotionEnvironment();
  const value = useSyncExternalStore2(subscribe, () => snapshot, () => empty);
  return environment.isStudio && !environment.isRendering ? value : empty;
};
var OptimisticSequenceDeletion = {
  getSnapshot: () => snapshot,
  register: (stack, node) => {
    if (stack === null || node === null) {
      return;
    }
    const key = keyForNode(node);
    if (stackToNode.get(stack) === key) {
      return;
    }
    stackToNode.set(stack, key);
    if (snapshot.size > 0) {
      publish(true);
    }
  },
  isDeleted: (node, pending) => node !== null && pending.has(keyForNode(node)),
  isElementDeleted: (element, pending) => {
    if (!(0,react__WEBPACK_IMPORTED_MODULE_1__.isValidElement)(element)) {
      return false;
    }
    const stack = element.props._remotionInternalStack;
    const key = stack === undefined ? undefined : stackToNode.get(stack);
    return key !== undefined && pending.has(key);
  },
  set: (nodes, revision, deleted) => {
    for (const node of nodes) {
      const key = keyForNode(node);
      const previous = deletions.get(key);
      if (previous && previous.revision > revision) {
        continue;
      }
      deletions.set(key, { id: revision, revision, deleted });
    }
    publish();
  },
  rollback: (nodes, revision) => {
    for (const node of nodes) {
      const key = keyForNode(node);
      if (deletions.get(key)?.revision === revision) {
        deletions.delete(key);
      }
    }
    publish();
  },
  rollbackRevision: (revision) => {
    for (const [key, deletion] of deletions) {
      if (deletion.revision === revision) {
        deletions.delete(key);
      }
    }
    publish();
  },
  remap: (remappings) => {
    const moves = remappings.flatMap((remapping) => {
      const oldKey = keyForNode(remapping.previousNodePath);
      const deletion = deletions.get(oldKey);
      if (deletion?.id !== remapping.revision) {
        return [];
      }
      const newKey = remapping.nodePath === null ? null : keyForNode(remapping.nodePath);
      return oldKey === newKey ? [] : [{ oldKey, newKey, deletion }];
    });
    if (moves.length === 0) {
      return;
    }
    for (const { oldKey } of moves) {
      deletions.delete(oldKey);
    }
    for (const { newKey, deletion } of moves) {
      if (newKey === null) {
        continue;
      }
      const existing = deletions.get(newKey);
      if (existing && existing.revision > deletion.revision) {
        continue;
      }
      deletions.set(newKey, deletion);
    }
    publish();
  },
  restore: (nodes, revision, deleted) => {
    for (const node of nodes) {
      const key = keyForNode(node);
      const previous = deletions.get(key);
      if (previous && previous.revision <= revision) {
        deletions.set(key, { ...previous, revision, deleted });
      }
    }
    publish();
  },
  prepareRetirement: (nodes, dispatchedRevision) => {
    const keys = nodes.map(keyForNode);
    return () => {
      let changed = false;
      for (const key of keys) {
        const deletion = deletions.get(key);
        if (deletion !== undefined && deletion.id <= dispatchedRevision) {
          changed = deletions.delete(key) || changed;
        }
      }
      if (changed) {
        publish();
      }
    };
  }
};

// src/react-refresh-event.ts
var REACT_REFRESH_STARTED_EVENT = "remotion-react-refresh-started";
var REACT_REFRESH_FINISHED_EVENT = "remotion-react-refresh-finished";

// src/sequence-node-path.tsx

var OverrideIdsToNodePathsGettersContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  overrideIdToNodePathMappings: {}
});
var OverrideIdsToNodePathsSettersContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  setOverrideIdToNodePath: () => {
    throw new Error("OverrideIdsToNodePathsSettersContext not initialized");
  }
});

// src/interpolate-keyframed-status.ts
var interpolatePaths = null;
var setInterpolatePaths = (interpolator) => {
  interpolatePaths = interpolator;
};
var easingToFn = ({
  easing,
  forceSpringAllowTail
}) => {
  switch (easing.type) {
    case "linear":
      return _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .Easing2 */ .ky.linear;
    case "step1":
      return _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .Easing2 */ .ky.step1;
    case "spring":
      return _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .Easing2 */ .ky.spring({
        allowTail: forceSpringAllowTail ?? easing.allowTail ?? undefined,
        damping: easing.damping,
        durationRestThreshold: easing.durationRestThreshold ?? undefined,
        mass: easing.mass,
        overshootClamping: easing.overshootClamping,
        stiffness: easing.stiffness
      });
    case "bezier":
      return (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .bezier */ .a7)(easing.x1, easing.y1, easing.x2, easing.y2);
    default:
      throw new TypeError(`Unsupported easing: ${JSON.stringify(easing)}`);
  }
};
var prepareNumericKeyframedStatus = ({
  forceSpringAllowTail,
  status
}) => {
  if (status.interpolationFunction !== "interpolate" || status.keyframes.length === 0) {
    return null;
  }
  const sortedKeyframes = [...status.keyframes].sort((a, b) => a.frame - b.frame);
  const inputRange = sortedKeyframes.map((keyframe) => keyframe.frame);
  const outputRange = sortedKeyframes.map((keyframe) => keyframe.value);
  if (!outputRange.every((value) => typeof value === "number")) {
    return null;
  }
  try {
    const evaluate = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .prepareNumericInterpolation */ .rU)({
      inputRange,
      outputRange,
      options: {
        easing: status.easing.map((easing) => easingToFn({ easing, forceSpringAllowTail })),
        extrapolateLeft: status.clamping.left,
        extrapolateRight: status.clamping.right,
        output: status.output,
        posterize: status.posterize
      }
    });
    return (frame) => {
      try {
        return evaluate(frame);
      } catch {
        return null;
      }
    };
  } catch {
    return null;
  }
};
var interpolateKeyframedStatus = ({
  frame,
  forceSpringAllowTail,
  status
}) => {
  const { keyframes, easing, clamping, interpolationFunction } = status;
  if (keyframes.length === 0) {
    return null;
  }
  const sortedKeyframes = [...keyframes].sort((a, b) => a.frame - b.frame);
  const inputRange = sortedKeyframes.map((k) => k.frame);
  const outputs = sortedKeyframes.map((k) => k.value);
  if (interpolationFunction === "interpolatePaths") {
    if (!outputs.every((v) => typeof v === "string")) {
      return null;
    }
    if (keyframes.length === 1) {
      return outputs[0];
    }
    if (!interpolatePaths || clamping.left === "identity" || clamping.right === "identity") {
      return null;
    }
    try {
      return interpolatePaths(frame, inputRange, outputs, {
        easing: easing.map((e) => easingToFn({ easing: e, forceSpringAllowTail })),
        extrapolateLeft: clamping.left,
        extrapolateRight: clamping.right,
        posterize: status.posterize
      });
    } catch {
      return null;
    }
  }
  if (interpolationFunction === "interpolateColors") {
    if (!outputs.every((v) => typeof v === "string")) {
      return null;
    }
    if (keyframes.length === 1) {
      return outputs[0];
    }
    try {
      return (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .interpolateColors2 */ ._x)(frame, inputRange, outputs, {
        easing: easing.map((e) => easingToFn({ easing: e, forceSpringAllowTail })),
        posterize: status.posterize
      });
    } catch {
      return null;
    }
  }
  if (interpolationFunction !== "interpolate") {
    return null;
  }
  try {
    return (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .interpolate2 */ .cq)(frame, inputRange, outputs, {
      easing: easing.map((e) => easingToFn({ easing: e, forceSpringAllowTail })),
      extrapolateLeft: clamping.left,
      extrapolateRight: clamping.right,
      output: status.output,
      posterize: status.posterize
    });
  } catch {
    return null;
  }
};

// src/get-effective-visual-mode-value.ts
var getFrameInKeyframedStatusClock = ({
  frame,
  status
}) => frame * (status.keyframePlaybackRateAdjustment ?? 1) - (status.keyframeDisplayOffsetAdjustment ?? 0);
var resolveDragOverrideValue = ({
  dragOverrideValue,
  frame
}) => {
  if (dragOverrideValue === undefined) {
    return { type: "none" };
  }
  if (dragOverrideValue.type === "static") {
    return { type: "resolved", value: dragOverrideValue.value };
  }
  if (frame === null) {
    return { type: "none" };
  }
  const interpolated = interpolateKeyframedStatus({
    forceSpringAllowTail: null,
    frame: getFrameInKeyframedStatusClock({
      frame,
      status: dragOverrideValue.status
    }),
    status: dragOverrideValue.status
  });
  if (interpolated === null) {
    return { type: "none" };
  }
  return { type: "resolved", value: interpolated };
};
var getEffectiveVisualModeValue = ({
  propStatus,
  dragOverrideValue,
  defaultValue,
  frame = null,
  shouldResortToDefaultValueIfUndefined = false
}) => {
  const dragOverride = resolveDragOverrideValue({
    dragOverrideValue,
    frame
  });
  if (dragOverride.type === "resolved" && dragOverride.value !== undefined) {
    return dragOverride.value;
  }
  if (propStatus.status === "keyframed") {
    if (frame !== null) {
      return interpolateKeyframedStatus({
        forceSpringAllowTail: null,
        frame: getFrameInKeyframedStatusClock({ frame, status: propStatus }),
        status: propStatus
      });
    }
    return shouldResortToDefaultValueIfUndefined ? defaultValue : undefined;
  }
  if (propStatus.codeValue === undefined && shouldResortToDefaultValueIfUndefined) {
    return defaultValue;
  }
  return propStatus.codeValue;
};

// src/use-schema.ts
var DEFAULT_LINEAR_EASING = {
  type: "linear"
};
var getEasingIndexToDuplicate = ({
  insertedKeyframeIndex,
  easingLength,
  keyframeCount
}) => {
  const isSplittingExistingSegment = insertedKeyframeIndex > 0 && insertedKeyframeIndex < keyframeCount - 1;
  if (!isSplittingExistingSegment || easingLength === 0) {
    return null;
  }
  return Math.min(insertedKeyframeIndex - 1, easingLength - 1);
};
var makeStaticDragOverride = (value) => {
  return { type: "static", value };
};
var makeKeyframedDragOverride = ({
  status,
  frame,
  value,
  defaultEasing = DEFAULT_LINEAR_EASING
}) => {
  const existingIndex = status.keyframes.findIndex((keyframe) => keyframe.frame === frame);
  const keyframes = existingIndex === -1 ? [...status.keyframes, { frame, value }].sort((first, second) => first.frame - second.frame) : status.keyframes.map((keyframe, index) => index === existingIndex ? { frame, value } : keyframe);
  const easing = [...status.easing];
  if (existingIndex === -1) {
    const insertedKeyframeIndex = keyframes.findIndex((keyframe) => keyframe.frame === frame);
    const easingIndexToDuplicate = getEasingIndexToDuplicate({
      insertedKeyframeIndex,
      easingLength: easing.length,
      keyframeCount: keyframes.length
    });
    const easingToDuplicate = easingIndexToDuplicate === null ? defaultEasing : easing[easingIndexToDuplicate];
    easing.splice(insertedKeyframeIndex, 0, easingToDuplicate);
  }
  while (easing.length < keyframes.length - 1) {
    easing.push(defaultEasing);
  }
  if (easing.length > keyframes.length - 1) {
    easing.length = keyframes.length - 1;
  }
  return {
    type: "keyframed",
    status: {
      ...status,
      keyframes,
      easing
    }
  };
};
var getStaticDragOverrideValue = (dragOverrideValue) => {
  if (dragOverrideValue?.type !== "static") {
    return;
  }
  return dragOverrideValue.value;
};
var isKeyframedStatus = (status) => {
  return status !== null && status.status === "keyframed";
};
var findFieldInSchema = (schema, key) => {
  if (key in schema) {
    return schema[key];
  }
  for (const field of Object.values(schema)) {
    if (field.type !== "enum") {
      continue;
    }
    for (const variant of Object.values(field.variants)) {
      const found = findFieldInSchema(variant, key);
      if (found) {
        return found;
      }
    }
  }
  return;
};
var computeEffectiveSchemaValuesDotNotation = ({
  schema,
  currentValue,
  overrideValues,
  propStatus,
  frame
}) => {
  const merged = {};
  const propsToDelete = new Set;
  for (const key of Object.keys(currentValue)) {
    const status = propStatus?.[key] ?? null;
    const field = findFieldInSchema(schema, key);
    if (field?.type === "hidden") {
      continue;
    }
    let value;
    if (status === null) {
      const dragOverride = resolveDragOverrideValue({
        dragOverrideValue: overrideValues[key],
        frame
      });
      value = dragOverride.type === "resolved" ? dragOverride.value : currentValue[key];
    } else if (isKeyframedStatus(status) && status.keyframeSyntax === "frame-callback") {
      const override = overrideValues[key];
      const original = currentValue[key];
      if (key === "volume" && typeof original === "function") {
        const curve = prepareNumericKeyframedStatus({
          status: override?.type === "keyframed" ? override.status : status,
          forceSpringAllowTail: null
        });
        value = override?.type === "static" ? override.value : curve === null ? original : (callbackFrame) => curve(callbackFrame) ?? original(callbackFrame);
      } else {
        value = currentValue[key];
      }
    } else if (isKeyframedStatus(status)) {
      if (field?.type === "array") {
        value = currentValue[key];
      } else {
        const dragOverride = resolveDragOverrideValue({
          dragOverrideValue: overrideValues[key],
          frame
        });
        if (dragOverride.type === "resolved") {
          value = dragOverride.value;
        } else if (frame !== null) {
          const interpolated = interpolateKeyframedStatus({
            forceSpringAllowTail: null,
            frame: getFrameInKeyframedStatusClock({ frame, status }),
            status
          });
          value = interpolated ?? currentValue[key];
        } else {
          value = currentValue[key];
        }
      }
    } else if (status.status === "computed") {
      value = currentValue[key];
    } else {
      value = getEffectiveVisualModeValue({
        propStatus: status,
        dragOverrideValue: overrideValues[key],
        defaultValue: field?.default,
        frame,
        shouldResortToDefaultValueIfUndefined: false
      });
    }
    if (field?.type === "asset" && typeof value === "string" && value.startsWith(_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .FILE_TOKEN */ .FU)) {
      value = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .resolveFileTokenToUrl */ .Sk)(value);
    }
    if (value === undefined) {
      propsToDelete.add(key);
    }
    merged[key] = value;
  }
  for (const key of Object.keys(overrideValues)) {
    if (schema[key]?.type === "enum") {
      const propsToDeleteForKey = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .findPropsToDelete */ .yJ)({
        schema,
        key,
        value: merged[key]
      });
      for (const propToDelete of propsToDeleteForKey) {
        propsToDelete.add(propToDelete);
      }
    }
  }
  return { merged, propsToDelete };
};

// src/with-interactivity-schema.ts
var sourceRefreshGeneration = 0;
if (typeof window !== "undefined") {
  window.addEventListener(REACT_REFRESH_STARTED_EVENT, () => {
    sourceRefreshGeneration++;
  });
}
var getNestedValue = (obj, key) => {
  const parts = key.split(".");
  let current = obj;
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== "object")
      return;
    current = current[part];
  }
  return current;
};
var getRuntimeValueForSchemaKey = ({
  flatSchema,
  key,
  props
}) => {
  const value = getNestedValue(props, key);
  if ((flatSchema[key]?.type === "string" || flatSchema[key]?.type === "text-content") && typeof value !== "string") {
    return;
  }
  return value;
};
var readValuesFromProps = (props, keys, flatSchema) => {
  const out = {};
  for (const key of keys) {
    out[key] = flatSchema ? getRuntimeValueForSchemaKey({ flatSchema, key, props }) : getNestedValue(props, key);
  }
  return out;
};
var selectActiveKeys = (schema, values) => {
  return Object.keys(flattenActiveSchema(schema, (key) => values[key]));
};
var mergeValues = ({
  flatSchema,
  props,
  valuesDotNotation,
  schemaKeys,
  propsToDelete
}) => {
  const merged = { ...props };
  for (const key of schemaKeys) {
    const value = valuesDotNotation[key];
    if ((flatSchema[key]?.type === "string" || flatSchema[key]?.type === "text-content") && value === undefined) {
      continue;
    }
    const parts = key.split(".");
    if (parts.length === 1) {
      merged[key] = value;
      continue;
    }
    let current = merged;
    for (let i = 0;i < parts.length - 1; i++) {
      const part = parts[i];
      if (typeof current[part] === "object" && current[part] !== null) {
        current[part] = { ...current[part] };
      } else {
        current[part] = {};
      }
      current = current[part];
    }
    current[parts[parts.length - 1]] = value;
  }
  const propsToDeleteWithoutTextContent = new Set([...propsToDelete].filter((key) => !((flatSchema[key]?.type === "string" || flatSchema[key]?.type === "text-content") && valuesDotNotation[key] === undefined)));
  deleteNestedKey(merged, propsToDeleteWithoutTextContent);
  return merged;
};
var DisableInteractivityContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var DisableInteractivityProvider = ({ children }) => {
  return react__WEBPACK_IMPORTED_MODULE_1__.createElement(DisableInteractivityContext.Provider, { value: true }, children);
};
var EnableInteractivityContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);
var EnableInteractivityProvider = ({ children }) => {
  return react__WEBPACK_IMPORTED_MODULE_1__.createElement(EnableInteractivityContext.Provider, { value: true }, children);
};
var withInteractivitySchema = ({
  Component,
  componentName,
  componentIdentity = null,
  schema,
  supportsEffects
}) => {
  const schemaWithSequenceName = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .extendSchemaWithSequenceName */ .KC)(schema);
  const flatSchema = getFlatSchemaWithAllKeys(schemaWithSequenceName);
  const flatKeys = Object.keys(flatSchema);
  let stackToOverrideMap = {};
  let overrideMapGeneration = sourceRefreshGeneration;
  const Wrapped = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((props, ref) => {
    const {
      _remotionInternalStack: internalStack,
      ...propsWithoutInternalStack
    } = props;
    const cleanProps = propsWithoutInternalStack;
    const env = useRemotionEnvironment();
    const pendingDeletions = usePendingSequenceDeletions();
    const canUseRemotionHooks = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CanUseRemotionHooks);
    const disableInteractivity = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DisableInteractivityContext);
    const enableInteractivity = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(EnableInteractivityContext);
    if (!env.isStudio && !enableInteractivity || env.isRendering || !canUseRemotionHooks || disableInteractivity) {
      return react__WEBPACK_IMPORTED_MODULE_1__.createElement(Component, {
        ...cleanProps,
        controls: null,
        ref
      });
    }
    const nodePathMapping = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(OverrideIdsToNodePathsGettersContext);
    const videoConfig = useUnsafeVideoConfig();
    const durationInFrames = videoConfig?.durationInFrames;
    const fps = videoConfig?.fps;
    const height = videoConfig?.height;
    const width = videoConfig?.width;
    const videoConfigValues = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => durationInFrames === undefined || fps === undefined || height === undefined || width === undefined ? null : {
      durationInFrames,
      fps,
      height,
      width
    }, [durationInFrames, fps, height, width]);
    const passedControls = cleanProps.controls;
    const resolvedPassedControls = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
      if (!passedControls || getStackForControls(passedControls) !== null || internalStack === undefined) {
        return passedControls;
      }
      const controlsWithStack = { ...passedControls };
      setStackForControls(controlsWithStack, internalStack);
      return controlsWithStack;
    }, [internalStack, passedControls]);
    if (resolvedPassedControls) {
      return react__WEBPACK_IMPORTED_MODULE_1__.createElement(Component, {
        ...cleanProps,
        controls: resolvedPassedControls,
        ref
      });
    }
    const [overrideId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => {
      if (!internalStack) {
        return String(Math.random());
      }
      if (overrideMapGeneration !== sourceRefreshGeneration) {
        stackToOverrideMap = {};
        overrideMapGeneration = sourceRefreshGeneration;
      }
      const existingOverrideId = stackToOverrideMap[internalStack];
      if (existingOverrideId) {
        return existingOverrideId;
      }
      const newOverrideId = String(Math.random());
      stackToOverrideMap[internalStack] = newOverrideId;
      return newOverrideId;
    });
    const nodePath = env.isReadOnlyStudio ? null : nodePathMapping.overrideIdToNodePathMappings[overrideId] ?? null;
    const dragOverrides = useDragOverridesForNodePath(nodePath);
    const sequenceStatus = usePropStatusForNodePath(nodePath);
    const propStatus = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => sequenceStatus?.canUpdate ? (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .evaluateSourcePropStatusesWithCallbacks */ .eA)(sequenceStatus.props, videoConfigValues) : undefined, [sequenceStatus, videoConfigValues]);
    const needsFrame = flatKeys.some((key) => propStatus?.[key]?.status === "keyframed" && propStatus[key].keyframeSyntax === "expression" || dragOverrides[key]?.type === "keyframed" && dragOverrides[key].status.keyframeSyntax !== "frame-callback");
    const frame = useCurrentFrameWithOptionalSubscription(needsFrame);
    const runtimeValues = flatKeys.map((key) => getRuntimeValueForSchemaKey({
      flatSchema,
      key,
      props: cleanProps
    }));
    const currentRuntimeValueDotNotation = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => readValuesFromProps(cleanProps, flatKeys, flatSchema), runtimeValues);
    const [runtimeValueStore] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => createRuntimeValueStore(currentRuntimeValueDotNotation));
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      runtimeValueStore.setSnapshot(currentRuntimeValueDotNotation);
    }, [currentRuntimeValueDotNotation, runtimeValueStore]);
    const controls = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
      const controlsForRender = {
        schema: schemaWithSequenceName,
        currentRuntimeValueDotNotation,
        runtimeValues: runtimeValueStore.store,
        videoConfigValues,
        overrideId,
        supportsEffects,
        componentIdentity,
        componentName
      };
      setStackForControls(controlsForRender, internalStack);
      return controlsForRender;
    }, [
      currentRuntimeValueDotNotation,
      internalStack,
      overrideId,
      runtimeValueStore.store,
      videoConfigValues
    ]);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      OptimisticSequenceDeletion.register(internalStack ?? null, nodePath);
    }, [internalStack, nodePath]);
    const { merged: valuesDotNotation, propsToDelete } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
      return computeEffectiveSchemaValuesDotNotation({
        schema: schemaWithSequenceName,
        currentValue: currentRuntimeValueDotNotation,
        overrideValues: dragOverrides,
        propStatus,
        frame
      });
    }, [currentRuntimeValueDotNotation, dragOverrides, propStatus, frame]);
    const activeKeys = selectActiveKeys(schemaWithSequenceName, valuesDotNotation);
    const mergedProps = mergeValues({
      flatSchema,
      props: cleanProps,
      valuesDotNotation,
      schemaKeys: activeKeys,
      propsToDelete
    });
    const nameStatus = propStatus?.name;
    if (flatSchema.name?.type === "hidden" && nameStatus?.status === "static") {
      mergedProps.name = typeof nameStatus.codeValue === "string" ? nameStatus.codeValue : undefined;
    }
    if (OptimisticSequenceDeletion.isDeleted(nodePath, pendingDeletions)) {
      return null;
    }
    return react__WEBPACK_IMPORTED_MODULE_1__.createElement(Component, {
      ...mergedProps,
      controls,
      ref
    });
  });
  Wrapped.displayName = `withInteractivitySchema(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
};

// src/Sequence.tsx

var SeriesContentVisibilityContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(true);
var SequenceContextProvider = withCommittedMetadata(SequenceContext.Provider);
var EMPTY_EFFECTS = [];
var getSequenceRegistration = (sequence) => {
  return sequence;
};
var getSequenceStack = (stack) => {
  return stack;
};
var getSequenceCurrentFrame = (ref) => {
  return ref.current;
};
var setSequenceWrapperRef = (ref, wrapperRef, node) => {
  wrapperRef.current = node;
  if (typeof ref === "function") {
    ref(node);
  } else if (ref) {
    ref.current = node;
  }
};
var getSingleChildPropsFromRef = (childrenRef) => getSingleChildProps(childrenRef.current);
var RegularSequenceContentRefForwardingFunction = ({
  timing,
  from = 0,
  trimBefore = 0,
  playbackRate = 1,
  loop = false,
  freeze,
  durationInFrames,
  children,
  name,
  height,
  width,
  showInTimeline = true,
  hidden = false,
  controls,
  refForOutline: outlineOverride = null,
  _remotionInternalEffects,
  _remotionInternalTimelineTrack: timelineTrackItem,
  _remotionInternalLoopDisplay: loopDisplay,
  _remotionInternalStack: stack,
  _remotionInternalSingleChildComponent: childComponentOverride,
  _remotionInternalSingleChildren: authoredChildrenOverride,
  documentationLink,
  _remotionInternalPremountDisplay: premountDisplay,
  _remotionInternalPostmountDisplay: postmountDisplay,
  _remotionInternalIsMedia: isMedia,
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  ...other
}, ref) => {
  const { layout = "absolute-fill" } = other;
  const [id] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const parentLoop = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(LoopContext);
  const activityRequested = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityContext);
  const parentDormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const activitySuspended = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivitySuspensionContext);
  const hadActivity = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const env = useRemotionEnvironment();
  const activityEnabled = activityRequested && env.isStudio && !env.isRendering;
  const timelineTrack = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(TimelineTrackContext);
  const timelineTrackRole = timelineTrackItem?.role ?? "clip";
  const seriesOffset = timelineTrackItem?.seriesOffset ?? null;
  const parentPlaybackRate = parentSequence?.playbackRate ?? 1;
  const cumulativePlaybackRate = parentPlaybackRate * playbackRate;
  const cumulatedFrom = parentSequence ? parentSequence.cumulatedFrom + parentSequence.relativeFrom : 0;
  if (layout !== "absolute-fill" && layout !== "none") {
    throw new TypeError(`The layout prop of <Sequence /> expects either "absolute-fill" or "none", but you passed: ${layout}`);
  }
  const cropProps = { cropLeft, cropRight, cropTop, cropBottom };
  const hasCropProp = Object.values(cropProps).some((value) => value !== undefined);
  if (layout === "none" && hasCropProp) {
    throw new TypeError('The cropLeft, cropRight, cropTop and cropBottom props of <Sequence /> are only supported with layout="absolute-fill".');
  }
  validateSequenceCrop(cropProps);
  const {
    left: resolvedCropLeft,
    right: resolvedCropRight,
    top: resolvedCropTop,
    bottom: resolvedCropBottom
  } = resolveSequenceCrop(cropProps);
  if (layout === "none" && typeof other.style !== "undefined") {
    throw new TypeError('If layout="none", you may not pass a style. Passed: ' + JSON.stringify(other.style));
  }
  const {
    effectiveDurationInFrames,
    actualDurationInFrames,
    loopPeriod,
    loopIteration,
    contentVisible,
    inheritedFrozenFrame,
    currentFrameRef
  } = timing;
  const videoConfig = useVideoConfig();
  const authoredDuration = durationInFrames ?? Infinity;
  const isOpenEnded = authoredDuration === Infinity;
  const contentDurationInFrames = isOpenEnded ? videoConfig.durationInFrames : authoredDuration;
  if (typeof contentDurationInFrames !== "number") {
    throw new TypeError(`You passed to durationInFrames an argument of type ${typeof contentDurationInFrames}, but it must be a number.`);
  }
  if (contentDurationInFrames <= 0) {
    throw new TypeError(`durationInFrames must be positive, but got ${contentDurationInFrames}`);
  }
  if (typeof from !== "number") {
    throw new TypeError(`You passed to the "from" props of your <Sequence> an argument of type ${typeof from}, but it must be a number.`);
  }
  if (!Number.isFinite(from)) {
    throw new TypeError(`The "from" prop of a sequence must be finite, but got ${from}.`);
  }
  if (typeof trimBefore !== "number") {
    throw new TypeError(`You passed to the "trimBefore" prop of your <Sequence> an argument of type ${typeof trimBefore}, but it must be a number.`);
  }
  if (trimBefore < 0) {
    throw new TypeError(`The "trimBefore" prop of <Sequence /> must be greater than or equal to 0, but got ${trimBefore}.`);
  }
  if (Number.isNaN(trimBefore)) {
    throw new TypeError('The "trimBefore" prop of <Sequence /> must be a real number, but it is NaN.');
  }
  if (!Number.isFinite(trimBefore)) {
    throw new TypeError(`The "trimBefore" prop of <Sequence /> must be finite, but it is ${trimBefore}.`);
  }
  if (typeof loop !== "boolean") {
    throw new TypeError(`The "loop" prop of <Sequence /> must be a boolean, but is of type ${typeof loop}.`);
  }
  if (loop && !Number.isFinite(durationInFrames)) {
    throw new Error('The "loop" prop of <Sequence /> requires a finite "durationInFrames" prop, because a <Sequence /> has no intrinsic duration.');
  }
  if (typeof freeze !== "undefined" && freeze !== null) {
    if (typeof freeze !== "number") {
      throw new TypeError(`The "freeze" prop of <Sequence /> must be a number, but is of type ${typeof freeze}.`);
    }
    if (Number.isNaN(freeze)) {
      throw new TypeError(`The "freeze" prop of <Sequence /> must be a real number, but it is NaN.`);
    }
    if (!Number.isFinite(freeze)) {
      throw new TypeError(`The "freeze" prop of <Sequence /> must be finite, but it is ${freeze}.`);
    }
  }
  const loopOffset = loopPeriod === null ? 0 : loopIteration * loopPeriod;
  const clockFrom = from + loopOffset;
  const effectiveRelativeFrom = clockFrom - trimBefore / playbackRate;
  const relativeFrom = effectiveRelativeFrom / parentPlaybackRate;
  const absoluteFrom = (parentSequence?.absoluteFrom ?? 0) + relativeFrom;
  const sequenceRegistrationEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceRegistrationContext);
  const canvasOutlinesEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceOutlineContext);
  const shouldDiscoverOutline = env.isStudio || canvasOutlinesEnabled;
  const automaticOutlineRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => shouldDiscoverOutline && layout === "none" && outlineOverride === null ? SequenceOutlineInternals.createRef() : null, [shouldDiscoverOutline, layout, outlineOverride]);
  const wrapperRefForOutline = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const refForOutline = outlineOverride ?? (layout === "none" ? automaticOutlineRef : wrapperRefForOutline);
  const premounting = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return parentSequence?.premounting || Boolean(other._remotionInternalIsPremounting);
  }, [other._remotionInternalIsPremounting, parentSequence?.premounting]);
  const postmounting = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return parentSequence?.postmounting || Boolean(other._remotionInternalIsPostmounting);
  }, [other._remotionInternalIsPostmounting, parentSequence?.postmounting]);
  const currentSequenceStart = cumulatedFrom + relativeFrom;
  const parentSequenceStart = parentSequence ? parentSequence.cumulatedFrom + parentSequence.relativeFrom : 0;
  const parentFirstFrame = parentSequence ? parentSequenceStart - parentSequence.cumulatedNegativeFrom / parentPlaybackRate : 0;
  const firstFrame = Math.max(0, parentFirstFrame, cumulatedFrom + clockFrom / parentPlaybackRate);
  const cumulatedNegativeFrom = (currentSequenceStart - firstFrame) * cumulativePlaybackRate;
  const parentEnd = parentSequence?.localFrameEnd ?? videoConfig.durationInFrames;
  const localFrameEnd = trimBefore + Math.min(authoredDuration, Math.max(0, parentEnd - clockFrom) * playbackRate);
  const contextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      playbackRate: cumulativePlaybackRate,
      absoluteFrom,
      cumulatedFrom,
      relativeFrom,
      cumulatedNegativeFrom,
      durationInFrames: contentDurationInFrames,
      localFrameEnd,
      parentFrom: parentSequence?.relativeFrom ?? 0,
      id,
      height: height ?? parentSequence?.height ?? null,
      width: width ?? parentSequence?.width ?? null,
      premounting,
      postmounting,
      premountDisplay: premountDisplay ?? null,
      postmountDisplay: postmountDisplay ?? null
    };
  }, [
    cumulatedFrom,
    absoluteFrom,
    relativeFrom,
    cumulativePlaybackRate,
    contentDurationInFrames,
    localFrameEnd,
    parentSequence,
    id,
    height,
    width,
    premounting,
    postmounting,
    premountDisplay,
    postmountDisplay,
    cumulatedNegativeFrom
  ]);
  const loopContextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (loopPeriod === null) {
      return null;
    }
    return {
      iteration: loopIteration,
      durationInFrames: contentDurationInFrames
    };
  }, [contentDurationInFrames, loopIteration, loopPeriod]);
  const resolvedLoopDisplay = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (loopDisplay || loopPeriod === null) {
      return loopDisplay;
    }
    return {
      numberOfTimes: actualDurationInFrames / loopPeriod,
      startOffset: 0,
      durationInFrames: loopPeriod
    };
  }, [actualDurationInFrames, loopDisplay, loopPeriod]);
  const timelineClipName = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return name ?? "";
  }, [name]);
  const resolvedDocumentationLink = documentationLink ?? "https://www.remotion.dev/docs/sequence";
  const isInsideSeries = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(IsInsideSeriesContext);
  const authoredChildren = authoredChildrenOverride === undefined ? children : authoredChildrenOverride;
  const singleChildComponent = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => childComponentOverride === undefined ? getSingleChildComponent(authoredChildren) : childComponentOverride, [authoredChildren, childComponentOverride]);
  const childrenRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(authoredChildren);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    childrenRef.current = authoredChildren;
  }, [authoredChildren]);
  const getRegisteredSingleChildProps = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => childComponentOverride === undefined ? getSingleChildPropsFromRef.bind(null, childrenRef) : null, [childComponentOverride]);
  const registrationStack = controls ? getStackForControls(controls) ?? stack ?? null : stack ?? null;
  const getStack = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => getSequenceStack.bind(null, registrationStack), [registrationStack]);
  const registeredFrozenFrame = typeof freeze === "number" ? freeze : null;
  const getCurrentFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => getSequenceCurrentFrame.bind(null, currentFrameRef), [currentFrameRef]);
  const registeredTrimBefore = trimBefore === 0 ? null : trimBefore;
  const parentCumulatedNegativeFrom = parentSequence?.cumulatedNegativeFrom ?? 0;
  const startMediaFrom = isMedia && isMedia.type !== "image" ? isMedia.data.startMediaFrom + parentCumulatedNegativeFrom - cumulatedNegativeFrom : null;
  const mediaFrameAtSequenceZero = isMedia && isMedia.type !== "image" ? isMedia.data.startMediaFrom + parentCumulatedNegativeFrom : null;
  const mediaFreezeFrame = registeredFrozenFrame ?? (contentVisible && !parentDormant && !premounting && !postmounting ? inheritedFrozenFrame : null);
  const frozenMediaFrame = isMedia && isMedia.type !== "image" && mediaFrameAtSequenceZero !== null && mediaFreezeFrame !== null ? mediaFrameAtSequenceZero + (resolvedLoopDisplay ? mediaFreezeFrame % resolvedLoopDisplay.durationInFrames : mediaFreezeFrame) * isMedia.data.playbackRate : null;
  const controlsSchema = controls?.schema;
  const controlsRuntimeValues = controls?.runtimeValues;
  const controlsOverrideId = controls?.overrideId;
  const controlsSupportsEffects = controls?.supportsEffects;
  const controlsComponentIdentity = controls?.componentIdentity;
  const controlsComponentName = controls?.componentName;
  const controlsVideoConfigValues = controls?.videoConfigValues;
  const canInferDuration = (controlsComponentIdentity === "dev.remotion.remotion.Series" || controlsComponentIdentity === "dev.remotion.transitions.TransitionSeries") && !loop && registeredFrozenFrame === null && inheritedFrozenFrame === null && !hidden;
  const autoDuration = canInferDuration && durationInFrames === undefined;
  const isSeriesChild = controlsComponentIdentity === "dev.remotion.remotion.Series.Sequence" || controlsComponentIdentity === "dev.remotion.transitions.TransitionSeries.Sequence" || controlsComponentIdentity === "dev.remotion.transitions.TransitionSeries.Transition" || controlsComponentIdentity === "dev.remotion.transitions.TransitionSeries.Overlay";
  const effectRuntimeValues = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => _remotionInternalEffects?.runtimeValues ?? null, [_remotionInternalEffects]);
  const registrationControls = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (controlsSchema === undefined || controlsRuntimeValues === undefined || controlsOverrideId === undefined || controlsSupportsEffects === undefined || controlsComponentIdentity === undefined || controlsComponentName === undefined || controlsVideoConfigValues === undefined) {
      return null;
    }
    return {
      schema: controlsSchema,
      runtimeValues: controlsRuntimeValues,
      overrideId: controlsOverrideId,
      supportsEffects: controlsSupportsEffects,
      componentIdentity: controlsComponentIdentity,
      componentName: controlsComponentName,
      videoConfigValues: controlsVideoConfigValues
    };
  }, [
    controlsComponentIdentity,
    controlsComponentName,
    controlsVideoConfigValues,
    controlsOverrideId,
    controlsRuntimeValues,
    controlsSchema,
    controlsSupportsEffects
  ]);
  const sequenceForRegistration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    const trackRegistration = timelineTrack ? {
      timelineTrack: {
        ...timelineTrack,
        role: timelineTrackRole,
        seriesOffset
      }
    } : {};
    if (isMedia) {
      if (isMedia.type === "image") {
        return {
          ...trackRegistration,
          sequencePlaybackRate: playbackRate,
          type: "image",
          controls: registrationControls,
          effects: _remotionInternalEffects ?? EMPTY_EFFECTS,
          effectRuntimeValues,
          displayName: timelineClipName,
          documentationLink: resolvedDocumentationLink,
          duration: actualDurationInFrames,
          from,
          trimBefore: registeredTrimBefore,
          id,
          loopDisplay: resolvedLoopDisplay,
          parent: parentSequence?.id ?? null,
          postmountDisplay: postmountDisplay ?? null,
          premountDisplay: premountDisplay ?? null,
          showInTimeline,
          timelineOrder: null,
          src: isMedia.src,
          animated: isMedia.animated,
          getStack,
          getCurrentFrame,
          marker: null,
          refForOutline: refForOutline ?? null,
          isInsideSeries,
          frozenFrame: registeredFrozenFrame,
          singleChildComponent: singleChildComponent ?? null,
          getSingleChildProps: getRegisteredSingleChildProps
        };
      }
      return {
        ...trackRegistration,
        type: isMedia.type,
        loopVolumeCurveBehavior: isMedia.loopVolumeCurveBehavior,
        sequencePlaybackRate: playbackRate,
        controls: registrationControls,
        effects: _remotionInternalEffects ?? EMPTY_EFFECTS,
        effectRuntimeValues,
        displayName: timelineClipName,
        documentationLink: resolvedDocumentationLink,
        duration: actualDurationInFrames,
        from,
        trimBefore: registeredTrimBefore,
        id,
        loopDisplay: resolvedLoopDisplay,
        parent: parentSequence?.id ?? null,
        playbackRate: isMedia.data.playbackRate,
        postmountDisplay: postmountDisplay ?? null,
        premountDisplay: premountDisplay ?? null,
        showInTimeline,
        timelineOrder: null,
        src: isMedia.data.src,
        getStack,
        getCurrentFrame,
        startMediaFrom: startMediaFrom ?? isMedia.data.startMediaFrom,
        mediaFrameAtSequenceZero,
        muted: isMedia.data.muted,
        marker: null,
        refForOutline: refForOutline ?? null,
        isInsideSeries,
        frozenFrame: registeredFrozenFrame,
        frozenMediaFrame,
        singleChildComponent: singleChildComponent ?? null,
        getSingleChildProps: getRegisteredSingleChildProps
      };
    }
    return {
      ...trackRegistration,
      from,
      sequencePlaybackRate: playbackRate,
      trimBefore: registeredTrimBefore,
      duration: actualDurationInFrames,
      ...autoDuration ? { autoDuration: true } : {},
      ...canInferDuration ? { canInferDuration: true } : {},
      ...isSeriesChild ? { unclippedDuration: effectiveDurationInFrames } : {},
      id,
      displayName: timelineClipName,
      documentationLink: resolvedDocumentationLink,
      parent: parentSequence?.id ?? null,
      type: "sequence",
      showInTimeline,
      timelineOrder: null,
      loopDisplay: resolvedLoopDisplay,
      getStack,
      getCurrentFrame,
      premountDisplay: premountDisplay ?? null,
      postmountDisplay: postmountDisplay ?? null,
      controls: registrationControls,
      effects: _remotionInternalEffects ?? EMPTY_EFFECTS,
      effectRuntimeValues,
      marker: null,
      refForOutline: refForOutline ?? null,
      isInsideSeries,
      frozenFrame: registeredFrozenFrame,
      singleChildComponent: singleChildComponent ?? null,
      getSingleChildProps: getRegisteredSingleChildProps
    };
  }, [
    id,
    timelineTrack,
    timelineTrackRole,
    seriesOffset,
    getCurrentFrame,
    getStack,
    timelineClipName,
    playbackRate,
    parentSequence?.id,
    actualDurationInFrames,
    autoDuration,
    canInferDuration,
    isSeriesChild,
    effectiveDurationInFrames,
    from,
    registeredTrimBefore,
    showInTimeline,
    resolvedLoopDisplay,
    premountDisplay,
    postmountDisplay,
    registrationControls,
    _remotionInternalEffects,
    effectRuntimeValues,
    isMedia,
    resolvedDocumentationLink,
    refForOutline,
    isInsideSeries,
    registeredFrozenFrame,
    startMediaFrom,
    mediaFrameAtSequenceZero,
    frozenMediaFrame,
    singleChildComponent,
    getRegisteredSingleChildProps
  ]);
  const getSequenceForRegistration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => getSequenceRegistration.bind(null, sequenceForRegistration), [sequenceForRegistration]);
  const registration = useSequenceRegistration({
    getSequence: env.isStudio || sequenceRegistrationEnabled ? getSequenceForRegistration : null,
    id
  });
  const activityDormant = parentDormant || !contentVisible;
  const admitted = useSequenceActivityAdmission(activityEnabled && !hidden ? {
    id,
    parent: parentSequence?.id ?? null,
    compositionId: videoConfig.id,
    from: firstFrame,
    end: cumulatedFrom + (from + actualDurationInFrames) / parentPlaybackRate
  } : null);
  const renderActivity = activityEnabled && (!activityDormant || admitted || activitySuspended && hadActivity.current);
  const useCommitEffect = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
  useCommitEffect(() => {
    hadActivity.current = renderActivity;
  }, [renderActivity]);
  const content = (activityEnabled ? renderActivity : contentVisible) ? children : null;
  const frozenContent = content === null || typeof freeze === "undefined" || freeze === null ? content : /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freeze,
    children: content
  });
  const loopedContent = frozenContent === null ? null : /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(LoopContext.Provider, {
    value: loopContextValue ?? parentLoop,
    children: frozenContent
  });
  const styleIfThere = other.layout === "none" ? undefined : other.style;
  const cropClipPath = getSequenceCropClipPath({
    left: resolvedCropLeft,
    right: resolvedCropRight,
    top: resolvedCropTop,
    bottom: resolvedCropBottom,
    style: styleIfThere
  });
  const sequenceRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => setSequenceWrapperRef.bind(null, ref, wrapperRefForOutline), [ref, wrapperRefForOutline]);
  const defaultStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      flexDirection: undefined,
      ...width ? { width } : {},
      ...height ? { height } : {},
      ...styleIfThere ?? {},
      ...cropClipPath ? {
        clipPath: cropClipPath
      } : {}
    };
  }, [cropClipPath, height, styleIfThere, width]);
  if (ref !== null && layout === "none") {
    throw new TypeError('It is not supported to pass both a `ref` and `layout="none"` to <Sequence />.');
  }
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => shouldDiscoverOutline || registration !== null ? {
    type: "sequence",
    id,
    value: registration,
    outlineChildrenRef: automaticOutlineRef
  } : null, [automaticOutlineRef, id, registration, shouldDiscoverOutline]);
  if (hidden) {
    return shouldDiscoverOutline || registration !== null ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContextProvider, {
      value: contextValue,
      _remotionCommitMetadata: metadata,
      children: null
    }) : null;
  }
  const retainSeriesRegistration = env.isStudio && canInferDuration;
  const contentForLayout = renderActivity ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityContent, {
    dormant: activityDormant,
    children: loopedContent
  }) : loopedContent;
  const renderedContent = loopedContent === null ? retainSeriesRegistration ? children : null : other.layout === "none" ? contentForLayout : /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AbsoluteFillElement, {
    ref: sequenceRef,
    style: defaultStyle,
    className: other.className,
    children: contentForLayout
  });
  const activityContent = renderActivity ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityBoundary, {
    dormant: activityDormant,
    frame: firstFrame,
    children: renderedContent
  }) : renderedContent;
  const sequenceContent = /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContextProvider, {
    value: contextValue,
    _remotionCommitMetadata: metadata,
    children: retainSeriesRegistration ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SeriesContentVisibilityContext.Provider, {
      value: renderActivity || contentVisible,
      children: activityContent
    }) : activityContent
  });
  const sequence = /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineTrackContext.Provider, {
    value: timelineTrackRole === "track" || timelineTrackRole === "clip" && !showInTimeline ? timelineTrack : null,
    children: sequenceContent
  });
  return sequence;
};
var RegularSequenceContent = react__WEBPACK_IMPORTED_MODULE_1__.memo((0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(RegularSequenceContentRefForwardingFunction));
var SequenceFrameCommit = ({ currentFrame, currentFrameRef }) => {
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    currentFrameRef.current = currentFrame;
  }, [currentFrame, currentFrameRef]);
  return null;
};
var RegularSequenceRefForwardingFunction = (props, ref) => {
  const {
    from = 0,
    trimBefore = 0,
    playbackRate = 1,
    loop = false,
    durationInFrames = Infinity,
    freeze
  } = props;
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const parentPlaybackRate = parentSequence?.playbackRate ?? 1;
  const cumulatedFrom = parentSequence ? parentSequence.cumulatedFrom + parentSequence.relativeFrom : 0;
  const activityRequested = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityContext);
  const parentDormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const env = useRemotionEnvironment();
  const activityEnabled = activityRequested && env.isStudio && !env.isRendering;
  const seriesContentVisible = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SeriesContentVisibilityContext);
  const videoConfig = useVideoConfig();
  const compositionDurationInFrames = useVideo()?.durationInFrames ?? videoConfig.durationInFrames;
  const absoluteFrame = useTimelinePosition();
  const lastPlaybackRate = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({ playbackRate, frame: absoluteFrame });
  if (typeof playbackRate !== "number" || !Number.isFinite(playbackRate) || playbackRate <= 0) {
    throw new TypeError(`The "playbackRate" prop of <Sequence /> must be a positive finite number, but got ${playbackRate}.`);
  }
  if (lastPlaybackRate.current.frame !== absoluteFrame && lastPlaybackRate.current.playbackRate !== playbackRate) {
    throw new Error('The "playbackRate" prop of <Sequence /> must be constant. Animating playbackRate is not supported.');
  }
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    lastPlaybackRate.current = { playbackRate, frame: absoluteFrame };
  }, [absoluteFrame, playbackRate]);
  const effectiveDurationInFrames = resolveSequenceDuration({
    durationInFrames,
    playbackRate,
    loop
  });
  const frameInParent = (absoluteFrame - cumulatedFrom) * parentPlaybackRate;
  const loopPeriod = loop && Number.isFinite(durationInFrames) ? durationInFrames / playbackRate : null;
  const actualDurationInFrames = Number.isFinite(effectiveDurationInFrames) ? effectiveDurationInFrames : Math.max(0, (compositionDurationInFrames - cumulatedFrom) * parentPlaybackRate - from);
  let loopIteration = 0;
  if (loopPeriod !== null && (!activityEnabled || !parentDormant && frameInParent >= from && frameInParent < from + actualDurationInFrames)) {
    const loopsElapsed = (frameInParent - from) / loopPeriod;
    const nearestIteration = Math.round(loopsElapsed);
    const isAtBoundary = Math.abs(loopsElapsed - nearestIteration) <= Number.EPSILON * Math.max(1, Math.abs(loopsElapsed)) * 4;
    const lastIteration = Math.ceil(actualDurationInFrames / loopPeriod) - 1;
    loopIteration = Math.max(0, Math.min(lastIteration, isAtBoundary ? nearestIteration : Math.floor(loopsElapsed)));
  }
  const endThreshold = from + effectiveDurationInFrames;
  const boundaryTolerance = getSequenceBoundaryTolerance({
    absoluteFrame,
    cumulatedFrom,
    from,
    parentPlaybackRate,
    durationInFrames: effectiveDurationInFrames
  });
  const contentVisible = seriesContentVisible && frameInParent - from >= -boundaryTolerance && frameInParent - endThreshold < -boundaryTolerance;
  const loopOffset = loopPeriod === null ? 0 : loopIteration * loopPeriod;
  const currentSequenceStart = cumulatedFrom + (from + loopOffset - trimBefore / playbackRate) / parentPlaybackRate;
  const currentFrame = typeof freeze === "number" ? freeze : (absoluteFrame - currentSequenceStart) * (parentPlaybackRate * playbackRate);
  const inheritedFrozenFrame = useIsInsideNonPremountFreeze() ? currentFrame : null;
  const currentFrameRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(currentFrame);
  const timing = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    effectiveDurationInFrames,
    actualDurationInFrames,
    loopPeriod,
    loopIteration,
    contentVisible,
    inheritedFrozenFrame,
    currentFrameRef
  }), [
    effectiveDurationInFrames,
    actualDurationInFrames,
    loopPeriod,
    loopIteration,
    contentVisible,
    inheritedFrozenFrame
  ]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [
      /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceFrameCommit, {
        currentFrame,
        currentFrameRef
      }),
      /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RegularSequenceContent, {
        ...props,
        ref,
        timing
      })
    ]
  });
};
var RegularSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(RegularSequenceRefForwardingFunction);
var PremountedSequenceContentRefForwardingFunction = ({
  freezeFrame,
  isPremountingOrPostmounting,
  premountingActive,
  postmountingActive,
  premountingStyle,
  from = 0,
  durationInFrames,
  premountFor = 0,
  postmountFor = 0,
  style: _style,
  styleWhilePremounted: _styleWhilePremounted,
  styleWhilePostmounted: _styleWhilePostmounted,
  ...otherProps
}, ref) => {
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freezeFrame,
    active: isPremountingOrPostmounting,
    _remotionInternalIsPremounting: premountingActive,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RegularSequence, {
      ref,
      from,
      durationInFrames,
      style: premountingStyle ?? undefined,
      _remotionInternalPremountDisplay: premountFor,
      _remotionInternalPostmountDisplay: postmountFor,
      _remotionInternalIsPremounting: premountingActive,
      _remotionInternalIsPostmounting: postmountingActive,
      ...otherProps
    })
  });
};
var PremountedSequenceContent = react__WEBPACK_IMPORTED_MODULE_1__.memo((0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(PremountedSequenceContentRefForwardingFunction));
var PremountedPostmountedSequenceRefForwardingFunction = (props, ref) => {
  if (props.layout === "none") {
    throw new Error('`<Sequence>` with `premountFor` and `postmountFor` props does not support layout="none"');
  }
  const {
    style: passedStyle,
    from = 0,
    durationInFrames,
    premountFor = 0,
    postmountFor = 0,
    styleWhilePremounted,
    styleWhilePostmounted,
    ...otherProps
  } = props;
  const {
    freezeFrame,
    isPremountingOrPostmounting,
    postmountingActive,
    premountingActive,
    premountingStyle
  } = usePremounting({
    from,
    durationInFrames: resolveSequenceDuration({
      durationInFrames,
      playbackRate: otherProps.playbackRate,
      loop: otherProps.loop
    }),
    premountFor,
    postmountFor,
    style: passedStyle ?? null,
    styleWhilePremounted: styleWhilePremounted ?? null,
    styleWhilePostmounted: styleWhilePostmounted ?? null,
    hideWhilePremounted: "opacity"
  });
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PremountedSequenceContent, {
    ...props,
    ref,
    freezeFrame,
    isPremountingOrPostmounting,
    postmountingActive,
    premountingActive,
    premountingStyle
  });
};
var PremountedPostmountedSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(PremountedPostmountedSequenceRefForwardingFunction);
var SequenceRefForwardingFunction = (props, ref) => {
  const env = useRemotionEnvironment();
  const { fps } = useVideoConfig();
  const defaultPremountInSeconds = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DefaultPremountContext);
  if (props.layout !== "none" && !env.isRendering) {
    const effectivePremountFor = props.premountFor ?? Math.round(defaultPremountInSeconds * fps);
    if (effectivePremountFor || props.postmountFor) {
      return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PremountedPostmountedSequence, {
        ref,
        ...props,
        premountFor: effectivePremountFor
      });
    }
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RegularSequence, {
    ...props,
    ref
  });
};
var SequenceInner = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(SequenceRefForwardingFunction);
var SequenceWithoutSchema = SequenceInner;
var Sequence = withInteractivitySchema({
  Component: SequenceInner,
  componentName: "<Sequence>",
  componentIdentity: "dev.remotion.remotion.Sequence",
  schema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceSchema */ .XK,
  supportsEffects: false
});
var SequenceWithoutFrom = withInteractivitySchema({
  Component: SequenceInner,
  componentName: "<Sequence>",
  componentIdentity: null,
  schema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceSchemaWithoutFrom */ .$7,
  supportsEffects: false
});

// src/AbsoluteFill.tsx


var absoluteFillSchema = {
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .textSchema */ .Zu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .childrenSchema */ .zT
};
var AbsoluteFillWithTiming = ({
  elementRef,
  from,
  premountFor,
  postmountFor,
  styleWhilePremounted,
  styleWhilePostmounted,
  trimBefore,
  playbackRate,
  loop,
  freeze,
  durationInFrames,
  hidden,
  name,
  showInTimeline,
  stack,
  controls,
  children,
  ...divProps
}) => {
  const {
    effectivePremountFor,
    effectivePostmountFor,
    freezeFrame,
    isPremountingOrPostmounting,
    premountingActive,
    postmountingActive,
    premountingStyle
  } = usePremounting({
    from: from ?? 0,
    durationInFrames: resolveSequenceDuration({
      durationInFrames,
      playbackRate,
      loop
    }),
    premountFor: premountFor ?? null,
    postmountFor: postmountFor ?? null,
    style: divProps.style ?? null,
    styleWhilePremounted: styleWhilePremounted ?? null,
    styleWhilePostmounted: styleWhilePostmounted ?? null,
    hideWhilePremounted: "opacity"
  });
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freezeFrame,
    active: isPremountingOrPostmounting,
    _remotionInternalIsPremounting: premountingActive,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
      layout: "none",
      from: from ?? 0,
      trimBefore,
      playbackRate,
      loop,
      freeze,
      durationInFrames,
      hidden,
      name: name ?? "<AbsoluteFill>",
      showInTimeline: showInTimeline ?? true,
      controls,
      _remotionInternalStack: stack,
      documentationLink: "https://www.remotion.dev/docs/absolute-fill",
      _remotionInternalPremountDisplay: effectivePremountFor || null,
      _remotionInternalPostmountDisplay: effectivePostmountFor || null,
      _remotionInternalIsPremounting: premountingActive,
      _remotionInternalIsPostmounting: postmountingActive,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AbsoluteFillElement, {
        ref: elementRef,
        ...divProps,
        style: premountingStyle ?? undefined,
        children
      })
    })
  });
};
var AbsoluteFillInner = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((props, ref) => {
  const videoConfig = useUnsafeVideoConfig();
  if (videoConfig !== null) {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AbsoluteFillWithTiming, {
      ...props,
      elementRef: ref
    });
  }
  const {
    from,
    premountFor,
    postmountFor,
    styleWhilePremounted,
    styleWhilePostmounted,
    trimBefore,
    playbackRate,
    loop,
    freeze,
    durationInFrames,
    hidden,
    name,
    showInTimeline,
    stack,
    controls,
    ...divProps
  } = props;
  return hidden ? null : /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AbsoluteFillElement, {
    ...divProps,
    ref
  });
});
AbsoluteFillInner.displayName = "AbsoluteFillInner";
var AbsoluteFill = withInteractivitySchema({
  Component: AbsoluteFillInner,
  componentName: "<AbsoluteFill>",
  componentIdentity: "dev.remotion.remotion.AbsoluteFill",
  schema: absoluteFillSchema,
  supportsEffects: false
});
addSequenceStackTraces(AbsoluteFill);
// src/animated-image/AnimatedImage.tsx


// src/effects/use-memoized-effects.ts


// src/optimistic-effects.ts


// src/optimistic-effect-prop-statuses.ts
var nodes = new Map;
var listeners2 = new Set;
var keyForNode2 = (nodePath) => JSON.stringify([nodePath.absolutePath, nodePath.nodePath]);
var OptimisticEffectPropStatuses = {
  get: (nodePath, id) => nodes.get(keyForNode2(nodePath))?.get(id) ?? null,
  set: (nodePath, id, props) => {
    const key = keyForNode2(nodePath);
    const current = nodes.get(key);
    if ((current?.get(id) ?? null) === props)
      return;
    if (props === null) {
      current?.delete(id);
      if (current?.size === 0)
        nodes.delete(key);
    } else {
      const next = current ?? new Map;
      next.set(id, props);
      nodes.set(key, next);
    }
    for (const listener of listeners2)
      listener(nodePath);
  },
  copy: (nodePath, fromId, toId) => {
    const props = OptimisticEffectPropStatuses.get(nodePath, fromId);
    if (props === null)
      return;
    OptimisticEffectPropStatuses.set(nodePath, toId, props);
  },
  removeNode: (nodePath) => {
    if (!nodes.delete(keyForNode2(nodePath)))
      return;
    for (const listener of listeners2)
      listener(nodePath);
  },
  remap: (remappings) => {
    const moved = remappings.map(({ oldNodePath, nodePath }) => ({
      oldNodePath,
      nodePath,
      props: nodes.get(keyForNode2(oldNodePath))
    }));
    for (const { oldNodePath } of moved)
      nodes.delete(keyForNode2(oldNodePath));
    for (const { nodePath, props } of moved) {
      if (nodePath !== null && props)
        nodes.set(keyForNode2(nodePath), props);
    }
    for (const { oldNodePath, nodePath } of moved) {
      for (const listener of listeners2)
        listener(oldNodePath);
      if (nodePath !== null)
        for (const listener of listeners2)
          listener(nodePath);
    }
  },
  clear: () => nodes.clear(),
  subscribe: (listener) => {
    listeners2.add(listener);
    return () => {
      listeners2.delete(listener);
    };
  }
};

// src/optimistic-effects.ts
var entries = new Map;
var listeners3 = new Set;
var nodeListeners = new Map;
var installedMutations = new Set;
var acknowledgedMutations = new Set;
var activeSourceRevision = null;
var nextId = 0;
var nextOperation = 0;
var snapshot2 = [];
var emptyItems = [];
var keyForNode3 = (node) => JSON.stringify([node.absolutePath, node.nodePath]);
var apply = (entry, items, operation) => {
  const { action } = operation;
  if (action.type === "restore") {
    const fromIds = new Set(action.fromItems.map((item) => item.id));
    const targetIds = new Set(action.items.map((item) => item.id));
    const movedItems = new Map(items.filter((item) => action.movedIds.includes(item.id)).map((item) => [item.id, item]));
    const restored = items.filter((item) => (!fromIds.has(item.id) || targetIds.has(item.id)) && !movedItems.has(item.id));
    for (let targetIndex = 0;targetIndex < action.items.length; targetIndex++) {
      const target = action.items[targetIndex];
      const existingIndex = restored.findIndex((item) => item.id === target.id);
      const isMove = movedItems.has(target.id);
      if (!isMove && (fromIds.has(target.id) || existingIndex !== -1))
        continue;
      const restoredItem = movedItems.get(target.id) ?? entry.recipes.get(target.id) ?? target;
      const following = action.items.slice(targetIndex + 1).find((item) => restored.some((current) => current.id === item.id));
      const preceding = action.items.slice(0, targetIndex).reverse().find((item) => restored.some((current) => current.id === item.id));
      const position = following ? restored.findIndex((item) => item.id === following.id) : preceding ? restored.findIndex((item) => item.id === preceding.id) + 1 : restored.length;
      restored.splice(position, 0, restoredItem);
    }
    return restored;
  }
  if (action.type === "delete") {
    if (action.ids.some((id) => !items.some((item) => item.id === id)))
      return null;
    return items.filter((item) => !action.ids.includes(item.id));
  }
  if (action.type === "duplicate") {
    if (action.ids.some((id) => !items.some((item) => item.id === id)))
      return null;
    return items.flatMap((item) => {
      const index = action.ids.indexOf(item.id);
      return index === -1 ? [item] : [item, entry.recipes.get(operation.addedIds[index])];
    });
  }
  if (action.beforeId !== null && !items.some((item) => item.id === action.beforeId))
    return null;
  if (action.type === "add") {
    const index = action.beforeId === null ? items.length : items.findIndex((item) => item.id === action.beforeId);
    return [
      ...items.slice(0, index),
      entry.recipes.get(operation.addedIds[0]),
      ...items.slice(index)
    ];
  }
  const moving = items.filter((candidate) => action.ids.includes(candidate.id));
  if (moving.length !== action.ids.length)
    return null;
  if (action.beforeId !== null && action.ids.includes(action.beforeId))
    return items;
  const remaining = items.filter((candidate) => !action.ids.includes(candidate.id));
  const destination = action.beforeId === null ? remaining.length : remaining.findIndex((candidate) => candidate.id === action.beforeId);
  return [
    ...remaining.slice(0, destination),
    ...moving,
    ...remaining.slice(destination)
  ];
};
var update = (entry) => {
  let items = entry.compiled;
  let persisted = entry.compiled;
  for (const operation of entry.operations) {
    if (operation.status !== "queued" && operation.status !== "acknowledged")
      continue;
    const result = apply(entry, items, operation);
    if (result === null) {
      operation.status = "cancelled";
      continue;
    }
    operation.beforeItems = items;
    operation.afterItems = result;
    items = result;
    if (operation.status === "acknowledged") {
      persisted = apply(entry, persisted, operation) ?? persisted;
    }
  }
  if (!entry.operations.some((operation) => operation.status === "queued" || operation.status === "acknowledged")) {
    entry.frozenRuntime = false;
    entry.refreshMutationIds.clear();
  }
  const compiledIndexes = new Map(entry.compiled.map((item, index) => [item.id, index]));
  const persistedIndexes = new Map(persisted.map((item, index) => [item.id, index]));
  const describe = (item) => {
    let origin = item;
    const visited = new Set;
    while (!compiledIndexes.has(origin.id) && origin.originId !== null && !visited.has(origin.id)) {
      visited.add(origin.id);
      const previous = entry.recipes.get(origin.originId);
      if (!previous)
        break;
      origin = previous;
    }
    const sourceIndex = compiledIndexes.get(origin.id) ?? null;
    return {
      ...item,
      descriptor: sourceIndex === null ? origin.descriptor : null,
      sourceIndex,
      runtimeSourceIndex: sourceIndex,
      persistedIndex: persistedIndexes.get(item.id) ?? null,
      propStatuses: OptimisticEffectPropStatuses.get(entry.nodePath, item.id)
    };
  };
  entry.snapshot = {
    nodePath: entry.nodePath,
    compiledItems: entry.compiled.map(describe),
    persistedItems: persisted.map(describe),
    items: items.map(describe),
    operations: [...entry.operations]
  };
};
var publish2 = (keys) => {
  snapshot2 = [...entries.values()].map((entry) => entry.snapshot);
  for (const key of new Set(keys)) {
    for (const listener of nodeListeners.get(key) ?? [])
      listener();
  }
  for (const listener of listeners3)
    listener();
};
var settleEntry = (entry) => {
  let last = -1;
  for (let index = 0;index < entry.operations.length; index++) {
    const operation = entry.operations[index];
    if (operation.status === "queued")
      break;
    if (operation.status === "acknowledged" && operation.mutationId !== null && installedMutations.has(operation.mutationId))
      last = index;
  }
  if (last === -1)
    return false;
  let { compiled } = entry;
  for (const operation of entry.operations.splice(0, last + 1)) {
    if (operation.status !== "acknowledged")
      continue;
    compiled = apply(entry, compiled, operation) ?? compiled;
    operation.status = "settled";
  }
  entry.compiled = compiled.map((item) => ({
    ...item,
    originId: item.id,
    descriptor: null
  }));
  for (const item of entry.compiled)
    entry.recipes.set(item.id, item);
  update(entry);
  return true;
};
var subscribeToKey = (key, listener) => {
  if (key === null)
    return () => {
      return;
    };
  const current = nodeListeners.get(key) ?? new Set;
  current.add(listener);
  nodeListeners.set(key, current);
  return () => {
    current.delete(listener);
    if (current.size === 0)
      nodeListeners.delete(key);
  };
};
var ensure = (nodePath, definitions) => {
  const key = keyForNode3(nodePath);
  const previous = entries.get(key);
  if (previous)
    return previous;
  const compiled = definitions.map((definition) => {
    const id = `effect-${++nextId}`;
    return { id, definition, originId: id, descriptor: null };
  });
  const entry = {
    nodePath,
    compiled,
    operations: [],
    recipes: new Map(compiled.map((item) => [item.id, item])),
    frozenRuntime: false,
    refreshPending: false,
    refreshMutationIds: new Set,
    refreshSourceRevision: null,
    snapshot: {
      nodePath,
      compiledItems: [],
      persistedItems: [],
      items: [],
      operations: []
    }
  };
  update(entry);
  entries.set(key, entry);
  snapshot2 = [...entries.values()].map((item) => item.snapshot);
  return entry;
};
OptimisticEffectPropStatuses.subscribe((nodePath) => {
  const entry = entries.get(keyForNode3(nodePath));
  if (!entry)
    return;
  update(entry);
  publish2([keyForNode3(nodePath)]);
});
var entryForEffect = (nodePath, id) => {
  const entry = entries.get(keyForNode3(nodePath));
  if (entry?.recipes.has(id))
    return entry;
  return [...entries.values()].find((candidate) => candidate.recipes.has(id));
};
var releaseRefreshedRuntimes = () => {
  const changed = [];
  for (const [key, entry] of entries) {
    if (!entry.frozenRuntime || entry.refreshPending || entry.refreshSourceRevision !== null && entry.refreshSourceRevision === activeSourceRevision && [...entry.refreshMutationIds].some((id) => !acknowledgedMutations.has(id)))
      continue;
    entry.frozenRuntime = false;
    entry.refreshMutationIds.clear();
    update(entry);
    changed.push(key);
  }
  return changed;
};
var acknowledgeOperations = (operations, mutationId) => {
  const changedEntries = new Set;
  for (const operation of operations) {
    const entry = entries.get(keyForNode3(operation.nodePath));
    if (!entry || operation.status !== "queued")
      continue;
    operation.status = "acknowledged";
    operation.mutationId = mutationId;
    changedEntries.add(entry);
  }
  acknowledgedMutations.add(mutationId);
  const changedKeys = [];
  for (const entry of changedEntries) {
    update(entry);
    settleEntry(entry);
    changedKeys.push(keyForNode3(entry.nodePath));
  }
  changedKeys.push(...releaseRefreshedRuntimes());
  if (changedKeys.length > 0)
    publish2(changedKeys);
};
var OptimisticEffects = {
  get: (nodePath) => entries.get(keyForNode3(nodePath))?.snapshot ?? null,
  getItems: (nodePath, definitions) => {
    const entry = definitions === null ? entries.get(keyForNode3(nodePath)) : ensure(nodePath, definitions);
    return entry?.snapshot.items ?? emptyItems;
  },
  getSnapshot: () => snapshot2,
  startSourceMutation: (revision) => {
    activeSourceRevision = revision;
  },
  finishSourceMutation: (revision) => {
    if (activeSourceRevision === revision)
      activeSourceRevision = null;
    const changed = releaseRefreshedRuntimes();
    if (changed.length > 0)
      publish2(changed);
  },
  startRefresh: () => {
    for (const entry of entries.values()) {
      if (entry.operations.some((operation) => operation.status === "queued" || operation.status === "acknowledged")) {
        entry.frozenRuntime = true;
        entry.refreshPending = true;
        entry.refreshSourceRevision = activeSourceRevision;
      }
    }
  },
  acknowledgeMutation: (mutationId) => {
    acknowledgedMutations.add(mutationId);
    const changed = releaseRefreshedRuntimes();
    if (changed.length > 0)
      publish2(changed);
  },
  getPropStatuses: (nodePath, id) => {
    const entry = entryForEffect(nodePath, id);
    return entry ? OptimisticEffectPropStatuses.get(entry.nodePath, id) : null;
  },
  setPropStatuses: (nodePath, id, props) => {
    const entry = entryForEffect(nodePath, id);
    if (entry)
      OptimisticEffectPropStatuses.set(entry.nodePath, id, props);
  },
  subscribe: (listener) => {
    listeners3.add(listener);
    return () => {
      listeners3.delete(listener);
    };
  },
  subscribeToNode: (nodePath, listener) => subscribeToKey(keyForNode3(nodePath), listener),
  begin: ({
    nodePath,
    definitions,
    action
  }) => {
    const entry = ensure(nodePath, definitions);
    if (action.type === "restore") {
      for (const item of action.items) {
        if (!entry.recipes.has(item.id))
          entry.recipes.set(item.id, item);
      }
    }
    const added = action.type === "add" ? [
      {
        id: `effect-${++nextId}`,
        definition: action.definition,
        originId: null,
        descriptor: action.descriptor
      }
    ] : action.type === "duplicate" ? action.ids.map((id) => {
      const item = entry.snapshot.items.find((candidate) => candidate.id === id);
      if (!item)
        throw new Error("The effect is no longer available.");
      return {
        id: `effect-${++nextId}`,
        definition: item.definition,
        originId: id,
        descriptor: null
      };
    }) : [];
    for (const item of added)
      entry.recipes.set(item.id, item);
    const operation = {
      id: ++nextOperation,
      get nodePath() {
        return entry.nodePath;
      },
      addedIds: added.map((item) => item.id),
      action: action.type === "add" ? {
        type: "add",
        beforeId: action.index === null ? null : entry.snapshot.items[action.index]?.id ?? null
      } : action,
      status: "queued",
      mutationId: null,
      beforeItems: entry.snapshot.items,
      afterItems: entry.snapshot.items
    };
    entry.operations.push(operation);
    if (action.type === "duplicate") {
      action.ids.forEach((id, index) => OptimisticEffectPropStatuses.copy(entry.nodePath, id, added[index].id));
    }
    update(entry);
    publish2([keyForNode3(entry.nodePath)]);
    return operation;
  },
  resolveIndex: (nodePath, id) => {
    const index = entries.get(keyForNode3(nodePath))?.snapshot.persistedItems.findIndex((item) => item.id === id) ?? -1;
    return index < 0 ? null : index;
  },
  getItemsAfterOperation: (operation) => {
    const entry = entries.get(keyForNode3(operation.nodePath));
    if (!entry)
      return null;
    let items = entry.compiled;
    for (const pending of entry.operations) {
      if (pending.status === "queued" || pending.status === "acknowledged") {
        const next = apply(entry, items, pending);
        if (next === null)
          return null;
        items = next;
      }
      if (pending === operation)
        return items;
    }
    return null;
  },
  getOperationStatus: (operation) => operation.status,
  setAddedDescriptor: (operation, descriptor) => {
    const entry = entries.get(keyForNode3(operation.nodePath));
    if (!entry || operation.action.type !== "add" || operation.status === "failed" || operation.status === "cancelled" || operation.status === "settled")
      return;
    const id = operation.addedIds[0];
    const item = entry.recipes.get(id);
    if (!item)
      return;
    for (const recipe of entry.recipes.values()) {
      let origin = recipe;
      const visited = new Set;
      while (origin.id !== id && origin.originId !== null && !visited.has(origin.id)) {
        visited.add(origin.id);
        const previous = entry.recipes.get(origin.originId);
        if (!previous)
          break;
        origin = previous;
      }
      if (origin.id !== id)
        continue;
      entry.recipes.set(recipe.id, {
        ...recipe,
        definition: descriptor.definition,
        descriptor: recipe.id === id ? descriptor : recipe.descriptor
      });
    }
    update(entry);
    publish2([keyForNode3(entry.nodePath)]);
  },
  acknowledge: (operation, mutationId) => acknowledgeOperations([operation], mutationId),
  acknowledgeOperations,
  settle: (mutationIds) => {
    for (const id of mutationIds)
      installedMutations.add(id);
    const keys = [];
    for (const [key, entry] of entries) {
      if (entry.frozenRuntime) {
        entry.refreshPending = false;
        for (const id of mutationIds)
          entry.refreshMutationIds.add(id);
      }
      if (settleEntry(entry))
        keys.push(key);
    }
    keys.push(...releaseRefreshedRuntimes());
    if (keys.length > 0)
      publish2(keys);
  },
  rollback: (operation) => {
    const entry = entries.get(keyForNode3(operation.nodePath));
    if (!entry || operation.status === "settled" || operation.status === "failed" || operation.status === "cancelled")
      return;
    operation.status = "failed";
    update(entry);
    publish2([keyForNode3(entry.nodePath)]);
  },
  remap: (remappings) => {
    const changes = remappings.map(({ oldNodePath, nodePath }) => ({
      oldKey: keyForNode3(oldNodePath),
      nodePath,
      entry: entries.get(keyForNode3(oldNodePath))
    }));
    for (const { oldKey } of changes)
      entries.delete(oldKey);
    OptimisticEffectPropStatuses.remap(remappings);
    const changedKeys = [];
    for (const { oldKey, nodePath, entry } of changes) {
      if (!entry)
        continue;
      changedKeys.push(oldKey);
      if (nodePath === null) {
        for (const operation of entry.operations)
          if (operation.status === "queued")
            operation.status = "cancelled";
        continue;
      }
      entry.nodePath = nodePath;
      const newKey = keyForNode3(nodePath);
      entries.set(newKey, entry);
      changedKeys.push(newKey);
      update(entry);
    }
    publish2(changedKeys);
  },
  clear: () => {
    const keys = [...entries.keys()];
    for (const entry of entries.values())
      for (const operation of entry.operations)
        if (operation.status === "queued")
          operation.status = "cancelled";
    entries.clear();
    OptimisticEffectPropStatuses.clear();
    installedMutations.clear();
    acknowledgedMutations.clear();
    activeSourceRevision = null;
    publish2(keys);
  },
  invalidateFile: (absolutePath) => {
    const keys = [];
    for (const [key, entry] of entries) {
      if (entry.nodePath.absolutePath !== absolutePath)
        continue;
      for (const operation of entry.operations) {
        if (operation.status === "queued" || operation.status === "acknowledged")
          operation.status = "cancelled";
      }
      entries.delete(key);
      OptimisticEffectPropStatuses.removeNode(entry.nodePath);
      keys.push(key);
    }
    if (keys.length > 0)
      publish2(keys);
  },
  reconcile: (nodePath, definitions) => {
    const entry = entries.get(keyForNode3(nodePath));
    if (!entry || entry.operations.some((operation) => operation.status === "queued" || operation.status === "acknowledged"))
      return;
    if (entry.compiled.length === definitions.length && entry.compiled.every((item, index) => item.definition === definitions[index]))
      return;
    const available = [...entry.compiled];
    const sameOrder = entry.compiled.length === definitions.length && entry.compiled.every((item, index) => item.definition.type === definitions[index].type);
    entry.compiled = definitions.map((definition, position) => {
      if (sameOrder)
        return { ...entry.compiled[position], definition };
      const index = available.findIndex((item) => item.definition === definition);
      if (index !== -1)
        return available.splice(index, 1)[0];
      const sameTypeIndex = available.findIndex((item) => item.definition.type === definition.type);
      if (sameTypeIndex !== -1)
        return { ...available.splice(sameTypeIndex, 1)[0], definition };
      const id = `effect-${++nextId}`;
      return { id, definition, originId: id, descriptor: null };
    });
    entry.operations = [];
    entry.recipes = new Map(entry.compiled.map((item) => [item.id, item]));
    update(entry);
    publish2([keyForNode3(entry.nodePath)]);
  },
  projectEffects: (nodePath, effects, history) => {
    const entry = nodePath === null ? null : entries.get(keyForNode3(nodePath));
    if (entry && history && !entry.frozenRuntime && entry.compiled.length === effects.length && entry.compiled.every((item, index) => item.definition === effects[index].definition)) {
      entry.compiled.forEach((item, index) => history.set(item.id, effects[index]));
    }
    if (!entry || !entry.operations.some((operation) => operation.status === "queued" || operation.status === "acknowledged"))
      return {
        effects,
        sourceIndices: null,
        itemIds: entry?.snapshot.items.map((item) => item.id) ?? null
      };
    const projected = [];
    const sourceIndices = [];
    const itemIds = [];
    for (const item of entry.snapshot.items) {
      const compiledId = item.sourceIndex === null ? null : entry.compiled[item.sourceIndex]?.id;
      const descriptor = compiledId !== null && entry.frozenRuntime ? history?.get(compiledId) : item.sourceIndex === null ? item.descriptor ?? history?.get(item.originId ?? item.id) ?? null : effects[item.sourceIndex];
      if (!descriptor)
        continue;
      history?.set(item.id, descriptor);
      projected.push(descriptor);
      sourceIndices.push(item.sourceIndex);
      itemIds.push(item.id);
    }
    return { effects: projected, sourceIndices, itemIds };
  }
};
var useOptimisticEffects = (nodePath) => {
  const key = nodePath === null ? null : keyForNode3(nodePath);
  const observer = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    subscribe: (listener) => subscribeToKey(key, listener),
    getSnapshot: () => key === null ? null : entries.get(key)?.snapshot ?? null
  }), [key]);
  return useSyncExternalStore2(observer.subscribe, observer.getSnapshot, () => null);
};

// src/effects/effect-source-observer.ts

var observers = new Map;
var redrawListeners = new Map;
var identities = new WeakMap;
var inspectedChains = new WeakMap;
var sourceChainOwners = new Map;
var useIdentityCommitEffect = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var subscribeToEffectSource = ({
  sequenceKey,
  effectIndex,
  onSource
}) => {
  let sequence = observers.get(sequenceKey);
  if (!sequence) {
    sequence = new Map;
    observers.set(sequenceKey, sequence);
  }
  let listeners = sequence.get(effectIndex);
  if (!listeners) {
    listeners = new Set;
    sequence.set(effectIndex, listeners);
  }
  listeners.add(onSource);
  redrawListeners.get(sequenceKey)?.forEach((redraw) => redraw());
  return () => {
    listeners.delete(onSource);
    if (listeners.size === 0) {
      sequence.delete(effectIndex);
    }
    if (sequence.size === 0) {
      observers.delete(sequenceKey);
    }
  };
};
var publishEffectSource = (effect, source, chain) => {
  if (observers.size === 0) {
    return;
  }
  const identity = identities.get(effect);
  if (!identity) {
    return;
  }
  const listeners = observers.get(identity.sequenceKey)?.get(identity.effectIndex);
  if (!listeners || listeners.size === 0) {
    return;
  }
  let inspected = inspectedChains.get(chain);
  if (!inspected) {
    inspected = new Map;
    inspectedChains.set(chain, inspected);
  }
  const key = `${identity.sequenceKey}\x00${identity.effectIndex}`;
  inspected.set(key, identity);
  sourceChainOwners.set(key, chain);
  listeners.forEach((listener) => {
    try {
      listener(source);
    } catch {}
  });
};
var invalidateEffectChainSources = (chain) => {
  const inspected = inspectedChains.get(chain);
  inspectedChains.delete(chain);
  inspected?.forEach((identity, key) => {
    if (sourceChainOwners.get(key) !== chain) {
      return;
    }
    sourceChainOwners.delete(key);
    observers.get(identity.sequenceKey)?.get(identity.effectIndex)?.forEach((listener) => {
      try {
        listener(null);
      } catch {}
    });
  });
};
var useEffectSourceInspection = (effects, sequenceKey) => {
  const [revision, setRevision] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (sequenceKey === null) {
      return;
    }
    let listeners = redrawListeners.get(sequenceKey);
    if (!listeners) {
      listeners = new Set;
      redrawListeners.set(sequenceKey, listeners);
    }
    const redraw = () => setRevision((previous) => previous + 1);
    listeners.add(redraw);
    if (observers.has(sequenceKey)) {
      redraw();
    }
    return () => {
      listeners.delete(redraw);
      if (listeners.size === 0) {
        redrawListeners.delete(sequenceKey);
        observers.get(sequenceKey)?.forEach((sourceListeners) => {
          sourceListeners.forEach((listener) => {
            try {
              listener(null);
            } catch {}
          });
        });
      }
    };
  }, [sequenceKey]);
  useIdentityCommitEffect(() => {
    if (sequenceKey === null) {
      return;
    }
    effects.forEach((effect, effectIndex) => {
      identities.set(effect, { sequenceKey, effectIndex });
    });
    return () => {
      effects.forEach((effect) => identities.delete(effect));
    };
  }, [effects, sequenceKey]);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return sequenceKey === null || revision === 0 ? effects : effects.slice();
  }, [effects, revision, sequenceKey]);
};

// src/effects/use-memoized-effects.ts
var emptyDragOverrides2 = {};
var useCacheCommitEffect = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var areEffectParamsEqual = (previous, next) => {
  if (Object.is(previous, next)) {
    return true;
  }
  if (previous === null || next === null || typeof previous !== "object" || typeof next !== "object" || Object.getPrototypeOf(previous) !== Object.prototype || Object.getPrototypeOf(next) !== Object.prototype) {
    return false;
  }
  return areRegistryEntriesEqual(previous, next);
};
var mergeOverrides = ({
  descriptor,
  propStatusOverrides,
  dragOverrides,
  frame
}) => {
  if (!propStatusOverrides && !dragOverrides) {
    return { params: descriptor.params, effectKey: descriptor.effectKey };
  }
  const merged = {
    ...descriptor.params
  };
  if (propStatusOverrides) {
    for (const [key, value] of Object.entries(propStatusOverrides)) {
      if (value !== undefined) {
        merged[key] = value;
      }
    }
  }
  if (dragOverrides) {
    for (const [key, value] of Object.entries(dragOverrides)) {
      const resolved = resolveDragOverrideValue({
        dragOverrideValue: value,
        frame
      });
      if (resolved.type === "resolved") {
        merged[key] = resolved.value;
      }
    }
  }
  return {
    params: merged,
    effectKey: descriptor.definition.calculateKey(merged)
  };
};
var resolvePropStatusOverrides = (propStatus, frame) => {
  if (!propStatus) {
    return null;
  }
  const out = {};
  let hasAny = false;
  for (const [key, status] of Object.entries(propStatus)) {
    if (status.status === "static") {
      out[key] = status.codeValue;
      hasAny = true;
      continue;
    }
    if (status.status === "keyframed") {
      const value = interpolateKeyframedStatus({
        forceSpringAllowTail: null,
        frame: getFrameInKeyframedStatusClock({ frame, status }),
        status
      });
      if (value !== null) {
        out[key] = value;
        hasAny = true;
      }
    }
  }
  return hasAny ? out : null;
};
var useMemoizedEffectDefinitions = (effects) => {
  const activityDormant = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceActivityDormantContext);
  const previousRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const previous = previousRef.current;
  const isSame = previous !== null && previous.definitions.length === effects.length && previous.definitions.every((definition, i) => definition === effects[i].definition);
  const controllers = isSame ? previous.controllers : effects.map((effect) => createRuntimeValueStore(effect.params));
  const stableDefinitions = isSame ? previous.definitions : Object.assign(effects.map((descriptor) => descriptor.definition), {
    runtimeValues: controllers.map((controller) => controller.store)
  });
  useCacheCommitEffect(() => {
    previousRef.current = { definitions: stableDefinitions, controllers };
    if (!activityDormant || controllers.length === 0) {
      return;
    }
    if (controllers.every((controller, index) => areEffectParamsEqual(controller.store.getSnapshot(), effects[index]?.params))) {
      return;
    }
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) {
        return;
      }
      controllers.forEach((controller, index) => {
        const snapshot = effects[index]?.params;
        const currentSnapshot = controller.store.getSnapshot();
        if (areEffectParamsEqual(snapshot, currentSnapshot)) {
          return;
        }
        controller.setSnapshot(snapshot);
      });
    });
    return () => {
      cancelled = true;
    };
  }, [activityDormant, controllers, effects, stableDefinitions]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    stableDefinitions.forEach((_definition, index) => {
      const snapshot = effects[index]?.params;
      if (!areEffectParamsEqual(controllers[index].store.getSnapshot(), snapshot)) {
        controllers[index].setSnapshot(snapshot);
      }
    });
  }, [controllers, effects, stableDefinitions]);
  return stableDefinitions;
};
var getEffectStatusForSequenceStatus = ({
  status,
  effectIndex,
  videoConfigValues
}) => {
  if (!status) {
    return { type: "cannot-update-sequence", reason: "not-found" };
  }
  if (!status.canUpdate) {
    return { type: "cannot-update-sequence", reason: status.reason };
  }
  const effect = status.effects.find((e) => e.effectIndex === effectIndex);
  if (!effect) {
    return { type: "cannot-update-effect", reason: "not-found" };
  }
  if (!effect.canUpdate) {
    return { type: "cannot-update-effect", reason: effect.reason };
  }
  return {
    type: "can-update-effect",
    props: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .evaluateSourcePropStatuses */ .Ks)(effect.props, videoConfigValues)
  };
};
var getEffectPropStatusesCtx = ({
  propStatuses,
  nodePath,
  effectIndex
}) => {
  return getEffectStatusForSequenceStatus({
    status: propStatuses[makeSequencePropsSubscriptionKey(nodePath)] ?? null,
    effectIndex,
    videoConfigValues: nodePath.videoConfigValues
  });
};
var getPropStatusesForSequenceStatus = (status, videoConfigValues) => {
  if (!status) {
    return;
  }
  if (!status.canUpdate) {
    return;
  }
  return (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .evaluateSourcePropStatuses */ .Ks)(status.props, videoConfigValues);
};
var getPropStatusesCtx = (propStatuses, nodePath) => {
  return getPropStatusesForSequenceStatus(propStatuses[makeSequencePropsSubscriptionKey(nodePath)] ?? null, nodePath.videoConfigValues);
};
var useMemoizedEffects = ({
  effects: sourceEffects,
  runtimeValues,
  overrideId,
  videoConfigValues
}) => {
  const previousRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const preview = useEffectPreview(runtimeValues);
  const { isStudio, isRendering } = useRemotionEnvironment();
  const { overrideIdToNodePathMappings } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(OverrideIdsToNodePathsGettersContext);
  const previous = previousRef.current;
  const nodePath = overrideId ? overrideIdToNodePathMappings[overrideId] ?? null : null;
  const optimisticNodePath = isStudio && !isRendering ? nodePath : null;
  const optimistic = useOptimisticEffects(optimisticNodePath);
  const optimisticHistory = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map);
  const projection = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => OptimisticEffects.projectEffects(optimistic?.nodePath ?? optimisticNodePath, sourceEffects, optimisticHistory.current), [optimistic, optimisticNodePath, sourceEffects]);
  const { effects } = projection;
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (optimisticNodePath !== null)
      OptimisticEffects.reconcile(optimisticNodePath, sourceEffects.map((effect) => effect.definition));
  }, [optimisticNodePath, optimistic, sourceEffects]);
  const effectDragOverrides = useEffectDragOverridesForNodePath(nodePath);
  const sequenceStatus = usePropStatusForNodePath(nodePath);
  const effectPropStatuses = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => Array.from({ length: effects.length }, (_, effectIndex) => {
    if (nodePath === null) {
      return null;
    }
    const sourceIndex = projection.sourceIndices === null ? effectIndex : projection.sourceIndices[effectIndex];
    const status = sourceIndex === null || sourceIndex === undefined ? null : getEffectStatusForSequenceStatus({
      status: sequenceStatus,
      effectIndex: sourceIndex,
      videoConfigValues
    });
    const props = status?.type === "can-update-effect" ? status.props : null;
    const id = projection.itemIds?.[effectIndex];
    const overlay = id ? OptimisticEffects.getPropStatuses(nodePath, id) : null;
    return overlay === null ? props : {
      ...props,
      ...(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .evaluateSourcePropStatuses */ .Ks)(overlay, videoConfigValues)
    };
  }), [
    effects.length,
    nodePath,
    sequenceStatus,
    videoConfigValues,
    projection.sourceIndices,
    projection.itemIds
  ]);
  const animatedEffects = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => effectPropStatuses.map((status, index) => Object.values(status ?? {}).some((prop) => prop.status === "keyframed") || Object.values(effectDragOverrides[index] ?? emptyDragOverrides2).some((override) => override.type === "keyframed")), [effectDragOverrides, effectPropStatuses]);
  const frame = useCurrentFrameWithOptionalSubscription(animatedEffects.some(Boolean));
  const effectsWithPreview = preview === null ? effects : [...effects, preview];
  const prepared = effectsWithPreview.map((descriptor, index) => {
    const propStatus = effectPropStatuses[index] ?? null;
    const dragOverridesMap = index < effects.length ? effectDragOverrides[index] ?? emptyDragOverrides2 : emptyDragOverrides2;
    const dragOverrides = Object.keys(dragOverridesMap).length === 0 ? null : dragOverridesMap;
    const effectFrame = animatedEffects[index] ? frame : null;
    const cached = previous?.prepared[index];
    if (cached && cached.definition === descriptor.definition && cached.sourceKey === descriptor.effectKey && areEffectParamsEqual(cached.params, descriptor.params) && cached.propStatus === propStatus && cached.dragOverrides === dragOverrides && cached.frame === effectFrame) {
      return cached;
    }
    const propStatusOverrides = resolvePropStatusOverrides(propStatus ?? undefined, frame);
    const merged = mergeOverrides({
      descriptor,
      propStatusOverrides,
      dragOverrides,
      frame
    });
    const { params, effectKey } = merged;
    return {
      definition: descriptor.definition,
      sourceKey: descriptor.effectKey,
      params: descriptor.params !== null && typeof descriptor.params === "object" && Object.getPrototypeOf(descriptor.params) === Object.prototype ? { ...descriptor.params } : descriptor.params,
      propStatus,
      dragOverrides,
      frame: effectFrame,
      value: cached && cached.value.definition === descriptor.definition && cached.value.effectKey === effectKey ? cached.value : {
        definition: descriptor.definition,
        effectKey,
        params,
        memoized: true
      }
    };
  });
  const isSame = previous !== null && previous.effects.length === prepared.length && previous.effects.every((effect, i) => effect === prepared[i].value);
  const next = isSame ? previous.effects : prepared.map((effect) => effect.value);
  useCacheCommitEffect(() => {
    previousRef.current = { prepared, effects: next };
  }, [next, prepared]);
  const inspectionKey = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => isStudio && nodePath !== null ? makeSequencePropsSubscriptionKey(nodePath) : null, [isStudio, nodePath]);
  return useEffectSourceInspection(next, inspectionKey);
};

// src/get-canvas-props-from-sequence-props.ts
var getCanvasPropsFromSequenceProps = (props) => {
  const canvasProps = {};
  const mutableCanvasProps = canvasProps;
  for (const key in props) {
    if (Object.prototype.hasOwnProperty.call(props, key) && (key.startsWith("data-") || key.startsWith("aria-"))) {
      mutableCanvasProps[key] = props[key];
    }
  }
  return canvasProps;
};

// src/use-crop-style.ts

var useCropStyle = ({
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  style,
  componentName
}) => {
  validateSequenceCrop({ cropLeft, cropRight, cropTop, cropBottom }, componentName);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    const cropClipPath = getSequenceCropClipPath({
      ...resolveSequenceCrop({ cropLeft, cropRight, cropTop, cropBottom }),
      style
    });
    if (cropClipPath === null) {
      return style;
    }
    return { ...style, clipPath: cropClipPath };
  }, [cropBottom, cropLeft, cropRight, cropTop, style]);
};

// src/use-media-enabled.tsx


var MediaEnabledContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var useVideoEnabled = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(MediaEnabledContext);
  if (context && context.videoEnabled !== null) {
    return context.videoEnabled;
  }
  return typeof window === "undefined" ? true : window.remotion_videoEnabled !== false;
};
var useAudioEnabled = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(MediaEnabledContext);
  if (!context) {
    return typeof window === "undefined" ? true : window.remotion_audioEnabled;
  }
  if (context.audioEnabled === null) {
    return typeof window === "undefined" ? true : window.remotion_audioEnabled;
  }
  return context.audioEnabled;
};
var MediaEnabledProvider = ({
  children,
  videoEnabled,
  audioEnabled
}) => {
  const value = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ videoEnabled, audioEnabled }), [videoEnabled, audioEnabled]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MediaEnabledContext.Provider, {
    value,
    children
  });
};

// src/use-motion-blur-canvas.ts


// src/motion-blur-context.ts

var MotionBlurContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);

// src/use-motion-blur-canvas.ts
var setForwardedRef = (state, ref, canvas) => {
  if (state.ref === ref && state.canvas === canvas)
    return;
  if (state.canvas !== null) {
    if (state.cleanup)
      state.cleanup();
    else if (typeof state.ref === "function")
      state.ref(null);
    else if (state.ref)
      state.ref.current = null;
  }
  state.ref = ref;
  state.canvas = canvas;
  state.cleanup = null;
  if (canvas !== null) {
    if (typeof ref === "function") {
      const cleanup = ref(canvas);
      state.cleanup = typeof cleanup === "function" ? cleanup : null;
    } else if (ref) {
      ref.current = canvas;
    }
  }
};
var useMotionBlurCanvas = ({
  sourceKey,
  contentKey,
  forwardedRef,
  onVideoFrame
}) => {
  const motionBlur = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(MotionBlurContext);
  const canvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const forwardedRefRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({
    ref: forwardedRef,
    canvas: null,
    cleanup: null
  });
  const [primary, setPrimary] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const hasFrameCallback = onVideoFrame !== null;
  const [hasFrameCallbacks, setHasFrameCallbacks] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(hasFrameCallback);
  const frameCallbackRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(onVideoFrame);
  frameCallbackRef.current = onVideoFrame;
  const latestCanvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const latestFrameRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const publishRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const redrawRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const publishFrameRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    setForwardedRef(forwardedRefRef.current, forwardedRef, canvasRef.current);
  }, [forwardedRef]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (motionBlur === null) {
      return;
    }
    const { sampleIndex, isPrimarySample, registry } = motionBlur;
    const { canvases } = registry;
    const sources = canvases.get(sourceKey) ?? [];
    canvases.set(sourceKey, sources);
    let shared = sources.find((candidate) => !candidate.registrations.has(sampleIndex));
    if (!shared) {
      shared = {
        registrations: new Map,
        primary: null,
        canvas: null,
        frame: null
      };
      sources.push(shared);
    }
    const registration = {
      isPrimarySample,
      setPrimary,
      setHasFrameCallbacks,
      onVideoFrame: hasFrameCallback ? (frame) => frameCallbackRef.current?.(frame) : null,
      draw: (source) => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!canvas || !context) {
          return;
        }
        if (source) {
          if (canvas.width !== source.width)
            canvas.width = source.width;
          if (canvas.height !== source.height)
            canvas.height = source.height;
          canvas.style.aspectRatio = `${source.width} / ${source.height}`;
        }
        context.clearRect(0, 0, canvas.width, canvas.height);
        if (source && source.width > 0 && source.height > 0) {
          context.drawImage(source, 0, 0);
        }
      }
    };
    shared.registrations.set(sampleIndex, registration);
    if (shared.primary === null || isPrimarySample && !shared.primary.isPrimarySample) {
      shared.primary?.setPrimary(false);
      shared.primary = registration;
      shared.canvas = latestCanvasRef.current?.contentKey === contentKey ? latestCanvasRef.current.canvas : null;
      shared.frame = latestFrameRef.current?.contentKey === contentKey ? latestFrameRef.current.canvas : null;
      for (const subscriber of shared.registrations.values()) {
        if (subscriber !== registration) {
          subscriber.draw(shared.canvas);
          if (shared.frame)
            subscriber.onVideoFrame?.(shared.frame);
        }
      }
    }
    const callbacks = [...shared.registrations.values()].some((subscriber) => subscriber.onVideoFrame !== null);
    if (!callbacks && shared.primary === registration) {
      latestFrameRef.current = null;
      shared.frame = null;
    }
    for (const subscriber of shared.registrations.values()) {
      subscriber.setHasFrameCallbacks(callbacks);
    }
    setPrimary(shared.primary === registration);
    if (shared.primary !== registration) {
      registration.draw(shared.canvas);
    }
    const current = shared;
    if (current.frame && registration.onVideoFrame) {
      queueMicrotask(() => {
        if (current.registrations.get(sampleIndex) !== registration)
          return;
        if (current.frame)
          registration.onVideoFrame?.(current.frame);
      });
    }
    redrawRef.current = () => {
      if (current.primary !== registration)
        registration.draw(current.canvas);
    };
    publishRef.current = (canvas) => {
      if (current.primary !== registration) {
        return;
      }
      current.canvas = canvas;
      latestCanvasRef.current = canvas === null ? null : { contentKey, canvas };
      for (const subscriber of current.registrations.values()) {
        if (subscriber !== registration)
          subscriber.draw(canvas);
      }
    };
    publishFrameRef.current = (frame) => {
      if (current.primary !== registration)
        return;
      const width = "displayWidth" in frame ? frame.displayWidth : ("videoWidth" in frame) ? frame.videoWidth : ("naturalWidth" in frame) ? frame.naturalWidth : frame.width;
      const height = "displayHeight" in frame ? frame.displayHeight : ("videoHeight" in frame) ? frame.videoHeight : ("naturalHeight" in frame) ? frame.naturalHeight : frame.height;
      if (typeof width === "number" && typeof height === "number" && width > 0 && height > 0) {
        const canvas = latestFrameRef.current?.canvas ?? document.createElement("canvas");
        if (canvas.width !== width)
          canvas.width = width;
        if (canvas.height !== height)
          canvas.height = height;
        const context = canvas.getContext("2d");
        if (context) {
          context.clearRect(0, 0, width, height);
          context.drawImage(frame, 0, 0);
          latestFrameRef.current = { contentKey, canvas };
          current.frame = canvas;
        }
      }
      for (const subscriber of current.registrations.values()) {
        subscriber.onVideoFrame?.(frame);
      }
    };
    return () => {
      publishRef.current = null;
      publishFrameRef.current = null;
      redrawRef.current = null;
      current.registrations.delete(sampleIndex);
      if (current.registrations.size === 0) {
        sources.splice(sources.indexOf(current), 1);
        if (sources.length === 0)
          canvases.delete(sourceKey);
        return;
      }
      if (current.primary === registration) {
        current.canvas = null;
        current.frame = null;
        current.primary = current.registrations.values().next().value;
        for (const subscriber of current.registrations.values()) {
          subscriber.draw(null);
          subscriber.setPrimary(subscriber === current.primary);
        }
      }
      const remainingCallbacks = [...current.registrations.values()].some((subscriber) => subscriber.onVideoFrame !== null);
      for (const subscriber of current.registrations.values()) {
        subscriber.setHasFrameCallbacks(remainingCallbacks);
      }
    };
  }, [contentKey, hasFrameCallback, motionBlur, sourceKey]);
  const setCanvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((canvas) => {
    canvasRef.current = canvas;
    setForwardedRef(forwardedRefRef.current, forwardedRefRef.current.ref, canvas);
    if (canvas === null) {
      publishRef.current?.(null);
    } else {
      redrawRef.current?.();
    }
  }, []);
  const onCanvasUpdated = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((canvas) => {
    publishRef.current?.(canvas);
  }, []);
  const onSharedVideoFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((frame) => {
    publishFrameRef.current?.(frame);
  }, []);
  return {
    primary: motionBlur === null || primary,
    canvasRef: setCanvasRef,
    onCanvasUpdated: motionBlur === null ? null : onCanvasUpdated,
    onVideoFrame: motionBlur === null ? onVideoFrame : hasFrameCallbacks ? onSharedVideoFrame : null
  };
};

// src/animated-image/canvas.tsx


// src/calculate-image-fit.ts
var calculateImageFit = (fit, imageSize, canvasSize) => {
  switch (fit) {
    case "fill": {
      return [
        0,
        0,
        imageSize.width,
        imageSize.height,
        0,
        0,
        canvasSize.width,
        canvasSize.height
      ];
    }
    case "contain": {
      const ratio = Math.min(canvasSize.width / imageSize.width, canvasSize.height / imageSize.height);
      const centerX = (canvasSize.width - imageSize.width * ratio) / 2;
      const centerY = (canvasSize.height - imageSize.height * ratio) / 2;
      return [
        0,
        0,
        imageSize.width,
        imageSize.height,
        centerX,
        centerY,
        imageSize.width * ratio,
        imageSize.height * ratio
      ];
    }
    case "cover": {
      const ratio = Math.max(canvasSize.width / imageSize.width, canvasSize.height / imageSize.height);
      const centerX = (canvasSize.width - imageSize.width * ratio) / 2;
      const centerY = (canvasSize.height - imageSize.height * ratio) / 2;
      return [
        0,
        0,
        imageSize.width,
        imageSize.height,
        centerX,
        centerY,
        imageSize.width * ratio,
        imageSize.height * ratio
      ];
    }
    default:
      throw new Error("Unknown fit: " + fit);
  }
};

// src/effects/reset-webgl-state.ts
var createWebGLStateReset = (gl, textureUnits) => {
  const drawBuffers = [gl.BACK];
  const capabilities = [
    gl.BLEND,
    gl.DEPTH_TEST,
    gl.STENCIL_TEST,
    gl.CULL_FACE,
    gl.SCISSOR_TEST,
    gl.RASTERIZER_DISCARD,
    gl.POLYGON_OFFSET_FILL,
    gl.SAMPLE_ALPHA_TO_COVERAGE,
    gl.SAMPLE_COVERAGE
  ];
  const pixelStoreParameters = [
    gl.PACK_ROW_LENGTH,
    gl.PACK_SKIP_PIXELS,
    gl.PACK_SKIP_ROWS,
    gl.UNPACK_ROW_LENGTH,
    gl.UNPACK_IMAGE_HEIGHT,
    gl.UNPACK_SKIP_PIXELS,
    gl.UNPACK_SKIP_ROWS,
    gl.UNPACK_SKIP_IMAGES
  ];
  return (width, height, flipSourceY) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.drawBuffers(drawBuffers);
    gl.readBuffer(gl.BACK);
    gl.viewport(0, 0, width, height);
    gl.scissor(0, 0, width, height);
    for (const capability of capabilities) {
      gl.disable(capability);
    }
    gl.enable(gl.DITHER);
    gl.colorMask(true, true, true, true);
    gl.depthMask(true);
    gl.stencilMask(4294967295);
    gl.clearColor(0, 0, 0, 0);
    gl.clearDepth(1);
    gl.clearStencil(0);
    gl.useProgram(null);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
    gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null);
    for (let unit = 0;unit < textureUnits; unit++) {
      gl.bindSampler(unit, null);
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.pixelStorei(gl.PACK_ALIGNMENT, 4);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    for (const parameter of pixelStoreParameters) {
      gl.pixelStorei(parameter, 0);
    }
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flipSourceY);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
  };
};

// src/effects/webgl-context-lost-error.ts
class WebGLContextLostError extends Error {
  canvas;
  constructor(canvas) {
    super("WebGL context was lost while rendering effects");
    this.name = "WebGLContextLostError";
    this.canvas = canvas;
  }
}

// src/effects/webgl2-context-error.ts
var WEBGL_CONTEXT_DOCS_URL = "https://remotion.dev/docs/troubleshooting/webgl2-context";
class WebGL2ContextCreationError extends Error {
}
var webGlContextErrorMessage = (versionLabel, effectName) => `Failed to acquire ${versionLabel} context for ${effectName}. ` + 'Pass --gl=angle when using the CLI, set chromiumOptions: { gl: "angle" } when using SSR APIs, ' + 'or set "OpenGL render backend" to "angle" in the Advanced section when rendering in the Studio. ' + `See ${WEBGL_CONTEXT_DOCS_URL}`;
var createWebGLContextError = (effectName) => new Error(webGlContextErrorMessage("WebGL", effectName));
var createWebGL2ContextError = (effectName) => new WebGL2ContextCreationError(webGlContextErrorMessage("WebGL2", effectName));

// src/effects/canvas-pool.ts
var scheduleContextLoss = (gl) => {
  setTimeout(() => {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }, 0);
};

class CanvasPool {
  width;
  height;
  pairs = new Map;
  allocated = new Map;
  lostContexts = new Set;
  onContextLost;
  disposed = false;
  constructor(width, height, onContextLost) {
    this.width = width;
    this.height = height;
    this.onContextLost = onContextLost;
  }
  resize(width, height) {
    this.width = width;
    this.height = height;
    for (const canvas of this.allocated.keys()) {
      if (canvas.width !== width)
        canvas.width = width;
      if (canvas.height !== height)
        canvas.height = height;
    }
  }
  owns(canvas) {
    return this.allocated.has(canvas);
  }
  assertWebGLContextsNotLost() {
    for (const [canvas, entry] of this.allocated) {
      if (entry.gl)
        this.getCheckedEntry(canvas);
    }
  }
  getCanvas(backend, index) {
    if (this.disposed) {
      throw new Error("Effect chain state was used after it had been cleaned up");
    }
    let pair = this.pairs.get(backend);
    if (!pair) {
      pair = [null, null];
      this.pairs.set(backend, pair);
    }
    pair[index] ??= this.allocateCanvas(backend);
    return pair[index];
  }
  getPair(backend) {
    this.getCanvas(backend, 0);
    this.getCanvas(backend, 1);
    return this.pairs.get(backend);
  }
  getCheckedEntry(canvas) {
    const entry = this.allocated.get(canvas);
    if (this.lostContexts.has(canvas) || entry?.gl?.isContextLost()) {
      throw new WebGLContextLostError(canvas);
    }
    return entry ?? null;
  }
  assertContextNotLost(canvas) {
    this.getCheckedEntry(canvas);
  }
  prepareWebGL(canvas, flipSourceY) {
    const entry = this.getCheckedEntry(canvas);
    if (!entry?.reset) {
      throw new Error("WebGL effect target is not owned by this pool");
    }
    entry.reset(canvas.width, canvas.height, flipSourceY);
  }
  retireWebGL(canvas) {
    const entry = this.allocated.get(canvas);
    if (!entry)
      return;
    const { gl } = entry;
    this.allocated.delete(canvas);
    const pair = this.pairs.get("webgl2");
    if (pair) {
      if (pair[0] === canvas)
        pair[0] = null;
      if (pair[1] === canvas)
        pair[1] = null;
    }
    try {
      if (gl)
        scheduleContextLoss(gl);
      this.onContextLost(canvas);
    } finally {
      canvas.width = 0;
      canvas.height = 0;
      this.lostContexts.delete(canvas);
    }
  }
  dispose() {
    if (this.disposed) {
      return;
    }
    this.disposed = true;
    for (const [canvas, { gl }] of this.allocated) {
      if (gl)
        scheduleContextLoss(gl);
      canvas.width = 0;
      canvas.height = 0;
    }
    this.allocated.clear();
    this.pairs.clear();
    this.lostContexts.clear();
  }
  allocateCanvas(backend) {
    const canvas = document.createElement("canvas");
    canvas.width = this.width;
    canvas.height = this.height;
    switch (backend) {
      case "2d": {
        const ctx = canvas.getContext("2d", {
          colorSpace: "srgb"
        });
        if (!ctx) {
          throw new Error("Failed to acquire 2D context for effects");
        }
        this.allocated.set(canvas, { gl: null, reset: null });
        return canvas;
      }
      case "webgl2": {
        const messages = [];
        const onCreationError = (event) => {
          const { statusMessage } = event;
          if (event.isTrusted && statusMessage) {
            messages.push(statusMessage);
          }
        };
        canvas.addEventListener("webglcontextcreationerror", onCreationError);
        const ctx = canvas.getContext("webgl2", {
          premultipliedAlpha: true,
          alpha: true,
          preserveDrawingBuffer: true
        });
        canvas.removeEventListener("webglcontextcreationerror", onCreationError);
        if (!ctx) {
          const error = createWebGL2ContextError("effects");
          if (messages.length > 0) {
            error.message += ` Browser reported "${messages.join(" | ")}".`;
          }
          throw error;
        }
        canvas.addEventListener("webglcontextlost", () => {
          if (this.disposed || !this.allocated.has(canvas)) {
            return;
          }
          this.lostContexts.add(canvas);
          this.onContextLost(canvas);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          if (this.disposed || !this.allocated.has(canvas)) {
            return;
          }
          ctx.pixelStorei(ctx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
          this.lostContexts.delete(canvas);
        });
        ctx.pixelStorei(ctx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        this.allocated.set(canvas, {
          gl: ctx,
          reset: createWebGLStateReset(ctx, ctx.getParameter(ctx.MAX_COMBINED_TEXTURE_IMAGE_UNITS))
        });
        return canvas;
      }
      case "webgpu": {
        if (typeof navigator === "undefined" || !("gpu" in navigator) || !canvas.getContext("webgpu")) {
          throw new Error("WebGPU is not available in this environment for effects");
        }
        this.allocated.set(canvas, { gl: null, reset: null });
        return canvas;
      }
      default: {
        const exhaustive = backend;
        throw new Error(`Unknown effect backend: ${exhaustive}`);
      }
    }
  }
}

// src/effects/effect-internals.ts
var groupByBackend = (effects) => {
  const runs = [];
  let current = [];
  let currentBackend = null;
  for (const eff of effects) {
    const { backend } = eff.definition;
    if (currentBackend === null || backend === currentBackend) {
      current.push(eff);
      currentBackend = backend;
    } else {
      runs.push({ backend: currentBackend, effects: current });
      current = [eff];
      currentBackend = backend;
    }
  }
  if (currentBackend !== null && current.length > 0) {
    runs.push({ backend: currentBackend, effects: current });
  }
  return runs;
};

// src/effects/gpu-device.ts
var deviceLost = false;
var devicePromise = null;
var getGpuDevice = () => {
  if (deviceLost && typeof window !== "undefined" && window.remotion_puppeteerTimeout !== undefined) {
    throw new Error('WebGPU device was lost during rendering. Retry the render or use preferredEffectBackend: "webgl2".');
  }
  if (devicePromise) {
    return devicePromise;
  }
  devicePromise = (async () => {
    if (typeof navigator === "undefined" || !("gpu" in navigator)) {
      return null;
    }
    const { gpu } = navigator;
    const adapter = await gpu.requestAdapter();
    if (!adapter) {
      return null;
    }
    const device = await adapter.requestDevice();
    let supportsCanvasTargets = false;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const context = canvas.getContext("webgpu");
      if (!context)
        return null;
      let validationError = null;
      try {
        device.pushErrorScope("validation");
        try {
          context.configure({
            device,
            format: gpu.getPreferredCanvasFormat(),
            alphaMode: "premultiplied"
          });
          context.getCurrentTexture().createView();
        } finally {
          validationError = await device.popErrorScope();
        }
      } finally {
        context.unconfigure();
      }
      if (validationError)
        return null;
      supportsCanvasTargets = true;
    } finally {
      if (!supportsCanvasTargets)
        device.destroy();
    }
    device.lost?.then(() => {
      deviceLost = true;
      devicePromise = Promise.resolve(null);
    });
    return device;
  })().catch(() => null);
  return devicePromise;
};

// src/effects/shared-webgl-pool.ts
var pools = [];
var leased = false;
var waiters = [];
var cleanups = [];
var listeners4 = new Set;
var release = () => {
  const errors = [];
  try {
    while (cleanups.length > 0) {
      try {
        cleanups.shift()();
      } catch (error) {
        errors.push(error);
      }
    }
  } finally {
    const next = waiters.shift();
    if (next) {
      next();
    } else {
      leased = false;
    }
  }
  if (errors.length === 1)
    throw errors[0];
  if (errors.length > 1)
    throw new AggregateError(errors, "Shared WebGL cleanup failed");
};
var cleanupWithSharedWebGLPool = (cleanup) => {
  cleanups.push(cleanup);
  if (!leased) {
    leased = true;
    release();
  }
};
var subscribeToSharedWebGLContextLoss = (onContextLost) => {
  listeners4.add(onContextLost);
  return () => {
    listeners4.delete(onContextLost);
    if (listeners4.size === 0) {
      for (const entry of pools)
        entry.pool.dispose();
      pools.length = 0;
    }
  };
};
var acquireSharedWebGLPool = async (width, height) => {
  await new Promise((resolve) => {
    if (leased) {
      waiters.push(resolve);
    } else {
      leased = true;
      resolve();
    }
  });
  try {
    const index = pools.findIndex((candidate) => candidate.width === width && candidate.height === height);
    const cached = index === -1 ? null : pools.splice(index, 1)[0];
    const entry = cached ?? (pools.length === 2 ? pools.shift() : null);
    if (entry) {
      entry.pool.resize(width, height);
      entry.width = width;
      entry.height = height;
      pools.push(entry);
      return { pool: entry.pool, release };
    }
    const pool = new CanvasPool(width, height, (canvas) => {
      const errors = [];
      for (const listener of [...listeners4]) {
        try {
          listener(canvas);
        } catch (error) {
          errors.push(error);
        }
      }
      if (pool.owns(canvas)) {
        cleanupWithSharedWebGLPool(() => pool.retireWebGL(canvas));
      }
      if (errors.length === 1)
        throw errors[0];
      if (errors.length > 1)
        throw new AggregateError(errors, "Shared WebGL invalidation failed");
    });
    pools.push({ pool, width, height });
    return { pool, release };
  } catch (error) {
    release();
    throw error;
  }
};

// src/effects/run-effect-chain.ts
var cleanupEntries = (entries) => {
  const errors = [];
  for (const entry of entries) {
    try {
      entry.definition.cleanup(entry.state);
    } catch (error) {
      errors.push(error);
    }
  }
  if (errors.length === 1)
    throw errors[0];
  if (errors.length > 1)
    throw new AggregateError(errors, "Effect cleanup failed");
};
var disposeEffectChainState = (state) => {
  const entries = state.cleanupRegistry;
  state.cleanupRegistry = [];
  state.setupCache = new WeakMap;
  try {
    cleanupEntries(entries);
  } finally {
    try {
      state.unsubscribeWebGL?.();
      state.unsubscribeWebGL = null;
      state.webglPool = null;
      state.requestRedraw = null;
    } finally {
      state.pool.dispose();
    }
  }
};
var createEffectChainState = (width, height, contentRect = null) => {
  const state = {
    width,
    height,
    contentRect: contentRect ?? { x: 0, y: 0, width, height },
    preferredEffectBackend: typeof window === "undefined" ? "auto" : window.remotion_preferredEffectBackend ?? "auto",
    gpuDevice: null,
    selections: new WeakMap,
    pool: new CanvasPool(width, height, () => {
      return;
    }),
    webglPool: null,
    releaseWebGL: null,
    unsubscribeWebGL: null,
    webglGeneration: 0,
    lastLostWebGLCanvas: null,
    requestRedraw: null,
    onWebGLContextLost: (canvas) => {
      const dead = state.cleanupRegistry.filter((entry) => entry.target === canvas);
      if (dead.length === 0 && !(state.releaseWebGL && state.webglPool?.owns(canvas)))
        return;
      state.webglGeneration++;
      state.lastLostWebGLCanvas = canvas;
      state.cleanupRegistry = state.cleanupRegistry.filter((entry) => entry.target !== canvas);
      for (const entry of dead) {
        state.setupCache.get(entry.definition)?.delete(canvas);
      }
      try {
        cleanupEntries(dead);
      } finally {
        if (!state.pendingRun && !state.cleanupRequested)
          state.requestRedraw?.();
      }
    },
    setupCache: new WeakMap,
    cleanupRegistry: [],
    currentRunId: 0,
    pendingRun: null,
    cleanupRequested: false
  };
  return state;
};
var cleanupEffectChainState = (state) => {
  if (state.cleanupRequested)
    return;
  state.cleanupRequested = true;
  state.currentRunId++;
  invalidateEffectChainSources(state);
  if (!state.pendingRun) {
    if (state.webglPool) {
      cleanupWithSharedWebGLPool(() => disposeEffectChainState(state));
    } else {
      disposeEffectChainState(state);
    }
  }
};
var ensureSetup = (state, def, target, backend) => {
  const widened = def;
  let cacheForDefinition = state.setupCache.get(widened);
  if (!cacheForDefinition) {
    cacheForDefinition = new WeakMap;
    state.setupCache.set(widened, cacheForDefinition);
  }
  if (cacheForDefinition.has(target)) {
    return cacheForDefinition.get(target);
  }
  if (backend === "webgl2")
    state.webglPool.prepareWebGL(target, false);
  let setupState;
  try {
    setupState = def.setup(target);
  } catch (error) {
    if (backend === "webgl2") {
      state.webglPool.assertContextNotLost(target);
      try {
        state.webglPool.retireWebGL(target);
      } catch (cleanupError) {
        throw new AggregateError([error, cleanupError], "Effect setup and cleanup failed");
      }
    }
    throw error;
  }
  cacheForDefinition.set(target, setupState);
  state.cleanupRegistry.push({
    backend,
    definition: widened,
    state: setupState,
    target
  });
  return setupState;
};
var chainLinks = new WeakMap;
var getEffectChainLink = (canvas) => chainLinks.get(canvas) ?? null;
var runEffectChainWithoutResize = async (options, initialFlipSourceY, runId, prepared) => {
  const { state, source, output, width, height } = options;
  const { resolved, gpuDevice, rerunIfInvalid } = prepared;
  const isCancelled = () => state.currentRunId !== runId;
  const { webglGeneration } = state;
  const assertWebGLValid = () => {
    if (!state.releaseWebGL)
      return;
    if (state.webglGeneration !== webglGeneration && state.lastLostWebGLCanvas) {
      throw new WebGLContextLostError(state.lastLostWebGLCanvas);
    }
    state.webglPool.assertWebGLContextsNotLost();
  };
  const runs = groupByBackend(resolved);
  let currentImage = source;
  let lastTarget = null;
  if (runs.length === 0) {
    if (source === output) {
      return true;
    }
    const ctx = output.getContext("2d");
    if (!ctx) {
      throw new Error("Failed to acquire 2D context for output canvas");
    }
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(currentImage, 0, 0, width, height);
    return true;
  }
  let flipWebGLSourceY = initialFlipSourceY;
  let bridgeBitmap = null;
  const checks = [];
  let valid = true;
  try {
    for (let runIndex = 0;runIndex < runs.length; runIndex++) {
      const run = runs[runIndex];
      let canvasIndex = 0;
      for (const eff of run.effects) {
        if (isCancelled())
          return false;
        const canvasPool = run.backend === "webgl2" ? state.webglPool : state.pool;
        const dst = canvasPool.getCanvas(run.backend, canvasIndex);
        const def = eff.implementation;
        const setupState = ensureSetup(state, def, dst, run.backend);
        if (isCancelled())
          return false;
        assertWebGLValid();
        publishEffectSource(eff.original, currentImage, state);
        if (isCancelled())
          return false;
        if (run.backend === "webgl2")
          canvasPool.prepareWebGL(dst, flipWebGLSourceY);
        const link = {
          contentRect: state.contentRect,
          final: runIndex === runs.length - 1 && eff === run.effects[run.effects.length - 1],
          precise: null,
          check: null
        };
        chainLinks.set(dst, link);
        try {
          def.apply({
            source: currentImage,
            target: dst,
            state: setupState,
            params: eff.params,
            width: state.width,
            height: state.height,
            outputWidth: width,
            outputHeight: height,
            contentRect: state.contentRect,
            gpuDevice,
            flipSourceY: run.backend === "webgl2" ? flipWebGLSourceY : false
          });
        } finally {
          if (link.check)
            checks.push(link.check);
        }
        if (run.backend === "webgl2")
          canvasPool.assertContextNotLost(dst);
        if (isCancelled())
          return false;
        bridgeBitmap?.close();
        bridgeBitmap = null;
        if (run.backend === "webgl2") {
          flipWebGLSourceY = true;
        }
        currentImage = dst;
        canvasIndex = canvasIndex === 0 ? 1 : 0;
      }
      if (checks.length > 0) {
        valid = (await Promise.all(checks)).every(Boolean);
        checks.length = 0;
        if (!valid || isCancelled())
          break;
      }
      lastTarget = currentImage ?? lastTarget;
      const nextRun = runs[runIndex + 1];
      if (nextRun && nextRun.backend !== run.backend && lastTarget) {
        if (run.backend === "2d" && nextRun.backend === "webgl2") {
          currentImage = lastTarget;
          flipWebGLSourceY = true;
        } else {
          bridgeBitmap = await createImageBitmap(lastTarget, {
            imageOrientation: nextRun.backend === "webgl2" ? "flipY" : "none"
          });
          if (isCancelled()) {
            return false;
          }
          assertWebGLValid();
          currentImage = bridgeBitmap;
          if (nextRun.backend === "webgl2") {
            flipWebGLSourceY = false;
          }
        }
      }
    }
  } finally {
    bridgeBitmap?.close();
    if (checks.length > 0)
      await Promise.all(checks);
  }
  if (isCancelled())
    return false;
  if (!valid) {
    if (!rerunIfInvalid) {
      throw new Error("Effect chain validation failed after retrying in 8-bit");
    }
    return runEffectChainWithoutResize(options, initialFlipSourceY, runId, {
      ...prepared,
      rerunIfInvalid: false
    });
  }
  assertWebGLValid();
  if (!lastTarget) {
    return true;
  }
  const outCtx = output.getContext("2d");
  if (!outCtx) {
    throw new Error("Failed to acquire 2D context for output canvas");
  }
  outCtx.clearRect(0, 0, width, height);
  outCtx.drawImage(lastTarget, 0, 0, width, height);
  return true;
};
var runEffectChainWithResize = async (options, runId, allowBackendFallback) => {
  const { state, source, width, height, effects } = options;
  const order = ["webgpu", "webgl2", "2d"];
  if (state.preferredEffectBackend !== "auto") {
    order.splice(order.indexOf(state.preferredEffectBackend), 1);
    order.unshift(state.preferredEffectBackend);
  }
  const resolved = [];
  let gpuDevice = null;
  for (const effect of effects) {
    if (effect.params.disabled)
      continue;
    const implementations = effect.definition.implementations ?? {
      [effect.definition.backend]: effect.definition
    };
    let selected = false;
    let allocationError = null;
    const cached = state.selections.get(effect.definition);
    const candidates = cached === undefined ? order : [
      cached.backend,
      ...order.filter((backend) => backend !== cached.backend)
    ];
    for (const backend of candidates) {
      const implementation = implementations[backend];
      if (!implementation)
        continue;
      if (backend === "webgpu") {
        if (typeof window !== "undefined" && window.remotion_disableWebGpuEffects)
          continue;
        gpuDevice = await getGpuDevice();
        if (state.currentRunId !== runId)
          return false;
        if (!gpuDevice)
          continue;
        const { limits } = gpuDevice;
        if (limits && (state.width > limits.maxTextureDimension2D || state.height > limits.maxTextureDimension2D))
          continue;
      }
      if (backend === "webgl2" && !state.releaseWebGL) {
        state.unsubscribeWebGL ??= subscribeToSharedWebGLContextLoss(state.onWebGLContextLost);
        const lease = await acquireSharedWebGLPool(state.width, state.height);
        state.webglPool = lease.pool;
        state.releaseWebGL = lease.release;
        if (state.currentRunId !== runId)
          return false;
      }
      if (Object.keys(implementations).length > 1) {
        try {
          (backend === "webgl2" ? state.webglPool : state.pool).getCanvas(backend, 0);
        } catch (error) {
          if (!allowBackendFallback)
            throw error;
          allocationError = error;
          continue;
        }
      }
      state.selections.set(effect.definition, { backend, implementation });
      resolved.push({
        definition: { backend },
        implementation,
        original: effect,
        params: effect.params
      });
      selected = true;
      break;
    }
    if (!selected)
      throw allocationError ?? new Error(`No supported implementation for effect "${effect.definition.type}" (preferred backend: ${state.preferredEffectBackend})`);
  }
  const deviceChanged = gpuDevice !== state.gpuDevice;
  const activeImplementations = new Set(resolved.map((effect) => effect.implementation));
  let entries = state.cleanupRegistry.filter((entry) => deviceChanged || !activeImplementations.has(entry.definition));
  if (entries.length > 0) {
    const retiredWebGpuTargets = new Set(entries.filter((entry) => entry.backend === "webgpu").map((entry) => entry.target));
    if (retiredWebGpuTargets.size > 0) {
      entries = state.cleanupRegistry.filter((entry) => deviceChanged || !activeImplementations.has(entry.definition) || retiredWebGpuTargets.has(entry.target));
    }
    const retiredEntries = new Set(entries);
    state.cleanupRegistry = state.cleanupRegistry.filter((entry) => !retiredEntries.has(entry));
    for (const entry of entries) {
      state.setupCache.get(entry.definition)?.delete(entry.target);
    }
    if (state.webglPool && !state.releaseWebGL) {
      try {
        cleanupEntries(entries.filter((entry) => entry.backend !== "webgl2"));
      } finally {
        const webglEntries = entries.filter((entry) => entry.backend === "webgl2");
        if (webglEntries.length > 0) {
          cleanupWithSharedWebGLPool(() => cleanupEntries(webglEntries));
        }
      }
    } else {
      cleanupEntries(entries);
    }
  }
  state.gpuDevice = gpuDevice;
  if (state.currentRunId !== runId)
    return false;
  if (state.width === width && state.height === height || typeof OffscreenCanvas !== "undefined" && source instanceof OffscreenCanvas && source.width === state.width && source.height === state.height || !effects.some((effect) => !effect.params.disabled)) {
    return runEffectChainWithoutResize(options, true, runId, {
      resolved,
      gpuDevice,
      rerunIfInvalid: true
    });
  }
  const firstEnabledEffect = resolved[0];
  const resized = await createImageBitmap(source, {
    resizeWidth: state.width,
    resizeHeight: state.height,
    imageOrientation: firstEnabledEffect.definition.backend === "webgl2" ? "flipY" : "none"
  });
  try {
    if (state.currentRunId !== runId) {
      return false;
    }
    return await runEffectChainWithoutResize({ ...options, source: resized }, false, runId, { resolved, gpuDevice, rerunIfInvalid: true });
  } finally {
    resized.close();
  }
};
var runEffectChain = async (options) => {
  const { state } = options;
  if (state.cleanupRequested) {
    throw new Error("Effect chain state was used after it had been cleaned up");
  }
  const runId = ++state.currentRunId;
  const previousRun = state.pendingRun;
  let release;
  const completion = new Promise((resolve) => {
    release = resolve;
  });
  state.pendingRun = completion;
  try {
    if (previousRun)
      await previousRun;
    if (state.currentRunId !== runId)
      return false;
    for (let attempt = 0;; attempt++) {
      try {
        return await runEffectChainWithResize(options, runId, attempt === 0);
      } catch (error) {
        if (state.currentRunId !== runId)
          return false;
        let failure = error;
        if (state.releaseWebGL) {
          try {
            state.webglPool.assertWebGLContextsNotLost();
          } catch (contextError) {
            failure = contextError;
          }
        }
        if (!(failure instanceof WebGLContextLostError) && !(failure instanceof WebGL2ContextCreationError))
          throw failure;
        if (attempt === 2) {
          if (failure instanceof WebGLContextLostError) {
            state.webglPool.retireWebGL(failure.canvas);
          }
          throw new Error("WebGL context remained unavailable while rendering effects. " + "Recovery failed after two retries. Try reducing rendering concurrency or GPU memory usage. " + failure.message, { cause: failure });
        }
        if (failure instanceof WebGLContextLostError) {
          state.webglPool.retireWebGL(failure.canvas);
        }
        await new Promise((resolve) => setTimeout(resolve, attempt * 50));
        if (state.currentRunId !== runId)
          return false;
      }
    }
  } finally {
    try {
      if (state.pendingRun === completion) {
        state.pendingRun = null;
        if (state.cleanupRequested)
          disposeEffectChainState(state);
      }
    } finally {
      try {
        const { releaseWebGL } = state;
        state.releaseWebGL = null;
        releaseWebGL?.();
      } finally {
        release();
      }
    }
  }
};

// src/effects/use-effect-chain-state.ts


// src/effects/preferred-effect-backend.ts

var PreferredEffectBackendContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);

// src/effects/use-effect-chain-state.ts
var useEffectChainState = (effectsOutputSize = null, geometry = null) => {
  const preferredEffectBackend = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validatePreferredEffectBackend */ .Z1)((0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(PreferredEffectBackendContext) ?? (typeof window === "undefined" ? "auto" : window.remotion_preferredEffectBackend ?? "auto"));
  const effectWidth = effectsOutputSize?.width;
  const effectHeight = effectsOutputSize?.height;
  if (effectsOutputSize) {
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDimension */ .fJ)(effectWidth, "effectsOutputSize.width", "on an effect-capable component");
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDimension */ .fJ)(effectHeight, "effectsOutputSize.height", "on an effect-capable component");
  }
  const chainStateRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const unmountedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const [recoveryRevision, setRecoveryRevision] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      if (chainStateRef.current) {
        cleanupEffectChainState(chainStateRef.current);
        chainStateRef.current = null;
      }
    };
  }, []);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    recoveryRevision,
    get: (width, height) => {
      width = geometry?.width ?? effectWidth ?? width;
      height = geometry?.height ?? effectHeight ?? height;
      if (unmountedRef.current) {
        return null;
      }
      const state = chainStateRef.current;
      const rect = geometry?.contentRect ?? null;
      if (!state || state.width !== width || state.height !== height || state.contentRect.x !== (rect?.x ?? 0) || state.contentRect.y !== (rect?.y ?? 0) || state.contentRect.width !== (rect?.width ?? width) || state.contentRect.height !== (rect?.height ?? height) || state.preferredEffectBackend !== preferredEffectBackend) {
        if (state) {
          cleanupEffectChainState(state);
        }
        chainStateRef.current = createEffectChainState(width, height, rect);
        chainStateRef.current.requestRedraw = () => {
          if (!unmountedRef.current)
            setRecoveryRevision((revision) => revision + 1);
        };
        chainStateRef.current.preferredEffectBackend = preferredEffectBackend;
      }
      return chainStateRef.current;
    }
  }), [
    effectWidth,
    effectHeight,
    preferredEffectBackend,
    recoveryRevision,
    geometry
  ]);
};

// src/animated-image/canvas.tsx

var CanvasRefForwardingFunction = ({
  width,
  height,
  fit,
  className,
  style,
  effects,
  effectsOutputSize,
  onCanvasUpdated,
  ...props
}, ref) => {
  const canvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const chainState = useEffectChainState(effectsOutputSize);
  const lastDrawRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const drawCountRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(0);
  const sourceCanvas = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (typeof document === "undefined") {
      return null;
    }
    return document.createElement("canvas");
  }, []);
  const draw = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((imageData) => {
    const canvas = canvasRef.current;
    const canvasWidth = width ?? imageData.displayWidth;
    const canvasHeight = height ?? imageData.displayHeight;
    if (!canvas) {
      throw new Error("Canvas ref is not set");
    }
    if (!sourceCanvas) {
      throw new Error("Source canvas is not available");
    }
    const lastDraw = lastDrawRef.current;
    if (lastDraw && lastDraw.canvas === canvas && lastDraw.chainState === chainState && lastDraw.imageData === imageData && lastDraw.effects === effects && lastDraw.fit === fit && lastDraw.canvasWidth === canvasWidth && lastDraw.canvasHeight === canvasHeight) {
      return Promise.resolve(true);
    }
    lastDrawRef.current = null;
    const drawId = ++drawCountRef.current;
    sourceCanvas.width = canvasWidth;
    sourceCanvas.height = canvasHeight;
    const sourceCtx = sourceCanvas.getContext("2d");
    if (!sourceCtx) {
      throw new Error("Could not get 2d context for source canvas");
    }
    sourceCtx.drawImage(imageData, ...calculateImageFit(fit, {
      height: imageData.displayHeight,
      width: imageData.displayWidth
    }, {
      width: canvasWidth,
      height: canvasHeight
    }));
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    return runEffectChain({
      state: chainState.get(canvasWidth, canvasHeight),
      source: sourceCanvas,
      effects,
      output: canvas,
      width: canvasWidth,
      height: canvasHeight
    }).then((completed) => {
      if (completed && drawCountRef.current === drawId) {
        lastDrawRef.current = {
          canvas,
          chainState,
          imageData,
          effects,
          fit,
          canvasWidth,
          canvasHeight
        };
        onCanvasUpdated?.(canvas);
      }
      return completed;
    });
  }, [chainState, effects, fit, height, onCanvasUpdated, sourceCanvas, width]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const invalidate = () => {
      lastDrawRef.current = null;
      drawCountRef.current++;
    };
    canvas.addEventListener("contextrestored", invalidate);
    return () => {
      canvas.removeEventListener("contextrestored", invalidate);
    };
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(ref, () => {
    return {
      draw,
      getCanvas: () => {
        if (!canvasRef.current) {
          throw new Error("Canvas ref is not set");
        }
        return canvasRef.current;
      },
      clear: () => {
        const ctx = canvasRef.current?.getContext("2d");
        if (!ctx) {
          throw new Error("Could not get 2d context");
        }
        lastDrawRef.current = null;
        drawCountRef.current++;
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        onCanvasUpdated?.(canvasRef.current);
      }
    };
  }, [draw, onCanvasUpdated]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("canvas", {
    ref: canvasRef,
    className,
    style,
    ...props
  });
};
var Canvas = react__WEBPACK_IMPORTED_MODULE_1__.forwardRef(CanvasRefForwardingFunction);

// src/animated-image/create-image-decoder.ts
var createImageDecoder = async ({
  resolvedSrc,
  signal,
  requestInit,
  contentType
}) => {
  if (typeof ImageDecoder === "undefined") {
    throw new Error("Your browser does not support the WebCodecs ImageDecoder API.");
  }
  const response = await fetch(resolvedSrc, { ...requestInit, signal });
  const { body } = response;
  if (!body) {
    throw new Error("Got no body");
  }
  const decoder = new ImageDecoder({
    data: body,
    type: contentType ?? response.headers.get("Content-Type") ?? "image/gif"
  });
  await Promise.all([decoder.completed, decoder.tracks.ready]);
  const { selectedTrack } = decoder.tracks;
  if (!selectedTrack) {
    decoder.close();
    throw new Error("No selected track");
  }
  return { decoder, selectedTrack };
};

// src/animated-image/decode-image.ts
var CACHE_SIZE = 5;
var getActualTime = ({
  loopBehavior,
  durationFound,
  timeInSec
}) => {
  return loopBehavior === "loop" ? durationFound ? timeInSec % durationFound : timeInSec : Math.min(timeInSec, durationFound || Infinity);
};
var decodeImage = async ({
  resolvedSrc,
  signal,
  requestInit,
  currentTime,
  initialLoopBehavior
}) => {
  const { decoder, selectedTrack } = await createImageDecoder({
    resolvedSrc,
    signal,
    requestInit,
    contentType: null
  });
  const cache = [];
  let durationFound = null;
  const getFrameByIndex = async (frameIndex) => {
    const foundInCache = cache.find((c) => c.frameIndex === frameIndex);
    if (foundInCache && foundInCache.frame) {
      return foundInCache;
    }
    const frame = await decoder.decode({
      frameIndex,
      completeFramesOnly: true
    });
    if (foundInCache) {
      foundInCache.frame = frame.image;
    } else {
      cache.push({
        frame: frame.image,
        frameIndex,
        timeInSeconds: frame.image.timestamp / 1e6
      });
    }
    return {
      frame: frame.image,
      frameIndex,
      timeInSeconds: frame.image.timestamp / 1e6
    };
  };
  const clearCache = (closeToTimeInSec) => {
    const itemsInCache = cache.filter((c) => c.frame);
    const sortByClosestToCurrentTime = itemsInCache.sort((a, b) => {
      const aDiff = Math.abs(a.timeInSeconds - closeToTimeInSec);
      const bDiff = Math.abs(b.timeInSeconds - closeToTimeInSec);
      return aDiff - bDiff;
    });
    for (let i = 0;i < sortByClosestToCurrentTime.length; i++) {
      if (i < CACHE_SIZE) {
        continue;
      }
      const item = sortByClosestToCurrentTime[i];
      item.frame?.close();
      item.frame = null;
    }
  };
  const ensureFrameBeforeAndAfter = async ({
    timeInSec,
    loopBehavior
  }) => {
    const actualTimeInSec = getActualTime({
      durationFound,
      loopBehavior,
      timeInSec
    });
    const framesBefore = cache.filter((c) => c.timeInSeconds <= actualTimeInSec);
    const biggestIndex = framesBefore.map((c) => c.frameIndex).reduce((a, b) => Math.max(a, b), 0);
    let i = biggestIndex;
    while (true) {
      const f = await getFrameByIndex(i);
      i++;
      if (!f.frame) {
        throw new Error("No frame found");
      }
      if (!f.frame.duration) {
        break;
      }
      if (i === selectedTrack.frameCount && durationFound === null) {
        const duration = (f.frame.timestamp + f.frame.duration) / 1e6;
        durationFound = duration;
      }
      if (f.timeInSeconds > actualTimeInSec || i === selectedTrack.frameCount) {
        break;
      }
    }
    if (selectedTrack.frameCount - biggestIndex < 3 && loopBehavior === "loop") {
      await getFrameByIndex(0);
    }
    clearCache(actualTimeInSec);
  };
  await ensureFrameBeforeAndAfter({
    timeInSec: currentTime,
    loopBehavior: initialLoopBehavior
  });
  await ensureFrameBeforeAndAfter({
    timeInSec: currentTime,
    loopBehavior: initialLoopBehavior
  });
  const getFrame = async (timeInSec, loopBehavior) => {
    if (durationFound !== null && timeInSec > durationFound && loopBehavior === "clear-after-finish") {
      return null;
    }
    const actualTimeInSec = getActualTime({
      loopBehavior,
      durationFound,
      timeInSec
    });
    await ensureFrameBeforeAndAfter({ timeInSec: actualTimeInSec, loopBehavior });
    const itemsInCache = cache.filter((c) => c.frame);
    const closest = itemsInCache.reduce((a, b) => {
      const aDiff = Math.abs(a.timeInSeconds - actualTimeInSec);
      const bDiff = Math.abs(b.timeInSeconds - actualTimeInSec);
      return aDiff < bDiff ? a : b;
    });
    if (!closest.frame) {
      throw new Error("No frame found");
    }
    return closest;
  };
  return {
    close: () => {
      for (const item of cache) {
        item.frame?.close();
        item.frame = null;
      }
      decoder.close();
    },
    getFrame,
    frameCount: selectedTrack.frameCount
  };
};

// src/animated-image/get-current-time.ts
var getCurrentTime = ({
  frame,
  playbackRate,
  fps
}) => {
  return frame * playbackRate / fps;
};

// src/animated-image/get-duration-in-seconds.ts
var getAnimatedImageDurationInSeconds = async ({
  resolvedSrc,
  signal,
  requestInit,
  contentType
}) => {
  const { decoder, selectedTrack } = await createImageDecoder({
    resolvedSrc,
    signal,
    requestInit,
    contentType
  });
  try {
    const { image } = await decoder.decode({
      frameIndex: selectedTrack.frameCount - 1,
      completeFramesOnly: true
    });
    try {
      if (image.duration === null) {
        throw new Error("Could not determine animated image duration");
      }
      return (image.timestamp + image.duration) / 1e6;
    } finally {
      image.close();
    }
  } finally {
    decoder.close();
  }
};

// src/animated-image/request-init.ts
var serializeRequestInit = (requestInit) => {
  if (!requestInit) {
    return null;
  }
  const requestInitWithoutSignal = { ...requestInit };
  delete requestInitWithoutSignal.signal;
  const { headers, ...rest } = requestInitWithoutSignal;
  return JSON.stringify({
    ...rest,
    headers: headers ? Array.from(new Headers(headers).entries()) : null
  });
};

// src/animated-image/resolve-image-source.tsx
var resolveAnimatedImageSource = (src) => {
  if (typeof window === "undefined") {
    return src;
  }
  return new URL(src, document.baseURI).href;
};

// src/animated-image/AnimatedImage.tsx


var animatedImageSchema = {
  src: {
    type: "asset",
    assetType: "image",
    default: undefined,
    description: "Source",
    keyframable: false
  },
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
  loop: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .loopField */ .rv,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd
};
var AnimatedImageContent = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({
  src,
  width,
  height,
  onError,
  loopBehavior = "loop",
  playbackRate = 1,
  fit = "fill",
  requestInit,
  effects,
  effectsOutputSize,
  controls,
  onCanvasUpdated,
  ...props
}, canvasRef) => {
  const resolvedSrc = resolveAnimatedImageSource(src);
  const [decodedImage, setDecodedImage] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const imageDecoder = decodedImage?.decoder ?? null;
  const activeDecoderRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const { delayRender, continueRender } = useDelayRender();
  const reportRenderError = useReportRenderError();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = getCurrentTime({ frame, playbackRate, fps });
  const currentTimeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(currentTime);
  currentTimeRef.current = currentTime;
  const requestInitKey = serializeRequestInit(requestInit);
  const requestInitRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(requestInit);
  requestInitRef.current = requestInit;
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const memoizedEffects = useMemoizedEffects({
    effects,
    overrideId: controls?.overrideId ?? null,
    runtimeValues: controls?.runtimeValues ?? null,
    videoConfigValues: controls?.videoConfigValues ?? null
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(canvasRef, () => {
    const c = ref.current?.getCanvas();
    if (!c) {
      throw new Error("Canvas ref is not set");
    }
    return c;
  }, []);
  const [initialLoopBehavior] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => loopBehavior);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const decodeHandle = delayRender(`Rendering <AnimatedImage/> with src="${resolvedSrc}"`);
    const controller = new AbortController;
    let cancelled = false;
    let continued = false;
    let decoder = null;
    const continueRenderOnce = () => {
      if (continued) {
        return;
      }
      continued = true;
      continueRender(decodeHandle);
    };
    decodeImage({
      resolvedSrc,
      signal: controller.signal,
      requestInit: requestInitRef.current,
      currentTime: currentTimeRef.current,
      initialLoopBehavior
    }).then((d) => {
      if (cancelled) {
        d.close();
        return;
      }
      decoder = d;
      activeDecoderRef.current = d;
      setDecodedImage({ decoder: d, handle: decodeHandle });
    }).catch((err) => {
      if (cancelled) {
        return;
      }
      if (err.name === "AbortError") {
        continueRenderOnce();
        return;
      }
      if (onError) {
        onError?.(err);
        continueRenderOnce();
      } else {
        reportRenderError(err);
      }
    });
    return () => {
      cancelled = true;
      activeDecoderRef.current = null;
      decoder?.close();
      controller.abort();
      continueRenderOnce();
    };
  }, [
    resolvedSrc,
    onError,
    requestInitKey,
    initialLoopBehavior,
    continueRender,
    delayRender,
    reportRenderError
  ]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (!imageDecoder || !decodedImage || activeDecoderRef.current !== imageDecoder) {
      return;
    }
    const delay = delayRender(`Rendering frame at ${currentTime} of <AnimatedImage src="${src}"/>`);
    continueRender(decodedImage.handle);
    let cancelled = false;
    imageDecoder.getFrame(currentTime, loopBehavior).then(async (videoFrame) => {
      if (cancelled) {
        return;
      }
      if (videoFrame === null) {
        ref.current?.clear();
        continueRender(delay);
        return;
      }
      const completed = await ref.current?.draw(videoFrame.frame);
      if (completed && !cancelled) {
        continueRender(delay);
      }
    }).catch((err) => {
      if (cancelled) {
        return;
      }
      if (onError) {
        onError(err);
        continueRender(delay);
      } else {
        reportRenderError(err);
      }
    });
    return () => {
      cancelled = true;
      continueRender(delay);
    };
  }, [
    currentTime,
    imageDecoder,
    decodedImage,
    loopBehavior,
    onError,
    src,
    continueRender,
    delayRender,
    memoizedEffects,
    fit,
    width,
    height,
    reportRenderError,
    effectsOutputSize?.width,
    effectsOutputSize?.height
  ]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Canvas, {
    ref,
    width,
    height,
    fit,
    effects: memoizedEffects,
    effectsOutputSize: effectsOutputSize ?? null,
    onCanvasUpdated,
    ...props
  });
});
AnimatedImageContent.displayName = "AnimatedImageContent";
var AnimatedImageInner = ({
  src,
  width,
  height,
  onError,
  fit,
  playbackRate,
  loopBehavior,
  id,
  className,
  style,
  durationInFrames,
  from,
  premountFor,
  postmountFor,
  styleWhilePremounted,
  styleWhilePostmounted,
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  requestInit,
  effects = [],
  effectsOutputSize,
  controls,
  motionBlur,
  ...sequenceProps
}) => {
  const isMedia = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    type: "image",
    src: resolveAnimatedImageSource(src),
    animated: {
      loopBehavior: loopBehavior ?? "loop",
      requestInit: requestInit ?? null
    }
  }), [src, loopBehavior, requestInit]);
  const memoizedEffectDefinitions = useMemoizedEffectDefinitions(effects);
  const {
    effectivePostmountFor,
    effectivePremountFor,
    freezeFrame,
    isPremountingOrPostmounting,
    postmountingActive,
    premountingActive,
    premountingStyle
  } = usePremounting({
    from: from ?? 0,
    durationInFrames: resolveSequenceDuration({
      durationInFrames,
      playbackRate,
      loop: sequenceProps.loop
    }),
    premountFor: premountFor ?? null,
    postmountFor: postmountFor ?? null,
    style: style ?? null,
    styleWhilePremounted: styleWhilePremounted ?? null,
    styleWhilePostmounted: styleWhilePostmounted ?? null,
    hideWhilePremounted: "display-none"
  });
  const croppedStyle = useCropStyle({
    cropLeft,
    cropRight,
    cropTop,
    cropBottom,
    style: premountingStyle,
    componentName: "<AnimatedImage />"
  });
  const canvasProps = getCanvasPropsFromSequenceProps(sequenceProps);
  const animatedImageProps = {
    src,
    width,
    height,
    onError,
    fit,
    loopBehavior,
    id,
    className,
    style: croppedStyle ?? undefined,
    requestInit,
    ...canvasProps
  };
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freezeFrame,
    active: isPremountingOrPostmounting,
    _remotionInternalIsPremounting: premountingActive,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
      layout: "none",
      from: from ?? 0,
      playbackRate,
      durationInFrames,
      name: "<AnimatedImage>",
      documentationLink: "https://www.remotion.dev/docs/animatedimage",
      controls,
      _remotionInternalEffects: memoizedEffectDefinitions,
      _remotionInternalPremountDisplay: effectivePremountFor || null,
      _remotionInternalPostmountDisplay: effectivePostmountFor || null,
      _remotionInternalIsPremounting: premountingActive,
      _remotionInternalIsPostmounting: postmountingActive,
      _remotionInternalIsMedia: isMedia,
      ...sequenceProps,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContent, {
        children: motionBlur.primary ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AnimatedImageContent, {
          ...animatedImageProps,
          ref: motionBlur.canvasRef,
          effects,
          effectsOutputSize: effectsOutputSize ?? null,
          controls,
          onCanvasUpdated: motionBlur.onCanvasUpdated
        }) : /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("canvas", {
          ...canvasProps,
          ref: motionBlur.canvasRef,
          id,
          className,
          width,
          height,
          style: { width, height, ...croppedStyle }
        })
      })
    })
  });
};
var AnimatedImageWithIntrinsicDuration = (props) => {
  const { fps } = useVideoConfig();
  const { delayRender, continueRender } = useDelayRender();
  const reportRenderError = useReportRenderError();
  const { src, requestInit, trimBefore } = props;
  const requestInitRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(requestInit);
  requestInitRef.current = requestInit;
  const onErrorRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(props.onError);
  onErrorRef.current = props.onError;
  const [duration, setDuration] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const [failedHandle, setFailedHandle] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const handle = delayRender(`Finding duration of <AnimatedImage src="${src}" />`);
    const controller = new AbortController;
    let cancelled = false;
    getAnimatedImageDurationInSeconds({
      resolvedSrc: resolveAnimatedImageSource(src),
      signal: controller.signal,
      requestInit: requestInitRef.current,
      contentType: null
    }).then((durationInSeconds) => {
      if (!cancelled) {
        setDuration({
          durationInFrames: Math.ceil(durationInSeconds * fps) - (trimBefore ?? 0),
          handle
        });
      }
    }).catch((error) => {
      if (cancelled) {
        return;
      }
      if (onErrorRef.current) {
        onErrorRef.current(error);
        setFailedHandle(handle);
      } else {
        reportRenderError(error);
      }
    });
    return () => {
      cancelled = true;
      controller.abort();
      continueRender(handle);
    };
  }, [reportRenderError, continueRender, delayRender, fps, src, trimBefore]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (duration !== null) {
      continueRender(duration.handle);
    }
    if (failedHandle !== null) {
      continueRender(failedHandle);
    }
  }, [continueRender, duration, failedHandle]);
  if (duration === null || failedHandle !== null) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AnimatedImageInner, {
    ...props,
    durationInFrames: duration.durationInFrames
  });
};
var AnimatedImageComponent = (props, ref) => {
  const videoEnabled = useVideoEnabled();
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const sourceStack = props.controls ? getStackForControls(props.controls) : null;
  const sourceKey = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => JSON.stringify([
    "animated-image",
    resolveAnimatedImageSource(props.src),
    serializeRequestInit(props.requestInit),
    sourceStack,
    parentSequence?.absoluteFrom,
    parentSequence?.playbackRate,
    props.from,
    props.trimBefore,
    props.durationInFrames,
    props.playbackRate,
    props.loop,
    props.loopBehavior,
    props.freeze
  ]), [
    sourceStack,
    parentSequence?.absoluteFrom,
    parentSequence?.playbackRate,
    props.src,
    props.requestInit,
    props.from,
    props.trimBefore,
    props.durationInFrames,
    props.playbackRate,
    props.loop,
    props.loopBehavior,
    props.freeze
  ]);
  const motionBlur = useMotionBlurCanvas({
    sourceKey,
    contentKey: JSON.stringify([
      resolveAnimatedImageSource(props.src),
      serializeRequestInit(props.requestInit)
    ]),
    forwardedRef: ref,
    onVideoFrame: null
  });
  if (videoEnabled === false) {
    return null;
  }
  if (!motionBlur.primary) {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AnimatedImageInner, {
      ...props,
      motionBlur,
      loop: false,
      durationInFrames: props.loop ? undefined : props.durationInFrames
    });
  }
  if (props.loop && props.durationInFrames === undefined) {
    const resolvedSrc = resolveAnimatedImageSource(props.src);
    const requestInitKey = serializeRequestInit(props.requestInit);
    return /* @__PURE__ */ (0,react__WEBPACK_IMPORTED_MODULE_1__.createElement)(AnimatedImageWithIntrinsicDuration, {
      ...props,
      key: `${resolvedSrc}-${requestInitKey}-${props.trimBefore ?? 0}`,
      motionBlur
    });
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AnimatedImageInner, {
    ...props,
    motionBlur
  });
};
var AnimatedImage = withInteractivitySchema({
  Component: (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(AnimatedImageComponent),
  componentName: "<AnimatedImage>",
  componentIdentity: "dev.remotion.remotion.AnimatedImage",
  schema: animatedImageSchema,
  supportsEffects: true
});
AnimatedImage.displayName = "AnimatedImage";
addSequenceStackTraces(AnimatedImage);
// src/effects/create-effect.ts
var disabledEffectField = {
  type: "boolean",
  default: false,
  description: "Disabled"
};
var createEffectImplementation = (implementation) => {
  return implementation;
};
var createEffect = (input) => {
  const backend = "backend" in input ? input.backend : ["webgpu", "webgl2", "2d"].find((b) => input.implementations[b]);
  if (!backend)
    throw new Error(`Effect "${input.type}" must provide at least one implementation`);
  const definition = "backend" in input ? input : {
    ...input,
    ...input.implementations[backend],
    backend
  };
  const { calculateKey: userCalculateKey, validateParams } = definition;
  const widened = {
    ...definition,
    documentationLink: definition.documentationLink ?? null,
    calculateKey: (params) => {
      const disabled = params.disabled ?? false;
      return `${userCalculateKey(params)}-disabled-${disabled}`;
    },
    schema: {
      disabled: disabledEffectField,
      ...definition.schema
    }
  };
  const factory = (params = {}) => {
    validateParams(params);
    return {
      definition: widened,
      params,
      effectKey: widened.calculateKey(params),
      memoized: false
    };
  };
  return factory;
};
// src/Artifact.tsx


// src/RenderAssetManager.tsx


var RenderAssetManager = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  registerRenderAsset: () => {
    return;
  },
  unregisterRenderAsset: () => {
    return;
  },
  renderAssets: []
});
var RenderAssetManagerProvider = ({ children, collectAssets }) => {
  const [renderAssets, setRenderAssets] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);
  const renderAssetsRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)([]);
  const registerRenderAsset = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((renderAsset) => {
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateRenderAsset */ .bF)(renderAsset);
    renderAssetsRef.current = [...renderAssetsRef.current, renderAsset];
    setRenderAssets(renderAssetsRef.current);
  }, []);
  if (collectAssets) {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(collectAssets, () => {
      return {
        collectAssets: () => {
          const assets = renderAssetsRef.current;
          renderAssetsRef.current = [];
          setRenderAssets([]);
          return assets;
        }
      };
    }, []);
  }
  const unregisterRenderAsset = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((id) => {
    renderAssetsRef.current = renderAssetsRef.current.filter((a) => a.id !== id);
    setRenderAssets(renderAssetsRef.current);
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (typeof window !== "undefined") {
      window.remotion_collectAssets = () => {
        const assets = renderAssetsRef.current;
        renderAssetsRef.current = [];
        setRenderAssets([]);
        return assets;
      };
    }
  }, []);
  const contextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      registerRenderAsset,
      unregisterRenderAsset,
      renderAssets
    };
  }, [renderAssets, registerRenderAsset, unregisterRenderAsset]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RenderAssetManager.Provider, {
    value: contextValue,
    children
  });
};

// src/Artifact.tsx
var ArtifactThumbnail = Symbol("Thumbnail");
var encodeBinaryArtifact = (bytes) => {
  if ("toBase64" in bytes && typeof bytes.toBase64 === "function") {
    return bytes.toBase64();
  }
  let binary = "";
  for (let offset = 0;offset < bytes.length; offset += 32768) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 32768));
  }
  return btoa(binary);
};
var Artifact = ({ filename, content, downloadBehavior }) => {
  const { registerRenderAsset, unregisterRenderAsset } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(RenderAssetManager);
  const env = useRemotionEnvironment();
  const frame = useCurrentFrame();
  const [id] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => {
    return String(Math.random());
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (!env.isRendering) {
      return;
    }
    if (content instanceof Uint8Array) {
      registerRenderAsset({
        type: "artifact",
        id,
        content: encodeBinaryArtifact(content),
        filename,
        frame,
        contentType: "binary",
        downloadBehavior: downloadBehavior ?? null
      });
    } else if (content === ArtifactThumbnail) {
      registerRenderAsset({
        type: "artifact",
        id,
        filename,
        frame,
        contentType: "thumbnail",
        downloadBehavior: downloadBehavior ?? null
      });
    } else {
      registerRenderAsset({
        type: "artifact",
        id,
        content,
        filename,
        frame,
        contentType: "text",
        downloadBehavior: downloadBehavior ?? null
      });
    }
    return () => {
      return unregisterRenderAsset(id);
    };
  }, [
    content,
    env.isRendering,
    filename,
    frame,
    id,
    registerRenderAsset,
    unregisterRenderAsset,
    downloadBehavior
  ]);
  return null;
};
Artifact.Thumbnail = ArtifactThumbnail;
// src/audio/html5-audio.tsx


// src/calculate-media-duration.ts
var calculateMediaDuration = ({
  trimAfter,
  mediaDurationInFrames,
  playbackRate,
  trimBefore
}) => {
  let duration = mediaDurationInFrames;
  if (typeof trimAfter !== "undefined") {
    duration = trimAfter;
  }
  if (typeof trimBefore !== "undefined") {
    duration -= trimBefore;
  }
  return duration / playbackRate;
};
var getMediaTrimAfter = ({
  durationInFrames,
  trimAfter,
  trimBefore
}) => {
  const durationAsTrimAfter = durationInFrames === undefined ? undefined : (trimBefore ?? 0) + durationInFrames;
  if (durationAsTrimAfter === undefined) {
    return trimAfter;
  }
  return trimAfter === undefined ? durationAsTrimAfter : Math.min(trimAfter, durationAsTrimAfter);
};

// src/loop/index.tsx


var LoopTimelineContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var useLoop = () => {
  return react__WEBPACK_IMPORTED_MODULE_1__.useContext(LoopContext);
};
var Loop = ({
  durationInFrames,
  times = Infinity,
  children,
  name,
  showInTimeline,
  playbackRate,
  ...props
}) => {
  const currentFrame = useCurrentFrame();
  const videoConfig = useVideoConfig();
  const compositionDuration = useVideo()?.durationInFrames ?? videoConfig.durationInFrames;
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const parentPlaybackRate = parentSequence?.playbackRate ?? 1;
  const playbackRateValue = playbackRate ?? 1;
  const iterationDurationInFrames = durationInFrames / playbackRateValue;
  const loopStartFrame = parentSequence ? parentSequence.cumulatedFrom + parentSequence.relativeFrom : 0;
  const compDuration = Math.max(0, (compositionDuration - loopStartFrame) * parentPlaybackRate);
  const firstVisibleFrame = loopStartFrame - (parentSequence?.cumulatedNegativeFrom ?? 0) / parentPlaybackRate;
  const endFrame = loopStartFrame + Math.min(compDuration, iterationDurationInFrames * times) / parentPlaybackRate;
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(durationInFrames, {
    component: "of the <Loop /> component",
    allowFloats: true
  });
  if (typeof times !== "number") {
    throw new TypeError(`You passed to "times" an argument of type ${typeof times}, but it must be a number.`);
  }
  if (times !== Infinity && times % 1 !== 0) {
    throw new TypeError(`The "times" prop of a loop must be an integer, but got ${times}.`);
  }
  if (times < 0) {
    throw new TypeError(`The "times" prop of a loop must be at least 0, but got ${times}`);
  }
  const maxTimes = Math.ceil(compDuration / iterationDurationInFrames);
  const actualTimes = Math.min(maxTimes, times);
  const maxFrame = iterationDurationInFrames * (actualTimes - 1);
  const loopsElapsed = currentFrame / iterationDurationInFrames;
  const nearestIteration = Math.round(loopsElapsed);
  const isAtBoundary = Math.abs(loopsElapsed - nearestIteration) <= Number.EPSILON * Math.max(1, Math.abs(loopsElapsed)) * 4;
  const iteration = Math.max(0, Math.min(actualTimes - 1, isAtBoundary ? nearestIteration : Math.floor(loopsElapsed)));
  const start = isAtBoundary ? currentFrame : iteration * iterationDurationInFrames;
  const from = Math.max(0, Math.min(start, maxFrame));
  const loopDisplay = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      numberOfTimes: Math.min(compDuration / iterationDurationInFrames, times),
      startOffset: -from,
      durationInFrames: iterationDurationInFrames
    };
  }, [compDuration, from, iterationDurationInFrames, times]);
  const loopContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      iteration,
      durationInFrames
    };
  }, [iteration, durationInFrames]);
  const timelineContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    startFrame: loopStartFrame,
    firstVisibleFrame,
    endFrame,
    playbackRate: parentPlaybackRate
  }), [loopStartFrame, firstVisibleFrame, endFrame, parentPlaybackRate]);
  if (actualTimes === 0) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(LoopTimelineContext.Provider, {
    value: timelineContext,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(LoopContext.Provider, {
      value: loopContext,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
        durationInFrames,
        from,
        name: name ?? "<Loop>",
        documentationLink: "https://www.remotion.dev/docs/loop",
        _remotionInternalLoopDisplay: loopDisplay,
        ...props,
        showInTimeline,
        playbackRate,
        children
      })
    })
  });
};
Loop.useLoop = useLoop;

// src/prefetch.ts


// src/playback-logging.ts
var playbackLogging = ({
  logLevel,
  tag,
  message,
  mountTime
}) => {
  const tags = [mountTime ? Date.now() - mountTime + "ms " : null, tag].filter(Boolean).join(" ");
  Log.trace({ logLevel, tag: null }, `[${tags}]`, message);
};

// src/prefetch-state.tsx


var PreloadContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({});
var preloads = {};
var updaters = [];
var setPreloads = (updater) => {
  preloads = updater(preloads);
  updaters.forEach((u) => u());
};
var PrefetchProvider = ({ children }) => {
  const [_preloads, _setPreloads] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => preloads);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const updaterFunction = () => {
      _setPreloads(preloads);
    };
    updaters.push(updaterFunction);
    return () => {
      updaters = updaters.filter((u) => u !== updaterFunction);
    };
  }, []);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PreloadContext.Provider, {
    value: _preloads,
    children
  });
};

// src/prefetch.ts
var removeAndGetHashFragment = (src) => {
  const hashIndex = src.indexOf("#");
  if (hashIndex === -1) {
    return null;
  }
  return hashIndex;
};
var getSrcWithoutHash = (src) => {
  const hashIndex = removeAndGetHashFragment(src);
  if (hashIndex === null) {
    return src;
  }
  return src.slice(0, hashIndex);
};
var usePreload = (src) => {
  const preloads = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(PreloadContext);
  const hashFragmentIndex = removeAndGetHashFragment(src);
  const withoutHashFragment = getSrcWithoutHash(src);
  if (!preloads[withoutHashFragment]) {
    return src;
  }
  if (hashFragmentIndex !== null) {
    return preloads[withoutHashFragment] + src.slice(hashFragmentIndex);
  }
  return preloads[withoutHashFragment];
};
var activePrefetches = new Map;
var blobToBase64 = function(blob) {
  const reader = new FileReader;
  return new Promise((resolve, reject) => {
    reader.onload = function() {
      const dataUrl = reader.result;
      resolve(dataUrl);
    };
    reader.onerror = (err) => {
      return reject(err);
    };
    reader.readAsDataURL(blob);
  });
};
var getBlobFromReader = async ({
  reader,
  contentType,
  contentLength,
  onProgress
}) => {
  let receivedLength = 0;
  const chunks = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    chunks.push(value);
    receivedLength += value.length;
    if (onProgress) {
      onProgress({ loadedBytes: receivedLength, totalBytes: contentLength });
    }
  }
  const chunksAll = new Uint8Array(receivedLength);
  let position = 0;
  for (const chunk of chunks) {
    chunksAll.set(chunk, position);
    position += chunk.length;
  }
  return new Blob([chunksAll], {
    type: contentType ?? undefined
  });
};
var prefetch = (src, options) => {
  const method = options?.method ?? "blob-url";
  const logLevel = options?.logLevel ?? "info";
  const srcWithoutHash = getSrcWithoutHash(src);
  if ((0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isRendering) {
    return {
      free: () => {
        return;
      },
      waitUntilDone: () => Promise.resolve(srcWithoutHash)
    };
  }
  Log.verbose({ logLevel, tag: "prefetch" }, `Starting prefetch ${srcWithoutHash}`);
  let canceled = false;
  let objectUrl = null;
  let resolve = () => {
    return;
  };
  let reject = () => {
    return;
  };
  const waitUntilDone = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  waitUntilDone.catch(() => {
    return;
  });
  const controller = new AbortController;
  const prefetchId = Symbol("prefetch");
  let reader = null;
  fetch(srcWithoutHash, {
    signal: controller.signal,
    credentials: options?.credentials ?? undefined
  }).then((res) => {
    if (canceled) {
      return null;
    }
    if (!res.ok) {
      throw new Error(`HTTP error, status = ${res.status}`);
    }
    const headerContentType = res.headers.get("Content-Type");
    const contentType = options?.contentType ?? headerContentType;
    const hasProperContentType = contentType && (contentType.startsWith("video/") || contentType.startsWith("audio/") || contentType.startsWith("image/"));
    if (!hasProperContentType) {
      console.warn(`Called prefetch() on ${srcWithoutHash} which returned a "Content-Type" of ${headerContentType}. Prefetched content should have a proper content type (video/... or audio/...) or a contentType passed the options of prefetch(). Otherwise, prefetching will not work properly in all browsers.`);
    }
    if (!res.body) {
      throw new Error(`HTTP response of ${srcWithoutHash} has no body`);
    }
    const responseReader = res.body.getReader();
    reader = responseReader;
    return getBlobFromReader({
      reader: responseReader,
      contentType: options?.contentType ?? headerContentType ?? null,
      contentLength: res.headers.get("Content-Length") ? parseInt(res.headers.get("Content-Length"), 10) : null,
      onProgress: options?.onProgress
    });
  }).then((buf) => {
    if (!buf || canceled) {
      return;
    }
    const actualBlob = options?.contentType ? new Blob([buf], { type: options.contentType }) : buf;
    if (method === "base64") {
      return blobToBase64(actualBlob);
    }
    return URL.createObjectURL(actualBlob);
  }).then((url) => {
    if (canceled) {
      if (url && method === "blob-url") {
        URL.revokeObjectURL(url);
      }
      return;
    }
    playbackLogging({
      logLevel,
      tag: "prefetch",
      message: `Finished prefetch ${srcWithoutHash} with method ${method}`,
      mountTime: null
    });
    objectUrl = url;
    const prefetchesForSrc = activePrefetches.get(srcWithoutHash) ?? new Map;
    prefetchesForSrc.set(prefetchId, objectUrl);
    activePrefetches.set(srcWithoutHash, prefetchesForSrc);
    setPreloads((p) => ({
      ...p,
      [srcWithoutHash]: objectUrl
    }));
    resolve(objectUrl);
  }).catch((err) => {
    if (err?.message.includes("free() called")) {
      return;
    }
    reject(err);
  });
  return {
    free: () => {
      if (canceled) {
        return;
      }
      canceled = true;
      playbackLogging({
        logLevel,
        tag: "prefetch",
        message: `Freeing ${srcWithoutHash}`,
        mountTime: null
      });
      if (objectUrl) {
        if (method === "blob-url") {
          URL.revokeObjectURL(objectUrl);
        }
        const prefetchesForSrc = activePrefetches.get(srcWithoutHash);
        prefetchesForSrc?.delete(prefetchId);
        const remainingUrl = prefetchesForSrc ? [...prefetchesForSrc.values()].pop() : undefined;
        if (prefetchesForSrc?.size === 0) {
          activePrefetches.delete(srcWithoutHash);
        }
        setPreloads((p) => {
          if (p[srcWithoutHash] === remainingUrl) {
            return p;
          }
          const copy = { ...p };
          if (remainingUrl === undefined) {
            delete copy[srcWithoutHash];
          } else {
            copy[srcWithoutHash] = remainingUrl;
          }
          return copy;
        });
      } else {
        const cancellationError = new Error("free() called");
        reject(cancellationError);
        try {
          controller.abort(cancellationError);
        } catch {}
        reader?.cancel(cancellationError).catch(() => {
          return;
        });
      }
    },
    waitUntilDone: () => {
      return waitUntilDone;
    }
  };
};

// src/validate-media-props.ts
var validateMediaProps = (props, component) => {
  if (typeof props.volume !== "number" && typeof props.volume !== "function" && typeof props.volume !== "undefined") {
    throw new TypeError(`You have passed a volume of type ${typeof props.volume} to your <${component} /> component. Volume must be a number or a function with the signature '(frame: number) => number' undefined.`);
  }
  if (typeof props.volume === "number" && !Number.isFinite(props.volume)) {
    throw new TypeError(`You have passed a volume of ${props.volume} to your <${component} /> component. Volume must be a real number.`);
  }
  if (typeof props.volume === "number" && props.volume < 0) {
    throw new TypeError(`You have passed a volume below 0 to your <${component} /> component. Volume must be between 0 and 1`);
  }
  if (typeof props.playbackRate !== "number" && typeof props.playbackRate !== "undefined") {
    throw new TypeError(`You have passed a playbackRate of type ${typeof props.playbackRate} to your <${component} /> component. Playback rate must a real number or undefined.`);
  }
  if (typeof props.playbackRate === "number" && (isNaN(props.playbackRate) || !Number.isFinite(props.playbackRate) || props.playbackRate <= 0)) {
    throw new TypeError(`You have passed a playbackRate of ${props.playbackRate} to your <${component} /> component. Playback rate must be a real number above 0.`);
  }
  if (typeof props.preservePitch !== "boolean" && typeof props.preservePitch !== "undefined") {
    throw new TypeError(`'preservePitch' must be a boolean or undefined but got '${typeof props.preservePitch}' instead`);
  }
};

// src/validate-start-from-props.ts
var validateStartFromProps = (startFrom, endAt) => {
  if (typeof startFrom !== "undefined") {
    if (typeof startFrom !== "number") {
      throw new TypeError(`type of startFrom prop must be a number, instead got type ${typeof startFrom}.`);
    }
    if (isNaN(startFrom) || startFrom === Infinity) {
      throw new TypeError("startFrom prop can not be NaN or Infinity.");
    }
    if (startFrom < 0) {
      throw new TypeError(`startFrom must be greater than equal to 0 instead got ${startFrom}.`);
    }
  }
  if (typeof endAt !== "undefined") {
    if (typeof endAt !== "number") {
      throw new TypeError(`type of endAt prop must be a number, instead got type ${typeof endAt}.`);
    }
    if (isNaN(endAt)) {
      throw new TypeError("endAt prop can not be NaN.");
    }
    if (endAt <= 0) {
      throw new TypeError(`endAt must be a positive number, instead got ${endAt}.`);
    }
  }
  if (endAt < startFrom) {
    throw new TypeError("endAt prop must be greater than startFrom prop.");
  }
};
var validateTrimProps = (trimBefore, trimAfter) => {
  if (typeof trimBefore !== "undefined") {
    if (typeof trimBefore !== "number") {
      throw new TypeError(`type of trimBefore prop must be a number, instead got type ${typeof trimBefore}.`);
    }
    if (isNaN(trimBefore) || trimBefore === Infinity) {
      throw new TypeError("trimBefore prop can not be NaN or Infinity.");
    }
    if (trimBefore < 0) {
      throw new TypeError(`trimBefore must be greater than equal to 0 instead got ${trimBefore}.`);
    }
  }
  if (typeof trimAfter !== "undefined") {
    if (typeof trimAfter !== "number") {
      throw new TypeError(`type of trimAfter prop must be a number, instead got type ${typeof trimAfter}.`);
    }
    if (isNaN(trimAfter)) {
      throw new TypeError("trimAfter prop can not be NaN.");
    }
    if (trimAfter <= 0) {
      throw new TypeError(`trimAfter must be a positive number, instead got ${trimAfter}.`);
    }
  }
  if (trimAfter <= trimBefore) {
    throw new TypeError("trimAfter prop must be greater than trimBefore prop.");
  }
};
var validateMediaTrimProps = ({
  startFrom,
  endAt,
  trimBefore,
  trimAfter
}) => {
  if (typeof startFrom !== "undefined" && typeof trimBefore !== "undefined") {
    throw new TypeError("Cannot use both startFrom and trimBefore props. Use trimBefore instead as startFrom is deprecated.");
  }
  if (typeof endAt !== "undefined" && typeof trimAfter !== "undefined") {
    throw new TypeError("Cannot use both endAt and trimAfter props. Use trimAfter instead as endAt is deprecated.");
  }
  const hasNewProps = typeof trimBefore !== "undefined" || typeof trimAfter !== "undefined";
  const hasOldProps = typeof startFrom !== "undefined" || typeof endAt !== "undefined";
  if (hasNewProps) {
    validateTrimProps(trimBefore, trimAfter);
  } else if (hasOldProps) {
    validateStartFromProps(startFrom, endAt);
  }
};
var resolveTrimProps = ({
  startFrom,
  endAt,
  trimBefore,
  trimAfter
}) => {
  const trimBeforeValue = trimBefore ?? startFrom ?? undefined;
  const trimAfterValue = trimAfter ?? endAt ?? undefined;
  return { trimBeforeValue, trimAfterValue };
};

// src/video/duration-state.tsx


var durationReducer = (state, action) => {
  switch (action.type) {
    case "got-duration": {
      const absoluteSrc = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(action.src);
      if (state[absoluteSrc] === action.durationInSeconds) {
        return state;
      }
      return {
        ...state,
        [absoluteSrc]: action.durationInSeconds
      };
    }
    default:
      return state;
  }
};
var onMediaDuration = (setDurations, src, durationInSeconds) => {
  setDurations({ type: "got-duration", durationInSeconds, src });
};
var DurationsContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  durations: {},
  setDurations: () => {
    throw new Error("context missing");
  }
});
var DurationsContextProvider = ({ children }) => {
  const [durations, setDurations] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useReducer)(durationReducer, {});
  const value = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      durations,
      setDurations
    };
  }, [durations]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(DurationsContext.Provider, {
    value,
    children
  });
};

// src/audio/AudioForPreview.tsx



// src/get-cross-origin-value.ts
var getCrossOriginValue = ({
  crossOrigin,
  requestsVideoFrame,
  isClientSideRendering
}) => {
  if (crossOrigin !== undefined && crossOrigin !== null) {
    return crossOrigin;
  }
  if (isClientSideRendering) {
    return "anonymous";
  }
  if (requestsVideoFrame) {
    return "anonymous";
  }
  return;
};

// src/use-amplification.ts


// src/audio/shared-audio-tags.tsx


// src/play-and-handle-not-allowed-error.ts
var playAndHandleNotAllowedError = ({
  mediaRef,
  mediaType,
  onAutoPlayError,
  logLevel,
  mountTime,
  reason,
  isPlayer
}) => {
  const { current } = mediaRef;
  if (!current) {
    return;
  }
  playbackLogging({
    logLevel,
    tag: "play",
    message: `Attempting to play ${current.src}. Reason: ${reason}`,
    mountTime
  });
  const prom = current.play();
  if (!prom.catch) {
    return;
  }
  prom.catch((err) => {
    if (!current) {
      return;
    }
    if (err.message.includes("request was interrupted by a call to pause")) {
      return;
    }
    if (err.message.includes("The operation was aborted.")) {
      return;
    }
    if (err.message.includes("The fetching process for the media resource was aborted by the user agent")) {
      return;
    }
    if (err.message.includes("request was interrupted by a new load request")) {
      return;
    }
    if (err.message.includes("because the media was removed from the document")) {
      return;
    }
    if (err.message.includes("user didn't interact with the document") && current.muted) {
      return;
    }
    console.log(`Could not play ${mediaType} due to following error: `, err);
    if (!current.muted) {
      if (onAutoPlayError) {
        onAutoPlayError();
        return;
      }
      if (mediaType === "video" && isPlayer) {
        Log.info({ logLevel, tag: "<" + mediaType + ">" }, `The video will be muted and we'll retry playing it.`);
        Log.info({ logLevel, tag: "<" + mediaType + ">" }, "Use onAutoPlayError() to handle this error yourself.");
        current.muted = true;
        current.play();
      }
    }
  });
};

// src/use-isomorphic-layout-effect.ts

var useIsomorphicLayoutEffect6 = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;

// src/audio/shared-element-source-node.ts
var makeSharedElementSourceNode = ({
  audioContext,
  ref
}) => {
  let connected = null;
  let disposed = false;
  let currentAudioContext = audioContext;
  return {
    setAudioContext: (newAudioContext) => {
      currentAudioContext = newAudioContext;
    },
    attemptToConnect: () => {
      if (disposed) {
        throw new Error("SharedElementSourceNode has been disposed");
      }
      if (!connected && ref.current && currentAudioContext) {
        const mediaElementSourceNode = currentAudioContext.createMediaElementSource(ref.current);
        connected = mediaElementSourceNode;
      }
    },
    get: () => {
      if (!connected) {
        throw new Error("Audio element not connected");
      }
      return connected;
    },
    cleanup: () => {
      if (connected) {
        connected.disconnect();
        connected = null;
      }
      disposed = true;
    }
  };
};

// src/audio/use-audio-context.ts

var warned = false;
var warnOnce = (logLevel) => {
  if (warned) {
    return;
  }
  warned = true;
  if (typeof window !== "undefined") {
    Log.warn({ logLevel, tag: null }, "AudioContext is not supported in this browser");
  }
};
var useSingletonAudioContext = ({
  logLevel,
  latencyHint,
  audioEnabled,
  sampleRate
}) => {
  const env = useRemotionEnvironment();
  const initialSampleRate = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(sampleRate);
  if (sampleRate !== initialSampleRate.current) {
    throw new Error(`Changing the AudioContext sample rate dynamically is not supported. The sample rate was initialized with ${initialSampleRate.current} Hz, but ${sampleRate} Hz was passed later.`);
  }
  const [context, setContext] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (env.isRendering) {
      setContext(null);
      return;
    }
    if (!audioEnabled) {
      setContext(null);
      return;
    }
    if (typeof AudioContext === "undefined") {
      warnOnce(logLevel);
      setContext(null);
      return;
    }
    const audioContext = new AudioContext({
      latencyHint,
      sampleRate
    });
    const gainNode = audioContext.createGain();
    gainNode.connect(audioContext.destination);
    Log.trace({ logLevel, tag: "audio" }, "Creating new audio context");
    audioContext.suspend().catch((err) => {
      Log.verbose({ logLevel, tag: "audio" }, "Initial AudioContext suspend() was rejected", err);
    });
    let transitionTarget = null;
    let transitionId = 0;
    let pendingResume = null;
    const getState = () => {
      const nativeState = audioContext.state;
      if (transitionTarget === "running" && nativeState !== "running") {
        return "suspended-to-running";
      }
      if (transitionTarget === "suspended" && nativeState !== "suspended") {
        return "running-to-suspended";
      }
      return nativeState;
    };
    const resume = () => {
      const id = ++transitionId;
      transitionTarget = "running";
      const promise = audioContext.resume();
      pendingResume = promise;
      return promise.finally(() => {
        if (pendingResume === promise) {
          pendingResume = null;
        }
        if (transitionId === id) {
          transitionTarget = null;
        }
      });
    };
    const suspend = () => {
      const id = ++transitionId;
      transitionTarget = "suspended";
      const promise = pendingResume ? pendingResume.catch(() => {}).then(() => {
        if (transitionId !== id) {
          return;
        }
        return audioContext.suspend();
      }) : audioContext.suspend();
      return promise.finally(() => {
        if (transitionId === id) {
          transitionTarget = null;
        }
      });
    };
    setContext({ audioContext, gainNode, getState, resume, suspend });
    return () => {
      transitionId++;
      transitionTarget = null;
      gainNode.disconnect(audioContext.destination);
      audioContext.close().catch((err) => {
        Log.verbose({ logLevel, tag: "audio" }, "AudioContext close() was rejected", err);
      });
    };
  }, [logLevel, latencyHint, env.isRendering, audioEnabled, sampleRate]);
  return context;
};

// src/audio/wait-until-actually-resumed.ts
var RESUME_WAIT_TIMEOUT = 1000;
var waitUntilActuallyResumed = (audioContext, logLevel, signal, isAutoPlayAttempt) => {
  return new Promise((resolve) => {
    const startCurrentTime = audioContext.currentTime;
    const start = audioContext.getOutputTimestamp();
    const startOutputPerformanceTime = start.performanceTime;
    const startWallClock = performance.now();
    let animationFrame = null;
    let timeout = null;
    let settled = false;
    let onAbort = () => {
      return;
    };
    const finish = (result) => {
      if (settled) {
        return;
      }
      settled = true;
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }
      if (timeout !== null) {
        clearTimeout(timeout);
      }
      signal.removeEventListener("abort", onAbort);
      resolve(result);
    };
    onAbort = () => finish("cancelled");
    const hasAudiblyStarted = (startPerformanceTime) => {
      const outputTimestamp = audioContext.getOutputTimestamp();
      return startPerformanceTime !== undefined && outputTimestamp.performanceTime !== undefined && outputTimestamp.performanceTime > startPerformanceTime && outputTimestamp.contextTime !== undefined && outputTimestamp.contextTime > startCurrentTime;
    };
    const check = () => {
      animationFrame = null;
      const { currentTime } = audioContext;
      const outputTimestamp = audioContext.getOutputTimestamp();
      const elapsedWallClock = performance.now() - startWallClock;
      if (hasAudiblyStarted(startOutputPerformanceTime)) {
        Log.verbose({ logLevel, tag: "audio" }, `waitUntilActuallyResumed: getOutputTimestamp.performanceTime advanced from ${startOutputPerformanceTime.toFixed(6)} to ${outputTimestamp.performanceTime?.toFixed(6)} after ${elapsedWallClock.toFixed(1)}ms. currentTime=${currentTime.toFixed(6)} (advanced by ${(currentTime - startCurrentTime).toFixed(6)}), getOutputTimestamp.performanceTime=${outputTimestamp.performanceTime?.toFixed(1) ?? "undefined"}`);
        finish("resumed");
        return;
      }
      animationFrame = requestAnimationFrame(check);
    };
    if (signal.aborted) {
      finish("cancelled");
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
    if (isAutoPlayAttempt) {
      timeout = setTimeout(() => {
        if (hasAudiblyStarted(startOutputPerformanceTime)) {
          finish("resumed");
          return;
        }
        Log.warn({ logLevel, tag: "audio" }, "WARNING: You enabled autoPlay on an unmuted <Player /> and the browser did not allow the video to be started. Remotion muted the <Player /> so it can play. To properly handle this, either set the `muted` prop or remove the `autoPlay` prop");
        finish("failed");
      }, RESUME_WAIT_TIMEOUT);
    }
    animationFrame = requestAnimationFrame(check);
  });
};

// src/audio/shared-audio-tags.tsx

var EMPTY_AUDIO = "data:audio/mp3;base64,/+MYxAAJcAV8AAgAABn//////+/gQ5BAMA+D4Pg+BAQBAEAwD4Pg+D4EBAEAQDAPg++hYBH///hUFQVBUFREDQNHmf///////+MYxBUGkAGIMAAAAP/29Xt6lUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxDUAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
var compareProps = (a, b) => {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && a[key] === b[key]);
};
var didPropChange = (key, newProp, prevProp) => {
  if (key === "src" && !prevProp.startsWith("data:") && !newProp.startsWith("data:")) {
    return new URL(prevProp, document.baseURI).toString() !== new URL(newProp, document.baseURI).toString();
  }
  if (prevProp === newProp) {
    return false;
  }
  return true;
};
var SharedAudioContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var SharedAudioTagsContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);
var shouldSaveForLater = (state) => {
  if (state === "suspended" || state === "running-to-suspended" || state === "interrupted") {
    return true;
  }
  if (state === "running" || state === "suspended-to-running") {
    return false;
  }
  throw new Error(`Unexpected audio context state: ${state}`);
};
var SharedAudioContextProvider = ({
  children,
  audioLatencyHint,
  audioEnabled,
  previewSampleRate,
  audioContextMode
}) => {
  const logLevel = useLogLevel();
  const env = useRemotionEnvironment();
  const sampleRate = previewSampleRate ?? 48000;
  const ctxAndGain = useSingletonAudioContext({
    logLevel,
    latencyHint: audioLatencyHint,
    audioEnabled,
    sampleRate
  });
  const audioContextIsPlayingEventually = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const playbackRequested = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateAudioContextMode */ .Zc)(audioContextMode);
  const initialAudioContextMode = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(audioContextMode);
  if (initialAudioContextMode.current !== audioContextMode) {
    throw new Error("`audioContextMode` cannot be changed dynamically.");
  }
  const isResuming = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const nextResumeAttemptId = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(0);
  const nextResumeIsAutoPlayAttempt = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const audioSyncAnchor = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ value: 0 }), []);
  const audioSyncAnchorListeners = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)([]);
  const audioSyncAnchorEmitter = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      dispatch: (event) => {
        audioSyncAnchorListeners.current.forEach((l) => l(event));
      },
      subscribe: (listener) => {
        audioSyncAnchorListeners.current.push(listener);
        return {
          remove: () => {
            audioSyncAnchorListeners.current = audioSyncAnchorListeners.current.filter((l) => l !== listener);
          }
        };
      }
    };
  }, []);
  const prevEndTimes = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({ scheduledEndTime: null, mediaEndTime: null });
  const nodesToResume = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map);
  const unscheduleAudioNode = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((node) => {
    return nodesToResume.current.delete(node);
  }, []);
  const scheduleAudioNode = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return ({
      node,
      mediaTimestamp,
      sourceOffset,
      scheduledTime,
      duration,
      offset,
      originalUnloopedMediaTimestamp
    }) => {
      if (!ctxAndGain) {
        throw new Error("Audio context not found");
      }
      const currentState = ctxAndGain.getState();
      if (currentState === "closed") {
        return {
          type: "not-started",
          reason: "audio context is closed"
        };
      }
      const saveForLater = shouldSaveForLater(currentState) || audioContextMode === "keep-alive" && audioContextIsPlayingEventually.current !== ctxAndGain.audioContext;
      if (duration > 0) {
        if (saveForLater) {
          nodesToResume.current.set(node, {
            scheduledTime,
            offset,
            duration
          });
        } else {
          node.start(scheduledTime, offset);
          node.stop(scheduledTime + duration / node.playbackRate.value);
        }
      }
      const scheduledEndTime = scheduledTime + duration / node.playbackRate.value;
      const mediaTime = mediaTimestamp + offset - sourceOffset;
      const mediaEndTime = mediaTime + duration;
      const latency = ctxAndGain.audioContext.baseLatency + ctxAndGain.audioContext.outputLatency;
      const timeDiff = scheduledTime - ctxAndGain.audioContext.currentTime;
      const prev = prevEndTimes.current;
      const scheduledMismatch = prev.scheduledEndTime !== null && Math.abs(scheduledTime - prev.scheduledEndTime) > 0.001;
      const mediaMismatch = prev.mediaEndTime !== null && Math.abs(mediaTime - prev.mediaEndTime) > 0.001;
      Log.verbose({ logLevel, tag: "audio-scheduling" }, "scheduled %c%s%c %s %c%s%c %s %c%s%c %s %s %s %s %s", scheduledMismatch ? "color: red; font-weight: bold" : "", scheduledTime.toFixed(4), "", scheduledEndTime.toFixed(4), mediaMismatch ? "color: red; font-weight: bold" : "", mediaTime.toFixed(4), "", mediaEndTime.toFixed(4), duration < 0 ? "color: red; font-weight: bold" : timeDiff < 0 ? "color: red; font-weight: bold" : "color: blue; font-weight: bold", duration < 0 ? "missed " + Math.abs(offset).toFixed(2) + "s" : Math.abs(timeDiff).toFixed(2) + (timeDiff < 0 ? " delay" : " ahead"), "", "current=" + ctxAndGain.audioContext.currentTime.toFixed(4), "offset=" + offset.toFixed(4), "latency=" + latency.toFixed(4), "state=" + ctxAndGain.audioContext.state, originalUnloopedMediaTimestamp !== mediaTime ? "original_ts=" + originalUnloopedMediaTimestamp.toFixed(4) : "", "action=" + (saveForLater ? "schedule" : "start"), "");
      prev.scheduledEndTime = scheduledEndTime;
      prev.mediaEndTime = mediaEndTime;
      return duration > 0 ? {
        type: "started",
        scheduledTime
      } : {
        type: "not-started",
        reason: "missed " + Math.abs(offset).toFixed(2) + "s"
      };
    };
  }, [ctxAndGain, audioContextMode, logLevel]);
  const playbackEnd = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const playbackEndOnResume = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const fadeStartedAt = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const applyPlaybackGain = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    if (!ctxAndGain || fadeStartedAt.current === null) {
      return;
    }
    const now = ctxAndGain.audioContext.currentTime;
    const end = playbackEnd.current;
    const fadeEnd = fadeStartedAt.current + 0.03;
    const { gain } = ctxAndGain.gainNode;
    gain.cancelScheduledValues(now);
    if (!playbackRequested.current || end !== null && end <= now) {
      gain.setValueAtTime(0, now);
      return;
    }
    gain.setValueAtTime(Math.min(1, (now - fadeStartedAt.current) / 0.03), now);
    if (now < fadeEnd) {
      const rampEnd = end === null ? fadeEnd : Math.min(fadeEnd, end);
      gain.linearRampToValueAtTime((rampEnd - fadeStartedAt.current) / 0.03, rampEnd);
    }
    if (end !== null) {
      gain.setValueAtTime(0, end);
    }
  }, [ctxAndGain]);
  const setPlaybackEnd = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((time, getEndOnResume) => {
    playbackEndOnResume.current = getEndOnResume;
    if (playbackEnd.current === time) {
      return;
    }
    playbackEnd.current = time;
    applyPlaybackGain();
  }, [applyPlaybackGain]);
  const resume = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    playbackRequested.current = true;
    if (!ctxAndGain) {
      return Promise.resolve();
    }
    const isAutoPlayAttempt = nextResumeIsAutoPlayAttempt.current;
    nextResumeIsAutoPlayAttempt.current = false;
    if (audioContextIsPlayingEventually.current === ctxAndGain.audioContext) {
      return Promise.resolve();
    }
    audioContextIsPlayingEventually.current = ctxAndGain.audioContext;
    playbackEnd.current = playbackEndOnResume.current?.() ?? null;
    fadeStartedAt.current = ctxAndGain.audioContext.currentTime;
    applyPlaybackGain();
    const now = ctxAndGain.audioContext.currentTime;
    nodesToResume.current.forEach((r, node) => {
      const playbackRate = node.playbackRate.value;
      const late = Math.max(0, now - r.scheduledTime);
      const remaining = r.duration - late * playbackRate;
      if (remaining <= 0) {
        return;
      }
      node.start(r.scheduledTime + late, r.offset + late * playbackRate);
      node.stop(r.scheduledTime + r.duration / playbackRate);
    });
    nodesToResume.current.clear();
    if (audioContextMode === "keep-alive" && ctxAndGain.audioContext.state === "running") {
      return Promise.resolve();
    }
    const resumePromise = ctxAndGain.resume();
    const abortController = new AbortController;
    const resumeAttemptId = nextResumeAttemptId.current++;
    const waitPromise = new Promise((resolve) => {
      waitUntilActuallyResumed(ctxAndGain.audioContext, logLevel, abortController.signal, isAutoPlayAttempt).then(resolve);
      resumePromise.catch((err) => {
        Log.warn({ logLevel, tag: "audio" }, "AudioContext resume rejected, muting playback and continuing without audio", err);
        abortController.abort();
        resolve("failed");
      });
    }).finally(() => {
      if (isResuming.current?.id === resumeAttemptId) {
        isResuming.current = null;
      }
    });
    isResuming.current = {
      abortController,
      id: resumeAttemptId,
      promise: waitPromise
    };
    return resumePromise.catch(() => {});
  }, [ctxAndGain, audioContextMode, logLevel, applyPlaybackGain]);
  const resumeAsAutoPlay = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    nextResumeIsAutoPlayAttempt.current = true;
    return resume();
  }, [resume]);
  const getIsResumingAudioContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    return isResuming.current?.promise ?? null;
  }, []);
  const suspend = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    playbackRequested.current = false;
    nextResumeIsAutoPlayAttempt.current = false;
    isResuming.current?.abortController.abort();
    if (!ctxAndGain) {
      return Promise.resolve();
    }
    if (audioContextIsPlayingEventually.current !== ctxAndGain.audioContext) {
      return Promise.resolve();
    }
    audioContextIsPlayingEventually.current = null;
    if (audioContextMode === "keep-alive") {
      ctxAndGain.gainNode.gain.cancelScheduledValues(ctxAndGain.audioContext.currentTime);
      ctxAndGain.gainNode.gain.setValueAtTime(0, ctxAndGain.audioContext.currentTime);
      return Promise.resolve();
    }
    return ctxAndGain.suspend().catch((err) => {
      Log.verbose({ logLevel, tag: "audio" }, "AudioContext suspend rejected", err);
    });
  }, [ctxAndGain, audioContextMode, logLevel]);
  useIsomorphicLayoutEffect6(() => {
    if (audioContextMode !== "keep-alive") {
      return;
    }
    if (!ctxAndGain) {
      return;
    }
    if (typeof window === "undefined") {
      return;
    }
    const wake = () => {
      if (ctxAndGain.audioContext.state === "running") {
        return;
      }
      ctxAndGain.resume().catch(() => {});
    };
    wake();
    window.addEventListener("pointerdown", wake, {
      capture: true,
      passive: true
    });
    window.addEventListener("keydown", wake, { capture: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", wake, { capture: true });
      window.removeEventListener("keydown", wake, { capture: true });
    };
  }, [ctxAndGain, audioContextMode]);
  const audioContextPending = audioEnabled && !env.isRendering && typeof AudioContext !== "undefined" && ctxAndGain === null;
  const audioContextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      sampleRate,
      audioContextPending,
      audioContext: ctxAndGain?.audioContext ?? null,
      getAudioContextState: () => ctxAndGain?.getState() ?? null,
      gainNode: ctxAndGain?.gainNode ?? null,
      audioSyncAnchor,
      audioSyncAnchorEmitter,
      scheduleAudioNode,
      resume,
      resumeAsAutoPlay,
      setPlaybackEnd,
      suspend,
      getIsResumingAudioContext,
      unscheduleAudioNode,
      audioContextMode
    };
  }, [
    sampleRate,
    audioContextPending,
    ctxAndGain,
    audioSyncAnchor,
    audioSyncAnchorEmitter,
    scheduleAudioNode,
    resume,
    resumeAsAutoPlay,
    setPlaybackEnd,
    suspend,
    getIsResumingAudioContext,
    unscheduleAudioNode,
    audioContextMode
  ]);
  useIsomorphicLayoutEffect6(() => {
    const queuedNodes = nodesToResume.current;
    if (playbackRequested.current) {
      resume();
    }
    return () => {
      isResuming.current?.abortController.abort();
      queuedNodes.clear();
    };
  }, [resume]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SharedAudioContext.Provider, {
    value: audioContextValue,
    children
  });
};
var SharedAudioTagsContextProvider = ({ children, numberOfAudioTags }) => {
  const registrations = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map);
  const [initialNumberOfAudioTags] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(numberOfAudioTags);
  if (numberOfAudioTags !== initialNumberOfAudioTags) {
    throw new Error("The number of shared audio tags has changed dynamically. Once you have set this property, you cannot change it afterwards.");
  }
  const logLevel = useLogLevel();
  const mountTime = useMountTime();
  const env = useRemotionEnvironment();
  const audioCtx = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioContext);
  const audioContext = audioCtx?.audioContext ?? null;
  const resume = audioCtx?.resume;
  const [refs] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => {
    return new Array(numberOfAudioTags).fill(true).map(() => {
      const ref = (0,react__WEBPACK_IMPORTED_MODULE_1__.createRef)();
      return {
        id: Math.random(),
        ref,
        mediaElementSourceNode: makeSharedElementSourceNode({
          audioContext,
          ref
        })
      };
    });
  });
  for (const { mediaElementSourceNode } of refs) {
    mediaElementSourceNode.setAudioContext(audioContext);
  }
  const effectToUse = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
  effectToUse(() => {
    return () => {
      requestAnimationFrame(() => {
        refs.forEach(({ mediaElementSourceNode }) => {
          mediaElementSourceNode.cleanup();
        });
      });
    };
  }, [refs]);
  const registerAudio = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    const tag = refs.find((ref) => !registrations.current.has(ref));
    if (!tag) {
      throw new Error(`Tried to simultaneously mount ${numberOfAudioTags + 1} <Html5Audio /> tags at the same time. With the current settings, the maximum amount of <Html5Audio /> tags is limited to ${numberOfAudioTags} at the same time. Remotion pre-mounts silent audio tags to help avoid browser autoplay restrictions. See https://remotion.dev/docs/player/autoplay#using-the-numberofsharedaudiotags-prop for more information on how to increase this limit.`);
    }
    registrations.current.set(tag, null);
    return tag;
  }, [numberOfAudioTags, refs]);
  const unregisterAudio = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((tag) => {
    registrations.current.delete(tag);
    const audio = tag.ref.current;
    if (audio && audio.src !== EMPTY_AUDIO) {
      audio.src = EMPTY_AUDIO;
    }
  }, []);
  const updateAudio = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((tag, options) => {
    const previous = registrations.current.get(tag);
    registrations.current.set(tag, options);
    const audio = tag.ref.current;
    if (!audio || previous && compareProps(options.aud, previous.aud)) {
      return;
    }
    Object.keys(options.aud).forEach((key) => {
      if (didPropChange(key, options.aud[key], audio[key])) {
        audio[key] = options.aud[key];
      }
    });
  }, []);
  const playAllAudios = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    refs.forEach((ref) => {
      const audio = registrations.current.get(ref);
      if (audio?.premounting) {
        return;
      }
      playAndHandleNotAllowedError({
        mediaRef: ref.ref,
        mediaType: "audio",
        onAutoPlayError: null,
        logLevel,
        mountTime,
        reason: "playing all audios",
        isPlayer: env.isPlayer
      });
    });
    resume?.();
  }, [logLevel, mountTime, refs, env.isPlayer, resume]);
  const audioTagsValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      registerAudio,
      unregisterAudio,
      updateAudio,
      playAllAudios,
      numberOfAudioTags
    };
  }, [
    numberOfAudioTags,
    playAllAudios,
    registerAudio,
    unregisterAudio,
    updateAudio
  ]);
  const sharedAudioTagElements = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return refs.map(({ id, ref }) => {
      return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("audio", {
        ref,
        preload: "metadata",
        src: EMPTY_AUDIO
      }, id);
    });
  }, [refs]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(SharedAudioTagsContext.Provider, {
    value: audioTagsValue,
    children: [
      sharedAudioTagElements,
      children
    ]
  });
};
var useSharedAudio = ({ aud, premounting }) => {
  const audioCtx = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioContext);
  const tagsCtx = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioTagsContext);
  const pool = tagsCtx && tagsCtx.numberOfAudioTags > 0 ? tagsCtx : null;
  const registerAudio = pool?.registerAudio ?? null;
  const unregisterAudio = pool?.unregisterAudio ?? null;
  const updateAudio = pool?.updateAudio ?? null;
  const el = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const tag = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const audioContext = audioCtx?.audioContext ?? null;
  const [localSource] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => pool ? null : makeSharedElementSourceNode({ audioContext, ref: el }));
  localSource?.setAudioContext(audioContext);
  useIsomorphicLayoutEffect6(() => {
    if (!registerAudio || !unregisterAudio) {
      return;
    }
    const registeredTag = registerAudio();
    tag.current = registeredTag;
    el.current = registeredTag.ref.current;
    return () => {
      el.current = null;
      tag.current = null;
      unregisterAudio(registeredTag);
    };
  }, [registerAudio, unregisterAudio]);
  useIsomorphicLayoutEffect6(() => {
    if (tag.current) {
      updateAudio?.(tag.current, { aud, premounting });
    }
  }, [aud, premounting, registerAudio, unregisterAudio, updateAudio]);
  const getSource = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => tag.current?.mediaElementSourceNode ?? localSource, [localSource]);
  return {
    el,
    getSource,
    cleanupOnMediaTagUnmount: localSource?.cleanup ?? null
  };
};

// src/is-approximately-the-same.ts
var FLOATING_POINT_ERROR_THRESHOLD = 0.00001;
var isApproximatelyTheSame = (num1, num2) => {
  return Math.abs(num1 - num2) < FLOATING_POINT_ERROR_THRESHOLD;
};

// src/video/video-fragment.ts

var toSeconds = (time, fps) => {
  return Math.round(time / fps * 100) / 100;
};
var isSafari = () => {
  if (typeof window === "undefined") {
    return false;
  }
  const { userAgent } = window.navigator;
  return /AppleWebKit/.test(userAgent) && !/Chrome\/|Chromium\/|Android/.test(userAgent);
};
var isIosSafari = () => {
  if (typeof window === "undefined") {
    return false;
  }
  const { userAgent, platform, maxTouchPoints } = window.navigator;
  const isIpadIPodIPhone = /iP(ad|od|hone)/i.test(userAgent);
  const isIpadOsDesktopMode = platform === "MacIntel" && maxTouchPoints > 1;
  return (isIpadIPodIPhone || isIpadOsDesktopMode) && isSafari();
};
var isIOSSafariAndBlob = (actualSrc) => {
  return isIosSafari() && actualSrc.startsWith("blob:");
};
var getVideoFragmentStart = ({
  actualFrom,
  fps
}) => {
  return toSeconds(Math.max(0, -actualFrom), fps);
};
var getVideoFragmentEnd = ({
  duration,
  fps
}) => {
  return toSeconds(duration, fps);
};
var appendVideoFragment = ({
  actualSrc,
  actualFrom,
  duration,
  fps
}) => {
  if (isIOSSafariAndBlob(actualSrc)) {
    return actualSrc;
  }
  if (actualSrc.startsWith("data:")) {
    return actualSrc;
  }
  const existingHash = Boolean(new URL(actualSrc, (typeof window === "undefined" ? null : window.location.href) ?? "http://localhost:3000").hash);
  if (existingHash) {
    return actualSrc;
  }
  if (!Number.isFinite(actualFrom)) {
    return actualSrc;
  }
  const withStartHash = `${actualSrc}#t=${getVideoFragmentStart({ actualFrom, fps })}`;
  if (!Number.isFinite(duration)) {
    return withStartHash;
  }
  return `${withStartHash},${getVideoFragmentEnd({ duration, fps })}`;
};
var isSubsetOfDuration = ({
  prevStartFrom,
  newStartFrom,
  prevDuration,
  newDuration,
  fps
}) => {
  const previousFrom = getVideoFragmentStart({ actualFrom: prevStartFrom, fps });
  const newFrom = getVideoFragmentStart({ actualFrom: newStartFrom, fps });
  const previousEnd = getVideoFragmentEnd({ duration: prevDuration, fps });
  const newEnd = getVideoFragmentEnd({ duration: newDuration, fps });
  if (newFrom < previousFrom) {
    return false;
  }
  if (newEnd > previousEnd) {
    return false;
  }
  return true;
};
var useAppendVideoFragment = ({
  actualSrc: initialActualSrc,
  actualFrom: initialActualFrom,
  duration: initialDuration,
  fps
}) => {
  const actualFromRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(initialActualFrom);
  const actualDuration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(initialDuration);
  const actualSrc = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(initialActualSrc);
  if (!isSubsetOfDuration({
    prevStartFrom: actualFromRef.current,
    newStartFrom: initialActualFrom,
    prevDuration: actualDuration.current,
    newDuration: initialDuration,
    fps
  }) || initialActualSrc !== actualSrc.current) {
    actualFromRef.current = initialActualFrom;
    actualDuration.current = initialDuration;
    actualSrc.current = initialActualSrc;
  }
  const appended = appendVideoFragment({
    actualSrc: actualSrc.current,
    actualFrom: actualFromRef.current,
    duration: actualDuration.current,
    fps
  });
  return appended;
};

// src/use-amplification.ts
var warned2 = false;
var warnSafariOnce = (logLevel) => {
  if (warned2) {
    return;
  }
  warned2 = true;
  Log.warn({ logLevel, tag: null }, "In Safari, setting a volume and a playback rate at the same time is buggy.");
  Log.warn({ logLevel, tag: null }, "In Desktop Safari, only volumes <= 1 will be applied.");
  Log.warn({ logLevel, tag: null }, logLevel, "In Mobile Safari, the volume will be ignored and set to 1 if a playbackRate is set.");
};
var useVolume = ({
  mediaRef,
  volume,
  logLevel,
  getSource,
  shouldUseWebAudioApi
}) => {
  const audioStuffRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const currentVolumeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(volume);
  currentVolumeRef.current = volume;
  const sharedAudioContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioContext);
  if (!sharedAudioContext) {
    throw new Error("useAmplification must be used within a SharedAudioContext");
  }
  const { audioContext, gainNode: masterGainNode } = sharedAudioContext;
  if (typeof window !== "undefined") {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      if (!audioContext) {
        return;
      }
      if (!mediaRef.current) {
        return;
      }
      if (!shouldUseWebAudioApi) {
        return;
      }
      if (mediaRef.current.playbackRate !== 1 && isSafari()) {
        warnSafariOnce(logLevel);
        return;
      }
      const source = getSource();
      if (!source) {
        return;
      }
      if (!masterGainNode) {
        return;
      }
      const gainNode = new GainNode(audioContext, {
        gain: currentVolumeRef.current
      });
      source.attemptToConnect();
      source.get().connect(gainNode);
      gainNode.connect(masterGainNode);
      audioStuffRef.current = {
        gainNode
      };
      Log.trace({ logLevel, tag: null }, `Starting to amplify ${mediaRef.current?.src}. Gain = ${currentVolumeRef.current}, playbackRate = ${mediaRef.current?.playbackRate}`);
      return () => {
        audioStuffRef.current = null;
        gainNode.disconnect();
        source.get().disconnect();
      };
    }, [
      logLevel,
      mediaRef,
      audioContext,
      getSource,
      shouldUseWebAudioApi,
      masterGainNode
    ]);
  }
  if (audioStuffRef.current) {
    const valueToSet = volume;
    if (!isApproximatelyTheSame(audioStuffRef.current.gainNode.gain.value, valueToSet)) {
      audioStuffRef.current.gainNode.gain.value = valueToSet;
      Log.trace({ logLevel, tag: null }, `Setting gain to ${valueToSet} for ${mediaRef.current?.src}`);
    }
  }
  if (typeof window !== "undefined") {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      const media = mediaRef.current;
      if (!media) {
        return;
      }
      const safariCase = isSafari() && media.playbackRate !== 1;
      if ((safariCase || !shouldUseWebAudioApi) && !isApproximatelyTheSame(volume, media.volume)) {
        media.volume = Math.min(volume, 1);
      }
    });
  }
  return audioStuffRef;
};

// src/use-media-duration.ts

var subscribeToMediaDuration = (mediaRef, onDurationRef, src) => {
  const { current } = mediaRef;
  if (!current) {
    return;
  }
  if (current.duration) {
    onDurationRef.current?.(src ?? current.src, current.duration);
    return;
  }
  const onLoadedMetadata = () => {
    onDurationRef.current?.(src ?? current.src, current.duration);
  };
  current.addEventListener("loadedmetadata", onLoadedMetadata);
  return () => {
    current.removeEventListener("loadedmetadata", onLoadedMetadata);
  };
};
var useMediaDuration = (mediaRef, onDuration, src, useCurrentSrc) => {
  const onDurationRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(onDuration);
  onDurationRef.current = onDuration;
  useIsomorphicLayoutEffect6(subscribeToMediaDuration.bind(null, mediaRef, onDurationRef, useCurrentSrc ? null : src), [mediaRef, src, useCurrentSrc]);
};
var scheduleMediaSourceCleanup = (cleanup) => {
  requestAnimationFrame(() => cleanup?.());
};

// src/use-media-in-timeline.ts


// src/audio/use-audio-frame.ts

var Html5MediaTrimContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(0);
var useMediaStartsAt = () => {
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  return parentSequence?.cumulatedNegativeFrom ?? 0;
};
var useFrameForVolumeProp = (behavior) => {
  const loop = Loop.useLoop();
  const loopTimeline = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(LoopTimelineContext);
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const frame = useCurrentFrame();
  const startsAt = useMediaStartsAt();
  if (behavior === "repeat" || loop === null) {
    return frame + startsAt;
  }
  return frame + startsAt + loop.durationInFrames * loop.iteration * (sequenceContext?.playbackRate ?? 1) / (loopTimeline?.playbackRate ?? 1);
};

// src/get-asset-file-name.ts
var getAssetDisplayName = (filename) => {
  if (filename.startsWith("data:")) {
    return "Data URL";
  }
  if (filename.startsWith("blob:")) {
    const staticFile = typeof window === "undefined" ? undefined : window.remotion_staticFiles?.find((file) => file.src === filename);
    return staticFile ? getAssetDisplayName(staticFile.name) : "Blob URL";
  }
  const splitted = filename.split("/").map((s) => s.split("\\")).flat(1);
  const name = splitted[splitted.length - 1];
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
};

// src/get-timeline-duration.ts
var getTimelineDuration = ({
  compositionDurationInFrames,
  playbackRate,
  trimBefore,
  trimAfter,
  parentSequenceDurationInFrames,
  loop
}) => {
  if (loop) {
    return compositionDurationInFrames;
  }
  const mediaDuration = calculateMediaDuration({
    mediaDurationInFrames: compositionDurationInFrames * playbackRate + (trimBefore ?? 0),
    playbackRate,
    trimBefore,
    trimAfter
  });
  if (parentSequenceDurationInFrames !== null) {
    const cappedDuration = Math.min(parentSequenceDurationInFrames, mediaDuration);
    return Number(cappedDuration.toFixed(10));
  }
  return mediaDuration;
};

// src/use-media-in-timeline.ts
var EMPTY_EFFECTS2 = [];
var useBasicMediaInTimeline = ({
  src,
  displayName,
  trimBefore,
  trimAfter,
  playbackRate,
  sequenceDurationInFrames,
  mediaStartsAt,
  loop,
  muted
}) => {
  if (!src) {
    throw new Error("No src passed");
  }
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const duration = getTimelineDuration({
    compositionDurationInFrames: sequenceDurationInFrames,
    playbackRate,
    trimBefore,
    trimAfter,
    parentSequenceDurationInFrames: parentSequence?.localFrameEnd ?? null,
    loop
  });
  const startMediaFrom = 0 - mediaStartsAt + (trimBefore ?? 0);
  const memoizedResult = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      duration,
      finalDisplayName: displayName ?? getAssetDisplayName(src),
      startMediaFrom,
      src,
      playbackRate,
      muted
    };
  }, [duration, displayName, src, startMediaFrom, playbackRate, muted]);
  return memoizedResult;
};
var useMediaInTimelineRegistration = ({
  src,
  mediaType,
  playbackRate,
  displayName,
  id,
  getStack,
  showInTimeline,
  premountDisplay,
  postmountDisplay,
  loopDisplay,
  loopVolumeCurveBehavior,
  documentationLink,
  muted
}) => {
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const timelineTrack = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(TimelineTrackContext);
  const mediaTrimBefore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(Html5MediaTrimContext);
  const sequenceRegistrationEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceRegistrationContext);
  const { durationInFrames } = useVideoConfig();
  const mediaStartsAt = useMediaStartsAt();
  const canvasOutlinesEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceOutlineContext);
  const { isStudio } = useRemotionEnvironment();
  const stack = getStack();
  const getStackForRegistration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => stack, [stack]);
  const automaticOutlineRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => mediaType === "video" && (isStudio || canvasOutlinesEnabled) ? SequenceOutlineInternals.createRef() : null, [canvasOutlinesEnabled, isStudio, mediaType]);
  const { duration, finalDisplayName } = useBasicMediaInTimeline({
    src,
    displayName,
    trimAfter: undefined,
    trimBefore: undefined,
    playbackRate,
    sequenceDurationInFrames: parentSequence?.localFrameEnd ?? durationInFrames,
    mediaStartsAt,
    loop: false,
    muted
  });
  const getSequenceForRegistration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    if (!src) {
      throw new Error("No src passed");
    }
    return {
      effectRuntimeValues: null,
      ...timelineTrack ? {
        timelineTrack: {
          ...timelineTrack,
          role: "clip",
          seriesOffset: null
        }
      } : {},
      type: mediaType,
      src,
      id,
      duration,
      from: 0,
      trimBefore: null,
      parent: parentSequence?.id ?? null,
      displayName: finalDisplayName,
      documentationLink,
      muted,
      showInTimeline: true,
      timelineOrder: null,
      startMediaFrom: mediaTrimBefore,
      mediaFrameAtSequenceZero: mediaTrimBefore * (1 - playbackRate),
      loopDisplay,
      loopVolumeCurveBehavior,
      playbackRate,
      sequencePlaybackRate: 1,
      getStack: getStackForRegistration,
      premountDisplay,
      postmountDisplay,
      controls: null,
      effects: EMPTY_EFFECTS2,
      marker: null,
      refForOutline: automaticOutlineRef,
      isInsideSeries: false,
      frozenFrame: null,
      frozenMediaFrame: null
    };
  }, [
    duration,
    id,
    timelineTrack,
    parentSequence?.id,
    src,
    mediaType,
    mediaTrimBefore,
    playbackRate,
    getStackForRegistration,
    premountDisplay,
    postmountDisplay,
    loopDisplay,
    loopVolumeCurveBehavior,
    documentationLink,
    finalDisplayName,
    automaticOutlineRef,
    muted
  ]);
  const registrationEnabled = isStudio || sequenceRegistrationEnabled || typeof window !== "undefined" && window.process?.env?.NODE_ENV === "test";
  const registration = useSequenceRegistration({
    getSequence: registrationEnabled && showInTimeline ? getSequenceForRegistration : null,
    id
  });
  return { automaticOutlineRef, registration };
};

// src/use-media-playback.ts


// src/buffer-until-first-frame.ts


// src/use-buffer-state.ts


// src/buffering.tsx


// src/playback-diagnostics.ts
var playbackDiagnostics = {
  audioIteratorsCreated: 0,
  mediabunnySinksOpen: 0,
  bufferingHandlesCreated: 0,
  bufferingStatesTriggered: 0
};
var MAX_BUFFERING_EVENTS = 100;
var MAX_HANDLES_PER_EVENT = 50;
var bufferingEvents = [];
var traceSources = { panel: false, webmcp: false };
var nextHandleId = 1;
var nextEventId = 1;
var traceRevision = 0;
var droppedEvents = 0;
var bufferingDiagnostics = {
  isEnabled: () => traceSources.panel || traceSources.webmcp,
  setEnabled: (source, enabled) => {
    if (traceSources[source] !== enabled) {
      traceSources[source] = enabled;
      traceRevision++;
    }
  },
  createHandle: (getSource) => {
    if (!bufferingDiagnostics.isEnabled()) {
      return null;
    }
    const source = getSource?.() ?? {
      compositionId: null,
      frame: 0,
      stack: null,
      owners: []
    };
    return {
      ...source,
      id: nextHandleId++,
      createdAt: performance.now(),
      releasedAt: null,
      releasedFrame: null
    };
  },
  releaseHandle: (handle, frame) => {
    if (handle.releasedAt !== null) {
      return;
    }
    handle.releasedAt = performance.now();
    handle.releasedFrame = frame;
    traceRevision++;
  },
  startEvent: ({
    compositionId,
    frame,
    handles,
    untracedHandles
  }) => {
    if (!bufferingDiagnostics.isEnabled()) {
      return null;
    }
    const event = {
      id: nextEventId++,
      compositionId,
      frame,
      startedAt: performance.now(),
      endedAt: null,
      endReason: null,
      handles: handles.slice(0, MAX_HANDLES_PER_EVENT),
      omittedHandles: untracedHandles + Math.max(0, handles.length - MAX_HANDLES_PER_EVENT)
    };
    bufferingEvents.push(event);
    if (bufferingEvents.length > MAX_BUFFERING_EVENTS) {
      bufferingEvents.shift();
      droppedEvents++;
    }
    traceRevision++;
    return event;
  },
  addHandle: (event, handle) => {
    if (handle && event.handles.length < MAX_HANDLES_PER_EVENT) {
      event.handles.push(handle);
    } else {
      event.omittedHandles++;
    }
    traceRevision++;
  },
  endEvent: (event, reason) => {
    if (event.endedAt !== null) {
      return;
    }
    event.endedAt = performance.now();
    event.endReason = reason;
    traceRevision++;
  },
  clear: () => {
    for (let i = bufferingEvents.length - 1;i >= 0; i--) {
      if (bufferingEvents[i].endedAt !== null) {
        bufferingEvents.splice(i, 1);
      }
    }
    droppedEvents = 0;
    traceRevision++;
  },
  getSnapshot: () => ({
    enabled: bufferingDiagnostics.isEnabled(),
    panelEnabled: traceSources.panel,
    webmcpEnabled: traceSources.webmcp,
    revision: traceRevision,
    maxEvents: MAX_BUFFERING_EVENTS,
    maxHandlesPerEvent: MAX_HANDLES_PER_EVENT,
    droppedEvents,
    events: bufferingEvents.map((event) => ({
      ...event,
      handles: event.handles.map((handle) => ({
        ...handle,
        owners: handle.owners.map((owner) => ({ ...owner }))
      }))
    }))
  })
};
var registerMediabunnySink = (input) => {
  let released = input.disposed;
  if (!released) {
    playbackDiagnostics.mediabunnySinksOpen++;
  }
  return () => {
    if (released) {
      return;
    }
    released = true;
    playbackDiagnostics.mediabunnySinksOpen--;
  };
};

// src/buffering.tsx

var useBufferManager = (logLevel, mountTime, setBuffering, isBuffering) => {
  const [{ blockCount, handles }, setBlocks] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({ blockCount: 0, handles: [] });
  const event = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const composition = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionManagerRefContext);
  const { frameRef } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  const getPosition = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    const content = composition.current.canvasContent;
    const compositionId = content?.type === "composition" ? content.compositionId : null;
    return {
      compositionId,
      frame: compositionId === null ? 0 : frameRef.current[compositionId] ?? 0
    };
  }, [composition, frameRef]);
  const env = useRemotionEnvironment();
  const rendering = env.isRendering;
  const addBlock = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((getSource) => {
    if (rendering) {
      return {
        unblock: () => {
          return;
        }
      };
    }
    playbackDiagnostics.bufferingHandlesCreated++;
    const tracedHandle = bufferingDiagnostics.createHandle(getSource);
    if (event.current && event.current.endedAt === null) {
      bufferingDiagnostics.addHandle(event.current, tracedHandle);
    }
    let unblocked = false;
    setBlocks((current) => ({
      blockCount: current.blockCount + 1,
      handles: tracedHandle ? [...current.handles, tracedHandle] : current.handles
    }));
    return {
      unblock: () => {
        if (unblocked) {
          return;
        }
        unblocked = true;
        if (tracedHandle) {
          bufferingDiagnostics.releaseHandle(tracedHandle, getPosition().frame);
        }
        setBlocks((current) => ({
          blockCount: current.blockCount - 1,
          handles: tracedHandle ? current.handles.filter((handle) => handle !== tracedHandle) : current.handles
        }));
      }
    };
  }, [getPosition, rendering]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (rendering) {
      return;
    }
    if (blockCount > 0 && !isBuffering()) {
      playbackDiagnostics.bufferingStatesTriggered++;
      event.current = bufferingDiagnostics.startEvent({
        ...getPosition(),
        handles,
        untracedHandles: blockCount - handles.length
      });
      setBuffering(true);
      playbackLogging({
        logLevel,
        message: "Player is entering buffer state",
        mountTime,
        tag: "player"
      });
    }
  }, [blockCount]);
  if (typeof window !== "undefined") {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      if (rendering) {
        return;
      }
      if (blockCount === 0 && isBuffering()) {
        if (event.current) {
          bufferingDiagnostics.endEvent(event.current, "resumed");
          event.current = null;
        }
        setBuffering(false);
        playbackLogging({
          logLevel,
          message: "Player is exiting buffer state",
          mountTime,
          tag: "player"
        });
      }
    }, [blockCount]);
  }
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => () => {
    if (event.current) {
      bufferingDiagnostics.endEvent(event.current, "unmounted");
      event.current = null;
    }
  }, []);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ addBlock }), [addBlock]);
};
var BufferingContextReact = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var BufferingProvider = ({ children }) => {
  const { logLevel, mountTime } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(LogLevelContext);
  const { isBuffering, setBuffering } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  const bufferManager = useBufferManager(logLevel ?? "info", mountTime, setBuffering, isBuffering);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(BufferingContextReact.Provider, {
    value: bufferManager,
    children
  });
};

// src/use-buffer-state.ts
var useBufferState = () => {
  const buffer = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(BufferingContextReact);
  const logLevel = useLogLevel();
  const sequenceId = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext)?.id ?? null;
  const registry = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceManagerRefContext);
  const composition = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionManagerRefContext);
  const { frameRef } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  const addBlock = buffer ? buffer.addBlock : null;
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    delayPlayback: () => {
      if (!addBlock) {
        throw new Error("Tried to enable the buffering state, but a Remotion context was not found. This API can only be called in a component that was passed to the Remotion Player or a <Composition>. Or you might have experienced a version mismatch - run `npx remotion versions` and ensure all packages have the same version. This error is thrown by the buffer state https://remotion.dev/docs/player/buffer-state");
      }
      const stack = bufferingDiagnostics.isEnabled() || logLevel === "trace" ? new Error().stack ?? null : null;
      Log.trace({ logLevel, tag: "[buffer-state]" }, "Adding buffer handle", stack);
      const { unblock } = addBlock(() => {
        const content = composition.current.canvasContent;
        const compositionId = content?.type === "composition" ? content.compositionId : null;
        const owners = [];
        let id = sequenceId;
        while (id !== null && owners.length < 16) {
          const owner = registry.current.find((item) => item.id === id);
          if (!owner)
            break;
          owners.push({
            sequenceId: owner.id,
            name: owner.displayName || owner.type,
            source: "src" in owner ? owner.src : null,
            stack: owner.getStack(),
            overrideId: owner.controls?.overrideId ?? null
          });
          id = owner.parent;
        }
        return {
          compositionId,
          frame: compositionId === null ? 0 : frameRef.current[compositionId] ?? 0,
          stack,
          owners
        };
      });
      let unblocked = false;
      return {
        unblock: () => {
          if (unblocked) {
            return;
          }
          unblocked = true;
          Log.trace({ logLevel, tag: "[buffer-state]" }, "Removing buffer handle");
          unblock();
        }
      };
    }
  }), [addBlock, logLevel, sequenceId, registry, composition, frameRef]);
};

// src/buffer-until-first-frame.ts
var useBufferUntilFirstFrame = ({
  mediaRef,
  mediaType,
  onVariableFpsVideoDetected,
  pauseWhenBuffering,
  logLevel,
  mountTime
}) => {
  const bufferingRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const { delayPlayback } = useBufferState();
  const bufferUntilFirstFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((requestedTime) => {
    if (mediaType !== "video") {
      return;
    }
    if (!pauseWhenBuffering) {
      return;
    }
    const current = mediaRef.current;
    if (!current) {
      return;
    }
    if (current.readyState >= current.HAVE_FUTURE_DATA && !isSafari()) {
      playbackLogging({
        logLevel,
        message: `Not using buffer until first frame, because readyState is ${current.readyState} and is not Safari or Desktop Chrome`,
        mountTime,
        tag: "buffer"
      });
      return;
    }
    if (!current.requestVideoFrameCallback) {
      playbackLogging({
        logLevel,
        message: `Not using buffer until first frame, because requestVideoFrameCallback is not supported`,
        mountTime,
        tag: "buffer"
      });
      return;
    }
    bufferingRef.current = true;
    playbackLogging({
      logLevel,
      message: `Buffering ${mediaRef.current?.src} until the first frame is received`,
      mountTime,
      tag: "buffer"
    });
    const playback = delayPlayback();
    const unblock = () => {
      playback.unblock();
      current.removeEventListener("ended", unblock, {
        once: true
      });
      current.removeEventListener("pause", unblock, {
        once: true
      });
      bufferingRef.current = false;
    };
    const onEndedOrPauseOrCanPlay = () => {
      unblock();
    };
    current.requestVideoFrameCallback((_, info) => {
      const differenceFromRequested = Math.abs(info.mediaTime - requestedTime);
      if (differenceFromRequested > 0.5) {
        onVariableFpsVideoDetected();
      }
      unblock();
    });
    current.addEventListener("ended", onEndedOrPauseOrCanPlay, { once: true });
    current.addEventListener("pause", onEndedOrPauseOrCanPlay, { once: true });
    current.addEventListener("canplay", onEndedOrPauseOrCanPlay, {
      once: true
    });
  }, [
    delayPlayback,
    logLevel,
    mediaRef,
    mediaType,
    mountTime,
    onVariableFpsVideoDetected,
    pauseWhenBuffering
  ]);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      isBuffering: () => bufferingRef.current,
      bufferUntilFirstFrame
    };
  }, [bufferUntilFirstFrame]);
};

// src/get-media-sync-action.ts
var getMediaSyncAction = (input) => {
  const {
    duration,
    currentTime,
    paused,
    ended,
    desiredUnclampedTime,
    mediaTagTime,
    rvcTime,
    isVariableFpsVideo,
    acceptableTimeShift,
    lastSeekDueToShift,
    playing,
    playbackRate,
    mediaTagBufferingOrStalled,
    playerBuffering,
    absoluteFrame,
    onlyWarnForMediaSeekingError,
    isPremounting,
    isPostmounting,
    pauseWhenBuffering,
    mediaType
  } = input;
  const shouldBeTime = !Number.isNaN(duration) && Number.isFinite(duration) ? Math.min(duration, desiredUnclampedTime) : desiredUnclampedTime;
  const timeShift = Math.abs(shouldBeTime - mediaTagTime);
  if (timeShift > acceptableTimeShift && lastSeekDueToShift !== shouldBeTime) {
    return {
      type: "seek-due-to-shift",
      shouldBeTime,
      why: `because time shift is too big. shouldBeTime = ${shouldBeTime}, isTime = ${mediaTagTime}, requestVideoCallbackTime = ${rvcTime}, timeShift = ${timeShift}${isVariableFpsVideo ? ", isVariableFpsVideo = true" : ""}, isPremounting = ${isPremounting}, isPostmounting = ${isPostmounting}, pauseWhenBuffering = ${pauseWhenBuffering}`,
      bufferUntilFirstFrame: playing && playbackRate > 0,
      playReason: playing && paused ? "player is playing but media tag is paused, and just seeked" : null,
      warnAboutNonSeekable: !onlyWarnForMediaSeekingError
    };
  }
  const seekThreshold = playing ? 0.15 : 0.01;
  const makesSenseToSeek = Math.abs(currentTime - shouldBeTime) > seekThreshold;
  const audioLead = currentTime - shouldBeTime;
  const holdAudioUntilTimelineCatchesUp = mediaType === "audio" && playing && playbackRate > 0 && makesSenseToSeek && audioLead > 0 && audioLead <= acceptableTimeShift;
  const isSomethingElseBuffering = playerBuffering && !mediaTagBufferingOrStalled;
  if (!playing || isSomethingElseBuffering) {
    return {
      type: "seek-if-not-playing",
      shouldBeTime,
      why: makesSenseToSeek && !holdAudioUntilTimelineCatchesUp ? `not playing or something else is buffering. time offset is over seek threshold (${seekThreshold})` : null
    };
  }
  if (!playing || playerBuffering) {
    return { type: "none" };
  }
  const pausedCondition = paused && !ended;
  if (pausedCondition && holdAudioUntilTimelineCatchesUp) {
    return { type: "none" };
  }
  const firstFrameCondition = absoluteFrame === 0;
  if (pausedCondition || firstFrameCondition) {
    const reason = pausedCondition ? "media tag is paused" : "absolute frame is 0";
    return {
      type: "play-and-seek",
      shouldBeTime,
      why: makesSenseToSeek ? `is over timeshift threshold (threshold = ${seekThreshold}) and ${reason}` : null,
      playReason: `player is playing and ${reason}`,
      bufferUntilFirstFrame: !isVariableFpsVideo && playbackRate > 0
    };
  }
  return { type: "none" };
};

// src/media-tag-current-time-timestamp.ts

var useCurrentTimeOfMediaTag = (mediaRef) => {
  const currentTime = react__WEBPACK_IMPORTED_MODULE_1__.useRef({
    time: mediaRef.current?.currentTime ?? 0
  });
  const nowCurrentTime = mediaRef.current?.currentTime ?? null;
  if (nowCurrentTime !== null) {
    currentTime.current.time = nowCurrentTime;
  }
  return currentTime;
};

// src/seek.ts
var seek = ({
  mediaRef,
  time,
  logLevel,
  why,
  mountTime
}) => {
  const timeToSet = isIosSafari() ? Number(time.toFixed(1)) : time;
  playbackLogging({
    logLevel,
    tag: "seek",
    message: `Seeking from ${mediaRef.currentTime} to ${timeToSet}. src= ${mediaRef.src} Reason: ${why}`,
    mountTime
  });
  mediaRef.currentTime = timeToSet;
  return timeToSet;
};

// src/use-media-buffering.ts

var useMediaBuffering = ({
  element,
  shouldBuffer,
  isPremounting,
  isPostmounting,
  logLevel,
  mountTime,
  src
}) => {
  const buffer = useBufferState();
  const [isBuffering, setIsBuffering] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  useIsomorphicLayoutEffect6(() => {
    let cleanupFns = [];
    const { current } = element;
    if (!current) {
      return;
    }
    if (!shouldBuffer) {
      return;
    }
    if (isPremounting || isPostmounting) {
      if ((isPremounting || isPostmounting) && current.readyState < current.HAVE_FUTURE_DATA) {
        if (!navigator.userAgent.includes("Firefox/")) {
          playbackLogging({
            logLevel,
            message: `Calling .load() on ${current.src} because readyState is ${current.readyState} and it is not Firefox. Element is premounted ${current.playbackRate}`,
            tag: "load",
            mountTime
          });
          const previousPlaybackRate = current.playbackRate;
          current.load();
          current.playbackRate = previousPlaybackRate;
        }
      }
      return;
    }
    const cleanup = (reason) => {
      let didDoSomething = false;
      cleanupFns.forEach((fn) => {
        fn(reason);
        didDoSomething = true;
      });
      cleanupFns = [];
      setIsBuffering((previous) => {
        if (previous) {
          didDoSomething = true;
        }
        return false;
      });
      if (didDoSomething) {
        playbackLogging({
          logLevel,
          message: `Unmarking as buffering: ${current.src}. Reason: ${reason}`,
          tag: "buffer",
          mountTime
        });
      }
    };
    const blockMedia = (reason) => {
      setIsBuffering(true);
      playbackLogging({
        logLevel,
        message: `Marking as buffering: ${current.src}. Reason: ${reason}`,
        tag: "buffer",
        mountTime
      });
      const { unblock } = buffer.delayPlayback();
      const onCanPlay = () => {
        cleanup('"canplay" was fired');
        init();
      };
      const onError = () => {
        cleanup('"error" event was occurred');
        init();
      };
      current.addEventListener("canplay", onCanPlay, {
        once: true
      });
      cleanupFns.push(() => {
        current.removeEventListener("canplay", onCanPlay);
      });
      current.addEventListener("error", onError, {
        once: true
      });
      cleanupFns.push(() => {
        current.removeEventListener("error", onError);
      });
      cleanupFns.push((cleanupReason) => {
        playbackLogging({
          logLevel,
          message: `Unblocking ${current.src} from buffer. Reason: ${cleanupReason}`,
          tag: "buffer",
          mountTime
        });
        unblock();
      });
    };
    const init = () => {
      if (current.readyState < current.HAVE_FUTURE_DATA) {
        blockMedia(`readyState is ${current.readyState}, which is less than HAVE_FUTURE_DATA`);
        if (!navigator.userAgent.includes("Firefox/")) {
          playbackLogging({
            logLevel,
            message: `Calling .load() on ${src} because readyState is ${current.readyState} and it is not Firefox. ${current.playbackRate}`,
            tag: "load",
            mountTime
          });
          const previousPlaybackRate = current.playbackRate;
          current.load();
          current.playbackRate = previousPlaybackRate;
        }
      } else {
        const onWaiting = () => {
          blockMedia('"waiting" event was fired');
        };
        current.addEventListener("waiting", onWaiting);
        cleanupFns.push(() => {
          current.removeEventListener("waiting", onWaiting);
        });
      }
    };
    init();
    return () => {
      cleanup("element was unmounted or prop changed");
    };
  }, [
    buffer,
    src,
    element,
    isPremounting,
    isPostmounting,
    logLevel,
    shouldBuffer,
    mountTime
  ]);
  return isBuffering;
};

// src/use-request-video-callback-time.ts

var useRequestVideoCallbackTime = ({
  mediaRef,
  mediaType,
  lastSeek,
  onVariableFpsVideoDetected
}) => {
  const currentTime = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const { current } = mediaRef;
    if (current) {
      currentTime.current = {
        time: current.currentTime
      };
    } else {
      currentTime.current = null;
      return;
    }
    if (mediaType !== "video") {
      currentTime.current = null;
      return;
    }
    const videoTag = current;
    if (!videoTag.requestVideoFrameCallback) {
      return;
    }
    let cancel = () => {
      return;
    };
    const request = () => {
      if (!videoTag) {
        return;
      }
      const cb = videoTag.requestVideoFrameCallback((_, info) => {
        if (currentTime.current !== null) {
          const difference = Math.abs(currentTime.current.time - info.mediaTime);
          const differenceToLastSeek = Math.abs(lastSeek.current === null ? Infinity : info.mediaTime - lastSeek.current);
          if (difference > 0.5 && differenceToLastSeek > 0.5 && info.mediaTime > currentTime.current.time) {
            onVariableFpsVideoDetected();
          }
        }
        currentTime.current = {
          time: info.mediaTime
        };
        request();
      });
      cancel = () => {
        videoTag.cancelVideoFrameCallback(cb);
        cancel = () => {
          return;
        };
      };
    };
    request();
    return () => {
      cancel();
    };
  }, [lastSeek, mediaRef, mediaType, onVariableFpsVideoDetected]);
  return currentTime;
};

// src/warn-about-non-seekable-media.ts
var alreadyWarned = {};
var warnAboutNonSeekableMedia = (ref, type) => {
  if (ref === null) {
    return;
  }
  if (ref.seekable.length === 0) {
    return;
  }
  if (ref.seekable.length > 1) {
    return;
  }
  if (alreadyWarned[ref.src]) {
    return;
  }
  const range = { start: ref.seekable.start(0), end: ref.seekable.end(0) };
  if (range.start === 0 && range.end === 0) {
    const msg = [
      `The media ${ref.src} cannot be seeked. This could be one of few reasons:`,
      "1) The media resource was replaced while the video is playing but it was not loaded yet.",
      "2) The media does not support seeking.",
      "3) The media was loaded with security headers prventing it from being included.",
      "Please see https://remotion.dev/docs/non-seekable-media for assistance."
    ].join(`
`);
    if (type === "console-error") {
      console.error(msg);
    } else if (type === "console-warning") {
      console.warn(`The media ${ref.src} does not support seeking. The video will render fine, but may not play correctly in the Remotion Studio and in the <Player>. See https://remotion.dev/docs/non-seekable-media for an explanation.`);
    } else {
      throw new Error(msg);
    }
    alreadyWarned[ref.src] = true;
  }
};

// src/use-media-playback.ts
var DEFAULT_ACCEPTABLE_TIMESHIFT_WITH_AMPLIFICATION = 0.65;
var getPauseReason = ({
  reason,
  isPremounting,
  isPostmounting
}) => {
  if (reason === "buffering") {
    return "player is buffering but media tag is not";
  }
  if (isPremounting) {
    return "media is premounting";
  }
  if (isPostmounting) {
    return "media is postmounting";
  }
  return "Player is not playing";
};
var useMediaPlayback = ({
  mediaRef,
  src,
  mediaType,
  playbackRate: localPlaybackRate,
  preservePitch = true,
  onlyWarnForMediaSeekingError,
  acceptableTimeshift,
  pauseWhenBuffering,
  isPremounting,
  isPostmounting,
  onAutoPlayError
}) => {
  const { playbackRate: globalPlaybackRate } = usePlaybackRate();
  const frame = useCurrentFrame();
  const absoluteFrame = useTimelinePosition();
  const playing = usePlaying();
  const playerBuffering = useBuffering();
  const { fps } = useVideoConfig();
  const mediaTrimBefore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(Html5MediaTrimContext);
  const lastSeekDueToShift = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const lastSeek = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const logLevel = useLogLevel();
  const mountTime = useMountTime();
  const isVariableFpsVideoMap = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({});
  const onVariableFpsVideoDetected = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    if (!src) {
      return;
    }
    if (isVariableFpsVideoMap.current[src]) {
      return;
    }
    Log.verbose({ logLevel, tag: null }, `Detected ${src} as a variable FPS video. Disabling buffering while seeking.`);
    isVariableFpsVideoMap.current[src] = true;
  }, [logLevel, src]);
  const rvcCurrentTime = useRequestVideoCallbackTime({
    mediaRef,
    mediaType,
    lastSeek,
    onVariableFpsVideoDetected
  });
  const mediaTagCurrentTime = useCurrentTimeOfMediaTag(mediaRef);
  const desiredUnclampedTime = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getMediaTime */ .CE)({
    frame,
    playbackRate: localPlaybackRate,
    startFrom: mediaTrimBefore,
    fps
  });
  const isMediaTagBuffering = useMediaBuffering({
    element: mediaRef,
    shouldBuffer: pauseWhenBuffering,
    isPremounting,
    isPostmounting,
    logLevel,
    mountTime,
    src: src ?? null
  });
  const { bufferUntilFirstFrame, isBuffering } = useBufferUntilFirstFrame({
    mediaRef,
    mediaType,
    onVariableFpsVideoDetected,
    pauseWhenBuffering,
    logLevel,
    mountTime
  });
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const playbackRate = localPlaybackRate * globalPlaybackRate * (sequenceContext?.playbackRate ?? 1);
  const acceptableTimeShiftButLessThanDuration = (() => {
    if (mediaRef.current?.duration) {
      return Math.min(mediaRef.current.duration, acceptableTimeshift ?? DEFAULT_ACCEPTABLE_TIMESHIFT_WITH_AMPLIFICATION);
    }
    return acceptableTimeshift ?? DEFAULT_ACCEPTABLE_TIMESHIFT_WITH_AMPLIFICATION;
  })();
  const env = useRemotionEnvironment();
  useIsomorphicLayoutEffect6(() => {
    const playbackRateToSet = Math.max(0, playbackRate);
    if (mediaRef.current && mediaRef.current.defaultPlaybackRate !== playbackRateToSet) {
      mediaRef.current.defaultPlaybackRate = playbackRateToSet;
    }
    if (mediaRef.current && mediaRef.current.playbackRate !== playbackRateToSet) {
      mediaRef.current.playbackRate = playbackRateToSet;
    }
    if (mediaRef.current && mediaRef.current.preservesPitch !== preservePitch) {
      mediaRef.current.preservesPitch = preservePitch;
    }
  }, [mediaRef, playbackRate, preservePitch]);
  useIsomorphicLayoutEffect6(() => {
    const tagName = mediaType === "audio" ? "<Html5Audio>" : "<Html5Video>";
    const { current } = mediaRef;
    if (!current) {
      return;
    }
    if (!src) {
      throw new Error(`No 'src' attribute was passed to the ${tagName} element.`);
    }
    const isMediaTagBufferingOrStalled = isMediaTagBuffering || isBuffering();
    let pauseReason = null;
    if (!playing) {
      pauseReason = "not-playing";
    } else if (playerBuffering && !isMediaTagBufferingOrStalled) {
      pauseReason = "buffering";
    }
    if (!current.paused && pauseReason !== null) {
      playbackLogging({
        logLevel,
        tag: "pause",
        message: `Pausing ${current.src} because ${getPauseReason({
          reason: pauseReason,
          isPremounting,
          isPostmounting
        })}`,
        mountTime
      });
      current.pause();
    }
    const action = getMediaSyncAction({
      duration: current.duration,
      currentTime: current.currentTime,
      paused: current.paused,
      ended: current.ended,
      desiredUnclampedTime,
      mediaTagTime: mediaTagCurrentTime.current.time,
      rvcTime: rvcCurrentTime.current?.time ?? null,
      isVariableFpsVideo: Boolean(isVariableFpsVideoMap.current[src]),
      acceptableTimeShift: acceptableTimeShiftButLessThanDuration,
      lastSeekDueToShift: lastSeekDueToShift.current,
      playing,
      playbackRate,
      mediaTagBufferingOrStalled: isMediaTagBufferingOrStalled,
      playerBuffering,
      absoluteFrame,
      onlyWarnForMediaSeekingError,
      isPremounting,
      isPostmounting,
      pauseWhenBuffering,
      mediaType
    });
    if (action.type === "none") {
      return;
    }
    if (action.type === "seek-due-to-shift") {
      lastSeek.current = seek({
        mediaRef: current,
        time: action.shouldBeTime,
        logLevel,
        why: action.why,
        mountTime
      });
      lastSeekDueToShift.current = lastSeek.current;
      if (action.bufferUntilFirstFrame) {
        bufferUntilFirstFrame(action.shouldBeTime);
      }
      if (action.playReason !== null) {
        playAndHandleNotAllowedError({
          mediaRef,
          mediaType,
          onAutoPlayError,
          logLevel,
          mountTime,
          reason: action.playReason,
          isPlayer: env.isPlayer
        });
      }
      if (action.warnAboutNonSeekable) {
        warnAboutNonSeekableMedia(current, "console-error");
      }
      return;
    }
    if (action.type === "seek-if-not-playing") {
      if (action.why !== null) {
        lastSeek.current = seek({
          mediaRef: current,
          time: action.shouldBeTime,
          logLevel,
          why: action.why,
          mountTime
        });
      }
      return;
    }
    if (action.why !== null) {
      lastSeek.current = seek({
        mediaRef: current,
        time: action.shouldBeTime,
        logLevel,
        why: action.why,
        mountTime
      });
    }
    playAndHandleNotAllowedError({
      mediaRef,
      mediaType,
      onAutoPlayError,
      logLevel,
      mountTime,
      reason: action.playReason,
      isPlayer: env.isPlayer
    });
    if (action.bufferUntilFirstFrame) {
      bufferUntilFirstFrame(action.shouldBeTime);
    }
  }, [
    absoluteFrame,
    acceptableTimeShiftButLessThanDuration,
    bufferUntilFirstFrame,
    rvcCurrentTime,
    logLevel,
    desiredUnclampedTime,
    isBuffering,
    isMediaTagBuffering,
    mediaRef,
    mediaType,
    onlyWarnForMediaSeekingError,
    playbackRate,
    playerBuffering,
    playing,
    src,
    onAutoPlayError,
    isPremounting,
    isPostmounting,
    pauseWhenBuffering,
    mountTime,
    mediaTagCurrentTime,
    env.isPlayer
  ]);
};

// src/use-media-tag.ts

var useMediaTag = ({
  mediaRef,
  id,
  mediaType,
  onAutoPlayError,
  isPremounting,
  isPostmounting
}) => {
  const { audioAndVideoTags, isPlaying } = useTimelineContext();
  const { subscribePlaying } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  const isPlayingRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(isPlaying);
  isPlayingRef.current = isPlaying;
  const logLevel = useLogLevel();
  const mountTime = useMountTime();
  const env = useRemotionEnvironment();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const tag = {
      id,
      play: (reason) => {
        if (!isPlayingRef.current()) {
          return;
        }
        if (isPremounting || isPostmounting) {
          return;
        }
        return playAndHandleNotAllowedError({
          mediaRef,
          mediaType,
          onAutoPlayError,
          logLevel,
          mountTime,
          reason,
          isPlayer: env.isPlayer
        });
      }
    };
    audioAndVideoTags.current.push(tag);
    const unsubscribe = subscribePlaying((state) => {
      if (state.playing) {
        return;
      }
      const media = mediaRef.current;
      if (!media || media.paused) {
        return;
      }
      playbackLogging({
        logLevel,
        tag: "pause",
        message: `Pausing ${media.src} because Player is not playing`,
        mountTime
      });
      media.pause();
    });
    return () => {
      unsubscribe();
      audioAndVideoTags.current = audioAndVideoTags.current.filter((a) => a.id !== id);
    };
  }, [
    audioAndVideoTags,
    id,
    mediaRef,
    mediaType,
    onAutoPlayError,
    isPremounting,
    isPostmounting,
    logLevel,
    mountTime,
    env.isPlayer,
    subscribePlaying
  ]);
};

// src/volume-position-state.ts


var MediaVolumeContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  playerMuted: false,
  mediaVolume: 1
});
var SetMediaVolumeContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({
  setPlayerMuted: () => {
    throw new Error("default");
  },
  setMediaVolume: () => {
    throw new Error("default");
  }
});
var useResumeAudioOnUnmute = () => {
  const volume = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(MediaVolumeContext);
  const audioContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioContext);
  const audioTags = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioTagsContext);
  const { isPlaying } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetTimelineContext);
  const current = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({ volume, audioContext, audioTags });
  current.current = { volume, audioContext, audioTags };
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((update) => {
    const before = current.current.volume;
    if (!isPlaying() || !before.playerMuted && before.mediaVolume > 0) {
      update();
      return;
    }
    (0,react_dom__WEBPACK_IMPORTED_MODULE_2__.flushSync)(update);
    const after = current.current;
    if (after.volume.playerMuted || after.volume.mediaVolume === 0) {
      return;
    }
    after.audioContext?.resume();
    after.audioTags?.playAllAudios();
  }, [isPlaying]);
};
var useMediaVolumeState = () => {
  const { mediaVolume } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(MediaVolumeContext);
  const { setMediaVolume } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetMediaVolumeContext);
  const updateAndResume = useResumeAudioOnUnmute();
  const setVolume = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((volume) => updateAndResume(() => setMediaVolume(volume)), [setMediaVolume, updateAndResume]);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return [mediaVolume, setVolume];
  }, [mediaVolume, setVolume]);
};
var usePlayerMutedState = () => {
  const { playerMuted } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(MediaVolumeContext);
  const { setPlayerMuted } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SetMediaVolumeContext);
  const updateAndResume = useResumeAudioOnUnmute();
  const setMuted = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((muted) => updateAndResume(() => setPlayerMuted(muted)), [setPlayerMuted, updateAndResume]);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return [playerMuted, setMuted];
  }, [playerMuted, setMuted]);
};

// src/volume-prop.ts
var evaluateVolume = ({
  frame,
  volume,
  mediaVolume = 1
}) => {
  if (typeof volume === "number") {
    return volume * mediaVolume;
  }
  if (typeof volume === "undefined") {
    return Number(mediaVolume);
  }
  const evaluated = volume(frame) * mediaVolume;
  if (typeof evaluated !== "number") {
    throw new TypeError(`You passed in a a function to the volume prop but it did not return a number but a value of type ${typeof evaluated} for frame ${frame}`);
  }
  if (Number.isNaN(evaluated)) {
    throw new TypeError(`You passed in a function to the volume prop but it returned NaN for frame ${frame}.`);
  }
  if (!Number.isFinite(evaluated)) {
    throw new TypeError(`You passed in a function to the volume prop but it returned a non-finite number for frame ${frame}.`);
  }
  return Math.max(0, evaluated);
};

// src/volume-safeguard.ts
var warnAboutTooHighVolume = (volume) => {
  if (volume >= 100) {
    throw new Error(`Volume was set to ${volume}, but regular volume is 1, not 100. Did you forget to divide by 100? Set a volume of less than 100 to dismiss this error.`);
  }
};

// src/audio/use-media-audio-state.ts
var resolveMediaAudioState = ({
  muted,
  playerMuted,
  volume,
  isInsideFreeze,
  audioEnabled
}) => {
  const isMutedForTimeline = muted || isInsideFreeze;
  const isMutedForPlayback = isMutedForTimeline || playerMuted || volume !== null && volume <= 0;
  return {
    isMutedForTimeline,
    isMutedForPlayback,
    shouldUseAudio: audioEnabled && !isMutedForPlayback
  };
};
var useMediaAudioState = ({
  muted,
  volume,
  audioEnabled
}) => {
  const [playerMuted] = usePlayerMutedState();
  const isInsideFreeze = useIsInsideFreeze();
  return resolveMediaAudioState({
    muted,
    playerMuted,
    volume,
    isInsideFreeze,
    audioEnabled
  });
};

// src/audio/AudioForPreview.tsx

var AudioForDevelopmentForwardRefFunction = (props, ref) => {
  const [initialShouldPreMountAudioElements] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(props.shouldPreMountAudioTags);
  if (props.shouldPreMountAudioTags !== initialShouldPreMountAudioElements) {
    throw new Error("Cannot change the behavior for pre-mounting audio tags dynamically.");
  }
  const logLevel = useLogLevel();
  const {
    timelineId,
    userPreferredVolume,
    isMutedForPlayback,
    volume,
    muted,
    playbackRate,
    preservePitch,
    shouldPreMountAudioTags,
    src,
    onDuration,
    acceptableTimeShiftInSeconds,
    _remotionInternalNeedsDurationCalculation,
    _remotionInternalNativeLoopPassed,
    _remotionInternalStack,
    allowAmplificationDuringRender,
    name,
    pauseWhenBuffering,
    showInTimeline,
    loopVolumeCurveBehavior,
    crossOrigin,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    toneFrequency,
    useWebAudioApi,
    onError,
    onNativeError,
    audioStreamIndex,
    ...nativeProps
  } = props;
  const _propsValid = true;
  if (!_propsValid) {
    throw new Error("typecheck error");
  }
  if (!src) {
    throw new TypeError("No 'src' was passed to <Html5Audio>.");
  }
  const preloadedSrc = usePreload(src);
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  warnAboutTooHighVolume(userPreferredVolume);
  const crossOriginValue = getCrossOriginValue({
    crossOrigin,
    requestsVideoFrame: false,
    isClientSideRendering: false
  });
  const propsToPass = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      muted: isMutedForPlayback,
      src: preloadedSrc,
      loop: _remotionInternalNativeLoopPassed,
      crossOrigin: crossOriginValue,
      ...nativeProps
    };
  }, [
    _remotionInternalNativeLoopPassed,
    isMutedForPlayback,
    nativeProps,
    preloadedSrc,
    crossOriginValue
  ]);
  const {
    el: audioRef,
    getSource,
    cleanupOnMediaTagUnmount
  } = useSharedAudio({
    aud: propsToPass,
    premounting: Boolean(sequenceContext?.premounting)
  });
  useMediaPlayback({
    mediaRef: audioRef,
    src,
    mediaType: "audio",
    playbackRate: playbackRate ?? 1,
    preservePitch,
    onlyWarnForMediaSeekingError: false,
    acceptableTimeshift: acceptableTimeShiftInSeconds ?? null,
    isPremounting: Boolean(sequenceContext?.premounting),
    isPostmounting: Boolean(sequenceContext?.postmounting),
    pauseWhenBuffering,
    onAutoPlayError: null
  });
  useMediaTag({
    id: timelineId,
    isPostmounting: Boolean(sequenceContext?.postmounting),
    isPremounting: Boolean(sequenceContext?.premounting),
    mediaRef: audioRef,
    mediaType: "audio",
    onAutoPlayError: null
  });
  useVolume({
    logLevel,
    mediaRef: audioRef,
    getSource,
    volume: userPreferredVolume,
    shouldUseWebAudioApi: useWebAudioApi ?? false
  });
  const effectToUse = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
  effectToUse(() => {
    return scheduleMediaSourceCleanup.bind(null, cleanupOnMediaTagUnmount);
  }, [cleanupOnMediaTagUnmount]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(ref, () => {
    return audioRef.current;
  }, [audioRef]);
  useMediaDuration(audioRef, onDuration, src, true);
  if (initialShouldPreMountAudioElements) {
    return null;
  }
  const audio = /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("audio", {
    ref: audioRef,
    preload: "metadata",
    crossOrigin: crossOriginValue,
    ...propsToPass
  });
  return audio;
};
var AudioForPreviewContent = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(AudioForDevelopmentForwardRefFunction);
var AudioForPreviewRefForwardingFunction = (props, ref) => {
  const {
    volume,
    muted,
    playbackRate,
    src,
    name,
    _remotionInternalStack,
    showInTimeline,
    loopVolumeCurveBehavior
  } = props;
  const [timelineId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const { isStudio } = useRemotionEnvironment();
  const [mediaVolume] = useMediaVolumeState();
  const volumePropFrame = useFrameForVolumeProp(loopVolumeCurveBehavior ?? "repeat");
  const userPreferredVolume = evaluateVolume({
    frame: volumePropFrame,
    volume,
    mediaVolume
  });
  const { isMutedForTimeline, isMutedForPlayback } = useMediaAudioState({
    muted: muted ?? false,
    volume: userPreferredVolume,
    audioEnabled: true
  });
  const getStack = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    return _remotionInternalStack ?? null;
  }, [_remotionInternalStack]);
  const { registration } = useMediaInTimelineRegistration({
    loopVolumeCurveBehavior: loopVolumeCurveBehavior ?? "repeat",
    src,
    mediaType: "audio",
    playbackRate: playbackRate ?? 1,
    displayName: name ?? null,
    id: timelineId,
    getStack,
    showInTimeline,
    premountDisplay: sequenceContext?.premountDisplay ?? null,
    postmountDisplay: sequenceContext?.postmountDisplay ?? null,
    loopDisplay: undefined,
    documentationLink: "https://www.remotion.dev/docs/html5-audio",
    muted: isMutedForTimeline
  });
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => isStudio || registration !== null ? {
    type: "sequence",
    id: timelineId,
    value: registration,
    outlineChildrenRef: null
  } : null, [isStudio, registration, timelineId]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CommittedMetadataProvider, {
    value: null,
    _remotionCommitMetadata: metadata,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContent, {
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AudioForPreviewContent, {
        ...props,
        ref,
        timelineId,
        userPreferredVolume,
        isMutedForPlayback
      })
    })
  });
};
var AudioForPreview = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(AudioForPreviewRefForwardingFunction);

// src/audio/AudioForRendering.tsx


var AudioForRenderingRefForwardingFunction = (props, ref) => {
  const audioRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const {
    registerRenderAsset,
    unregisterRenderAsset,
    volume: volumeProp,
    playbackRate,
    allowAmplificationDuringRender,
    onDuration,
    toneFrequency,
    _remotionInternalNeedsDurationCalculation,
    _remotionInternalNativeLoopPassed,
    acceptableTimeShiftInSeconds,
    name,
    onNativeError,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    loopVolumeCurveBehavior,
    pauseWhenBuffering,
    audioStreamIndex,
    preservePitch,
    ...nativeProps
  } = props;
  const absoluteFrame = useTimelinePosition();
  const volumePropFrame = useFrameForVolumeProp(loopVolumeCurveBehavior ?? "repeat");
  const frame = useCurrentFrame();
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const sequencePlaybackRate = sequenceContext?.playbackRate ?? 1;
  const audioStartFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(Html5MediaTrimContext);
  const { delayRender, continueRender } = useDelayRender();
  const id = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => `audio-${(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .random2 */ .Wy)(props.src ?? "")}-${sequenceContext?.relativeFrom}-${sequenceContext?.cumulatedFrom}-${sequenceContext?.durationInFrames}`, [
    props.src,
    sequenceContext?.relativeFrom,
    sequenceContext?.cumulatedFrom,
    sequenceContext?.durationInFrames
  ]);
  const volume = evaluateVolume({
    volume: volumeProp,
    frame: volumePropFrame,
    mediaVolume: 1
  });
  warnAboutTooHighVolume(volume);
  const audioEnabled = useAudioEnabled();
  const { shouldUseAudio } = useMediaAudioState({
    muted: props.muted ?? false,
    volume,
    audioEnabled
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(ref, () => {
    return audioRef.current;
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!props.src) {
      throw new Error("No src passed");
    }
    if (!shouldUseAudio) {
      return;
    }
    registerRenderAsset({
      type: "audio",
      src: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(props.src),
      id,
      frame: absoluteFrame,
      volume,
      mediaFrame: audioStartFrame + (frame - audioStartFrame) / sequencePlaybackRate,
      playbackRate: (props.playbackRate ?? 1) * sequencePlaybackRate,
      toneFrequency: toneFrequency ?? 1,
      audioStartFrame,
      audioStreamIndex: audioStreamIndex ?? 0,
      preservePitch: preservePitch ?? true
    });
    return () => unregisterRenderAsset(id);
  }, [
    shouldUseAudio,
    props.src,
    registerRenderAsset,
    absoluteFrame,
    id,
    unregisterRenderAsset,
    volume,
    volumePropFrame,
    frame,
    playbackRate,
    props.playbackRate,
    toneFrequency,
    audioStartFrame,
    sequencePlaybackRate,
    audioStreamIndex,
    preservePitch
  ]);
  const { src } = props;
  const needsToRenderAudioTag = ref || _remotionInternalNeedsDurationCalculation;
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (window.process?.env?.NODE_ENV === "test") {
      return;
    }
    if (!needsToRenderAudioTag) {
      return;
    }
    const newHandle = delayRender("Loading <Html5Audio> duration with src=" + src, {
      retries: delayRenderRetries ?? undefined,
      timeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? undefined
    });
    const { current } = audioRef;
    const didLoad = () => {
      if (current?.duration) {
        onDuration(current.src, current.duration);
      }
      continueRender(newHandle);
    };
    if (current?.duration) {
      onDuration(current.src, current.duration);
      continueRender(newHandle);
    } else {
      current?.addEventListener("loadedmetadata", didLoad, { once: true });
    }
    return () => {
      current?.removeEventListener("loadedmetadata", didLoad);
      continueRender(newHandle);
    };
  }, [
    src,
    onDuration,
    needsToRenderAudioTag,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    continueRender,
    delayRender
  ]);
  if (!needsToRenderAudioTag) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("audio", {
    ref: audioRef,
    ...nativeProps,
    onError: onNativeError
  });
};
var MemoAudioForRendering = react__WEBPACK_IMPORTED_MODULE_1__.memo((0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(AudioForRenderingRefForwardingFunction));
var AudioForRendering = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((props, ref) => {
  const { registerRenderAsset, unregisterRenderAsset } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(RenderAssetManager);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MemoAudioForRendering, {
    ...props,
    ref,
    registerRenderAsset,
    unregisterRenderAsset
  });
});

// src/audio/html5-audio.tsx

var AudioRefForwardingFunction = (props, ref) => {
  const audioTagsContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioTagsContext);
  const propsWithFreeze = props;
  const {
    startFrom,
    endAt,
    trimBefore,
    trimAfter,
    durationInFrames,
    name,
    _remotionInternalStack,
    pauseWhenBuffering,
    showInTimeline,
    onError: onRemotionError,
    freeze,
    ...otherProps
  } = propsWithFreeze;
  const { loop, freeze: _freeze, ...propsOtherThanLoop } = propsWithFreeze;
  const { fps } = useVideoConfig();
  const environment = useRemotionEnvironment();
  const shouldPauseWhenBuffering = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .resolveV5Default */ .pp)(pauseWhenBuffering);
  if (environment.isClientSideRendering) {
    throw new Error("<Html5Audio> is not supported in @remotion/web-renderer. Use <Audio> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");
  }
  if (typeof freeze !== "undefined") {
    throw new TypeError('The "freeze" prop is not supported on <Html5Audio />. Use <Sequence freeze={...}> to freeze media playback.');
  }
  const { durations, setDurations } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DurationsContext);
  if (typeof props.src !== "string") {
    throw new TypeError(`The \`<Html5Audio>\` tag requires a string for \`src\`, but got ${JSON.stringify(props.src)} instead.`);
  }
  const preloadedSrc = usePreload(props.src);
  const onError = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((e) => {
    console.log(e.currentTarget.error);
    const errMessage = `Could not play audio with src ${preloadedSrc}: ${e.currentTarget.error}. See https://remotion.dev/docs/media-playback-error for help.`;
    if (loop) {
      if (onRemotionError) {
        onRemotionError(new Error(errMessage));
        return;
      }
      cancelRender(new Error(errMessage));
    } else {
      onRemotionError?.(new Error(errMessage));
      console.warn(errMessage);
    }
  }, [loop, onRemotionError, preloadedSrc]);
  const onDuration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => onMediaDuration.bind(null, setDurations), [setDurations]);
  const durationFetched = durations[(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(preloadedSrc)] ?? durations[(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(props.src)];
  validateMediaTrimProps({ startFrom, endAt, trimBefore, trimAfter });
  if (durationInFrames !== undefined) {
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(durationInFrames, {
      component: "of the <Html5Audio /> component",
      allowFloats: true
    });
  }
  const { trimBeforeValue, trimAfterValue } = resolveTrimProps({
    startFrom,
    endAt,
    trimBefore,
    trimAfter
  });
  const effectiveTrimAfter = getMediaTrimAfter({
    durationInFrames,
    trimAfter: trimAfterValue,
    trimBefore: trimBeforeValue
  });
  const loopDuration = effectiveTrimAfter ?? (durationFetched === undefined ? undefined : durationFetched * fps);
  if (loop && loopDuration !== undefined) {
    if (!Number.isFinite(loopDuration)) {
      return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5Audio, {
        ...propsOtherThanLoop,
        ref,
        _remotionInternalNativeLoopPassed: true
      });
    }
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Loop, {
      layout: "none",
      durationInFrames: calculateMediaDuration({
        trimAfter: effectiveTrimAfter,
        mediaDurationInFrames: loopDuration,
        playbackRate: props.playbackRate ?? 1,
        trimBefore: trimBeforeValue
      }),
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5Audio, {
        ...propsOtherThanLoop,
        ref,
        _remotionInternalNativeLoopPassed: true
      })
    });
  }
  if (typeof trimBeforeValue !== "undefined" || typeof effectiveTrimAfter !== "undefined") {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5MediaTrimContext.Provider, {
      value: trimBeforeValue ?? 0,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
        layout: "none",
        from: 0 - (trimBeforeValue ?? 0),
        showInTimeline: false,
        durationInFrames: effectiveTrimAfter === undefined ? undefined : (trimBeforeValue ?? 0) + (effectiveTrimAfter - (trimBeforeValue ?? 0)) / (props.playbackRate ?? 1),
        name,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5Audio, {
          _remotionInternalNeedsDurationCalculation: Boolean(loop),
          pauseWhenBuffering: shouldPauseWhenBuffering,
          ...otherProps,
          ref
        })
      })
    });
  }
  validateMediaProps({
    playbackRate: props.playbackRate,
    preservePitch: props.preservePitch,
    volume: props.volume
  }, "Html5Audio");
  if (environment.isRendering) {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AudioForRendering, {
      onDuration,
      ...props,
      ref,
      onNativeError: onError,
      _remotionInternalNeedsDurationCalculation: Boolean(loop)
    });
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AudioForPreview, {
    _remotionInternalNativeLoopPassed: props._remotionInternalNativeLoopPassed ?? false,
    _remotionInternalStack: _remotionInternalStack ?? null,
    shouldPreMountAudioTags: audioTagsContext !== null && audioTagsContext.numberOfAudioTags > 0,
    ...props,
    ref,
    onNativeError: onError,
    onDuration,
    pauseWhenBuffering: shouldPauseWhenBuffering,
    _remotionInternalNeedsDurationCalculation: Boolean(loop),
    showInTimeline: showInTimeline ?? true
  });
};
var Html5Audio = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(AudioRefForwardingFunction);
addSequenceStackTraces(Html5Audio);
var Audio = Html5Audio;
// src/effects/Solid.tsx


// src/use-release-canvas.ts

var useReleaseCanvas = (canvasOrRef) => {
  const activeCanvas = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const canvas = canvasOrRef && "current" in canvasOrRef ? canvasOrRef.current : canvasOrRef;
    if (!canvas) {
      return;
    }
    activeCanvas.current = canvas;
    return () => {
      activeCanvas.current = null;
      queueMicrotask(() => {
        if (!canvas.isConnected && activeCanvas.current !== canvas) {
          canvas.width = 0;
          canvas.height = 0;
        }
      });
    };
  }, [canvasOrRef]);
};

// src/effects/Solid.tsx

var resolveSolidPixelDensity = (pixelDensity) => {
  if (pixelDensity === undefined) {
    return 1;
  }
  if (typeof pixelDensity !== "number" || !Number.isFinite(pixelDensity) || pixelDensity <= 0) {
    throw new Error(`<Solid>: \`pixelDensity\` must be a positive finite number. Received: ${String(pixelDensity)}.`);
  }
  return pixelDensity;
};
var solidSchema = {
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
  color: {
    type: "color",
    default: "transparent",
    description: "Color"
  },
  width: {
    type: "number",
    min: 1,
    step: 1,
    default: 1920,
    description: "Width",
    hiddenFromList: false
  },
  height: {
    type: "number",
    min: 1,
    step: 1,
    default: 1080,
    description: "Height",
    hiddenFromList: false
  },
  pixelDensity: {
    type: "number",
    min: 1,
    max: 3,
    step: 0.1,
    default: 1,
    description: "Pixel density",
    hiddenFromList: false
  },
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm
};
var SolidInner = ({
  color,
  width,
  height,
  effects = [],
  effectsOutputSize = null,
  className,
  style,
  pixelDensity,
  overrideId,
  runtimeValues,
  videoConfigValues,
  reference,
  canvasProps
}) => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const reportRenderError = useReportRenderError();
  const resolvedPixelDensity = resolveSolidPixelDensity(pixelDensity);
  const canvasWidth = Math.ceil(width * resolvedPixelDensity);
  const canvasHeight = Math.ceil(height * resolvedPixelDensity);
  const [outputCanvas, setOutputCanvas] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const memoizedEffects = useMemoizedEffects({
    effects,
    overrideId: overrideId ?? null,
    runtimeValues,
    videoConfigValues
  });
  const sourceCanvas = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (typeof document === "undefined") {
      return null;
    }
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    return canvas;
  }, []);
  const chainState = useEffectChainState(effectsOutputSize);
  useReleaseCanvas(outputCanvas);
  const canvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((canvas) => {
    setOutputCanvas(canvas);
    if (typeof reference === "function") {
      reference(canvas);
    } else if (reference) {
      reference.current = canvas;
    }
  }, [reference]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!outputCanvas || !sourceCanvas) {
      return;
    }
    const handle = delayRender("Solid effect chain");
    if (!chainState) {
      continueRender(handle);
      return () => {
        continueRender(handle);
      };
    }
    let cancelled = false;
    try {
      const ctx = sourceCanvas.getContext("2d", { colorSpace: "srgb" });
      if (!ctx) {
        throw new Error("Failed to acquire 2D context for <Solid> source");
      }
      ctx.clearRect(0, 0, 1, 1);
      if (color !== undefined) {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
      }
      runEffectChain({
        state: chainState.get(canvasWidth, canvasHeight),
        source: sourceCanvas,
        effects: memoizedEffects,
        output: outputCanvas,
        width: canvasWidth,
        height: canvasHeight
      }).then((completed) => {
        if (completed && !cancelled) {
          continueRender(handle);
        }
      }).catch((err) => {
        if (!cancelled)
          reportRenderError(err);
      });
    } catch (error) {
      continueRender(handle);
      cancelRender(error);
    }
    return () => {
      cancelled = true;
      continueRender(handle);
    };
  }, [
    color,
    outputCanvas,
    sourceCanvas,
    chainState,
    canvasWidth,
    canvasHeight,
    delayRender,
    continueRender,
    cancelRender,
    reportRenderError,
    memoizedEffects
  ]);
  const canvasStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      width,
      height,
      ...style ?? {}
    };
  }, [height, style, width]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("canvas", {
    ...canvasProps,
    ref: canvasRef,
    width: canvasWidth,
    height: canvasHeight,
    className,
    style: canvasStyle
  });
};
var SolidOuter = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({
  effects = [],
  effectsOutputSize = null,
  controls,
  color,
  height,
  width,
  className,
  durationInFrames,
  style,
  name,
  from,
  premountFor,
  postmountFor,
  styleWhilePremounted,
  styleWhilePostmounted,
  trimBefore,
  playbackRate,
  loop,
  freeze,
  hidden,
  showInTimeline,
  pixelDensity,
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  ...props
}, ref) => {
  const memoizedEffectDefinitions = useMemoizedEffectDefinitions(effects);
  const actualRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const videoEnabled = useVideoEnabled();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(ref, () => {
    return videoEnabled ? actualRef.current : null;
  }, [videoEnabled]);
  const {
    effectivePremountFor,
    effectivePostmountFor,
    freezeFrame,
    isPremountingOrPostmounting,
    premountingActive,
    postmountingActive,
    premountingStyle
  } = usePremounting({
    from: from ?? 0,
    durationInFrames: resolveSequenceDuration({
      durationInFrames,
      playbackRate,
      loop
    }),
    premountFor: premountFor ?? null,
    postmountFor: postmountFor ?? null,
    style: style ?? null,
    styleWhilePremounted: styleWhilePremounted ?? null,
    styleWhilePostmounted: styleWhilePostmounted ?? null,
    hideWhilePremounted: "opacity"
  });
  const croppedStyle = useCropStyle({
    cropLeft,
    cropRight,
    cropTop,
    cropBottom,
    style: premountingStyle,
    componentName: "<Solid />"
  });
  if (!videoEnabled) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freezeFrame,
    active: isPremountingOrPostmounting,
    _remotionInternalIsPremounting: premountingActive,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
      layout: "none",
      from,
      trimBefore,
      playbackRate,
      loop,
      freeze,
      hidden,
      showInTimeline,
      controls,
      _remotionInternalEffects: memoizedEffectDefinitions,
      durationInFrames,
      name: name ?? "<Solid>",
      documentationLink: "https://www.remotion.dev/docs/solid",
      ...props,
      _remotionInternalPremountDisplay: effectivePremountFor || null,
      _remotionInternalPostmountDisplay: effectivePostmountFor || null,
      _remotionInternalIsPremounting: premountingActive,
      _remotionInternalIsPostmounting: postmountingActive,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContent, {
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SolidInner, {
          canvasProps: getCanvasPropsFromSequenceProps(props),
          reference: actualRef,
          videoConfigValues: controls?.videoConfigValues ?? null,
          overrideId: controls?.overrideId ?? null,
          runtimeValues: controls?.runtimeValues ?? null,
          color,
          height,
          width,
          className,
          style: croppedStyle ?? undefined,
          effects,
          effectsOutputSize,
          pixelDensity
        })
      })
    })
  });
});
var Solid = withInteractivitySchema({
  Component: SolidOuter,
  componentName: "<Solid>",
  componentIdentity: "dev.remotion.remotion.Solid",
  schema: solidSchema,
  supportsEffects: true
});
Solid.displayName = "Solid";
addSequenceStackTraces(Solid);
// src/HtmlInCanvas.tsx


// src/can-premount-in-html-in-canvas.ts
var canPremountInHtmlInCanvas = () => {
  if (typeof navigator === "undefined") {
    return false;
  }
  const chromeVersion = navigator.userAgent.match(/(?:Chrome|Chromium)\/(\d+)\.(\d+)\.(\d+)\.(\d+)/);
  if (!chromeVersion) {
    return false;
  }
  const minimumVersion = [158, 0, 8127, 2];
  const version = chromeVersion.slice(1).map(Number);
  for (let i = 0;i < minimumVersion.length; i++) {
    if (version[i] !== minimumVersion[i]) {
      return version[i] > minimumVersion[i];
    }
  }
  return true;
};

// src/effects/effect-canvas-geometries.ts
var effectCanvasGeometries = new WeakMap;

// src/HtmlInCanvasAncestorContext.ts

var HtmlInCanvasAncestorContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);

// src/HtmlInCanvasFallback.tsx

var HtmlInCanvasFallback = ({ children, style, label, title = "HTML-in-canvas is not available" }) => {
  const currentScale = useCurrentScale({ dontThrowIfOutsideOfRemotion: true });
  const scale = currentScale > 0 ? currentScale : 1;
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    style: { position: "relative", ...style },
    children: [
      children,
      /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "css-reset",
        style: {
          position: "absolute",
          top: 8 / scale,
          right: 8 / scale,
          zIndex: 1000,
          transform: `scale(${1 / scale})`,
          transformOrigin: "top right",
          maxWidth: `calc(${scale * 100}% - 16px)`,
          padding: "8px 10px",
          borderRadius: 6,
          border: "1px solid #7f3540",
          backgroundColor: "#2b171c",
          boxShadow: "0 2px 8px #0003",
          pointerEvents: "none",
          textAlign: "left"
        },
        children: [
          /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            style: {
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 12,
              fontWeight: 600,
              lineHeight: 1.5,
              color: "#ffabb5"
            },
            children: title
          }),
          /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            style: {
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 11,
              fontWeight: 400,
              lineHeight: 1.5,
              color: "#e8bdc3"
            },
            children: label
          })
        ]
      })
    ]
  });
};

// src/HtmlInCanvas.tsx

var transferredOffscreenCanvases = new WeakMap;
var getTransferredOffscreenCanvas = (canvas) => {
  const existing = transferredOffscreenCanvases.get(canvas);
  if (existing) {
    return existing;
  }
  const offscreen = canvas.transferControlToOffscreen();
  transferredOffscreenCanvases.set(canvas, offscreen);
  return offscreen;
};
var cachedSupport = null;
var isHtmlInCanvasSupported = () => {
  if (cachedSupport !== null) {
    return cachedSupport;
  }
  if (typeof document === "undefined") {
    return false;
  }
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  cachedSupport = typeof ctx?.drawElementImage === "function" && typeof canvas.requestPaint === "function" && typeof canvas.captureElementImage === "function" && "transferControlToOffscreen" in HTMLCanvasElement.prototype;
  return cachedSupport;
};
var MINIMUM_CHROME_VERSION_FOR_NESTED_HTML_IN_CANVAS = 157;
var isHtmlInCanvasNestingSupported = () => {
  if (!isHtmlInCanvasSupported() || typeof navigator === "undefined") {
    return false;
  }
  const chromeVersion = navigator.userAgent.match(/(?:Chrome|Chromium)\/(\d+)/)?.[1];
  return chromeVersion !== undefined && Number(chromeVersion) >= MINIMUM_CHROME_VERSION_FOR_NESTED_HTML_IN_CANVAS;
};
var HTML_IN_CANVAS_UNSUPPORTED_MESSAGE = "HTML in Canvas requires Chrome 149 or newer with Canvas Draw Element enabled at chrome://flags/#canvas-draw-element.";
var getHtmlInCanvasUnsupportedMessage = () => {
  if (typeof document === "undefined") {
    return `HTML in Canvas is unavailable because there is no browser document. ${HTML_IN_CANVAS_UNSUPPORTED_MESSAGE}`;
  }
  const userAgent = typeof navigator === "undefined" ? "" : navigator.userAgent;
  const chromiumVersion = userAgent.match(/(?:Chrome|Chromium)\/(\d+)/)?.[1];
  let browser = "this browser";
  if (userAgent.includes("Edg/")) {
    browser = "Microsoft Edge";
  } else if (userAgent.includes("Chromium/")) {
    browser = "Chromium";
  } else if (chromiumVersion) {
    browser = "Chrome";
  } else if (userAgent.includes("Firefox/")) {
    browser = "Firefox";
  } else if (userAgent.includes("Safari/")) {
    browser = "Safari";
  }
  if (chromiumVersion && Number(chromiumVersion) >= 149) {
    const flagUrl = browser === "Microsoft Edge" ? "edge://flags/#canvas-draw-element" : "chrome://flags/#canvas-draw-element";
    return `HTML in Canvas is unavailable. Enable Canvas Draw Element at ${flagUrl} and fully restart ${browser}.`;
  }
  if (chromiumVersion) {
    return `HTML in Canvas is not supported in ${browser} ${chromiumVersion}. Use a Chromium-based browser running version 149 or newer.`;
  }
  return `HTML in Canvas is not supported in ${browser}. Use Chrome 149 or newer.`;
};
function assertHtmlInCanvasDimensions(width, height) {
  if (typeof width !== "number" || typeof height !== "number") {
    throw new Error(`HtmlInCanvas: \`width\` and \`height\` must be numbers. Received width=${String(width)}, height=${String(height)}.`);
  }
  if (!Number.isInteger(width) || width <= 0) {
    throw new Error(`HtmlInCanvas: \`width\` must be a positive integer. Received: ${String(width)}.`);
  }
  if (!Number.isInteger(height) || height <= 0) {
    throw new Error(`HtmlInCanvas: \`height\` must be a positive integer. Received: ${String(height)}.`);
  }
}
function resolveHtmlInCanvasPixelDensity(pixelDensity) {
  if (pixelDensity === undefined) {
    return 1;
  }
  if (typeof pixelDensity !== "number" || !Number.isFinite(pixelDensity) || pixelDensity <= 0) {
    throw new Error(`HtmlInCanvas: \`pixelDensity\` must be a positive finite number. Received: ${String(pixelDensity)}.`);
  }
  return pixelDensity;
}
var isMissingPaintRecordError = (error) => {
  return error instanceof DOMException && error.name === "InvalidStateError";
};
var missingPaintRecordMessage = "HtmlInCanvas: Expected the element to be inside the viewport during rendering, but Chrome had no cached paint record for it.";
var resizePaintTarget = ({
  target,
  width,
  height
}) => {
  if (target.width !== width) {
    target.width = width;
  }
  if (target.height !== height) {
    target.height = height;
  }
};
var defaultOnPaint = ({
  canvas,
  elementImage
}) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Failed to acquire 2D context for <HtmlInCanvas> canvas");
  }
  ctx.reset();
  ctx.drawElementImage(elementImage, 0, 0);
};
var useHtmlInCanvasUnsupportedMessage = () => {
  const ancestorPaintState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(HtmlInCanvasAncestorContext);
  if (!isHtmlInCanvasSupported()) {
    return getHtmlInCanvasUnsupportedMessage();
  }
  if (ancestorPaintState && !isHtmlInCanvasNestingSupported()) {
    return `Nested <HtmlInCanvas> components require Chrome ${MINIMUM_CHROME_VERSION_FOR_NESTED_HTML_IN_CANVAS} or newer with HTML-in-canvas enabled.`;
  }
  return null;
};
var HtmlInCanvasContent = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({
  width,
  height,
  growBounds,
  effects,
  effectsOutputSize,
  children,
  canvasSiblings,
  onPaint,
  onInit,
  pixelDensity,
  controls,
  style,
  renderFrame
}, ref) => {
  const ancestorPaintState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(HtmlInCanvasAncestorContext);
  const inheritedPremountInSeconds = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DefaultPremountContext);
  const canPremount = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(canPremountInHtmlInCanvas, []);
  if (ancestorPaintState && !isHtmlInCanvasNestingSupported()) {
    throw new Error(`Nested <HtmlInCanvas> components require Chrome ${MINIMUM_CHROME_VERSION_FOR_NESTED_HTML_IN_CANVAS} or newer with HTML-in-canvas enabled.`);
  }
  const resolvedPixelDensity = resolveHtmlInCanvasPixelDensity(pixelDensity);
  const canvasWidth = Math.ceil(width * resolvedPixelDensity);
  const canvasHeight = Math.ceil(height * resolvedPixelDensity);
  const canvasSizeKey = `${canvasWidth}x${canvasHeight}@${resolvedPixelDensity}`;
  const committedCanvasSizeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(canvasSizeKey);
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const reportRenderError = useReportRenderError();
  const { isClientSideRendering, isRendering } = useRemotionEnvironment();
  const canRetryMissingPaintRecord = !isRendering || isClientSideRendering;
  const usesDirectLayoutCanvas = onPaint === undefined && onInit === undefined;
  const paintTargetMode = ancestorPaintState ? "copied" : usesDirectLayoutCanvas ? "direct" : isRendering ? "copied" : "transferred";
  if (!isHtmlInCanvasSupported()) {
    cancelRender(new Error(getHtmlInCanvasUnsupportedMessage()));
  }
  const canvas2dRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const outputCanvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const paintTargetRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const divRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const paintState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    const state = {
      pendingChildren: 0,
      generation: 0,
      release: null,
      blockPaint: () => {
        state.pendingChildren++;
        state.generation++;
        if (state.release === null) {
          const handle = delayRender("waiting for nested HtmlInCanvas paint");
          const releaseAncestor = ancestorPaintState?.blockPaint();
          state.release = () => {
            continueRender(handle);
            releaseAncestor?.();
          };
        }
        let released = false;
        return () => {
          if (released) {
            return;
          }
          released = true;
          state.pendingChildren--;
          if (state.pendingChildren === 0) {
            canvas2dRef.current?.requestPaint?.();
          }
        };
      }
    };
    return state;
  }, [continueRender, delayRender, ancestorPaintState]);
  const setVisibleCanvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((node) => {
    if (paintTargetMode === "copied") {
      outputCanvasRef.current = node;
    } else {
      canvas2dRef.current = node;
    }
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  }, [ref, paintTargetMode]);
  const effectWidth = effectsOutputSize?.width;
  const effectHeight = effectsOutputSize?.height;
  const effectGeometry = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (growBounds === 0 && (effectWidth ?? canvasWidth) * height === (effectHeight ?? canvasHeight) * width) {
      return null;
    }
    const textureWidth = effectWidth === undefined ? canvasWidth : Math.ceil(effectWidth * width / (width - 2 * growBounds));
    const textureHeight = effectHeight === undefined ? canvasHeight : Math.ceil(effectHeight * height / (height - 2 * growBounds));
    const x = growBounds * textureWidth / width;
    const y = growBounds * textureHeight / height;
    return {
      width: textureWidth,
      height: textureHeight,
      contentRect: {
        x,
        y,
        width: textureWidth - 2 * x,
        height: textureHeight - 2 * y
      }
    };
  }, [
    canvasWidth,
    canvasHeight,
    width,
    height,
    growBounds,
    effectWidth,
    effectHeight
  ]);
  const chainState = useEffectChainState(effectsOutputSize, effectGeometry);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const visibleCanvas = paintTargetMode === "copied" ? outputCanvasRef.current : canvas2dRef.current;
    if (!visibleCanvas || effectGeometry === null) {
      return;
    }
    effectCanvasGeometries.set(visibleCanvas, effectGeometry);
    return () => {
      effectCanvasGeometries.delete(visibleCanvas);
    };
  }, [effectGeometry, paintTargetMode]);
  const memoizedEffects = useMemoizedEffects({
    effects,
    overrideId: controls?.overrideId ?? null,
    runtimeValues: controls?.runtimeValues ?? null,
    videoConfigValues: controls?.videoConfigValues ?? null
  });
  const effectsRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(memoizedEffects);
  effectsRef.current = memoizedEffects;
  const onPaintRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(onPaint);
  onPaintRef.current = onPaint;
  const onInitRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(onInit);
  onInitRef.current = onInit;
  const initializedSizeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const onInitCleanupRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const unmountedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const pendingPaintReleases = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Set);
  const paintOwnerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({ reportRenderError, retired: false });
  const initializingOwnerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const effectScratchCanvasesRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const resizeSnapshotRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const previousBitmapPaddingRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(0);
  const paintingTargets = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new WeakMap);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const owner = { reportRenderError, retired: false };
    paintOwnerRef.current = owner;
    const paintReleases = pendingPaintReleases.current;
    const paintTargets = paintingTargets.current;
    return () => {
      owner.retired = true;
      if (initializingOwnerRef.current === owner) {
        initializingOwnerRef.current = null;
        initializedSizeRef.current = null;
      }
      for (const release of paintReleases)
        release();
      const target = paintTargetRef.current;
      if (target && paintTargets.get(target)?.owner === owner)
        paintTargets.delete(target);
    };
  }, [reportRenderError]);
  const onPaintCb = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(async () => {
    const owner = paintOwnerRef.current;
    if (owner.retired || owner.reportRenderError !== reportRenderError)
      return;
    const isCurrentOwner = () => paintOwnerRef.current === owner && !owner.retired;
    if (isRendering && paintState.pendingChildren > 0) {
      return;
    }
    const childrenGeneration = paintState.generation;
    const element = divRef.current;
    if (!element) {
      throw new Error("Canvas or scene element not found");
    }
    const paintTarget = paintTargetRef.current;
    if (!paintTarget) {
      throw new Error("HtmlInCanvas: paint target is not ready because the canvas is remounting");
    }
    const inProgress = paintingTargets.current.get(paintTarget);
    const serializePaint = isRendering || onInitRef.current !== undefined;
    if (serializePaint && inProgress) {
      inProgress.repaint = true;
      return;
    }
    const painting = { repaint: false, owner };
    if (serializePaint) {
      paintingTargets.current.set(paintTarget, painting);
    }
    resizePaintTarget({
      target: paintTarget,
      width: canvasWidth,
      height: canvasHeight
    });
    const releaseAncestor = isRendering ? ancestorPaintState?.blockPaint() : null;
    let canReleasePaint = false;
    let handle = null;
    const releasePaint = () => {
      if (handle !== null) {
        continueRender(handle);
        handle = null;
      }
      releaseAncestor?.();
      pendingPaintReleases.current.delete(releasePaint);
    };
    try {
      const placeholderCanvas = canvas2dRef.current;
      if (!placeholderCanvas) {
        throw new Error("Canvas not found");
      }
      const outputCanvas = outputCanvasRef.current;
      handle = delayRender("onPaint");
      pendingPaintReleases.current.add(releasePaint);
      if (initializedSizeRef.current !== canvasSizeKey) {
        onInitCleanupRef.current?.();
        onInitCleanupRef.current = null;
        initializedSizeRef.current = null;
        const currentOnInit = onInitRef.current;
        if (!currentOnInit) {
          initializedSizeRef.current = canvasSizeKey;
        } else {
          let initImage;
          try {
            initImage = placeholderCanvas.captureElementImage(element);
          } catch (error) {
            if (isMissingPaintRecordError(error) && canRetryMissingPaintRecord) {
              canReleasePaint = true;
              releasePaint();
              return;
            }
            if (isMissingPaintRecordError(error)) {
              throw new Error(missingPaintRecordMessage);
            }
            throw error;
          }
          initializedSizeRef.current = canvasSizeKey;
          try {
            if (paintTarget instanceof HTMLCanvasElement) {
              throw new Error("HtmlInCanvas: onInit requires an OffscreenCanvas paint target");
            }
            initializingOwnerRef.current = owner;
            const cleanup = await currentOnInit({
              canvas: paintTarget,
              element,
              elementImage: initImage,
              pixelDensity: resolvedPixelDensity
            });
            if (typeof cleanup !== "function") {
              throw new Error("HtmlInCanvas: when `onInit` is provided, it must return a cleanup function, or a Promise that resolves to one.");
            }
            if (!isCurrentOwner() || unmountedRef.current || paintTargetRef.current !== paintTarget || committedCanvasSizeRef.current !== canvasSizeKey) {
              cleanup();
              if (initializingOwnerRef.current === owner && paintTargetRef.current === paintTarget) {
                initializingOwnerRef.current = null;
                initializedSizeRef.current = null;
              }
              painting.repaint = true;
              releasePaint();
              return;
            }
            initializingOwnerRef.current = null;
            onInitCleanupRef.current = cleanup;
          } finally {
            initImage.close();
          }
        }
      }
      let elImage;
      try {
        elImage = placeholderCanvas.captureElementImage(element);
      } catch (error) {
        if (isMissingPaintRecordError(error) && canRetryMissingPaintRecord) {
          canReleasePaint = true;
          releasePaint();
          return;
        }
        if (isMissingPaintRecordError(error)) {
          throw new Error(missingPaintRecordMessage);
        }
        throw error;
      }
      let effectSourceCanvas = null;
      try {
        const currentOnPaint = onPaintRef.current;
        if (currentOnPaint) {
          if (paintTarget instanceof HTMLCanvasElement) {
            throw new Error("HtmlInCanvas: onPaint requires an OffscreenCanvas paint target");
          }
          const paintResult = currentOnPaint({
            canvas: paintTarget,
            element,
            elementImage: elImage,
            pixelDensity: resolvedPixelDensity
          });
          if (paintResult) {
            await paintResult;
          }
          if (!isCurrentOwner() || committedCanvasSizeRef.current !== canvasSizeKey) {
            painting.repaint = true;
            releasePaint();
            return;
          }
        } else if (paintTarget instanceof HTMLCanvasElement && effectsRef.current.some((effect) => !effect.params.disabled)) {
          effectScratchCanvasesRef.current ??= {
            source: document.createElement("canvas"),
            previousOutput: document.createElement("canvas")
          };
          const { source: effectSource, previousOutput } = effectScratchCanvasesRef.current;
          resizePaintTarget({
            target: effectSource,
            width: canvasWidth,
            height: canvasHeight
          });
          resizePaintTarget({
            target: previousOutput,
            width: canvasWidth,
            height: canvasHeight
          });
          const effectSourceCtx = effectSource.getContext("2d");
          const previousOutputCtx = previousOutput.getContext("2d");
          const paintTargetCtx = paintTarget.getContext("2d");
          if (!effectSourceCtx || !previousOutputCtx || !paintTargetCtx) {
            throw new Error("Failed to acquire 2D context for <HtmlInCanvas> canvas");
          }
          previousOutputCtx.reset();
          previousOutputCtx.drawImage(paintTarget, 0, 0);
          defaultOnPaint({
            canvas: paintTarget,
            element,
            elementImage: elImage,
            pixelDensity: resolvedPixelDensity
          });
          effectSourceCtx.reset();
          effectSourceCtx.drawImage(paintTarget, 0, 0);
          paintTargetCtx.reset();
          paintTargetCtx.drawImage(previousOutput, 0, 0);
          effectSourceCanvas = effectSource;
        } else {
          defaultOnPaint({
            canvas: paintTarget,
            element,
            elementImage: elImage,
            pixelDensity: resolvedPixelDensity
          });
        }
        const state = chainState.get(canvasWidth, canvasHeight);
        if (state) {
          await runEffectChain({
            state,
            source: effectSourceCanvas ?? paintTarget,
            effects: effectsRef.current,
            output: paintTarget,
            width: canvasWidth,
            height: canvasHeight
          });
        }
      } finally {
        elImage.close();
      }
      if (!isCurrentOwner()) {
        releasePaint();
        return;
      }
      if (paintTargetMode === "copied" && paintTargetRef.current === paintTarget && outputCanvas) {
        const ctx = outputCanvas.getContext("2d");
        if (!ctx) {
          throw new Error("HtmlInCanvas: could not get layout canvas context");
        }
        ctx.reset();
        ctx.drawImage(paintTarget, 0, 0);
      }
      canReleasePaint = true;
      releasePaint();
    } catch (error) {
      if (!isCurrentOwner() || unmountedRef.current || paintTargetRef.current !== paintTarget) {
        releasePaint();
      } else {
        reportRenderError(error);
      }
    } finally {
      if (canReleasePaint && isCurrentOwner() && paintState.pendingChildren === 0 && paintState.generation === childrenGeneration) {
        const { release } = paintState;
        paintState.release = null;
        release?.();
      }
      releaseAncestor?.();
      if (paintingTargets.current.get(paintTarget) === painting)
        paintingTargets.current.delete(paintTarget);
      if (isCurrentOwner() && painting.repaint && paintTargetRef.current === paintTarget) {
        canvas2dRef.current?.requestPaint?.();
      }
    }
  }, [
    canvasHeight,
    canvasWidth,
    canvasSizeKey,
    chainState,
    continueRender,
    reportRenderError,
    delayRender,
    resolvedPixelDensity,
    canRetryMissingPaintRecord,
    paintTargetMode,
    isRendering,
    paintState,
    ancestorPaintState
  ]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    return () => {
      paintState.release?.();
      paintState.release = null;
    };
  }, [paintState]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const placeholder = canvas2dRef.current;
    if (!placeholder) {
      throw new Error("Canvas not found");
    }
    placeholder.setAttribute("content", "drawable");
    placeholder.layoutSubtree = true;
    divRef.current?.setAttribute("drawable", "");
    const paintTarget = paintTargetMode === "direct" ? placeholder : getTransferredOffscreenCanvas(placeholder);
    paintTargetRef.current = paintTarget;
    previousBitmapPaddingRef.current = 0;
    initializedSizeRef.current = null;
    unmountedRef.current = false;
    const paintReleases = pendingPaintReleases.current;
    return () => {
      paintTargetRef.current = null;
      initializedSizeRef.current = null;
      unmountedRef.current = true;
      for (const release of paintReleases) {
        release();
      }
      onInitCleanupRef.current?.();
      onInitCleanupRef.current = null;
    };
  }, [paintTargetMode]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    committedCanvasSizeRef.current = canvasSizeKey;
    const paintTarget = paintTargetRef.current;
    let snapshot = null;
    if (paintTargetMode === "direct" && (paintTarget.width !== canvasWidth || paintTarget.height !== canvasHeight)) {
      resizeSnapshotRef.current ??= document.createElement("canvas");
      snapshot = resizeSnapshotRef.current;
      resizePaintTarget({
        target: snapshot,
        width: paintTarget.width,
        height: paintTarget.height
      });
      const context = snapshot.getContext("2d");
      if (!context) {
        throw new Error("Failed to acquire 2D context for canvas resize");
      }
      context.reset();
      context.drawImage(paintTarget, 0, 0);
    }
    resizePaintTarget({
      target: paintTarget,
      width: canvasWidth,
      height: canvasHeight
    });
    const padding = growBounds * resolvedPixelDensity;
    if (snapshot) {
      const context = paintTarget.getContext("2d");
      if (!context) {
        throw new Error("Failed to acquire 2D context for canvas resize");
      }
      const previousPadding = previousBitmapPaddingRef.current;
      const scaleX = (canvasWidth - 2 * padding) / (snapshot.width - 2 * previousPadding);
      const scaleY = (canvasHeight - 2 * padding) / (snapshot.height - 2 * previousPadding);
      context.drawImage(snapshot, padding - previousPadding * scaleX, padding - previousPadding * scaleY, snapshot.width * scaleX, snapshot.height * scaleY);
    }
    previousBitmapPaddingRef.current = padding;
  }, [
    canvasWidth,
    canvasHeight,
    canvasSizeKey,
    paintTargetMode,
    growBounds,
    resolvedPixelDensity
  ]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const placeholder = canvas2dRef.current;
    placeholder.addEventListener("paint", onPaintCb);
    return () => {
      placeholder.removeEventListener("paint", onPaintCb);
    };
  }, [onPaintCb, paintTargetMode]);
  const onPaintChangedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (!onPaintChangedRef.current) {
      onPaintChangedRef.current = true;
      return;
    }
    const canvas = canvas2dRef.current;
    if (!canvas) {
      return;
    }
    canvas.requestPaint?.();
  }, [onPaint, memoizedEffects]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const canvas = canvas2dRef.current;
    if (!canvas) {
      return;
    }
    const handle = delayRender("waiting for HtmlInCanvas paint");
    const releaseAncestor = isRendering ? ancestorPaintState?.blockPaint() : null;
    const onPainted = () => {
      continueRender(handle);
      releaseAncestor?.();
    };
    canvas.addEventListener("paint", onPainted, { once: true });
    canvas.requestPaint?.();
    return () => {
      canvas.removeEventListener("paint", onPainted);
      onPainted();
    };
  }, [
    width,
    height,
    continueRender,
    delayRender,
    canvasWidth,
    canvasHeight,
    canvasSizeKey,
    paintTargetMode,
    renderFrame,
    isRendering,
    ancestorPaintState
  ]);
  const innerStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      width,
      height
    };
  }, [width, height]);
  const canvasStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      width,
      height,
      ...style ?? {}
    };
  }, [height, style, width]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(HtmlInCanvasAncestorContext.Provider, {
    value: paintState,
    children: [
      /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("canvas", {
        ref: paintTargetMode === "copied" ? canvas2dRef : setVisibleCanvasRef,
        style: paintTargetMode === "copied" ? {
          ...canvasStyle,
          position: "absolute",
          visibility: "hidden",
          pointerEvents: "none"
        } : canvasStyle,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(DefaultPremountContext.Provider, {
          value: canPremount ? inheritedPremountInSeconds : 0,
          children: [
            /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
              ref: divRef,
              style: paintTargetMode === "copied" ? { ...innerStyle, visibility: "visible" } : innerStyle,
              children
            }),
            canvasSiblings
          ]
        })
      }, paintTargetMode),
      paintTargetMode === "copied" ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("canvas", {
        ref: setVisibleCanvasRef,
        width: canvasWidth,
        height: canvasHeight,
        style: canvasStyle
      }, "output") : null
    ]
  });
});
HtmlInCanvasContent.displayName = "HtmlInCanvasContent";
var HtmlInCanvasContentForRendering = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((props, ref) => {
  const frame = useCurrentFrame();
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(HtmlInCanvasContent, {
    ...props,
    ref,
    renderFrame: frame
  });
});
HtmlInCanvasContentForRendering.displayName = "HtmlInCanvasContentForRendering";
var HtmlInCanvasInner = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({
  width,
  height,
  effects = [],
  effectsOutputSize,
  children,
  onPaint,
  onInit,
  pixelDensity,
  growBounds,
  _remotionInternalCanvasSiblings,
  _remotionInternalFallbackLabel = "Effects are not visible",
  controls,
  style,
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  durationInFrames,
  premountFor,
  postmountFor,
  styleWhilePremounted,
  styleWhilePostmounted,
  name,
  ...sequenceProps
}, ref) => {
  const { isRendering } = useRemotionEnvironment();
  const videoEnabled = useVideoEnabled();
  const unsupportedMessage = useHtmlInCanvasUnsupportedMessage();
  const showFallback = !isRendering && unsupportedMessage !== null;
  const ancestorPaintState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(HtmlInCanvasAncestorContext);
  const isNestedUnsupported = Boolean(ancestorPaintState && !isHtmlInCanvasNestingSupported());
  assertHtmlInCanvasDimensions(width, height);
  resolveHtmlInCanvasPixelDensity(pixelDensity);
  if (growBounds !== undefined && (!Number.isFinite(growBounds) || growBounds < 0)) {
    throw new Error(`HtmlInCanvas: \`growBounds\` must be a non-negative finite number. Received: ${String(growBounds)}.`);
  }
  const Content = isRendering ? HtmlInCanvasContentForRendering : HtmlInCanvasContent;
  const memoizedEffectDefinitions = useMemoizedEffectDefinitions(effects);
  const actualRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const setCanvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((node) => {
    actualRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  }, [ref]);
  const {
    effectivePremountFor,
    effectivePostmountFor,
    freezeFrame,
    isPremountingOrPostmounting,
    premountingActive,
    postmountingActive,
    premountingStyle
  } = usePremounting({
    from: sequenceProps.from ?? 0,
    durationInFrames: resolveSequenceDuration({
      durationInFrames,
      playbackRate: sequenceProps.playbackRate,
      loop: sequenceProps.loop
    }),
    premountFor: premountFor ?? null,
    postmountFor: postmountFor ?? null,
    style: style ?? null,
    styleWhilePremounted: styleWhilePremounted ?? null,
    styleWhilePostmounted: styleWhilePostmounted ?? null,
    hideWhilePremounted: "opacity"
  });
  const croppedStyle = useCropStyle({
    cropLeft,
    cropRight,
    cropTop,
    cropBottom,
    style: premountingStyle,
    componentName: "<HtmlInCanvas />"
  });
  const padding = growBounds ?? 0;
  const paintWidth = width + padding * 2;
  const paintHeight = height + padding * 2;
  const content = /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Content, {
    ref: setCanvasRef,
    renderFrame: null,
    width: paintWidth,
    height: paintHeight,
    growBounds: padding,
    effects,
    effectsOutputSize: effectsOutputSize ?? null,
    onPaint,
    onInit,
    pixelDensity,
    canvasSiblings: _remotionInternalCanvasSiblings ?? null,
    controls,
    style: growBounds === undefined ? croppedStyle ?? undefined : {
      position: "absolute",
      left: 0,
      top: 0,
      transform: `translate(${-padding}px, ${-padding}px)`,
      width: `calc(100% + ${padding * 2}px)`,
      height: `calc(100% + ${padding * 2}px)`
    },
    children: growBounds === undefined ? children : /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      style: {
        position: "relative",
        transform: `translate(${padding}px, ${padding}px)`,
        width,
        height
      },
      children
    })
  });
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freezeFrame,
    active: isPremountingOrPostmounting,
    _remotionInternalIsPremounting: premountingActive,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
      layout: "none",
      durationInFrames,
      name: name ?? "<HtmlInCanvas>",
      documentationLink: "https://www.remotion.dev/docs/remotion/html-in-canvas",
      controls,
      _remotionInternalEffects: memoizedEffectDefinitions,
      ...sequenceProps,
      refForOutline: growBounds !== undefined && videoEnabled && !showFallback ? actualRef : null,
      _remotionInternalPremountDisplay: effectivePremountFor || null,
      _remotionInternalPostmountDisplay: effectivePostmountFor || null,
      _remotionInternalIsPremounting: premountingActive,
      _remotionInternalIsPostmounting: postmountingActive,
      children: !videoEnabled ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(DefaultPremountContext.Provider, {
        value: 0,
        children
      }) : showFallback ? /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(HtmlInCanvasFallback, {
        style: { width, height, ...croppedStyle },
        title: isNestedUnsupported ? "Nested HTML-in-canvas is unavailable" : "HTML-in-canvas is not available",
        label: _remotionInternalFallbackLabel,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(DefaultPremountContext.Provider, {
          value: 0,
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            style: { width, height },
            children
          })
        })
      }) : growBounds === undefined ? content : /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        style: {
          width,
          height,
          ...croppedStyle,
          display: !croppedStyle?.display || croppedStyle.display === "inline" ? "inline-block" : croppedStyle.display
        },
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
          style: {
            position: "relative",
            width: "100%",
            height: "100%",
            aspectRatio: `${width} / ${height}`
          },
          children: content
        })
      })
    })
  });
});
HtmlInCanvasInner.displayName = "HtmlInCanvas";
var htmlInCanvasSchema = {
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
  pixelDensity: {
    type: "number",
    min: 1,
    max: 3,
    step: 0.1,
    default: 1,
    description: "Pixel density",
    hiddenFromList: false
  },
  growBounds: {
    type: "number",
    min: 0,
    step: 1,
    default: 0,
    description: "Grow bounds",
    hiddenFromList: false,
    keyframable: false
  },
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm
};
var HtmlInCanvasWrapped = withInteractivitySchema({
  Component: HtmlInCanvasInner,
  componentName: "<HtmlInCanvas>",
  componentIdentity: "dev.remotion.remotion.HtmlInCanvas",
  schema: htmlInCanvasSchema,
  supportsEffects: true
});
var HtmlInCanvas = Object.assign(HtmlInCanvasWrapped, {
  isSupported: isHtmlInCanvasSupported,
  isNestingSupported: isHtmlInCanvasNestingSupported
});
HtmlInCanvas.displayName = "HtmlInCanvas";
addSequenceStackTraces(HtmlInCanvas);
// src/canvas-image/CanvasImage.tsx


// src/truncate-src-for-label.ts
function truncateSrcForLabel(src) {
  if (typeof src !== "string") {
    return String(src);
  }
  if (src.length > 100 && (src.startsWith("data:") || src.startsWith("blob:"))) {
    return src.slice(0, 60) + "...[" + src.length + " chars total]";
  }
  return src;
}

// src/canvas-image/canvas-image-load-state.ts
var canvasImageLoadReducer = (state, event) => {
  switch (event.type) {
    case "load-started":
      return state.type === "loading" ? state : { type: "loading" };
    case "image-decoded":
      return { type: "applying-effects", image: event.image };
    case "presented":
      return state.type === "applying-effects" ? { type: "ready", image: state.image } : state;
    case "load-failed":
      return state.type === "loading" ? { type: "load-failed" } : state;
    default:
      throw new Error("Unknown event " + JSON.stringify(event));
  }
};

// src/canvas-image/CanvasImage.tsx

var canvasImageSchema = {
  src: {
    type: "asset",
    assetType: "image",
    default: undefined,
    description: "Source",
    keyframable: false
  },
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchemaWithoutPlaybackRate */ .IO,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm,
  fit: {
    type: "enum",
    default: "fill",
    description: "Fit",
    variants: {
      fill: {},
      contain: {},
      cover: {}
    }
  },
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd
};
var releaseLoadDelay = (pendingLoadHandleRef, continueRender) => {
  const handle = pendingLoadHandleRef.current;
  if (handle === null) {
    return;
  }
  pendingLoadHandleRef.current = null;
  continueRender(handle);
};
var setCanvasRef = (setOutputCanvas, ref, canvas) => {
  setOutputCanvas(canvas);
  if (typeof ref === "function") {
    ref(canvas);
  } else if (ref) {
    ref.current = canvas;
  }
};
var makeAbortError = () => {
  if (typeof DOMException !== "undefined") {
    return new DOMException("Image loading was aborted", "AbortError");
  }
  const error = new Error("Image loading was aborted");
  error.name = "AbortError";
  return error;
};
var loadImage = ({
  src,
  signal,
  crossOrigin
}) => {
  return new Promise((resolve, reject) => {
    const image = new Image;
    let settled = false;
    function cleanup() {
      image.onload = null;
      image.onerror = null;
    }
    function settle(callback) {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      callback();
    }
    function onAbort() {
      settle(() => reject(makeAbortError()));
    }
    image.onload = () => {
      Promise.resolve(image.decode?.()).catch(() => {
        return;
      }).then(() => {
        const imageWidth = image.naturalWidth || image.width;
        const imageHeight = image.naturalHeight || image.height;
        if (imageWidth <= 0 || imageHeight <= 0) {
          settle(() => reject(new Error(`Could not determine dimensions for <CanvasImage> with src="${truncateSrcForLabel(src)}"`)));
          return;
        }
        settle(() => resolve({ element: image, width: imageWidth, height: imageHeight }));
      });
    };
    image.onerror = () => {
      settle(() => reject(new Error(`Could not load <CanvasImage> with src="${truncateSrcForLabel(src)}"`)));
    };
    signal.addEventListener("abort", onAbort, { once: true });
    if (signal.aborted) {
      onAbort();
      return;
    }
    image.crossOrigin = crossOrigin || "anonymous";
    image.src = src;
  });
};
function exponentialBackoff(errorCount) {
  return 1000 * 2 ** (errorCount - 1);
}
var waitForNextFrame = ({
  onFrame
}) => {
  if (typeof requestAnimationFrame === "undefined") {
    onFrame();
    return () => {
      return;
    };
  }
  const frame = requestAnimationFrame(onFrame);
  return () => cancelAnimationFrame(frame);
};
var CanvasImageContent = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({
  src,
  crossOrigin,
  width,
  height,
  fit = "fill",
  effects,
  effectsOutputSize,
  controls,
  onError,
  className,
  style,
  id,
  pauseWhenLoading,
  maxRetries = 2,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  ...canvasProps
}, ref) => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const reportRenderError = useReportRenderError();
  const { delayPlayback } = useBufferState();
  const [outputCanvas, setOutputCanvas] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const [loadState, dispatchLoad] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useReducer)(canvasImageLoadReducer, {
    type: "idle"
  });
  const loadedImage = loadState.type === "applying-effects" || loadState.type === "ready" ? loadState.image : null;
  const isLoadPending = loadState.type === "loading" || loadState.type === "applying-effects";
  const onErrorRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(onError);
  onErrorRef.current = onError;
  const actualSrc = usePreload(src);
  const chainState = useEffectChainState(effectsOutputSize);
  const memoizedEffects = useMemoizedEffects({
    effects,
    overrideId: controls?.overrideId ?? null,
    runtimeValues: controls?.runtimeValues ?? null,
    videoConfigValues: controls?.videoConfigValues ?? null
  });
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const pendingLoadHandleRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const isPremounting = Boolean(sequenceContext?.premounting);
  const isPostmounting = Boolean(sequenceContext?.postmounting);
  const releasePendingLoadDelay = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => releaseLoadDelay.bind(null, pendingLoadHandleRef, continueRender), [continueRender]);
  const sourceCanvas = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (typeof document === "undefined") {
      return null;
    }
    return document.createElement("canvas");
  }, []);
  const canvasRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => setCanvasRef.bind(null, setOutputCanvas, ref), [ref]);
  useReleaseCanvas(sourceCanvas);
  useReleaseCanvas(outputCanvas);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (!pauseWhenLoading || !isLoadPending || isPremounting || isPostmounting) {
      return;
    }
    return delayPlayback().unblock;
  }, [
    delayPlayback,
    isLoadPending,
    isPostmounting,
    isPremounting,
    pauseWhenLoading
  ]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const handle = delayRender(`Rendering <CanvasImage> with src="${truncateSrcForLabel(actualSrc)}"`, {
      retries: delayRenderRetries ?? undefined,
      timeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? undefined
    });
    const controller = new AbortController;
    let cancelled = false;
    let errorCount = 0;
    let timeoutId = null;
    dispatchLoad({ type: "load-started" });
    pendingLoadHandleRef.current = handle;
    const attemptLoad = () => {
      loadImage({ src: actualSrc, signal: controller.signal, crossOrigin }).then((image) => {
        if (cancelled) {
          return;
        }
        dispatchLoad({ type: "image-decoded", image });
      }).catch((err) => {
        if (cancelled)
          return;
        if (err.name === "AbortError") {
          return;
        }
        errorCount++;
        if (errorCount <= maxRetries) {
          const backoff = exponentialBackoff(errorCount);
          console.warn(`Could not load <CanvasImage> with src="${truncateSrcForLabel(actualSrc)}", retrying in ${backoff}ms`);
          timeoutId = setTimeout(() => {
            if (!cancelled) {
              attemptLoad();
            }
          }, backoff);
        } else if (onErrorRef.current) {
          onErrorRef.current(err);
          dispatchLoad({ type: "load-failed" });
          releasePendingLoadDelay();
        } else {
          reportRenderError(err);
        }
      });
    };
    attemptLoad();
    return () => {
      cancelled = true;
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
      controller.abort();
      releasePendingLoadDelay();
    };
  }, [
    actualSrc,
    reportRenderError,
    releasePendingLoadDelay,
    crossOrigin,
    delayRender,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    maxRetries
  ]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (!loadedImage || !outputCanvas || !sourceCanvas) {
      return;
    }
    const handle = delayRender(`Applying effects to <CanvasImage> with src="${truncateSrcForLabel(actualSrc)}"`);
    let cancelled = false;
    let continued = false;
    let cancelWaitForNextFrame = () => {
      return;
    };
    const continueRenderOnce = () => {
      if (continued) {
        return;
      }
      continued = true;
      continueRender(handle);
    };
    const canvasWidth = width ?? loadedImage.width;
    const canvasHeight = height ?? loadedImage.height;
    const sourceContext = sourceCanvas.getContext("2d", {
      colorSpace: "srgb"
    });
    if (!sourceContext) {
      const error = new Error("Could not get 2D context for <CanvasImage> source canvas");
      try {
        if (onErrorRef.current) {
          onErrorRef.current(error);
          dispatchLoad({ type: "presented" });
          releasePendingLoadDelay();
        } else {
          cancelRender(error);
        }
      } finally {
        continueRenderOnce();
      }
      return () => {
        continueRenderOnce();
      };
    }
    sourceCanvas.width = canvasWidth;
    sourceCanvas.height = canvasHeight;
    outputCanvas.width = canvasWidth;
    outputCanvas.height = canvasHeight;
    sourceContext.clearRect(0, 0, canvasWidth, canvasHeight);
    sourceContext.drawImage(loadedImage.element, ...calculateImageFit(fit, { width: loadedImage.width, height: loadedImage.height }, { width: canvasWidth, height: canvasHeight }));
    runEffectChain({
      state: chainState.get(canvasWidth, canvasHeight),
      source: sourceCanvas,
      effects: memoizedEffects,
      output: outputCanvas,
      width: canvasWidth,
      height: canvasHeight
    }).then((completed) => {
      if (completed && !cancelled) {
        cancelWaitForNextFrame = waitForNextFrame({
          onFrame: () => {
            if (cancelled) {
              return;
            }
            continueRenderOnce();
            dispatchLoad({ type: "presented" });
            releasePendingLoadDelay();
          }
        });
      }
    }).catch((err) => {
      if (cancelled) {
        return;
      }
      if (onErrorRef.current) {
        onErrorRef.current(err);
        continueRenderOnce();
        dispatchLoad({ type: "presented" });
        releasePendingLoadDelay();
      } else {
        cancelRender(err);
      }
    });
    return () => {
      cancelled = true;
      cancelWaitForNextFrame();
      continueRenderOnce();
    };
  }, [
    actualSrc,
    cancelRender,
    chainState,
    continueRender,
    releasePendingLoadDelay,
    delayRender,
    fit,
    height,
    loadedImage,
    memoizedEffects,
    outputCanvas,
    sourceCanvas,
    width
  ]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("canvas", {
    ...canvasProps,
    ref: canvasRef,
    width,
    height,
    className,
    style,
    id
  });
});
CanvasImageContent.displayName = "CanvasImageContent";
var CanvasImageInner = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({
  src,
  crossOrigin,
  width,
  height,
  fit,
  effects = [],
  effectsOutputSize,
  className,
  style,
  id,
  onError,
  pauseWhenLoading,
  maxRetries,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  durationInFrames,
  from,
  trimBefore,
  loop,
  freeze,
  premountFor,
  postmountFor,
  styleWhilePremounted,
  styleWhilePostmounted,
  hidden,
  name,
  showInTimeline,
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  controls,
  _remotionInternalDocumentationLink: documentationLink = "https://www.remotion.dev/docs/canvasimage",
  _remotionInternalCropComponentName,
  ...canvasProps
}, ref) => {
  if (!src) {
    throw new Error('No "src" prop was passed to <CanvasImage>.');
  }
  const isMedia = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    type: "image",
    src,
    animated: null
  }), [src]);
  const memoizedEffectDefinitions = useMemoizedEffectDefinitions(effects);
  const actualRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const videoEnabled = useVideoEnabled();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(ref, () => {
    return videoEnabled ? actualRef.current : null;
  }, [videoEnabled]);
  const {
    effectivePostmountFor,
    effectivePremountFor,
    freezeFrame,
    isPremountingOrPostmounting,
    postmountingActive,
    premountingActive,
    premountingStyle
  } = usePremounting({
    from: from ?? 0,
    durationInFrames: resolveSequenceDuration({
      durationInFrames,
      playbackRate: undefined,
      loop
    }),
    premountFor: premountFor ?? null,
    postmountFor: postmountFor ?? null,
    style: style ?? null,
    styleWhilePremounted: styleWhilePremounted ?? null,
    styleWhilePostmounted: styleWhilePostmounted ?? null,
    hideWhilePremounted: "display-none"
  });
  const croppedStyle = useCropStyle({
    cropLeft,
    cropRight,
    cropTop,
    cropBottom,
    style: premountingStyle,
    componentName: _remotionInternalCropComponentName ?? "<CanvasImage />"
  });
  if (videoEnabled === false) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freezeFrame,
    active: isPremountingOrPostmounting,
    _remotionInternalIsPremounting: premountingActive,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
      layout: "none",
      from: from ?? 0,
      trimBefore,
      loop,
      durationInFrames,
      freeze,
      hidden,
      showInTimeline: showInTimeline ?? true,
      name: name ?? "<CanvasImage>",
      documentationLink,
      controls,
      _remotionInternalEffects: memoizedEffectDefinitions,
      _remotionInternalIsMedia: isMedia,
      _remotionInternalPremountDisplay: effectivePremountFor || null,
      _remotionInternalPostmountDisplay: effectivePostmountFor || null,
      _remotionInternalIsPremounting: premountingActive,
      _remotionInternalIsPostmounting: postmountingActive,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContent, {
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CanvasImageContent, {
          ref: actualRef,
          src,
          crossOrigin,
          width,
          height,
          fit,
          effects,
          effectsOutputSize: effectsOutputSize ?? null,
          controls,
          className,
          style: croppedStyle ?? undefined,
          id,
          onError,
          pauseWhenLoading,
          maxRetries,
          delayRenderRetries,
          delayRenderTimeoutInMilliseconds,
          ...canvasProps
        })
      })
    })
  });
});
var CanvasImage = withInteractivitySchema({
  Component: CanvasImageInner,
  componentName: "<CanvasImage>",
  componentIdentity: "dev.remotion.remotion.CanvasImage",
  schema: canvasImageSchema,
  supportsEffects: true
});
CanvasImage.displayName = "CanvasImage";
addSequenceStackTraces(CanvasImage);
// src/get-static-files.ts
var warnedServer = false;
var warnedPlayer = false;
var warnServerOnce = () => {
  if (warnedServer) {
    return;
  }
  warnedServer = true;
  console.warn("Called getStaticFiles() on the server. The API is only available in the browser. An empty array was returned.");
};
var warnPlayerOnce = () => {
  if (warnedPlayer) {
    return;
  }
  warnedPlayer = true;
  console.warn("Called getStaticFiles() while using the Remotion Player. The API is only available while using the Remotion Studio. An empty array was returned.");
};
var getStaticFiles = () => {
  if (_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .ENABLE_V5_BREAKING_CHANGES */ .Gu) {
    throw new Error("getStaticFiles() has moved into the `@remotion/studio` package. Update your imports.");
  }
  if (typeof document === "undefined") {
    warnServerOnce();
    return [];
  }
  if (window.remotion_isPlayer) {
    warnPlayerOnce();
    return [];
  }
  return window.remotion_staticFiles;
};
// src/IFrame.tsx


var IFrameRefForwarding = ({
  onLoad,
  onError,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  ...props
}, ref) => {
  const { delayRender, continueRender } = useDelayRender();
  const handle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const loadedSource = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const { src, srcDoc } = props;
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (loadedSource.current?.src === src && loadedSource.current?.srcDoc === srcDoc && loadedSource.current !== null) {
      return;
    }
    const newHandle = delayRender(`Loading <IFrame> with source ${src}`, {
      retries: delayRenderRetries ?? undefined,
      timeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? undefined
    });
    loadedSource.current = null;
    handle.current = newHandle;
    return () => {
      continueRender(newHandle);
      handle.current = null;
    };
  }, [
    continueRender,
    delayRender,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    src,
    srcDoc
  ]);
  const didLoad = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((e) => {
    loadedSource.current = { src, srcDoc };
    if (handle.current !== null) {
      continueRender(handle.current);
      handle.current = null;
    }
    onLoad?.(e);
  }, [onLoad, continueRender, src, srcDoc]);
  const didGetError = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((e) => {
    loadedSource.current = { src, srcDoc };
    if (handle.current !== null) {
      continueRender(handle.current);
      handle.current = null;
    }
    if (onError) {
      onError(e);
    } else {
      console.error("Error loading iframe:", e, "Handle the event using the onError() prop to make this message disappear.");
    }
  }, [onError, continueRender, src, srcDoc]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("iframe", {
    referrerPolicy: "strict-origin-when-cross-origin",
    ...props,
    ref,
    onError: didGetError,
    onLoad: didLoad
  });
};
var IFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(IFrameRefForwarding);
// src/Img.tsx


// src/effects/capture-effect-preview-snapshot.ts
var captureEffectPreviewSnapshot = (element) => {
  if (!element) {
    return null;
  }
  let canvas = null;
  try {
    const view = element.ownerDocument.defaultView;
    if (!view) {
      return null;
    }
    const directSource = ["CANVAS", "IMG", "VIDEO"].includes(element.tagName);
    const candidates = directSource ? [element] : Array.from(element.querySelectorAll("canvas, img, video")).filter((candidate) => {
      const parentCanvas = candidate.parentElement?.closest("canvas");
      if (parentCanvas && element.contains(parentCanvas)) {
        return false;
      }
      for (let ancestor = candidate;ancestor && ancestor !== element; ancestor = ancestor.parentElement) {
        const candidateStyle = view.getComputedStyle(ancestor);
        if (candidateStyle.display === "none" || candidateStyle.visibility === "hidden" || candidateStyle.opacity === "0") {
          return false;
        }
      }
      return true;
    });
    if (candidates.length !== 1) {
      return null;
    }
    const source = candidates[0];
    let intrinsicWidth;
    let intrinsicHeight;
    if (source.tagName === "IMG") {
      const image = source;
      if (!image.complete) {
        return null;
      }
      intrinsicWidth = image.naturalWidth;
      intrinsicHeight = image.naturalHeight;
    } else if (source.tagName === "VIDEO") {
      const video = source;
      if (video.readyState < 2) {
        return null;
      }
      intrinsicWidth = video.videoWidth;
      intrinsicHeight = video.videoHeight;
    } else {
      intrinsicWidth = source.width;
      intrinsicHeight = source.height;
    }
    if (intrinsicWidth <= 0 || intrinsicHeight <= 0) {
      return null;
    }
    const style = view.getComputedStyle(source);
    const contentWidth = Number.parseFloat(style.width) - (style.boxSizing === "border-box" ? Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight) + Number.parseFloat(style.borderLeftWidth) + Number.parseFloat(style.borderRightWidth) : 0);
    const contentHeight = Number.parseFloat(style.height) - (style.boxSizing === "border-box" ? Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom) + Number.parseFloat(style.borderTopWidth) + Number.parseFloat(style.borderBottomWidth) : 0);
    const width = source.tagName === "CANVAS" ? intrinsicWidth : Number.isFinite(contentWidth) ? contentWidth : intrinsicWidth;
    const height = source.tagName === "CANVAS" ? intrinsicHeight : Number.isFinite(contentHeight) ? contentHeight : intrinsicHeight;
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
      return null;
    }
    canvas = element.ownerDocument.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    const context = canvas.getContext("2d");
    if (!context) {
      return null;
    }
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    if (source.tagName !== "CANVAS" && style.objectFit !== "fill") {
      const containScale = Math.min(canvas.width / intrinsicWidth, canvas.height / intrinsicHeight);
      const scale = style.objectFit === "cover" ? Math.max(canvas.width / intrinsicWidth, canvas.height / intrinsicHeight) : style.objectFit === "contain" ? containScale : style.objectFit === "scale-down" ? Math.min(1, containScale) : style.objectFit === "none" ? 1 : null;
      if (scale !== null) {
        drawWidth = intrinsicWidth * scale;
        drawHeight = intrinsicHeight * scale;
      }
    }
    const position = source.tagName === "CANVAS" ? ["0px", "0px"] : style.objectPosition.split(" ");
    const offsets = [canvas.width - drawWidth, canvas.height - drawHeight].map((remaining, index) => {
      const value = position[index] ?? "50%";
      if (value.endsWith("%")) {
        return remaining * Number.parseFloat(value) / 100;
      }
      if (value.endsWith("px")) {
        return Number.parseFloat(value);
      }
      return remaining / 2;
    });
    context.drawImage(source, offsets[0], offsets[1], drawWidth, drawHeight);
    context.getImageData(0, 0, 1, 1);
    const effectGeometry = effectCanvasGeometries.get(source);
    if (effectGeometry) {
      effectCanvasGeometries.set(canvas, effectGeometry);
    }
    return canvas;
  } catch {
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
    return null;
  }
};

// src/Img.tsx

function exponentialBackoff2(errorCount) {
  return 1000 * 2 ** (errorCount - 1);
}
var setImageRef = (imageRef, ref, img) => {
  imageRef.current = img;
  if (typeof ref === "function") {
    ref(img);
  } else if (ref) {
    ref.current = img;
  }
};
var retryImage = (imageRef, timeout) => {
  if (!imageRef.current) {
    return;
  }
  const currentSrc = imageRef.current.src;
  setTimeout(() => {
    if (!imageRef.current) {
      return;
    }
    const newSrc = imageRef.current?.src;
    if (newSrc !== currentSrc) {
      return;
    }
    imageRef.current.removeAttribute("src");
    imageRef.current.setAttribute("src", newSrc);
  }, timeout);
};
var handleImageError = ({
  errors,
  imageRef,
  onError,
  onImageError,
  maxRetries,
  cancelRender,
  retryIn
}, e) => {
  if (!errors.current) {
    return;
  }
  errors.current[imageRef.current?.src] = (errors.current[imageRef.current?.src] ?? 0) + 1;
  const failedMessage = "Error loading image with src: " + truncateSrcForLabel(imageRef.current?.src) + `. Failed ${maxRetries + 1} times (maxRetries: ${maxRetries}). Check that the URL is reachable and returns a valid image. During server-side rendering, the browser may have logged the failed request and its HTTP status code above.`;
  if ((onError || onImageError) && (errors.current[imageRef.current?.src] ?? 0) > maxRetries) {
    onError?.(e);
    onImageError?.(new Error(failedMessage));
    return;
  }
  if ((errors.current[imageRef.current?.src] ?? 0) <= maxRetries) {
    const backoff = exponentialBackoff2(errors.current[imageRef.current?.src] ?? 0);
    console.warn(`Could not load image with source ${truncateSrcForLabel(imageRef.current?.src)}, retrying again in ${backoff}ms`);
    retryIn(backoff);
    return;
  }
  try {
    cancelRender(`${failedMessage} Pass onError to handle the failure.`);
  } catch {}
};
var loadImage2 = ({
  imageRef,
  errors,
  actualSrc,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  onImageFrame,
  delayRender,
  continueRender,
  setIsLoading
}) => {
  if (window.process?.env?.NODE_ENV === "test") {
    if (imageRef.current) {
      imageRef.current.src = actualSrc;
    }
    return;
  }
  const { current } = imageRef;
  if (!current) {
    return;
  }
  setIsLoading(true);
  const newHandle = delayRender("Loading <Img> with src=" + truncateSrcForLabel(actualSrc), {
    retries: delayRenderRetries ?? undefined,
    timeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? undefined
  });
  let unmounted = false;
  const onComplete = () => {
    if (unmounted) {
      continueRender(newHandle);
      return;
    }
    if ((errors.current[imageRef.current?.src] ?? 0) > 0) {
      delete errors.current[imageRef.current?.src];
      console.info(`Retry successful - ${truncateSrcForLabel(imageRef.current?.src)} is now loaded`);
    }
    if (current) {
      onImageFrame?.(current);
    }
    setIsLoading(false);
    continueRender(newHandle);
  };
  if (!imageRef.current) {
    onComplete();
    return;
  }
  current.src = actualSrc;
  current.decode().then(onComplete).catch(() => {
    if (current.complete && current.naturalWidth > 0 && current.naturalHeight > 0) {
      onComplete();
    } else {
      current.addEventListener("load", onComplete);
    }
  });
  return () => {
    unmounted = true;
    current.removeEventListener("load", onComplete);
    continueRender(newHandle);
  };
};
var ImgContent = ({
  onError,
  onImageError,
  maxRetries = 2,
  src,
  pauseWhenLoading,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  onImageFrame,
  crossOrigin,
  decoding,
  elementRef,
  ...props
}) => {
  const imageRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const errors = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({});
  const { delayPlayback } = useBufferState();
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const htmlInCanvasContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(HtmlInCanvasAncestorContext);
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const { isClientSideRendering, isRendering } = useRemotionEnvironment();
  const crossOriginValue = getCrossOriginValue({
    crossOrigin: crossOrigin ?? (htmlInCanvasContext === null ? undefined : "anonymous"),
    requestsVideoFrame: false,
    isClientSideRendering
  });
  const _propsValid = true;
  if (!_propsValid) {
    throw new Error("typecheck error");
  }
  const imageCallbackRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => setImageRef.bind(null, imageRef, elementRef), [elementRef]);
  const actualSrc = usePreload(src);
  const retryIn = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => retryImage.bind(null, imageRef), []);
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const isPremounting = Boolean(sequenceContext?.premounting);
  const isPostmounting = Boolean(sequenceContext?.postmounting);
  const didGetError = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => handleImageError.bind(null, {
    errors,
    imageRef,
    onError: onError ?? null,
    onImageError: onImageError ?? null,
    maxRetries,
    cancelRender,
    retryIn
  }), [cancelRender, maxRetries, onError, onImageError, retryIn]);
  if (typeof window !== "undefined") {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      if (!pauseWhenLoading || !isLoading || isPremounting || isPostmounting) {
        return;
      }
      return delayPlayback().unblock;
    }, [
      delayPlayback,
      isLoading,
      isPostmounting,
      isPremounting,
      pauseWhenLoading
    ]);
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(loadImage2.bind(null, {
      imageRef,
      errors,
      actualSrc,
      delayRenderRetries: delayRenderRetries ?? null,
      delayRenderTimeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? null,
      onImageFrame: onImageFrame ?? null,
      delayRender,
      continueRender,
      setIsLoading
    }), [
      actualSrc,
      crossOriginValue,
      delayRenderRetries,
      delayRenderTimeoutInMilliseconds,
      onImageFrame,
      continueRender,
      delayRender
    ]);
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("img", {
    ...props,
    ref: imageCallbackRef,
    crossOrigin: crossOriginValue,
    onError: didGetError,
    decoding: isRendering ? "sync" : decoding
  });
};
var NativeImgInner = ({
  hidden,
  name,
  showInTimeline,
  src,
  from,
  trimBefore,
  loop,
  durationInFrames,
  freeze,
  premountFor,
  postmountFor,
  style,
  styleWhilePremounted,
  styleWhilePostmounted,
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  controls,
  ...props
}) => {
  if (!src) {
    throw new Error('No "src" prop was passed to <Img>.');
  }
  const isMedia = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    type: "image",
    src,
    animated: null
  }), [src]);
  const {
    effectivePostmountFor,
    effectivePremountFor,
    freezeFrame,
    isPremountingOrPostmounting,
    postmountingActive,
    premountingActive,
    premountingStyle
  } = usePremounting({
    from: from ?? 0,
    durationInFrames: resolveSequenceDuration({
      durationInFrames,
      playbackRate: undefined,
      loop
    }),
    premountFor: premountFor ?? null,
    postmountFor: postmountFor ?? null,
    style: style ?? null,
    styleWhilePremounted: styleWhilePremounted ?? null,
    styleWhilePostmounted: styleWhilePostmounted ?? null,
    hideWhilePremounted: "display-none"
  });
  const croppedStyle = useCropStyle({
    cropLeft,
    cropRight,
    cropTop,
    cropBottom,
    style: premountingStyle,
    componentName: "<Img />"
  });
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
    frame: freezeFrame,
    active: isPremountingOrPostmounting,
    _remotionInternalIsPremounting: premountingActive,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
      layout: "none",
      from: from ?? 0,
      trimBefore,
      loop,
      durationInFrames,
      freeze,
      documentationLink: "https://www.remotion.dev/docs/img",
      _remotionInternalIsMedia: isMedia,
      _remotionInternalPremountDisplay: effectivePremountFor || null,
      _remotionInternalPostmountDisplay: effectivePostmountFor || null,
      _remotionInternalIsPremounting: premountingActive,
      _remotionInternalIsPostmounting: postmountingActive,
      name: name ?? "<Img>",
      controls,
      showInTimeline: showInTimeline ?? true,
      hidden,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContent, {
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ImgContent, {
          src,
          style: croppedStyle ?? undefined,
          ...props
        })
      })
    })
  });
};
var CanvasImageWithPrivateProps = CanvasImage;
var imgSchema = {
  src: {
    type: "asset",
    assetType: "image",
    default: undefined,
    description: "Source",
    keyframable: false
  },
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchemaWithoutPlaybackRate */ .IO,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd
};
var imgCanvasFallbackIncompatibleProps = new Set([
  "alt",
  "decoding",
  "fetchPriority",
  "loading",
  "onError",
  "onImageFrame",
  "onLoad",
  "sizes",
  "srcSet",
  "useMap"
]);
var getIncompatiblePropNames = (props) => Object.keys(props).filter((key) => props[key] !== undefined && imgCanvasFallbackIncompatibleProps.has(key));
var formatPropList = (props) => {
  return props.map((prop) => `"${prop}"`).join(", ");
};
var validateCanvasImageFallbackProps = ({
  props,
  ref,
  width,
  height
}) => {
  if (typeof width === "string" || typeof height === "string") {
    throw new Error('The "width" and "height" props must be numbers on <Img> when effects are passed, because <Img> renders a <CanvasImage>. Use numeric props or CSS dimensions in "style".');
  }
  const conflictingProps = getIncompatiblePropNames(props);
  if (ref !== null) {
    conflictingProps.unshift("ref");
  }
  if (conflictingProps.length === 0) {
    return;
  }
  throw new Error(`The ${formatPropList(conflictingProps)} prop${conflictingProps.length === 1 ? "" : "s"} cannot be used on <Img> when effects are passed, because <Img> renders a <canvas> instead of a native <img>. Remove ${conflictingProps.length === 1 ? "this prop" : "these props"}.`);
};
var getFitFromObjectFit = (style) => {
  const objectFit = style?.objectFit;
  if (objectFit === "fill" || objectFit === "contain" || objectFit === "cover") {
    return objectFit;
  }
  return;
};
var ImgWithPreview = ({
  effects = [],
  effectsOutputSize,
  elementRef,
  hidden,
  name,
  showInTimeline,
  src,
  from,
  trimBefore,
  durationInFrames,
  freeze,
  premountFor,
  postmountFor,
  styleWhilePremounted,
  styleWhilePostmounted,
  controls,
  width,
  height,
  className,
  style,
  cropLeft,
  cropRight,
  cropTop,
  cropBottom,
  id,
  pauseWhenLoading,
  maxRetries,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  onImageError,
  ...props
}) => {
  const shouldPauseWhenLoading = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .resolveV5Default */ .pp)(pauseWhenLoading);
  const nativeImageRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const nativeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => setImageRef.bind(null, nativeImageRef, elementRef), [elementRef]);
  const [nativePreview, setNativePreview] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const preview = useEffectPreview(controls?.runtimeValues ?? null);
  const previewStore = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(EffectPreviewContext);
  const onPreviewError = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    if (previewStore.getSnapshot(controls?.runtimeValues ?? null) !== null) {
      previewStore.setPreview(null);
    }
  }, [controls?.runtimeValues, previewStore]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (preview === null || effects.length > 0) {
      setNativePreview(null);
      return;
    }
    const image = nativeImageRef.current;
    if (image === null) {
      return;
    }
    const captureNativeImage = () => {
      const snapshot = captureEffectPreviewSnapshot(image);
      if (snapshot === null) {
        onPreviewError();
        return;
      }
      try {
        const computed = image.ownerDocument.defaultView.getComputedStyle(image);
        setNativePreview({
          source: src,
          srcSet: props.srcSet ?? null,
          sizes: props.sizes ?? null,
          snapshotSrc: snapshot.toDataURL(),
          width: snapshot.width,
          height: snapshot.height,
          cssWidth: computed.width,
          cssHeight: computed.height
        });
      } catch {
        onPreviewError();
      } finally {
        snapshot.width = 0;
        snapshot.height = 0;
      }
    };
    if (image.complete && image.naturalWidth > 0) {
      captureNativeImage();
    } else {
      image.addEventListener("load", captureNativeImage);
    }
    return () => image.removeEventListener("load", captureNativeImage);
  }, [effects.length, onPreviewError, preview, props.sizes, props.srcSet, src]);
  const nativePreviewIsCurrent = nativePreview !== null && nativePreview.source === src && nativePreview.srcSet === (props.srcSet ?? null) && nativePreview.sizes === (props.sizes ?? null);
  const nativeSnapshot = effects.length === 0 && preview !== null && nativePreviewIsCurrent ? nativePreview : null;
  if (effects.length === 0 && nativeSnapshot === null) {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(NativeImgInner, {
      ...props,
      elementRef: nativeRef,
      hidden,
      name,
      showInTimeline,
      src,
      from,
      trimBefore,
      durationInFrames,
      freeze,
      premountFor,
      postmountFor,
      styleWhilePremounted,
      styleWhilePostmounted,
      controls,
      width,
      height,
      className,
      style,
      cropLeft,
      cropRight,
      cropTop,
      cropBottom,
      id,
      pauseWhenLoading: shouldPauseWhenLoading,
      maxRetries,
      delayRenderRetries,
      delayRenderTimeoutInMilliseconds,
      onImageError
    });
  }
  if (!src) {
    throw new Error('No "src" prop was passed to <Img>.');
  }
  if (effects.length > 0) {
    validateCanvasImageFallbackProps({ props, ref: elementRef, width, height });
  }
  const canvasWidth = nativeSnapshot?.width ?? (typeof width === "number" ? width : undefined);
  const canvasHeight = nativeSnapshot?.height ?? (typeof height === "number" ? height : undefined);
  const canvasProps = effects.length === 0 ? Object.fromEntries(Object.entries(props).filter(([key]) => !imgCanvasFallbackIncompatibleProps.has(key))) : props;
  const canvasFit = nativeSnapshot === null ? getFitFromObjectFit(style) ?? "fill" : "fill";
  const canvasStyle = nativeSnapshot === null ? style : {
    width: nativeSnapshot.cssWidth,
    height: nativeSnapshot.cssHeight,
    ...style
  };
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CanvasImageWithPrivateProps, {
    src: nativeSnapshot?.snapshotSrc ?? src,
    width: canvasWidth,
    height: canvasHeight,
    fit: canvasFit,
    effects,
    effectsOutputSize,
    className,
    style: canvasStyle,
    cropLeft,
    cropRight,
    cropTop,
    cropBottom,
    id,
    onError: preview === null ? onImageError : onPreviewError,
    pauseWhenLoading: shouldPauseWhenLoading,
    maxRetries: preview === null ? maxRetries : 0,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    from,
    trimBefore,
    durationInFrames,
    freeze,
    premountFor,
    postmountFor,
    styleWhilePremounted,
    styleWhilePostmounted,
    hidden,
    name: name ?? "<Img>",
    showInTimeline,
    _remotionInternalDocumentationLink: "https://www.remotion.dev/docs/img",
    _remotionInternalCropComponentName: "<Img />",
    controls,
    ...canvasProps
  });
};
var ImgInner = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((props, ref) => {
  const videoEnabled = useVideoEnabled();
  if (videoEnabled === false) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ImgWithPreview, {
    ...props,
    elementRef: ref
  });
});
ImgInner.displayName = "ImgInner";
var Img = withInteractivitySchema({
  Component: ImgInner,
  componentName: "<Img>",
  componentIdentity: "dev.remotion.remotion.Img",
  schema: imgSchema,
  supportsEffects: true
});
addSequenceStackTraces(Img);
// src/Interactive.tsx


var sourcePathToIdentityPrefix = (packageName) => {
  if (packageName === "remotion") {
    return "dev.remotion.remotion";
  }
  if (packageName.startsWith("@remotion/")) {
    const normalizedPackageName = packageName.slice("@remotion/".length).replace(/-([a-z])/g, (_, char) => char.toUpperCase());
    return `dev.remotion.${normalizedPackageName}`;
  }
  throw new Error(`Unsupported Remotion package name: ${packageName}`);
};
var makeRemotionComponentIdentity = ({
  packageName,
  componentName
}) => {
  return `${sourcePathToIdentityPrefix(packageName)}.${componentName}`;
};
var interactiveElementSchema = {
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm
};
var interactiveBackgroundElementSchema = {
  ...interactiveElementSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu
};
var interactiveBorderElementSchema = {
  ...interactiveBackgroundElementSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd
};
var interactiveTextElementSchema = {
  ...interactiveBorderElementSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .textSchema */ .Zu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .childrenSchema */ .zT
};
var interactiveSvgTextElementSchema = {
  ...interactiveElementSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .svgPaintSchema */ .W0,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .textSchema */ .Zu,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .childrenSchema */ .zT
};
var interactiveSvgElementSchema = {
  ...interactiveElementSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .svgPaintSchema */ .W0
};
var interactiveSvgPathElementSchema = {
  ...interactiveSvgElementSchema,
  d: {
    type: "svg-path",
    default: undefined,
    description: "Path",
    keyframable: true
  }
};
var interactiveSvgStrokeElementSchema = {
  ...interactiveElementSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .svgStrokeSchema */ .ib
};
var interactiveSvgRootElementSchema = {
  ...interactiveBorderElementSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .svgPaintSchema */ .W0
};
var setRef = (ref, value) => {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
};
var withSchema = (untypedOptions) => {
  const options = untypedOptions;
  if (!options.wrapInSequence) {
    const LegacyWrapped = withInteractivitySchema(options);
    addSequenceStackTraces(LegacyWrapped);
    return LegacyWrapped;
  }
  const {
    Component,
    componentName,
    schema,
    wrapInSequence: _,
    documentationLink,
    layout = "none",
    ...rest
  } = options;
  const ComponentWrappedInSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((props, ref) => {
    const { canvasContent, compositions } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CompositionManager);
    const componentIdentity = resolveComponentIdentity(Wrapped);
    const isCurrentComposition = compositions.some((composition) => canvasContent?.type === "composition" && composition.id === canvasContent.compositionId && composition.componentFromProps === componentIdentity);
    const { width, height, ...propsWithoutDimensions } = props;
    const {
      durationInFrames,
      from,
      trimBefore,
      playbackRate,
      loop,
      freeze,
      hidden,
      name,
      showInTimeline,
      controls,
      premountFor,
      postmountFor,
      styleWhilePremounted,
      styleWhilePostmounted,
      ...componentProps
    } = layout === "absolute-fill" ? propsWithoutDimensions : props;
    const {
      cropLeft,
      cropRight,
      cropTop,
      cropBottom,
      style,
      ...componentPropsWithoutCropping
    } = componentProps;
    const {
      effectivePremountFor,
      effectivePostmountFor,
      freezeFrame,
      isPremountingOrPostmounting,
      premountingActive,
      postmountingActive,
      premountingStyle
    } = usePremounting({
      from: from ?? 0,
      durationInFrames: resolveSequenceDuration({
        durationInFrames,
        playbackRate,
        loop
      }),
      premountFor: premountFor ?? null,
      postmountFor: postmountFor ?? null,
      style: style ?? null,
      styleWhilePremounted: styleWhilePremounted ?? null,
      styleWhilePostmounted: styleWhilePostmounted ?? null,
      hideWhilePremounted: "opacity"
    });
    const croppedStyle = useCropStyle({
      cropLeft,
      cropRight,
      cropTop,
      cropBottom,
      style: premountingStyle,
      componentName
    });
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
      frame: freezeFrame,
      active: isPremountingOrPostmounting,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceWithoutSchema, {
        _remotionInternalSingleChildComponent: isCurrentComposition ? null : componentIdentity,
        layout,
        ...layout === "absolute-fill" ? {
          width,
          height,
          style: { overflow: "hidden", ...croppedStyle },
          ref
        } : {},
        durationInFrames,
        from,
        trimBefore,
        playbackRate,
        loop,
        freeze,
        hidden,
        name: name ?? componentName,
        documentationLink: documentationLink ?? "https://www.remotion.dev/docs/interactive-create",
        showInTimeline: isCurrentComposition ? false : showInTimeline,
        controls,
        _remotionInternalPremountDisplay: effectivePremountFor || null,
        _remotionInternalPostmountDisplay: effectivePostmountFor || null,
        _remotionInternalIsPremounting: premountingActive,
        _remotionInternalIsPostmounting: postmountingActive,
        children: react__WEBPACK_IMPORTED_MODULE_1__.createElement(Component, {
          ...componentPropsWithoutCropping,
          ...layout === "none" ? { style: croppedStyle ?? undefined, ref } : {}
        })
      })
    });
  });
  const Wrapped = withInteractivitySchema({
    ...rest,
    Component: ComponentWrappedInSequence,
    componentName,
    schema: {
      ...schema,
      ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
      ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
      ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm
    },
    supportsEffects: false
  });
  addSequenceStackTraces(Wrapped);
  return Wrapped;
};
var create = (untypedOptions) => {
  const options = untypedOptions;
  return withSchema({
    ...options,
    wrapInSequence: true,
    schema: options.schema ?? {},
    componentName: options.componentName ?? (options.Component.displayName || options.Component.name?.replace(/(.+)Inner$/, "$1") || "Component")
  });
};
var makeInteractiveElement = (tag, displayName, schema) => {
  const Inner = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)((propsWithControls, ref) => {
    const {
      durationInFrames,
      from,
      premountFor,
      postmountFor,
      styleWhilePremounted,
      styleWhilePostmounted,
      trimBefore,
      playbackRate,
      loop,
      freeze,
      hidden,
      name,
      showInTimeline,
      controls,
      cropLeft,
      cropRight,
      cropTop,
      cropBottom,
      style,
      ...props
    } = propsWithControls;
    const {
      effectivePremountFor,
      effectivePostmountFor,
      freezeFrame,
      isPremountingOrPostmounting,
      premountingActive,
      postmountingActive,
      premountingStyle
    } = usePremounting({
      from: from ?? 0,
      durationInFrames: resolveSequenceDuration({
        durationInFrames,
        playbackRate,
        loop
      }),
      premountFor: premountFor ?? null,
      postmountFor: postmountFor ?? null,
      style: style ?? null,
      styleWhilePremounted: styleWhilePremounted ?? null,
      styleWhilePostmounted: styleWhilePostmounted ?? null,
      hideWhilePremounted: "opacity"
    });
    const croppedStyle = useCropStyle({
      cropLeft,
      cropRight,
      cropTop,
      cropBottom,
      style: premountingStyle,
      componentName: displayName
    });
    const callbackRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((element) => {
      setRef(ref, element);
    }, [ref]);
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Freeze, {
      frame: freezeFrame,
      active: isPremountingOrPostmounting,
      _remotionInternalIsPremounting: premountingActive,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
        layout: "none",
        from: from ?? 0,
        trimBefore,
        playbackRate,
        loop,
        durationInFrames,
        freeze,
        hidden,
        name: name ?? displayName,
        showInTimeline: showInTimeline ?? true,
        controls,
        documentationLink: "https://www.remotion.dev/docs/interactive",
        _remotionInternalPremountDisplay: effectivePremountFor || null,
        _remotionInternalPostmountDisplay: effectivePostmountFor || null,
        _remotionInternalIsPremounting: premountingActive,
        _remotionInternalIsPostmounting: postmountingActive,
        children: react__WEBPACK_IMPORTED_MODULE_1__.createElement(tag, {
          ...props,
          style: croppedStyle ?? undefined,
          ref: callbackRef
        })
      })
    });
  });
  Inner.displayName = displayName;
  const Wrapped = withSchema({
    Component: Inner,
    componentName: displayName,
    componentIdentity: makeRemotionComponentIdentity({
      packageName: "remotion",
      componentName: displayName.slice(1, -1)
    }),
    schema,
    supportsEffects: false
  });
  Wrapped.displayName = displayName;
  return Wrapped;
};
var makeInteractiveTextElement = (tag, displayName) => {
  return makeInteractiveElement(tag, displayName, interactiveTextElementSchema);
};
var makeInteractiveSvgElement = (tag, displayName) => {
  return makeInteractiveElement(tag, displayName, interactiveSvgElementSchema);
};
var makeInteractiveSvgStrokeElement = (tag, displayName) => {
  return makeInteractiveElement(tag, displayName, interactiveSvgStrokeElementSchema);
};
var Interactive = {
  baseSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
  captionsSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .captionsSchema */ .FC,
  childrenSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .childrenSchema */ .zT,
  transformSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  textSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .textSchema */ .Zu,
  backgroundSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .backgroundSchema */ .Iu,
  borderSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderSchema */ .Ex,
  borderRadiusSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .borderRadiusSchema */ .qd,
  cropSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .cropSchema */ .qm,
  svgPaintSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .svgPaintSchema */ .W0,
  svgStrokeSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .svgStrokeSchema */ .ib,
  premountSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .premountSchema */ .oN,
  sequenceSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceSchema */ .XK,
  withSchema,
  create,
  _internalMakeRemotionComponentIdentity: makeRemotionComponentIdentity,
  A: makeInteractiveTextElement("a", "<Interactive.A>"),
  Article: makeInteractiveTextElement("article", "<Interactive.Article>"),
  Aside: makeInteractiveTextElement("aside", "<Interactive.Aside>"),
  Button: makeInteractiveTextElement("button", "<Interactive.Button>"),
  Circle: makeInteractiveSvgElement("circle", "<Interactive.Circle>"),
  Code: makeInteractiveTextElement("code", "<Interactive.Code>"),
  Div: makeInteractiveTextElement("div", "<Interactive.Div>"),
  Ellipse: makeInteractiveSvgElement("ellipse", "<Interactive.Ellipse>"),
  Em: makeInteractiveTextElement("em", "<Interactive.Em>"),
  Footer: makeInteractiveTextElement("footer", "<Interactive.Footer>"),
  G: makeInteractiveSvgElement("g", "<Interactive.G>"),
  H1: makeInteractiveTextElement("h1", "<Interactive.H1>"),
  H2: makeInteractiveTextElement("h2", "<Interactive.H2>"),
  H3: makeInteractiveTextElement("h3", "<Interactive.H3>"),
  H4: makeInteractiveTextElement("h4", "<Interactive.H4>"),
  H5: makeInteractiveTextElement("h5", "<Interactive.H5>"),
  H6: makeInteractiveTextElement("h6", "<Interactive.H6>"),
  Header: makeInteractiveTextElement("header", "<Interactive.Header>"),
  Label: makeInteractiveTextElement("label", "<Interactive.Label>"),
  Li: makeInteractiveTextElement("li", "<Interactive.Li>"),
  Line: makeInteractiveSvgStrokeElement("line", "<Interactive.Line>"),
  Main: makeInteractiveTextElement("main", "<Interactive.Main>"),
  Nav: makeInteractiveTextElement("nav", "<Interactive.Nav>"),
  Ol: makeInteractiveTextElement("ol", "<Interactive.Ol>"),
  P: makeInteractiveTextElement("p", "<Interactive.P>"),
  Path: makeInteractiveElement("path", "<Interactive.Path>", interactiveSvgPathElementSchema),
  Pre: makeInteractiveTextElement("pre", "<Interactive.Pre>"),
  Rect: makeInteractiveSvgElement("rect", "<Interactive.Rect>"),
  Section: makeInteractiveTextElement("section", "<Interactive.Section>"),
  Small: makeInteractiveTextElement("small", "<Interactive.Small>"),
  Span: makeInteractiveTextElement("span", "<Interactive.Span>"),
  Strong: makeInteractiveTextElement("strong", "<Interactive.Strong>"),
  Svg: makeInteractiveElement("svg", "<Interactive.Svg>", interactiveSvgRootElementSchema),
  Text: makeInteractiveElement("text", "<Interactive.Text>", interactiveSvgTextElementSchema),
  Ul: makeInteractiveTextElement("ul", "<Interactive.Ul>")
};
// src/internals.ts


// src/audio/get-audio-sync-anchor-tolerance.ts
var ALLOWED_GLOBAL_TIME_ANCHOR_SHIFT = 0.1;
var getAudioSyncAnchorTolerance = (audioContext) => {
  const { baseLatency, outputLatency } = audioContext;
  const safeOutputLatency = outputLatency === 0 ? 0.3 : outputLatency;
  return ALLOWED_GLOBAL_TIME_ANCHOR_SHIFT + baseLatency + safeOutputLatency;
};

// src/CompositionManager.tsx

var compositionsRef = react__WEBPACK_IMPORTED_MODULE_1__.createRef();

// src/CompositionManagerProvider.tsx


// src/CompositionRegistryProvider.tsx


var useIsomorphicLayoutEffect7 = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
var CompositionRegistryFallbackProvider = withCommittedMetadata(CompositionRegistryFallbackContext.Provider);
var CompositionRegistryProvider = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({ children, onSnapshot }, flushSnapshotRef) => {
  const { isStudio } = useRemotionEnvironment();
  const [managerId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const [useCommitObserver, setUseCommitObserver] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => isStudio && isCommitRegistrationObserverInstalled());
  const observedCommitRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const observerFailedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const unmountedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const onSnapshotRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(onSnapshot);
  const lastSnapshotRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const pendingSnapshotRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const flushSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    const pending = pendingSnapshotRef.current;
    pendingSnapshotRef.current = null;
    if (pending === null || unmountedRef.current) {
      return;
    }
    const committed = typeof pending === "function" ? pending() : pending;
    const previous = lastSnapshotRef.current;
    if (previous !== null && (previous.compositions === committed.compositions || previous.compositions.length === committed.compositions.length && previous.compositions.every((composition, index) => composition === committed.compositions[index])) && (previous.folders === committed.folders || previous.folders.length === committed.folders.length && previous.folders.every((folder, index) => folder === committed.folders[index])) && (previous.orderIds === committed.orderIds || previous.orderIds.length === committed.orderIds.length && previous.orderIds.every((id, index) => id === committed.orderIds[index]))) {
      return;
    }
    lastSnapshotRef.current = committed;
    onSnapshotRef.current(committed);
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(flushSnapshotRef, () => flushSnapshot, [flushSnapshot]);
  const queueSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((snapshot) => {
    const alreadyPending = pendingSnapshotRef.current !== null;
    pendingSnapshotRef.current = snapshot;
    if (alreadyPending) {
      return;
    }
    queueMicrotask(flushSnapshot);
  }, [flushSnapshot]);
  const onObservedSnapshot = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((snapshot) => {
    if (observerFailedRef.current) {
      return;
    }
    observedCommitRef.current = true;
    queueSnapshot(snapshot);
  }, [queueSnapshot]);
  const fallbackRegistry = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    const entries = new Map;
    const getSnapshot = () => {
      const compositions = [];
      const folders = [];
      const orderIds = [];
      for (const entry of entries.values()) {
        if (entry.type === "composition") {
          compositions.push(entry.value);
          orderIds.push(getCompositionAndFolderOrderKey({
            type: "composition",
            id: entry.value.id
          }));
        } else {
          folders.push(entry.value);
          orderIds.push(getCompositionAndFolderOrderKey({
            type: "folder",
            id: getFolderOrderId(entry.value)
          }));
        }
      }
      return { compositions, folders, orderIds };
    };
    return { entries, notifyCommit: () => queueSnapshot(getSnapshot) };
  }, [queueSnapshot]);
  useIsomorphicLayoutEffect7(() => {
    if (onSnapshotRef.current !== onSnapshot) {
      const previous = lastSnapshotRef.current;
      lastSnapshotRef.current = null;
      if (useCommitObserver && previous !== null) {
        queueSnapshot(previous);
      }
    }
    onSnapshotRef.current = onSnapshot;
    if (!useCommitObserver) {
      fallbackRegistry.notifyCommit();
    }
  }, [fallbackRegistry, onSnapshot, queueSnapshot, useCommitObserver]);
  useIsomorphicLayoutEffect7(() => {
    unmountedRef.current = false;
    let unmounted = false;
    const onRegistrationError = () => {
      if (observerFailedRef.current) {
        return;
      }
      observerFailedRef.current = true;
      pendingSnapshotRef.current = null;
      queueMicrotask(() => {
        if (!unmountedRef.current) {
          setUseCommitObserver(false);
        }
      });
    };
    if (isStudio) {
      window.addEventListener(COMMIT_REGISTRATION_ERROR_EVENT, onRegistrationError);
      if (useCommitObserver) {
        queueMicrotask(() => {
          if (!unmounted && !observedCommitRef.current) {
            onRegistrationError();
          }
        });
      }
    }
    return () => {
      unmounted = true;
      unmountedRef.current = true;
      if (isStudio) {
        window.removeEventListener(COMMIT_REGISTRATION_ERROR_EVENT, onRegistrationError);
      }
    };
  }, [isStudio, useCommitObserver]);
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => isStudio ? {
    type: "composition-manager",
    id: managerId,
    onCommit: useCommitObserver ? onObservedSnapshot : null
  } : null, [isStudio, managerId, onObservedSnapshot, useCommitObserver]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CompositionRegistryFallbackProvider, {
    value: useCommitObserver ? null : fallbackRegistry,
    _remotionCommitMetadata: metadata,
    children
  });
});

// src/CompositionManagerProvider.tsx

var CompositionManagerProvider = ({
  children,
  onlyRenderComposition,
  currentCompositionMetadata,
  initialCompositions,
  initialCanvasContent
}) => {
  const committedKeysRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Set);
  const flushSnapshotRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const committedDescriptorsRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(new Map);
  const [registrationError, setRegistrationError] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const [registry] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => createRegistryStore({
    compositions: initialCompositions.map((composition, order) => ({
      ...composition,
      order
    })),
    folders: []
  }));
  const { compositions, folders } = useSyncExternalStore2(registry.subscribe, registry.getSnapshot, registry.getSnapshot);
  const [canvasContent, setCanvasContent] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(initialCanvasContent);
  const [currentAssetMetadata, setCurrentAssetMetadata] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const onCommitRegistrations = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((pending) => {
    const previousKeys = committedKeysRef.current;
    const previousDescriptors = committedDescriptorsRef.current;
    const existingIds = new Set(registry.getSnapshot().compositions.map((composition) => composition.id));
    const descriptors = new Map;
    for (const composition of pending.compositions) {
      const key = `composition:${composition.id}`;
      if (descriptors.has(key) || !previousKeys.has(key) && existingIds.has(composition.id)) {
        setRegistrationError(new Error(`Multiple composition with id ${composition.id} are registered.`));
        return;
      }
      descriptors.set(key, composition);
    }
    for (const folder of pending.folders) {
      descriptors.set(`folder:${getFolderOrderId(folder)}`, folder);
    }
    const nextKeys = new Set(descriptors.keys());
    const order = new Map(pending.orderIds.map((id, index) => [id, index]));
    committedKeysRef.current = nextKeys;
    committedDescriptorsRef.current = descriptors;
    registry.setSnapshot((current) => {
      const nextCompositions = reconcileRegistryEntries({
        current: current.compositions,
        entries: pending.compositions,
        previousDescriptors,
        previousKeys,
        nextKeys,
        getKey: (composition) => `composition:${composition.id}`,
        order,
        orderProperty: "order"
      });
      const nextFolders = reconcileRegistryEntries({
        current: current.folders,
        entries: pending.folders,
        previousDescriptors,
        previousKeys,
        nextKeys,
        getKey: (folder) => `folder:${getFolderOrderId(folder)}`,
        order,
        orderProperty: "order"
      });
      return nextCompositions === current.compositions && nextFolders === current.folders ? current : { compositions: nextCompositions, folders: nextFolders };
    });
  }, [registry]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(compositionsRef, () => {
    return {
      getCompositions: () => {
        flushSnapshotRef.current?.();
        return registry.getSnapshot().compositions;
      }
    };
  }, [registry]);
  const compositionManagerSetters = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    setCanvasContent,
    setCurrentAssetMetadata,
    onlyRenderComposition
  }), [onlyRenderComposition]);
  const compositionManagerContextValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      compositions,
      folders,
      currentCompositionMetadata,
      currentAssetMetadata,
      canvasContent
    };
  }, [
    compositions,
    folders,
    currentCompositionMetadata,
    currentAssetMetadata,
    canvasContent
  ]);
  const compositionManagerRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(compositionManagerContextValue);
  compositionManagerRef.current = compositionManagerContextValue;
  if (registrationError !== null) {
    throw registrationError;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CompositionRegistryProvider, {
    ref: flushSnapshotRef,
    onSnapshot: onCommitRegistrations,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CompositionManager.Provider, {
      value: compositionManagerContextValue,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CompositionManagerRefContext.Provider, {
        value: compositionManagerRef,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CompositionSetters.Provider, {
          value: compositionManagerSetters,
          children
        })
      })
    })
  });
};

// src/create-element-source-proxy.ts
var componentsToAddStacksTo2 = getComponentsToAddStacksTo();
var internalStackProp = REMOTION_INTERNAL_STACK_PROP;
var createElementSourceProxy = (api, sourceArgumentIndex, getSourceFileName) => {
  return new Proxy(api, {
    apply(target, thisArg, argArray) {
      const component = argArray[0];
      if (componentsToAddStacksTo2.includes(component)) {
        const [first, props, ...rest] = argArray;
        const source = sourceArgumentIndex === null ? null : argArray[sourceArgumentIndex];
        const existingStack = props?.[internalStackProp];
        const controlsStack = !existingStack && component === getSequenceComponent() && props?.controls ? getStackForControls(props.controls) : null;
        let stack = existingStack || controlsStack;
        if (!stack) {
          if (source && typeof source.fileName === "string" && typeof source.lineNumber === "number" && typeof source.columnNumber === "number") {
            stack = makeOriginalSourceStack({
              fileName: getSourceFileName(source.fileName),
              lineNumber: source.lineNumber,
              columnNumber: source.columnNumber - 1
            }, typeof source.__remotionCompiledSourceHash === "string" ? source.__remotionCompiledSourceHash : null);
          } else {
            const { stackTraceLimit } = Error;
            const canLimitStack = typeof stackTraceLimit === "number" && stackTraceLimit > 2 && Object.getOwnPropertyDescriptor(Error, "stackTraceLimit")?.writable;
            let capturedError;
            try {
              if (canLimitStack) {
                Error.stackTraceLimit = 2;
              }
              capturedError = new Error;
            } finally {
              if (canLimitStack) {
                Error.stackTraceLimit = stackTraceLimit;
              }
            }
            const capturedStack = capturedError.stack;
            if (capturedStack) {
              const firstFrameEnd = capturedStack.indexOf(`
`, capturedStack.startsWith(`Error
`) ? 6 : 0);
              const callerEnd = firstFrameEnd === -1 ? -1 : capturedStack.indexOf(`
`, firstFrameEnd + 1);
              stack = callerEnd === -1 ? capturedStack : capturedStack.slice(0, callerEnd);
            } else {
              stack = capturedStack;
            }
          }
        }
        const newProps = existingStack ? { ...props } : {
          ...props ?? {},
          [internalStackProp]: stack
        };
        return Reflect.apply(target, thisArg, [first, newProps, ...rest]);
      }
      return Reflect.apply(target, thisArg, argArray);
    }
  });
};

// src/default-css.ts
var injected = {};
var injectCSS = (css) => {
  if (typeof document === "undefined") {
    return () => {};
  }
  if (injected[css]) {
    return () => {};
  }
  const head = document.head || document.getElementsByTagName("head")[0];
  const style = document.createElement("style");
  style.appendChild(document.createTextNode(css));
  head.prepend(style);
  injected[css] = style;
  return () => {
    const styleElement = injected[css];
    if (styleElement) {
      if (styleElement.parentNode) {
        styleElement.parentNode.removeChild(styleElement);
      }
      delete injected[css];
    }
  };
};
var OBJECTFIT_CONTAIN_CLASS_NAME = "__remotion_objectfitcontain";
var makeDefaultPreviewCSS = (scope, backgroundColor) => {
  if (!scope) {
    return `
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
	    background-color: ${backgroundColor};
    }
    .${OBJECTFIT_CONTAIN_CLASS_NAME} {
      object-fit: contain;
    }
    `;
  }
  return `
    ${scope} * {
      box-sizing: border-box;
    }
    ${scope} *:-webkit-full-screen {
      width: 100%;
      height: 100%;
    }
    ${scope} .${OBJECTFIT_CONTAIN_CLASS_NAME} {
      object-fit: contain;
    }
  `;
};

// src/dispose-mediabunny-input.ts
var disposeMediabunnyInput = (input, logLevel, tag) => {
  const onError = (error) => {
    Log.warn({ logLevel, tag }, "Failed to dispose media input:", error);
  };
  try {
    Promise.resolve(input.dispose()).catch(onError);
  } catch (error) {
    onError(error);
  }
};

// src/effects/create-curve-sampler.ts
var createCurveSampler = (points, interpolation) => {
  const distances = points.slice(1).map((point, index) => Math.hypot(point[0] - points[index][0], point[1] - points[index][1]));
  const tangents = points.map(() => [0, 0]);
  if (interpolation === "smooth" && points.length > 2) {
    for (let axis = 0;axis < 2; axis++) {
      const slopes = distances.map((distance, index) => (points[index + 1][axis] - points[index][axis]) / distance);
      const curvatures = new Array(points.length).fill(0);
      const upper = new Array(points.length).fill(0);
      for (let index = 1;index < points.length - 1; index++) {
        const diagonal = 2 * (distances[index - 1] + distances[index]) - distances[index - 1] * upper[index - 1];
        upper[index] = distances[index] / diagonal;
        curvatures[index] = (6 * (slopes[index] - slopes[index - 1]) - distances[index - 1] * curvatures[index - 1]) / diagonal;
      }
      for (let index = points.length - 2;index > 0; index--) {
        curvatures[index] -= upper[index] * curvatures[index + 1];
      }
      for (let index = 0;index < points.length; index++) {
        tangents[index][axis] = index === 0 ? slopes[0] - distances[0] * curvatures[1] / 6 : slopes[index - 1] + distances[index - 1] * (curvatures[index - 1] + 2 * curvatures[index]) / 6;
      }
    }
    for (let index = 0;index < points.length; index++) {
      const maxTangent = 3 * Math.min(index === 0 ? Infinity : (points[index][0] - points[index - 1][0]) / distances[index - 1], index === points.length - 1 ? Infinity : (points[index + 1][0] - points[index][0]) / distances[index]);
      if (tangents[index][0] > maxTangent) {
        tangents[index][1] *= maxTangent / tangents[index][0];
      }
      tangents[index][0] = Math.max(0, Math.min(maxTangent, tangents[index][0]));
    }
  }
  return (input) => {
    if (input <= points[0][0])
      return points[0][1];
    if (input >= points[points.length - 1][0]) {
      return points[points.length - 1][1];
    }
    const index = points.findIndex((point) => point[0] > input) - 1;
    const start = points[index];
    const end = points[index + 1];
    if (input === start[0])
      return start[1];
    if (interpolation === "linear" || points.length === 2) {
      return start[1] + (end[1] - start[1]) * ((input - start[0]) / (end[0] - start[0]));
    }
    const handleLength = distances[index] / 3;
    const firstX = start[0] + handleLength * tangents[index][0];
    const secondX = end[0] - handleLength * tangents[index + 1][0];
    let low = 0;
    let high = 1;
    for (let iteration = 0;iteration < 32; iteration++) {
      const candidate = (low + high) / 2;
      const inverse = 1 - candidate;
      const x = inverse ** 3 * start[0] + 3 * inverse ** 2 * candidate * firstX + 3 * inverse * candidate ** 2 * secondX + candidate ** 3 * end[0];
      if (x < input)
        low = candidate;
      else
        high = candidate;
    }
    const progress = (low + high) / 2;
    const remaining = 1 - progress;
    const firstY = start[1] + handleLength * tangents[index][1];
    const secondY = end[1] - handleLength * tangents[index + 1][1];
    const value = remaining ** 3 * start[1] + 3 * remaining ** 2 * progress * firstY + 3 * remaining * progress ** 2 * secondY + progress ** 3 * end[1];
    return Math.max(0, Math.min(1, value));
  };
};

// src/get-preview-dom-element.ts
var REMOTION_STUDIO_CONTAINER_ELEMENT = "__remotion-studio-container";
var getPreviewDomElement = () => {
  return document.getElementById(REMOTION_STUDIO_CONTAINER_ELEMENT);
};

// src/Marker.tsx


var DEFAULT_MARKER_COLOR = "#0b84f3";
var markerSchema = {
  from: { ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceTimingSchema */ .Jo.from, default: undefined },
  durationInFrames: { ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceTimingSchema */ .Jo.durationInFrames, default: 1 },
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .childrenSchema */ .zT,
  color: {
    type: "color",
    default: DEFAULT_MARKER_COLOR,
    description: "Color",
    keyframable: false
  }
};
var EMPTY_EFFECTS3 = [];
var MarkerWithoutSchema = ({ from, durationInFrames = 1, name, children, color, controls }) => {
  if (typeof from !== "number" || !Number.isFinite(from)) {
    throw new TypeError(`The "from" prop of <Marker /> must be a finite number, but got ${JSON.stringify(from)}.`);
  }
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(durationInFrames, {
    component: "of <Marker />",
    allowFloats: false
  });
  if (name !== undefined && typeof name !== "string") {
    throw new TypeError(`The "name" prop of <Marker /> must be a string, but got ${JSON.stringify(name)}.`);
  }
  if (children !== undefined && typeof children !== "string") {
    throw new TypeError("The children of <Marker> must be a string.");
  }
  if (color !== undefined && typeof color !== "string") {
    throw new TypeError(`The "color" prop of <Marker /> must be a string, but got ${JSON.stringify(color)}.`);
  }
  const [id] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const env = useRemotionEnvironment();
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const sequenceRegistrationEnabled = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceRegistrationContext);
  const parentId = parentSequence?.id ?? null;
  const getSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    const stack = controls ? getStackForControls(controls) : null;
    const sequence = {
      type: "sequence",
      marker: {
        color: color ?? DEFAULT_MARKER_COLOR,
        durationInFrames,
        children: children || null
      },
      id,
      from,
      duration: durationInFrames,
      sequencePlaybackRate: 1,
      trimBefore: null,
      displayName: name ?? "",
      documentationLink: "https://www.remotion.dev/docs/marker",
      parent: parentId,
      showInTimeline: false,
      timelineOrder: null,
      loopDisplay: undefined,
      getStack: () => stack,
      premountDisplay: null,
      postmountDisplay: null,
      controls: controls ? {
        schema: controls.schema,
        runtimeValues: controls.runtimeValues,
        overrideId: controls.overrideId,
        supportsEffects: controls.supportsEffects,
        componentIdentity: controls.componentIdentity,
        componentName: controls.componentName,
        videoConfigValues: controls.videoConfigValues
      } : null,
      refForOutline: null,
      effects: EMPTY_EFFECTS3,
      effectRuntimeValues: null,
      isInsideSeries: false,
      frozenFrame: null
    };
    return () => sequence;
  }, [children, color, controls, durationInFrames, from, id, name, parentId]);
  const registration = useSequenceRegistration({
    getSequence: env.isStudio || sequenceRegistrationEnabled ? getSequence : null,
    id
  });
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => env.isStudio || registration !== null ? {
    type: "sequence",
    id,
    value: registration,
    outlineChildrenRef: null
  } : null, [env.isStudio, id, registration]);
  if (metadata === null) {
    return null;
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CommittedMetadataProvider, {
    value: null,
    _remotionCommitMetadata: metadata,
    children: null
  });
};
var Marker = withInteractivitySchema({
  Component: MarkerWithoutSchema,
  componentName: "<Marker>",
  componentIdentity: "dev.remotion.remotion.Marker",
  schema: markerSchema,
  supportsEffects: false
});
addSequenceStackTraces(Marker);

// src/max-video-cache-size.ts

var MaxMediaCacheSizeContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);

// src/media-resource-manager.ts
var disposeResource = (resource) => {
  if (resource.disposed) {
    return;
  }
  resource.disposed = true;
  resource.values.clear();
  resource.dispose();
};
var makeMediaResourceManager = () => {
  const resources = new Map;
  let disposed = false;
  return {
    acquire: ({
      key,
      create
    }) => {
      if (disposed) {
        throw new Error("Media resource manager has already been disposed");
      }
      let entry = resources.get(key);
      if (!entry) {
        const created = create();
        entry = {
          resource: created.resource,
          dispose: created.dispose,
          refCount: 0,
          disposeGeneration: 0,
          disposed: false,
          values: new Map
        };
        resources.set(key, entry);
      }
      entry.refCount++;
      entry.disposeGeneration++;
      let released = false;
      return {
        resource: entry.resource,
        getOrCreateValue: (valueKey, createValue) => {
          if (entry.values.has(valueKey)) {
            return entry.values.get(valueKey);
          }
          const value = createValue();
          entry.values.set(valueKey, value);
          return value;
        },
        release: () => {
          if (released) {
            return;
          }
          released = true;
          entry.refCount--;
          if (entry.refCount !== 0) {
            return;
          }
          const disposeGeneration = ++entry.disposeGeneration;
          queueMicrotask(() => {
            if (entry.refCount !== 0 || entry.disposeGeneration !== disposeGeneration) {
              return;
            }
            if (resources.get(key) === entry) {
              resources.delete(key);
            }
            disposeResource(entry);
          });
        }
      };
    },
    invalidate: (key) => {
      const entry = resources.get(key);
      if (!entry) {
        return;
      }
      resources.delete(key);
      entry.disposeGeneration++;
      if (entry.refCount === 0) {
        disposeResource(entry);
      }
    },
    dispose: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      const entries = Array.from(resources.values());
      resources.clear();
      let firstError = null;
      for (const entry of entries) {
        try {
          disposeResource(entry);
        } catch (error) {
          firstError ??= error;
        }
      }
      if (firstError !== null) {
        throw firstError;
      }
    }
  };
};
var getMediabunnyInputResourceKey = ({
  src,
  credentials,
  requestInitFingerprint,
  revision
}) => JSON.stringify([
  "mediabunny-input",
  src,
  credentials,
  requestInitFingerprint,
  revision
]);
var MEDIABUNNY_DURATION_VALUE_KEY = "mediabunny-duration";
var globalMediaResourceManager = makeMediaResourceManager();

// src/playback-pitch-context.ts

var PlaybackPitchContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(false);

// src/register-root.ts
var Root = null;
var listeners5 = [];
var registerRoot = (comp) => {
  if (!comp) {
    throw new Error(`You must pass a React component to registerRoot(), but ${JSON.stringify(comp)} was passed.`);
  }
  if (Root) {
    throw new Error("registerRoot() was called more than once.");
  }
  Root = comp;
  listeners5.forEach((l) => {
    l(comp);
  });
};
var getRoot = () => {
  return Root;
};
var waitForRoot = (fn) => {
  if (Root) {
    fn(Root);
    return () => {
      return;
    };
  }
  listeners5.push(fn);
  return () => {
    listeners5 = listeners5.filter((l) => l !== fn);
  };
};

// src/RemotionRoot.tsx


var RemotionRootContexts = ({
  children,
  numberOfAudioTags,
  logLevel,
  audioLatencyHint,
  previewSampleRate,
  videoEnabled,
  audioEnabled,
  frameState,
  audioContextMode
}) => {
  const logging = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return { logLevel, mountTime: Date.now() };
  }, [logLevel]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(LogLevelContext.Provider, {
    value: logging,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineContextProvider, {
      frameState,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MediaEnabledProvider, {
        videoEnabled,
        audioEnabled,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EditorPropsProvider, {
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PrefetchProvider, {
            children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceManagerProvider, {
              children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(DurationsContextProvider, {
                children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(BufferingProvider, {
                  children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SharedAudioContextProvider, {
                    audioLatencyHint,
                    audioEnabled,
                    previewSampleRate,
                    audioContextMode,
                    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SharedAudioTagsContextProvider, {
                      numberOfAudioTags,
                      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VideoProvider, {
                        children
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
};

// src/render-resource-manager.ts

var makeRenderResourceManager = () => {
  const resources = new Map;
  let disposed = false;
  return {
    getOrCreateResource: ({
      key,
      create
    }) => {
      if (disposed) {
        throw new Error("Render resource manager has already been disposed");
      }
      const existing = resources.get(key);
      if (existing) {
        return existing.resource;
      }
      const created = create();
      resources.set(key, created);
      return created.resource;
    },
    onFrameCommit: () => {
      for (const resource of resources.values()) {
        resource.onFrameCommit?.();
      }
    },
    dispose: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      const resourcesToDispose = Array.from(resources.values());
      resources.clear();
      let firstError = null;
      for (const resource of resourcesToDispose) {
        try {
          resource.dispose();
        } catch (error) {
          firstError ??= error;
        }
      }
      if (firstError !== null) {
        throw firstError;
      }
    }
  };
};
var RenderResourceManagerContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);

// src/resolve-video-config.ts
var validateCalculated = ({
  calculated,
  compositionId,
  compositionFps,
  compositionHeight,
  compositionWidth,
  compositionDurationInFrames
}) => {
  const calculateMetadataErrorLocation = `calculated by calculateMetadata() for the composition "${compositionId}"`;
  const defaultErrorLocation = `of the "<Composition />" component with the id "${compositionId}"`;
  const width = calculated?.width ?? compositionWidth ?? undefined;
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDimension */ .fJ)(width, "width", calculated?.width ? calculateMetadataErrorLocation : defaultErrorLocation);
  const height = calculated?.height ?? compositionHeight ?? undefined;
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDimension */ .fJ)(height, "height", calculated?.height ? calculateMetadataErrorLocation : defaultErrorLocation);
  const fps = calculated?.fps ?? compositionFps ?? null;
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateFps */ .wq)(fps, calculated?.fps ? calculateMetadataErrorLocation : defaultErrorLocation, false);
  const durationInFrames = calculated?.durationInFrames ?? compositionDurationInFrames ?? null;
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(durationInFrames, {
    allowFloats: false,
    component: `of the "<Composition />" component with the id "${compositionId}"`
  });
  const defaultCodec = calculated?.defaultCodec;
  (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateCodec */ .Fp)(defaultCodec, calculateMetadataErrorLocation, "defaultCodec");
  const defaultOutName = calculated?.defaultOutName;
  const defaultVideoImageFormat = calculated?.defaultVideoImageFormat;
  const defaultPixelFormat = calculated?.defaultPixelFormat;
  const defaultProResProfile = calculated?.defaultProResProfile;
  const defaultSampleRate = calculated?.defaultSampleRate;
  return {
    width,
    height,
    fps,
    durationInFrames,
    defaultCodec,
    defaultOutName,
    defaultVideoImageFormat,
    defaultPixelFormat,
    defaultProResProfile,
    defaultSampleRate
  };
};
var makeVideoConfigWithMetadata = ({
  calculated,
  compositionDurationInFrames,
  compositionFps,
  compositionHeight,
  compositionId,
  compositionWidth,
  defaultProps,
  originalProps
}) => {
  const data = validateCalculated({
    calculated,
    compositionDurationInFrames,
    compositionFps,
    compositionHeight,
    compositionWidth,
    compositionId
  });
  return {
    metadataSource: {
      durationInFrames: calculated?.durationInFrames === undefined ? "composition" : "calculate-metadata",
      fps: calculated?.fps === undefined ? "composition" : "calculate-metadata",
      height: calculated?.height === undefined ? "composition" : "calculate-metadata",
      width: calculated?.width === undefined ? "composition" : "calculate-metadata"
    },
    videoConfig: {
      ...data,
      id: compositionId,
      defaultProps: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .serializeThenDeserializeInStudio */ .sz)(defaultProps ?? {}),
      props: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .serializeThenDeserializeInStudio */ .sz)(calculated?.props ?? originalProps),
      defaultCodec: data.defaultCodec ?? null,
      defaultOutName: data.defaultOutName ?? null,
      defaultVideoImageFormat: data.defaultVideoImageFormat ?? null,
      defaultPixelFormat: data.defaultPixelFormat ?? null,
      defaultProResProfile: data.defaultProResProfile ?? null,
      defaultSampleRate: data.defaultSampleRate ?? null
    }
  };
};
var resolveVideoConfigWithMetadata = ({
  calculateMetadata,
  signal,
  defaultProps,
  inputProps: originalProps,
  compositionId,
  compositionDurationInFrames,
  compositionFps,
  compositionHeight,
  compositionWidth,
  schema
}) => {
  if (schema && (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isRendering) {
    const parseResult = schema.safeParse(originalProps);
    if (!parseResult.success) {
      const issues = parseResult.error.issues.map((issue) => {
        const path = issue.path.length === 0 ? "(root)" : issue.path.map(String).join(".");
        return `  - ${path}: ${issue.message}`;
      }).join(`
`);
      const message = `The props of the composition "${compositionId}" do not match its schema:
${issues}`;
      if (_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .ENABLE_V5_BREAKING_CHANGES */ .Gu) {
        throw new Error(message);
      }
      Log.warn({ logLevel: window.remotion_logLevel ?? "info", tag: null }, `${message}
Rendering continues with these props. In Remotion 5.0, this will be an error.`);
    }
  }
  const calculatedProm = calculateMetadata ? calculateMetadata({
    defaultProps,
    props: originalProps,
    abortSignal: signal,
    compositionId,
    isRendering: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isRendering
  }) : null;
  if (calculatedProm !== null && typeof calculatedProm === "object" && "then" in calculatedProm) {
    return calculatedProm.then((c) => {
      return makeVideoConfigWithMetadata({
        calculated: c,
        compositionDurationInFrames,
        compositionFps,
        compositionHeight,
        compositionWidth,
        compositionId,
        defaultProps,
        originalProps
      });
    });
  }
  return makeVideoConfigWithMetadata({
    calculated: calculatedProm,
    compositionDurationInFrames,
    compositionFps,
    compositionHeight,
    compositionWidth,
    compositionId,
    defaultProps,
    originalProps
  });
};
var resolveVideoConfig = (params) => {
  const resolved = resolveVideoConfigWithMetadata(params);
  if (typeof resolved === "object" && "then" in resolved) {
    return resolved.then(({ videoConfig }) => videoConfig);
  }
  return resolved.videoConfig;
};
var resolveVideoConfigWithMetadataOrCatch = (params) => {
  try {
    return {
      type: "success",
      result: resolveVideoConfigWithMetadata(params)
    };
  } catch (err) {
    return {
      type: "error",
      error: err
    };
  }
};
var resolveVideoConfigOrCatch = (params) => {
  try {
    const promiseOrReturnValue = resolveVideoConfig(params);
    return {
      type: "success",
      result: promiseOrReturnValue
    };
  } catch (err) {
    return {
      type: "error",
      error: err
    };
  }
};

// src/sequence-stack-traces.ts

var SequenceStackTracesUpdateContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(() => {});

// src/setup-env-variables.ts
var getEnvVariables = () => {
  if ((0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isRendering) {
    const param = window.remotion_envVariables;
    if (!param) {
      return {};
    }
    return { ...JSON.parse(param), NODE_ENV: "production" };
  }
  if (false) // removed by dead control flow
{}
  return {
    NODE_ENV: "production"
  };
};
var setupEnvVariables = () => {
  const env = getEnvVariables();
  if (!window.process) {
    window.process = {};
  }
  if (!window.process.env) {
    window.process.env = {};
  }
  Object.keys(env).forEach((key) => {
    window.process.env[key] = env[key];
  });
};

// src/Track.tsx


var {
  freeze: _freeze,
  layout: _layout,
  ...trackSequenceSchema
} = _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceSchema */ .XK;
var trackSchema = {
  ...trackSequenceSchema,
  ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceTimingSchema */ .Jo
};
var TrackWithoutSchema = ({ name = "Track", children, layout = "none", ...props }) => {
  const [id] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const value = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({ id, name }), [id, name]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineTrackContext.Provider, {
    value,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceWithoutSchema, {
      documentationLink: "https://www.remotion.dev/docs/track",
      ...props,
      name,
      layout,
      _remotionInternalTimelineTrack: { role: "track", seriesOffset: null },
      children
    })
  });
};
var Track = withInteractivitySchema({
  Component: (props) => /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TrackWithoutSchema, {
    ...props,
    layout: "none"
  }),
  componentName: "<Track>",
  componentIdentity: "dev.remotion.remotion.Track",
  schema: trackSchema,
  supportsEffects: false
});
addSequenceStackTraces(Track);

// src/use-pixel-density.ts

var PixelDensityContext = react__WEBPACK_IMPORTED_MODULE_1__.createContext(null);
var getBrowserPixelDensity = () => {
  if (typeof window === "undefined") {
    return 1;
  }
  return window.devicePixelRatio || 1;
};
var usePixelDensity = (options) => {
  const pixelDensity = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(PixelDensityContext);
  const canUseRemotionHooks = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(CanUseRemotionHooks);
  if (pixelDensity !== null) {
    return pixelDensity;
  }
  if (canUseRemotionHooks || options?.dontThrowIfOutsideOfRemotion) {
    return getBrowserPixelDensity();
  }
  throw new Error([
    "usePixelDensity() was called outside of a Remotion context.",
    "This hook can only be called in a component that is being rendered by Remotion.",
    "If you want this hook to return the browser pixel density outside of Remotion, pass {dontThrowIfOutsideOfRemotion: true} as an option.",
    "If you think you called this hook in a Remotion component, make sure all versions of Remotion are aligned."
  ].join(`
`));
};

// src/video/emit-video-frame.ts

var useEmitVideoFrame = ({
  ref,
  onVideoFrame
}) => {
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const { current } = ref;
    if (!current) {
      return;
    }
    if (!onVideoFrame) {
      return;
    }
    let handle = 0;
    const callback = (_now, metadata) => {
      if (!ref.current) {
        return;
      }
      onVideoFrame(ref.current, _now, metadata);
      handle = ref.current.requestVideoFrameCallback(callback);
    };
    onVideoFrame(current);
    if (!current.requestVideoFrameCallback) {
      return;
    }
    handle = current.requestVideoFrameCallback(callback);
    return () => {
      if (handle) {
        current.cancelVideoFrameCallback(handle);
      }
    };
  }, [onVideoFrame, ref]);
};

// src/video/OffthreadVideo.tsx


// src/video/OffthreadVideoForRendering.tsx


var OffthreadVideoForRendering = ({
  onError,
  volume: volumeProp,
  playbackRate,
  src,
  muted,
  allowAmplificationDuringRender,
  transparent,
  toneMapped,
  toneFrequency,
  name,
  loopVolumeCurveBehavior,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  onVideoFrame,
  crossOrigin,
  audioStreamIndex,
  preservePitch,
  ...props
}) => {
  const absoluteFrame = useTimelinePosition();
  const frame = useCurrentFrame();
  const volumePropsFrame = useFrameForVolumeProp(loopVolumeCurveBehavior);
  const videoConfig = useUnsafeVideoConfig();
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const sequencePlaybackRate = sequenceContext?.playbackRate ?? 1;
  const audioStartFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(Html5MediaTrimContext);
  const { registerRenderAsset, unregisterRenderAsset } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(RenderAssetManager);
  if (!src) {
    throw new TypeError("No `src` was passed to <OffthreadVideo>.");
  }
  const id = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => `offthreadvideo-${(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .random2 */ .Wy)(src)}-${sequenceContext?.cumulatedFrom}-${sequenceContext?.relativeFrom}-${sequenceContext?.durationInFrames}`, [
    src,
    sequenceContext?.cumulatedFrom,
    sequenceContext?.relativeFrom,
    sequenceContext?.durationInFrames
  ]);
  const volume = evaluateVolume({
    volume: volumeProp,
    frame: volumePropsFrame,
    mediaVolume: 1
  });
  warnAboutTooHighVolume(volume);
  const audioEnabled = useAudioEnabled();
  const videoEnabled = useVideoEnabled();
  const { shouldUseAudio } = useMediaAudioState({
    muted,
    volume,
    audioEnabled
  });
  if (!videoConfig) {
    throw new Error("No video config found");
  }
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!src) {
      throw new Error("No src passed");
    }
    if (!shouldUseAudio) {
      return;
    }
    registerRenderAsset({
      type: "video",
      src: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(src),
      id,
      frame: absoluteFrame,
      volume,
      mediaFrame: audioStartFrame + (frame - audioStartFrame) / sequencePlaybackRate,
      playbackRate: playbackRate * sequencePlaybackRate,
      toneFrequency,
      audioStartFrame,
      audioStreamIndex,
      preservePitch: preservePitch ?? true
    });
    return () => unregisterRenderAsset(id);
  }, [
    shouldUseAudio,
    src,
    registerRenderAsset,
    id,
    unregisterRenderAsset,
    volume,
    frame,
    absoluteFrame,
    playbackRate,
    toneFrequency,
    audioStartFrame,
    sequencePlaybackRate,
    audioStreamIndex,
    preservePitch
  ]);
  const currentTime = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getExpectedMediaFrameUncorrected */ .Cu)({
      frame,
      playbackRate: playbackRate || 1,
      startFrom: audioStartFrame
    }) / videoConfig.fps;
  }, [frame, audioStartFrame, playbackRate, videoConfig.fps]);
  const actualSrc = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getOffthreadVideoSource */ .Gj)({
      src,
      currentTime,
      transparent,
      toneMapped
    });
  }, [toneMapped, currentTime, src, transparent]);
  const [imageSrc, setImageSrc] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    setImageSrc(null);
    if (!videoEnabled) {
      return;
    }
    const cleanup = [];
    const controller = new AbortController;
    const newHandle = delayRender(`Fetching ${actualSrc} from server`, {
      retries: delayRenderRetries ?? undefined,
      timeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? undefined
    });
    const execute = async () => {
      try {
        const res = await fetch(actualSrc, {
          signal: controller.signal,
          cache: "no-store"
        });
        if (res.status !== 200) {
          if (res.status === 500) {
            const json = await res.json();
            if (json.error) {
              const cleanedUpErrorMessage = json.error.replace(/^Error: /, "");
              throw new Error(cleanedUpErrorMessage);
            }
          }
          throw new Error(`Server returned status ${res.status} while fetching ${actualSrc}`);
        }
        const blob = new Blob([await res.arrayBuffer()], {
          type: res.headers.get("Content-Type") ?? ""
        });
        const url = URL.createObjectURL(blob);
        cleanup.push(() => URL.revokeObjectURL(url));
        setImageSrc({
          src: url,
          handle: newHandle
        });
      } catch (err) {
        if (err.message.includes("aborted")) {
          continueRender(newHandle);
          return;
        }
        if (controller.signal.aborted) {
          continueRender(newHandle);
          return;
        }
        if (err.message.includes("Failed to fetch")) {
          err = new Error(`Failed to fetch ${actualSrc}. This could be caused by Chrome rejecting the request because the disk space is low. Consider increasing the disk size of your environment.`, { cause: err });
        }
        if (onError) {
          onError(err);
        } else {
          cancelRender(err);
        }
      }
    };
    execute();
    cleanup.push(() => {
      if (controller.signal.aborted) {
        return;
      }
      controller.abort();
    });
    return () => {
      cleanup.forEach((c) => c());
    };
  }, [
    actualSrc,
    videoEnabled,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    onError,
    continueRender,
    cancelRender,
    delayRender
  ]);
  const onErr = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    if (onError) {
      onError?.(new Error("Failed to load image with src " + imageSrc));
    } else {
      cancelRender("Failed to load image with src " + imageSrc);
    }
  }, [imageSrc, onError, cancelRender]);
  const className = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return [OBJECTFIT_CONTAIN_CLASS_NAME, props.className].filter(_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .truthy */ .vN).join(" ");
  }, [props.className]);
  const onImageFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((img) => {
    if (onVideoFrame) {
      onVideoFrame(img);
    }
  }, [onVideoFrame]);
  if (!imageSrc || !videoEnabled) {
    return null;
  }
  continueRender(imageSrc.handle);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Img, {
    src: imageSrc.src,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    onImageFrame,
    ...props,
    onError: onErr,
    className
  });
};

// src/video/VideoForPreview.tsx


// src/video/MediaPlaybackError.ts
class MediaPlaybackError extends Error {
  src;
  constructor({ message, src }) {
    super(message);
    this.name = "MediaPlaybackError";
    this.src = src;
  }
}

// src/video/VideoForPreview.tsx

var VideoForDevelopmentRefForwardingFunction = (props, ref) => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SharedAudioContext);
  if (!context) {
    throw new Error("SharedAudioContext not found");
  }
  const videoRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const sharedSource = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    if (!context.audioContext) {
      return null;
    }
    return makeSharedElementSourceNode({
      audioContext: context.audioContext,
      ref: videoRef
    });
  }, [context.audioContext]);
  const getSource = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => sharedSource, [sharedSource]);
  const effectToUse = react__WEBPACK_IMPORTED_MODULE_1__.useInsertionEffect ?? react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
  effectToUse(() => {
    return scheduleMediaSourceCleanup.bind(null, sharedSource?.cleanup ?? null);
  }, [sharedSource]);
  const {
    timelineId,
    userPreferredVolume,
    isMutedForPlayback,
    volume,
    muted,
    playbackRate,
    preservePitch,
    onlyWarnForMediaSeekingError,
    src,
    onDuration,
    acceptableTimeShift,
    acceptableTimeShiftInSeconds,
    toneFrequency,
    name,
    _remotionInternalNativeLoopPassed,
    _remotionInternalStack,
    style,
    pauseWhenBuffering,
    showInTimeline,
    loopVolumeCurveBehavior,
    onError,
    onAutoPlayError,
    onVideoFrame,
    crossOrigin,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    allowAmplificationDuringRender,
    useWebAudioApi,
    audioStreamIndex,
    ...nativeProps
  } = props;
  const _propsValid = true;
  if (!_propsValid) {
    throw new Error("typecheck error");
  }
  const { fps, durationInFrames } = useVideoConfig();
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const htmlInCanvasContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(HtmlInCanvasAncestorContext);
  const logLevel = useLogLevel();
  const mountTime = useMountTime();
  if (typeof acceptableTimeShift !== "undefined") {
    throw new Error("acceptableTimeShift has been removed. Use acceptableTimeShiftInSeconds instead.");
  }
  warnAboutTooHighVolume(userPreferredVolume);
  useMediaPlayback({
    mediaRef: videoRef,
    src,
    mediaType: "video",
    playbackRate: props.playbackRate ?? 1,
    preservePitch,
    onlyWarnForMediaSeekingError,
    acceptableTimeshift: acceptableTimeShiftInSeconds ?? null,
    isPremounting: Boolean(parentSequence?.premounting),
    isPostmounting: Boolean(parentSequence?.postmounting),
    pauseWhenBuffering,
    onAutoPlayError: onAutoPlayError ?? null
  });
  useMediaTag({
    id: timelineId,
    isPostmounting: Boolean(parentSequence?.postmounting),
    isPremounting: Boolean(parentSequence?.premounting),
    mediaRef: videoRef,
    mediaType: "video",
    onAutoPlayError: onAutoPlayError ?? null
  });
  useVolume({
    logLevel,
    mediaRef: videoRef,
    volume: userPreferredVolume,
    getSource,
    shouldUseWebAudioApi: useWebAudioApi ?? false
  });
  const actualFrom = parentSequence ? parentSequence.relativeFrom : 0;
  const duration = parentSequence?.localFrameEnd ?? durationInFrames;
  const preloadedSrc = usePreload(src);
  const actualSrc = useAppendVideoFragment({
    actualSrc: preloadedSrc,
    actualFrom,
    duration,
    fps
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(ref, () => {
    return videoRef.current;
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => playbackLogging({
    logLevel,
    message: `Mounting video with source = ${actualSrc}, v=${VERSION}, user agent=${typeof navigator === "undefined" ? "server" : navigator.userAgent}`,
    tag: "video",
    mountTime
  }));
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const { current } = videoRef;
    if (!current) {
      return;
    }
    const errorHandler = () => {
      if (current.error) {
        console.error("Error occurred in video", current?.error);
        if (onError) {
          const err = new MediaPlaybackError({
            message: `Code ${current.error.code}: ${current.error.message}`,
            src
          });
          onError(err);
          return;
        }
        throw new MediaPlaybackError({
          message: `The browser threw an error while playing the video ${src}: Code ${current.error.code} - ${current?.error?.message}. See https://remotion.dev/docs/media-playback-error for help. Pass an onError() prop to handle the error.`,
          src
        });
      } else {
        if (onError) {
          const err = new MediaPlaybackError({
            message: `The browser threw an error while playing the video ${src}`,
            src
          });
          onError(err);
          return;
        }
        throw new MediaPlaybackError({
          message: "The browser threw an error while playing the video",
          src
        });
      }
    };
    current.addEventListener("error", errorHandler, { once: true });
    return () => {
      current.removeEventListener("error", errorHandler);
    };
  }, [onError, src]);
  useEmitVideoFrame({ ref: videoRef, onVideoFrame });
  useMediaDuration(videoRef, onDuration, src, false);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    const { current } = videoRef;
    if (!current) {
      return;
    }
    if (isIosSafari()) {
      current.preload = "metadata";
    } else {
      current.preload = "auto";
    }
  }, []);
  const actualStyle = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      ...style
    };
  }, [style]);
  const crossOriginValue = getCrossOriginValue({
    crossOrigin: crossOrigin ?? (htmlInCanvasContext === null ? undefined : "anonymous"),
    requestsVideoFrame: Boolean(onVideoFrame),
    isClientSideRendering: false
  });
  const video = /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("video", {
    ...nativeProps,
    ref: videoRef,
    muted: isMutedForPlayback,
    playsInline: true,
    src: actualSrc,
    loop: _remotionInternalNativeLoopPassed,
    style: actualStyle,
    disableRemotePlayback: true,
    crossOrigin: crossOriginValue,
    controls: false
  });
  return video;
};
var VideoForPreviewContent = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(VideoForDevelopmentRefForwardingFunction);
var VideoForPreviewRefForwardingFunction = (props, ref) => {
  const {
    volume,
    muted,
    playbackRate,
    src,
    name,
    _remotionInternalStack,
    showInTimeline,
    loopVolumeCurveBehavior,
    onlyWarnForMediaSeekingError
  } = props;
  const [timelineId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const parentSequence = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const { isStudio } = useRemotionEnvironment();
  const [mediaVolume] = useMediaVolumeState();
  const volumePropFrame = useFrameForVolumeProp(loopVolumeCurveBehavior ?? "repeat");
  const userPreferredVolume = evaluateVolume({
    frame: volumePropFrame,
    volume,
    mediaVolume
  });
  const { isMutedForTimeline, isMutedForPlayback } = useMediaAudioState({
    muted: muted ?? false,
    volume: userPreferredVolume,
    audioEnabled: true
  });
  const getStack = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    return _remotionInternalStack ?? null;
  }, [_remotionInternalStack]);
  const { automaticOutlineRef, registration } = useMediaInTimelineRegistration({
    loopVolumeCurveBehavior: loopVolumeCurveBehavior ?? "repeat",
    mediaType: "video",
    src,
    playbackRate: playbackRate ?? 1,
    displayName: name ?? null,
    id: timelineId,
    getStack,
    showInTimeline,
    premountDisplay: parentSequence?.premountDisplay ?? null,
    postmountDisplay: parentSequence?.postmountDisplay ?? null,
    loopDisplay: undefined,
    documentationLink: onlyWarnForMediaSeekingError ? "https://www.remotion.dev/docs/offthreadvideo" : "https://www.remotion.dev/docs/html5-video",
    muted: isMutedForTimeline
  });
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => isStudio || automaticOutlineRef || registration !== null ? {
    type: "sequence",
    id: timelineId,
    value: registration,
    outlineChildrenRef: automaticOutlineRef
  } : null, [automaticOutlineRef, isStudio, registration, timelineId]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CommittedMetadataProvider, {
    value: null,
    _remotionCommitMetadata: metadata,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContent, {
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VideoForPreviewContent, {
        ...props,
        ref,
        timelineId,
        userPreferredVolume,
        isMutedForPlayback
      })
    })
  });
};
var VideoForPreview = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(VideoForPreviewRefForwardingFunction);

// src/video/OffthreadVideo.tsx

var InnerOffthreadVideo = (props) => {
  const {
    startFrom,
    endAt,
    trimBefore,
    trimAfter,
    durationInFrames,
    name,
    pauseWhenBuffering,
    _remotionInternalStack,
    showInTimeline,
    ...otherProps
  } = props;
  const environment = useRemotionEnvironment();
  const shouldPauseWhenBuffering = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .resolveV5Default */ .pp)(pauseWhenBuffering);
  if (environment.isClientSideRendering) {
    throw new Error("<OffthreadVideo> is not supported in @remotion/web-renderer. Use <Video> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");
  }
  const onDuration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => {
    return;
  }, []);
  if (typeof props.src !== "string") {
    throw new TypeError(`The \`<OffthreadVideo>\` tag requires a string for \`src\`, but got ${JSON.stringify(props.src)} instead.`);
  }
  validateMediaTrimProps({ startFrom, endAt, trimBefore, trimAfter });
  if (durationInFrames !== undefined) {
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(durationInFrames, {
      component: "of the <OffthreadVideo /> component",
      allowFloats: true
    });
  }
  const { trimBeforeValue, trimAfterValue } = resolveTrimProps({
    startFrom,
    endAt,
    trimBefore,
    trimAfter
  });
  const effectiveTrimAfter = getMediaTrimAfter({
    durationInFrames,
    trimAfter: trimAfterValue,
    trimBefore: trimBeforeValue
  });
  if (typeof trimBeforeValue !== "undefined" || typeof effectiveTrimAfter !== "undefined") {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5MediaTrimContext.Provider, {
      value: trimBeforeValue ?? 0,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
        layout: "none",
        from: 0 - (trimBeforeValue ?? 0),
        showInTimeline: false,
        durationInFrames: effectiveTrimAfter === undefined ? undefined : (trimBeforeValue ?? 0) + (effectiveTrimAfter - (trimBeforeValue ?? 0)) / (props.playbackRate ?? 1),
        name,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(InnerOffthreadVideo, {
          pauseWhenBuffering: shouldPauseWhenBuffering,
          ...otherProps,
          trimAfter: undefined,
          durationInFrames: undefined,
          name: undefined,
          showInTimeline,
          trimBefore: undefined,
          _remotionInternalStack: undefined,
          startFrom: undefined,
          endAt: undefined
        })
      })
    });
  }
  validateMediaProps(props, "Video");
  if (environment.isRendering) {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(OffthreadVideoForRendering, {
      pauseWhenBuffering: shouldPauseWhenBuffering,
      ...otherProps,
      trimAfter: undefined,
      durationInFrames: undefined,
      name: undefined,
      showInTimeline,
      trimBefore: undefined,
      _remotionInternalStack: undefined,
      startFrom: undefined,
      endAt: undefined
    });
  }
  const {
    transparent,
    toneMapped,
    onAutoPlayError,
    onVideoFrame,
    crossOrigin,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    ...propsForPreview
  } = otherProps;
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VideoForPreview, {
    _remotionInternalStack: _remotionInternalStack ?? null,
    onDuration,
    onlyWarnForMediaSeekingError: true,
    pauseWhenBuffering: shouldPauseWhenBuffering,
    showInTimeline: showInTimeline ?? true,
    onAutoPlayError: onAutoPlayError ?? undefined,
    onVideoFrame: onVideoFrame ?? null,
    crossOrigin,
    ...propsForPreview,
    _remotionInternalNativeLoopPassed: false
  });
};
var OffthreadVideo = ({
  src,
  acceptableTimeShiftInSeconds,
  allowAmplificationDuringRender,
  audioStreamIndex,
  crossOrigin,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  loopVolumeCurveBehavior,
  muted,
  name,
  onAutoPlayError,
  onError,
  onVideoFrame,
  pauseWhenBuffering,
  playbackRate,
  preservePitch,
  showInTimeline,
  style,
  toneFrequency,
  toneMapped,
  transparent,
  trimAfter,
  durationInFrames,
  trimBefore,
  useWebAudioApi,
  volume,
  _remotionInternalNativeLoopPassed,
  endAt,
  _remotionInternalStack,
  startFrom,
  imageFormat,
  ...props
}) => {
  if (imageFormat) {
    throw new TypeError(`The \`<OffthreadVideo>\` tag does no longer accept \`imageFormat\`. Use the \`transparent\` prop if you want to render a transparent video.`);
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(InnerOffthreadVideo, {
    acceptableTimeShiftInSeconds,
    allowAmplificationDuringRender: allowAmplificationDuringRender ?? true,
    audioStreamIndex: audioStreamIndex ?? 0,
    crossOrigin,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    loopVolumeCurveBehavior: loopVolumeCurveBehavior ?? "repeat",
    muted: muted ?? false,
    name,
    onAutoPlayError: onAutoPlayError ?? null,
    onError,
    onVideoFrame,
    pauseWhenBuffering: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .resolveV5Default */ .pp)(pauseWhenBuffering),
    playbackRate: playbackRate ?? 1,
    preservePitch,
    toneFrequency: toneFrequency ?? 1,
    showInTimeline: showInTimeline ?? true,
    src,
    _remotionInternalStack,
    startFrom,
    _remotionInternalNativeLoopPassed: _remotionInternalNativeLoopPassed ?? false,
    endAt,
    style,
    toneMapped: toneMapped ?? true,
    transparent: transparent ?? false,
    trimAfter,
    durationInFrames,
    trimBefore,
    useWebAudioApi: useWebAudioApi ?? false,
    volume,
    ...props
  });
};
addSequenceStackTraces(OffthreadVideo);

// src/watch-static-file.ts
var WATCH_REMOTION_STATIC_FILES = "remotion_staticFilesChanged";
var watchStaticFile = (fileName, callback) => {
  if (_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .ENABLE_V5_BREAKING_CHANGES */ .Gu) {
    throw new Error("watchStaticFile() has moved into the `@remotion/studio` package. Update your imports.");
  }
  if (!(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t)().isStudio) {
    console.warn("The watchStaticFile() API is only available while using the Remotion Studio.");
    return { cancel: () => {
      return;
    } };
  }
  const withoutStaticBase = fileName.startsWith(window.remotion_staticBase) ? fileName.replace(window.remotion_staticBase, "") : fileName;
  const withoutLeadingSlash = withoutStaticBase.startsWith("/") ? withoutStaticBase.slice(1) : withoutStaticBase;
  let prevFileData = window.remotion_staticFiles.find((file) => file.name === withoutLeadingSlash);
  const checkFile = (event) => {
    const staticFiles = event.detail.files;
    const newFileData = staticFiles.find((file) => file.name === withoutLeadingSlash);
    if (!newFileData) {
      if (prevFileData !== undefined) {
        callback(null);
      }
      prevFileData = undefined;
      return;
    }
    if (prevFileData === undefined || prevFileData.lastModified !== newFileData.lastModified) {
      callback(newFileData);
      prevFileData = newFileData;
    }
  };
  window.addEventListener(WATCH_REMOTION_STATIC_FILES, checkFile);
  const cancel = () => {
    return window.removeEventListener(WATCH_REMOTION_STATIC_FILES, checkFile);
  };
  return { cancel };
};

// src/wrap-remotion-context.tsx


function useRemotionContexts() {
  const cancelRenderContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(CancelRenderContext);
  const delayRenderContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(DelayRenderContextType);
  const mediaEnabledContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(MediaEnabledContext);
  const compositionManagerCtx = react__WEBPACK_IMPORTED_MODULE_1__.useContext(CompositionManager);
  const videoContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(VideoContext);
  const timelineContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(TimelineContext);
  const setTimelineContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(SetTimelineContext);
  const sequenceContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(SequenceContext);
  const defaultPremountInSeconds = react__WEBPACK_IMPORTED_MODULE_1__.useContext(DefaultPremountContext);
  const timelineTrackContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(TimelineTrackContext);
  const canUseRemotionHooksContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(CanUseRemotionHooks);
  const preloadContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(PreloadContext);
  const resolveCompositionContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(ResolveCompositionContext);
  const renderAssetManagerContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(RenderAssetManager);
  const sequenceManagerActionsContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(SequenceManagerActionsContext);
  const sequenceManagerRefContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(SequenceManagerRefContext);
  const sequenceRegistryContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(SequenceRegistryContext);
  const sequenceRegistryScopeContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(SequenceRegistryScopeContext);
  const sequenceRegistrationContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(SequenceRegistrationContext);
  const disableSequenceRegistrationContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(DisableSequenceRegistrationContext);
  const remotionEnvironmentContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(RemotionEnvironmentContext);
  const visualModePropStatusesRefContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(VisualModePropStatusesRefContext);
  const bufferManagerContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(BufferingContextReact);
  const logLevelContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(LogLevelContext);
  const effectPreviewContext = react__WEBPACK_IMPORTED_MODULE_1__.useContext(EffectPreviewContext);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    cancelRenderContext,
    delayRenderContext,
    mediaEnabledContext,
    compositionManagerCtx,
    videoContext,
    timelineContext,
    setTimelineContext,
    sequenceContext,
    defaultPremountInSeconds,
    timelineTrackContext,
    canUseRemotionHooksContext,
    preloadContext,
    resolveCompositionContext,
    renderAssetManagerContext,
    sequenceManagerActionsContext,
    sequenceManagerRefContext,
    sequenceRegistryContext,
    sequenceRegistryScopeContext,
    sequenceRegistrationContext,
    disableSequenceRegistrationContext,
    remotionEnvironmentContext,
    visualModePropStatusesRefContext,
    bufferManagerContext,
    logLevelContext,
    effectPreviewContext
  }), [
    cancelRenderContext,
    delayRenderContext,
    mediaEnabledContext,
    compositionManagerCtx,
    videoContext,
    sequenceContext,
    defaultPremountInSeconds,
    timelineTrackContext,
    setTimelineContext,
    timelineContext,
    canUseRemotionHooksContext,
    preloadContext,
    resolveCompositionContext,
    renderAssetManagerContext,
    sequenceManagerActionsContext,
    sequenceManagerRefContext,
    sequenceRegistryContext,
    sequenceRegistryScopeContext,
    sequenceRegistrationContext,
    disableSequenceRegistrationContext,
    remotionEnvironmentContext,
    visualModePropStatusesRefContext,
    bufferManagerContext,
    logLevelContext,
    effectPreviewContext
  ]);
}
var SequenceRegistryScopeProvider = withCommittedMetadata(SequenceRegistryScopeContext.Provider);
var ForwardedSequenceRegistry = ({
  contexts,
  children
}) => {
  const [scopeId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => String(Math.random()));
  const [observerAvailable, setObserverAvailable] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(isCommitRegistrationObserverInstalled);
  const observedCommitRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const observerFailedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const unmountedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const lifetimeRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(0);
  const registry = contexts.sequenceRegistryContext;
  const scope = contexts.sequenceRegistryScopeContext;
  const activeRegistryRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(registry);
  const commitRegistrationEnabled = scope?.commitRegistrationRequested === true && registry !== null && observerAvailable;
  const onCommitSequences = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)((sequences, sequenceIds) => {
    if (observerFailedRef.current && sequenceIds.length > 0) {
      return;
    }
    observedCommitRef.current = true;
    scope?.onCommitSequences(scopeId, sequences, sequenceIds);
  }, [scope, scopeId]);
  const useIsomorphicLayoutEffect = typeof window === "undefined" ? react__WEBPACK_IMPORTED_MODULE_1__.useEffect : react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect;
  useIsomorphicLayoutEffect(() => {
    if (scope === null || typeof window === "undefined") {
      return;
    }
    const lifetime = ++lifetimeRef.current;
    unmountedRef.current = false;
    activeRegistryRef.current = registry;
    const onFailure = () => {
      if (observerFailedRef.current) {
        return;
      }
      observerFailedRef.current = true;
      queueMicrotask(() => {
        scope.onCommitSequences(scopeId, [], []);
        queueMicrotask(() => {
          if (!unmountedRef.current)
            setObserverAvailable(false);
        });
      });
    };
    window.addEventListener(COMMIT_REGISTRATION_ERROR_EVENT, onFailure);
    if (commitRegistrationEnabled) {
      queueMicrotask(() => {
        if (lifetimeRef.current === lifetime && !unmountedRef.current && !observedCommitRef.current) {
          onFailure();
        }
      });
    }
    return () => {
      unmountedRef.current = true;
      window.removeEventListener(COMMIT_REGISTRATION_ERROR_EVENT, onFailure);
      queueMicrotask(() => {
        if (activeRegistryRef.current !== registry || lifetimeRef.current === lifetime && unmountedRef.current) {
          scope.onCommitSequences(scopeId, [], []);
        }
      });
    };
  }, [scope, scopeId, registry, commitRegistrationEnabled]);
  const metadata = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    type: "sequence-manager",
    id: scopeId,
    onCommit: commitRegistrationEnabled ? onCommitSequences : null
  }), [commitRegistrationEnabled, onCommitSequences, scopeId]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceRegistryScopeProvider, {
    value: scope,
    _remotionCommitMetadata: metadata,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceManagerActionsContext.Provider, {
      value: contexts.sequenceManagerActionsContext,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceRegistryContext.Provider, {
        value: registry,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceCommitRegistrationContext.Provider, {
          value: commitRegistrationEnabled,
          children
        })
      })
    })
  });
};
var RemotionContextProvider = (props) => {
  const { children, contexts } = props;
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CancelRenderContext.Provider, {
    value: contexts.cancelRenderContext,
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(DelayRenderContextType.Provider, {
      value: contexts.delayRenderContext,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(LogLevelContext.Provider, {
        value: contexts.logLevelContext,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CanUseRemotionHooks.Provider, {
          value: contexts.canUseRemotionHooksContext,
          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PreloadContext.Provider, {
            value: contexts.preloadContext,
            children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CompositionManager.Provider, {
              value: contexts.compositionManagerCtx,
              children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceManagerRefContext.Provider, {
                value: contexts.sequenceManagerRefContext,
                children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RemotionEnvironmentContext.Provider, {
                  value: contexts.remotionEnvironmentContext,
                  children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceRegistrationContext.Provider, {
                    value: contexts.sequenceRegistrationContext,
                    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(DisableSequenceRegistrationContext.Provider, {
                      value: contexts.disableSequenceRegistrationContext,
                      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ForwardedSequenceRegistry, {
                        contexts,
                        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VisualModePropStatusesRefContext.Provider, {
                          value: contexts.visualModePropStatusesRefContext,
                          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RenderAssetManager.Provider, {
                            value: contexts.renderAssetManagerContext,
                            children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ResolveCompositionContext.Provider, {
                              value: contexts.resolveCompositionContext,
                              children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineContext.Provider, {
                                value: contexts.timelineContext,
                                children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SetTimelineContext.Provider, {
                                  value: contexts.setTimelineContext,
                                  children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceContext.Provider, {
                                    value: contexts.sequenceContext,
                                    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(BufferingContextReact.Provider, {
                                      value: contexts.bufferManagerContext,
                                      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TimelineTrackContext.Provider, {
                                        value: contexts.timelineTrackContext,
                                        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(DefaultPremountContext.Provider, {
                                          value: contexts.defaultPremountInSeconds,
                                          children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VideoContext.Provider, {
                                            value: contexts.videoContext,
                                            children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(MediaEnabledContext.Provider, {
                                              value: contexts.mediaEnabledContext,
                                              children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EffectPreviewContext.Provider, {
                                                value: contexts.effectPreviewContext,
                                                children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceActivityContext.Provider, {
                                                  value: false,
                                                  children
                                                })
                                              })
                                            })
                                          })
                                        })
                                      })
                                    })
                                  })
                                })
                              })
                            })
                          })
                        })
                      })
                    })
                  })
                })
              })
            })
          })
        })
      })
    })
  });
};

// src/internals.ts
var compositionSelectorRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.createRef)();
var Internals = {
  MotionBlurContext,
  useMotionBlurCanvas,
  useReleaseCanvas,
  getDelayRenderSuspendedTime,
  suspendDelayRenderTimeout,
  bufferingDiagnostics,
  playbackDiagnostics,
  registerMediabunnySink,
  HtmlInCanvasFallback,
  canPremountInHtmlInCanvas,
  useHtmlInCanvasUnsupportedMessage,
  OptimisticEffects,
  useOptimisticEffects,
  OptimisticSequenceDeletion,
  usePendingSequenceDeletions,
  createElementSourceProxy,
  CommittedMetadataProvider,
  withCommittedMetadata,
  DefaultPremountContext,
  evaluateSourceNumericValue: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .evaluateSourceNumericValue */ .DA,
  evaluateSourcePropStatuses: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .evaluateSourcePropStatuses */ .Ks,
  evaluateSourcePropStatusesWithCallbacks: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .evaluateSourcePropStatusesWithCallbacks */ .eA,
  AbsoluteFillElement,
  MaxMediaCacheSizeContext,
  disposeMediabunnyInput,
  getMediabunnyInputResourceKey,
  globalMediaResourceManager,
  makeMediaResourceManager,
  MEDIABUNNY_DURATION_VALUE_KEY,
  makeRenderResourceManager,
  RenderResourceManagerContext,
  createRuntimeValueStore,
  useUnsafeVideoConfig,
  useFrameForVolumeProp,
  useTimelinePosition,
  useAbsoluteTimelinePosition,
  useIsInsideFreeze,
  useIsInsideNonPremountFreeze,
  useMediaAudioState,
  useEmitVideoFrame,
  evaluateVolume,
  getAbsoluteSrc: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6,
  getAnimatedImageDurationInSeconds,
  getAssetDisplayName,
  Timeline: exports_timeline_position_state,
  validateMediaTrimProps,
  validateMediaProps,
  resolveTrimProps,
  VideoForPreview,
  CompositionManager,
  CompositionManagerRefContext,
  CompositionSetters,
  VisualModePropStatusesContext,
  VisualModePropStatusesRefContext,
  VisualModePropStatusesSubscriptionContext,
  VisualModeBatchSettersContext,
  VisualModeDragOverridesContext,
  VisualModeDragOverridesRefContext,
  VisualModeSettersContext,
  SequenceManagerProvider,
  SequenceManagerRefContext,
  SequenceRegistryContext,
  useActiveFromDragOverrideKeys,
  useDragOverridesForNodePath,
  useSequenceManagerSequences,
  SequenceRegistrationContext,
  DisableSequenceRegistrationProvider,
  CommittedMetadataInternals,
  SequenceOutlineInternals,
  SequenceOutlineContext,
  SequenceStackTracesUpdateContext,
  baseSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .baseSchema */ .t5,
  sequenceSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceSchema */ .XK,
  sequenceTimingSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceTimingSchema */ .Jo,
  SequenceContent,
  DEFAULT_SEQUENCE_ACTIVITY_LIMIT: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .DEFAULT_SEQUENCE_ACTIVITY_LIMIT */ .iF,
  DEFAULT_MARKER_COLOR,
  SequenceActivitySettingsContext,
  SequenceWithoutSchema,
  sequenceStyleSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceStyleSchema */ .UI,
  sequenceVisualStyleSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceVisualStyleSchema */ .Sd,
  sequencePremountSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequencePremountSchema */ .Z4,
  sequenceCropSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceCropSchema */ .Tj,
  textSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .textSchema */ .Zu,
  transformSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .transformSchema */ .oP,
  premountSchema: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .premountSchema */ .oN,
  flattenActiveSchema,
  getFlatSchemaWithAllKeys,
  RemotionRootContexts,
  CompositionManagerProvider,
  CompositionRegistryProvider,
  useVideo,
  VideoProvider,
  getRoot,
  useMediaVolumeState,
  usePlayerMutedState,
  useMediaInTimeline: useMediaInTimelineRegistration,
  useLazyComponent,
  useLazyComponentWithOwner,
  truthy: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .truthy */ .vN,
  SequenceContext,
  TimelineTrackContext,
  TrackWithoutSchema,
  PremountContext,
  usePremounting,
  resolveSequenceDuration,
  useRemotionContexts,
  RemotionContextProvider,
  CSSUtils: exports_default_css,
  setupEnvVariables,
  MediaVolumeContext,
  SetMediaVolumeContext,
  getRemotionEnvironment: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getRemotionEnvironment2 */ .$t,
  SharedAudioContext,
  SharedAudioContextProvider,
  SharedAudioTagsContext,
  SharedAudioTagsContextProvider,
  getAudioSyncAnchorTolerance,
  invalidCompositionErrorMessage,
  invalidFolderNameErrorMessage,
  calculateMediaDuration,
  isCompositionIdValid,
  isFolderNameValid,
  getPreviewDomElement,
  compositionsRef,
  portalNode,
  setPortalNodeCurrentScale,
  waitForRoot,
  SetTimelineContext,
  CanUseRemotionHooksProvider,
  CanUseRemotionHooks,
  DisableInteractivityProvider,
  EnableInteractivityProvider,
  PrefetchProvider,
  DurationsContextProvider,
  IsPlayerContextProvider,
  useIsPlayer,
  EditorPropsProvider,
  EditorPropsContext,
  usePreload,
  resolveVideoConfig,
  resolveVideoConfigOrCatch,
  resolveVideoConfigWithMetadataOrCatch,
  ResolveCompositionContext,
  useResolvedVideoConfig,
  resolveCompositionsRef,
  REMOTION_STUDIO_CONTAINER_ELEMENT,
  RenderAssetManager,
  persistCurrentFrame,
  usePlaybackRate,
  useTimelineContext,
  useTimelineSetFrameWithoutSeek,
  isIosSafari,
  WATCH_REMOTION_STATIC_FILES,
  REACT_REFRESH_STARTED_EVENT,
  REACT_REFRESH_FINISHED_EVENT,
  addSequenceStackTraces,
  useMediaStartsAt,
  BufferingProvider,
  BufferingContextReact,
  getComponentsToAddStacksTo,
  getSingleChildComponent,
  getStackForControls,
  makeOriginalSourceStack,
  parseOriginalSourceStack,
  REMOTION_INTERNAL_STACK_PROP,
  setComponentIdentityResolver,
  CurrentScaleContext,
  PixelDensityContext,
  PreviewSizeContext,
  calculateScale,
  validateRenderAsset: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateRenderAsset */ .bF,
  Log,
  LogLevelContext,
  useLogLevel,
  playbackLogging,
  timeValueRef,
  compositionSelectorRef,
  RemotionEnvironmentContext,
  warnAboutTooHighVolume,
  AudioForPreview,
  OBJECTFIT_CONTAIN_CLASS_NAME,
  InnerOffthreadVideo,
  useBasicMediaInTimeline,
  getInputPropsOverride,
  setInputPropsOverride,
  useVideoEnabled,
  useAudioEnabled,
  useBuffering,
  TimelinePosition: exports_timeline_position_state,
  useTimelineSeek,
  DelayRenderContextType,
  CancelRenderContext,
  useReportRenderError,
  TimelineContext,
  usePlaying,
  PlaybackPitchContext,
  PlaybackRateContext,
  AbsoluteTimeContext,
  RenderAssetManagerProvider,
  getEffectiveVisualModeValue,
  CompositionRenderErrorContext,
  useEffectChainState,
  createEffectChainState,
  cleanupEffectChainState,
  runEffectChain,
  getEffectChainLink,
  useMemoizedEffects,
  getGpuDevice,
  subscribeToEffectSource,
  useMemoizedEffectDefinitions,
  PreferredEffectBackendContext,
  validatePreferredEffectBackend: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validatePreferredEffectBackend */ .Z1,
  createEffect,
  EffectPreviewContext,
  effectCanvasGeometries,
  captureEffectPreviewSnapshot,
  createEffectImplementation,
  createCurveSampler,
  createWebGLContextError,
  createWebGL2ContextError,
  computeEffectiveSchemaValuesDotNotation,
  easingToFn,
  interpolateKeyframedStatus,
  prepareNumericKeyframedStatus,
  setInterpolatePaths,
  makeStaticDragOverride,
  makeKeyframedDragOverride,
  resolveDragOverrideValue,
  getStaticDragOverrideValue,
  OverrideIdsToNodePathsGettersContext,
  OverrideIdsToNodePathsSettersContext,
  findPropsToDelete: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .findPropsToDelete */ .yJ,
  makeSequencePropsSubscriptionKey,
  getPropStatusesCtx,
  getEffectPropStatusesCtx,
  hiddenField: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .hiddenField */ .lL,
  durationInFramesField: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .durationInFramesField */ .s1,
  freezeField: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .freezeField */ .oU,
  fromField: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .fromField */ .Jt,
  trimAfterField: _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .trimAfterField */ .$0,
  resolveSequenceCrop,
  useCropStyle
};
Object.assign(Internals, { useSyncExternalStore: useSyncExternalStore2 });
// src/series/index.tsx


// src/series/flatten-children.tsx

var flattenChildren = (children) => {
  const childrenArray = react__WEBPACK_IMPORTED_MODULE_1__.Children.toArray(children);
  return childrenArray.reduce((flatChildren, child) => {
    if (child.type === react__WEBPACK_IMPORTED_MODULE_1__.Fragment) {
      return flatChildren.concat(flattenChildren(child.props.children));
    }
    flatChildren.push(child);
    return flatChildren;
  }, []);
};

// src/series/index.tsx

var seriesSequenceSchema = {
  durationInFrames: Interactive.baseSchema.durationInFrames,
  name: Interactive.sequenceSchema.name,
  hidden: Interactive.sequenceSchema.hidden,
  showInTimeline: Interactive.sequenceSchema.showInTimeline,
  freeze: Interactive.baseSchema.freeze,
  trimBefore: Interactive.sequenceSchema.trimBefore,
  playbackRate: Interactive.sequenceSchema.playbackRate,
  layout: Interactive.sequenceSchema.layout
};
var SeriesSequenceInner = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({ offset = 0, className = "", _remotionInternalRender = null, ...props }, ref) => {
  useRequireToBeInsideSeries();
  if (_remotionInternalRender) {
    return _remotionInternalRender({ ...props, offset, className: className || undefined }, ref);
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(IsNotInsideSeriesProvider, {
    children: props.children
  });
});
var SeriesSequence = Interactive.withSchema({
  Component: SeriesSequenceInner,
  componentName: "<Series.Sequence>",
  componentIdentity: "dev.remotion.remotion.Series.Sequence",
  schema: seriesSequenceSchema,
  supportsEffects: false
});
var SequenceWithoutSchemaWithRef = SequenceWithoutSchema;
var validateSeriesSequenceProps = ({
  durationInFrames,
  offset: offsetProp,
  index,
  childrenLength
}) => {
  const debugInfo = `index = ${index}, duration = ${durationInFrames}`;
  if (index !== childrenLength - 1 || durationInFrames !== Infinity) {
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(durationInFrames, {
      component: `of a <Series.Sequence /> component`,
      allowFloats: true
    });
  }
  const offset = offsetProp ?? 0;
  if (Number.isNaN(offset)) {
    throw new TypeError(`The "offset" property of a <Series.Sequence /> must not be NaN, but got NaN (${debugInfo}).`);
  }
  if (!Number.isFinite(offset)) {
    throw new TypeError(`The "offset" property of a <Series.Sequence /> must be finite, but got ${offset} (${debugInfo}).`);
  }
  if (offset % 1 !== 0) {
    throw new TypeError(`The "offset" property of a <Series.Sequence /> must be finite, but got ${offset} (${debugInfo}).`);
  }
  return offset;
};
var SeriesInner = (props) => {
  const pendingDeletions = usePendingSequenceDeletions();
  const childrenValue = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    const flattenedChildren = flattenChildren(props.children).filter((child) => !OptimisticSequenceDeletion.isElementDeleted(child, pendingDeletions));
    const renderChildren = (i, startFrame) => {
      if (i === flattenedChildren.length) {
        return null;
      }
      const child = flattenedChildren[i];
      const castedChild = child;
      if (typeof castedChild === "string") {
        if (castedChild.trim() === "") {
          return renderChildren(i + 1, startFrame);
        }
        throw new TypeError(`The <Series /> component only accepts a list of <Series.Sequence /> components as its children, but you passed a string "${castedChild}"`);
      }
      if (castedChild.type !== SeriesSequence) {
        throw new TypeError(`The <Series /> component only accepts a list of <Series.Sequence /> components as its children, but got ${castedChild} instead`);
      }
      const castedElement = castedChild;
      validateSeriesSequenceProps({
        durationInFrames: castedElement.props.durationInFrames,
        offset: castedElement.props.offset,
        index: i,
        childrenLength: flattenedChildren.length
      });
      return react__WEBPACK_IMPORTED_MODULE_1__.cloneElement(castedElement, {
        _remotionInternalRender: (resolvedProps, ref) => {
          const durationInFramesProp = resolvedProps.durationInFrames;
          const timelineDurationInFrames = durationInFramesProp / (resolvedProps.playbackRate ?? 1);
          if (resolvedProps.loop) {
            throw new Error("<Series.Sequence> does not accept `loop`. Put a looping <Sequence> inside the <Series.Sequence> instead.");
          }
          const {
            durationInFrames: _durationInFrames,
            children: sequenceChildren,
            offset: offsetProp,
            controls,
            from: _from,
            name,
            ...passedProps
          } = resolvedProps;
          const offset = validateSeriesSequenceProps({
            durationInFrames: durationInFramesProp,
            offset: offsetProp,
            index: i,
            childrenLength: flattenedChildren.length
          });
          const currentStartFrame = startFrame + offset;
          const nextStartFrame = startFrame + timelineDurationInFrames + offset;
          return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
            children: [
              /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(SequenceWithoutSchemaWithRef, {
                ref,
                name: name || "<Series.Sequence>",
                documentationLink: "https://www.remotion.dev/docs/series",
                controls: controls ?? undefined,
                from: currentStartFrame,
                durationInFrames: durationInFramesProp,
                ...passedProps,
                _remotionInternalTimelineTrack: {
                  role: "clip",
                  seriesOffset: offset
                },
                children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(IsNotInsideSeriesProvider, {
                  children: sequenceChildren
                })
              }),
              renderChildren(i + 1, nextStartFrame)
            ]
          });
        }
      });
    };
    return renderChildren(0, 0);
  }, [props.children, pendingDeletions]);
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(TrackWithoutSchema, {
    layout: "none",
    documentationLink: "https://www.remotion.dev/docs/series",
    ...props,
    name: props.name ?? "<Series>",
    children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(IsInsideSeriesContainer, {
      children: childrenValue
    })
  });
};
var Series = Object.assign(withInteractivitySchema({
  Component: SeriesInner,
  componentName: "<Series>",
  componentIdentity: "dev.remotion.remotion.Series",
  schema: {
    ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceSchemaDefaultLayoutNone */ ._Q,
    ..._chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .sequenceTimingSchema */ .Jo
  },
  supportsEffects: false
}), {
  Sequence: SeriesSequence
});
addSequenceStackTraces(Series);
// src/static-file.ts
var problematicCharacters = {
  "%3A": ":",
  "%2F": "/",
  "%3F": "?",
  "%23": "#",
  "%5B": "[",
  "%5D": "]",
  "%40": "@",
  "%21": "!",
  "%24": "$",
  "%26": "&",
  "%27": "'",
  "%28": "(",
  "%29": ")",
  "%2A": "*",
  "%2B": "+",
  "%2C": ",",
  "%3B": ";"
};
var didWarn = {};
var warnOnce2 = (message) => {
  if (didWarn[message]) {
    return;
  }
  console.warn(message);
  didWarn[message] = true;
};
var includesHexOfUnsafeChar = (path) => {
  for (const key of Object.keys(problematicCharacters)) {
    if (path.includes(key)) {
      return { containsHex: true, hexCode: key };
    }
  }
  return { containsHex: false };
};
var trimLeadingSlash = (path) => {
  if (path.startsWith("/")) {
    return trimLeadingSlash(path.substring(1));
  }
  return path;
};
var inner = (path) => {
  if (typeof window !== "undefined" && window.remotion_staticBase) {
    if (path.startsWith(window.remotion_staticBase)) {
      throw new Error(`The value "${path}" is already prefixed with the static base ${window.remotion_staticBase}. You don't need to call staticFile() on it.`);
    }
    return `${window.remotion_staticBase}/${trimLeadingSlash(path)}`;
  }
  return `/${trimLeadingSlash(path)}`;
};
var encodeBySplitting = (path) => {
  const splitBySlash = path.split("/");
  const encodedArray = splitBySlash.map((element) => {
    return encodeURIComponent(element);
  });
  const merged = encodedArray.join("/");
  return merged;
};
var staticFile = (path) => {
  if (path === null) {
    throw new TypeError("null was passed to staticFile()");
  }
  if (typeof path === "undefined") {
    throw new TypeError("undefined was passed to staticFile()");
  }
  if (path.startsWith("http://") || path.startsWith("https://")) {
    throw new TypeError(`staticFile() does not support remote URLs - got "${path}". Instead, pass the URL without wrapping it in staticFile(). See: https://remotion.dev/docs/staticfile-remote-urls`);
  }
  if (path.startsWith("..") || path.startsWith("./")) {
    throw new TypeError(`staticFile() does not support relative paths - got "${path}". Instead, pass the name of a file that is inside the public/ folder. See: https://remotion.dev/docs/staticfile-relative-paths`);
  }
  if (path.startsWith("/Users/") || path.startsWith("/home/") || path.startsWith("/tmp/") || path.startsWith("/etc/") || path.startsWith("/opt/") || path.startsWith("/var/") || path.startsWith("C:") || path.startsWith("D:") || path.startsWith("E:")) {
    throw new TypeError(`staticFile() does not support absolute paths - got "${path}". Instead, pass the name of a file that is inside the public/ folder. See: https://remotion.dev/docs/staticfile-relative-paths`);
  }
  if (path.startsWith("public/")) {
    throw new TypeError(`Do not include the public/ prefix when using staticFile() - got "${path}". See: https://remotion.dev/docs/staticfile-relative-paths`);
  }
  const includesHex = includesHexOfUnsafeChar(path);
  if (includesHex.containsHex) {
    warnOnce2(`WARNING: You seem to pass an already encoded path (path contains ${includesHex.hexCode}). Since Remotion 4.0, the encoding is done by staticFile() itself. You may want to remove a encodeURIComponent() wrapping.`);
  }
  if (typeof window !== "undefined") {
    const matchingStaticFile = window.remotion_staticFiles?.find((file) => file.name === trimLeadingSlash(path));
    if (matchingStaticFile) {
      return matchingStaticFile.src;
    }
  }
  const preprocessed = encodeBySplitting(path);
  const preparsed = inner(preprocessed);
  if (!preparsed.startsWith("/")) {
    return `/${preparsed}`;
  }
  return preparsed;
};
// src/Still.tsx

var Still = (props) => {
  const newProps = {
    ...props,
    durationInFrames: 1,
    fps: 1
  };
  return react__WEBPACK_IMPORTED_MODULE_1__.createElement(Composition, newProps);
};
addSequenceStackTraces(Still);
// src/video/html5-video.tsx


// src/video/VideoForRendering.tsx


// src/video/seek-until-right.ts
var roundTo6Commas = (num) => {
  return Math.round(num * 1e5) / 1e5;
};
var seekToTime = ({
  element,
  desiredTime,
  logLevel,
  mountTime
}) => {
  if (isApproximatelyTheSame(element.currentTime, desiredTime)) {
    return {
      wait: Promise.resolve(desiredTime),
      cancel: () => {}
    };
  }
  let cancel;
  let cancelSeeked = null;
  const prom = new Promise((resolve) => {
    cancel = element.requestVideoFrameCallback((now, metadata) => {
      const displayIn = metadata.expectedDisplayTime - now;
      if (displayIn <= 0) {
        resolve(metadata.mediaTime);
        return;
      }
      setTimeout(() => {
        resolve(metadata.mediaTime);
      }, displayIn + 150);
    });
  });
  const waitForSeekedEvent = new Promise((resolve) => {
    const onDone = () => {
      resolve();
    };
    element.addEventListener("seeked", onDone, {
      once: true
    });
    cancelSeeked = () => {
      element.removeEventListener("seeked", onDone);
    };
  });
  seek({
    logLevel,
    mediaRef: element,
    time: desiredTime,
    why: "Seeking during rendering",
    mountTime
  });
  return {
    wait: Promise.all([prom, waitForSeekedEvent]).then(([time]) => time),
    cancel: () => {
      cancelSeeked?.();
      element.cancelVideoFrameCallback(cancel);
    }
  };
};
var seekToTimeMultipleUntilRight = ({
  element,
  desiredTime,
  fps,
  logLevel,
  mountTime
}) => {
  const threshold = 1 / fps / 2;
  let currentCancel = () => {
    return;
  };
  if (Number.isFinite(element.duration) && element.currentTime >= element.duration && desiredTime >= element.duration) {
    return {
      prom: Promise.resolve(),
      cancel: () => {}
    };
  }
  const prom = new Promise((resolve, reject) => {
    const firstSeek = seekToTime({
      element,
      desiredTime: desiredTime + threshold,
      logLevel,
      mountTime
    });
    firstSeek.wait.then((seekedTo) => {
      const difference = Math.abs(desiredTime - seekedTo);
      if (difference <= threshold) {
        return resolve();
      }
      const sign = desiredTime > seekedTo ? 1 : -1;
      const newSeek = seekToTime({
        element,
        desiredTime: seekedTo + threshold * sign,
        logLevel,
        mountTime
      });
      currentCancel = newSeek.cancel;
      newSeek.wait.then((newTime) => {
        const newDifference = Math.abs(desiredTime - newTime);
        if (roundTo6Commas(newDifference) <= roundTo6Commas(threshold)) {
          return resolve();
        }
        const thirdSeek = seekToTime({
          element,
          desiredTime: desiredTime + threshold,
          logLevel,
          mountTime
        });
        currentCancel = thirdSeek.cancel;
        return thirdSeek.wait.then(() => {
          resolve();
        }).catch((err) => {
          reject(err);
        });
      }).catch((err) => {
        reject(err);
      });
    });
    currentCancel = firstSeek.cancel;
  });
  return {
    prom,
    cancel: () => {
      currentCancel();
    }
  };
};

// src/video/VideoForRendering.tsx

var VideoForRenderingForwardFunction = ({
  onError,
  volume: volumeProp,
  allowAmplificationDuringRender,
  playbackRate,
  onDuration,
  toneFrequency,
  name,
  acceptableTimeShiftInSeconds,
  delayRenderRetries,
  delayRenderTimeoutInMilliseconds,
  loopVolumeCurveBehavior,
  audioStreamIndex,
  onVideoFrame,
  preservePitch,
  crossOrigin,
  ...props
}, ref) => {
  const absoluteFrame = useTimelinePosition();
  const frame = useCurrentFrame();
  const volumePropsFrame = useFrameForVolumeProp(loopVolumeCurveBehavior ?? "repeat");
  const videoConfig = useUnsafeVideoConfig();
  const videoRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const sequenceContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(SequenceContext);
  const htmlInCanvasContext = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(HtmlInCanvasAncestorContext);
  const sequencePlaybackRate = sequenceContext?.playbackRate ?? 1;
  const audioStartFrame = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(Html5MediaTrimContext);
  const environment = useRemotionEnvironment();
  const logLevel = useLogLevel();
  const mountTime = useMountTime();
  const { delayRender, continueRender } = useDelayRender();
  const { registerRenderAsset, unregisterRenderAsset } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(RenderAssetManager);
  const id = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => `video-${(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .random2 */ .Wy)(props.src ?? "")}-${sequenceContext?.cumulatedFrom}-${sequenceContext?.relativeFrom}-${sequenceContext?.durationInFrames}`, [
    props.src,
    sequenceContext?.cumulatedFrom,
    sequenceContext?.relativeFrom,
    sequenceContext?.durationInFrames
  ]);
  const volume = evaluateVolume({
    volume: volumeProp,
    frame: volumePropsFrame,
    mediaVolume: 1
  });
  warnAboutTooHighVolume(volume);
  const audioEnabled = useAudioEnabled();
  const videoEnabled = useVideoEnabled();
  const { shouldUseAudio } = useMediaAudioState({
    muted: props.muted ?? false,
    volume,
    audioEnabled
  });
  if (!videoConfig) {
    throw new Error("No video config found");
  }
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!props.src) {
      throw new Error("No src passed");
    }
    if (!shouldUseAudio) {
      return;
    }
    registerRenderAsset({
      type: "video",
      src: (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(props.src),
      id,
      frame: absoluteFrame,
      volume,
      mediaFrame: audioStartFrame + (frame - audioStartFrame) / sequencePlaybackRate,
      playbackRate: (playbackRate ?? 1) * sequencePlaybackRate,
      toneFrequency: toneFrequency ?? 1,
      audioStartFrame,
      audioStreamIndex: audioStreamIndex ?? 0,
      preservePitch: preservePitch ?? true
    });
    return () => unregisterRenderAsset(id);
  }, [
    shouldUseAudio,
    props.src,
    registerRenderAsset,
    id,
    unregisterRenderAsset,
    volume,
    frame,
    absoluteFrame,
    playbackRate,
    toneFrequency,
    audioStartFrame,
    sequencePlaybackRate,
    audioStreamIndex,
    preservePitch
  ]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useImperativeHandle)(ref, () => {
    return videoRef.current;
  }, []);
  useEmitVideoFrame({
    ref: videoRef,
    onVideoFrame: videoEnabled ? onVideoFrame : null
  });
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!videoEnabled) {
      return;
    }
    const { current } = videoRef;
    if (!current) {
      return;
    }
    const currentTime = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getMediaTime */ .CE)({
      frame,
      playbackRate: playbackRate || 1,
      startFrom: audioStartFrame,
      fps: videoConfig.fps
    });
    const handle = delayRender(`Rendering <Html5Video /> with src="${props.src}" at time ${currentTime}`, {
      retries: delayRenderRetries ?? undefined,
      timeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? undefined
    });
    if (window.process?.env?.NODE_ENV === "test") {
      continueRender(handle);
      return;
    }
    if (isApproximatelyTheSame(current.currentTime, currentTime)) {
      if (current.readyState >= 2) {
        continueRender(handle);
        return;
      }
      const loadedDataHandler = () => {
        continueRender(handle);
      };
      current.addEventListener("loadeddata", loadedDataHandler, { once: true });
      return () => {
        current.removeEventListener("loadeddata", loadedDataHandler);
      };
    }
    const endedHandler = () => {
      continueRender(handle);
    };
    const seek = seekToTimeMultipleUntilRight({
      element: current,
      desiredTime: currentTime,
      fps: videoConfig.fps,
      logLevel,
      mountTime
    });
    seek.prom.then(() => {
      continueRender(handle);
    });
    current.addEventListener("ended", endedHandler, { once: true });
    const errorHandler = () => {
      if (current?.error) {
        console.error("Error occurred in video", current?.error);
        if (onError) {
          return;
        }
        throw new MediaPlaybackError({
          message: `The browser threw an error while playing the video ${props.src}: Code ${current.error.code} - ${current?.error?.message}. See https://remotion.dev/docs/media-playback-error for help. Pass an onError() prop to handle the error.`,
          src: props.src
        });
      } else {
        throw new MediaPlaybackError({
          message: "The browser threw an error",
          src: props.src
        });
      }
    };
    current.addEventListener("error", errorHandler, { once: true });
    return () => {
      seek.cancel();
      current.removeEventListener("ended", endedHandler);
      current.removeEventListener("error", errorHandler);
      continueRender(handle);
    };
  }, [
    videoEnabled,
    volumePropsFrame,
    props.src,
    playbackRate,
    videoConfig.fps,
    frame,
    audioStartFrame,
    onError,
    delayRenderRetries,
    delayRenderTimeoutInMilliseconds,
    logLevel,
    mountTime,
    continueRender,
    delayRender
  ]);
  const { src } = props;
  if (environment.isRendering) {
    (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
      if (window.process?.env?.NODE_ENV === "test") {
        return;
      }
      if (!videoEnabled && !shouldUseAudio) {
        return;
      }
      const newHandle = delayRender("Loading <Html5Video> duration with src=" + src, {
        retries: delayRenderRetries ?? undefined,
        timeoutInMilliseconds: delayRenderTimeoutInMilliseconds ?? undefined
      });
      const { current } = videoRef;
      const didLoad = () => {
        if (current?.duration) {
          onDuration(src, current.duration);
        }
        continueRender(newHandle);
      };
      if (current?.duration) {
        onDuration(src, current.duration);
        continueRender(newHandle);
      } else {
        current?.addEventListener("loadedmetadata", didLoad, { once: true });
      }
      return () => {
        current?.removeEventListener("loadedmetadata", didLoad);
        continueRender(newHandle);
      };
    }, [
      src,
      videoEnabled,
      shouldUseAudio,
      onDuration,
      delayRenderRetries,
      delayRenderTimeoutInMilliseconds,
      continueRender,
      delayRender
    ]);
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("video", {
    ref: videoRef,
    disableRemotePlayback: true,
    ...props,
    crossOrigin: crossOrigin ?? (htmlInCanvasContext === null ? undefined : "anonymous")
  });
};
var VideoForRendering = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(VideoForRenderingForwardFunction);

// src/video/html5-video.tsx

var VideoForwardingFunction = (props, ref) => {
  const {
    startFrom,
    endAt,
    trimBefore,
    trimAfter,
    durationInFrames,
    name,
    pauseWhenBuffering,
    _remotionInternalStack,
    _remotionInternalNativeLoopPassed,
    showInTimeline,
    onAutoPlayError,
    onVideoFrame,
    ...otherProps
  } = props;
  const { loop, ...propsOtherThanLoop } = props;
  const { fps } = useVideoConfig();
  const environment = useRemotionEnvironment();
  const shouldPauseWhenBuffering = (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .resolveV5Default */ .pp)(pauseWhenBuffering);
  if (environment.isClientSideRendering) {
    throw new Error("<Html5Video> is not supported in @remotion/web-renderer. Use <Video> from @remotion/media instead. See https://remotion.dev/docs/client-side-rendering/limitations");
  }
  const { durations, setDurations } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(DurationsContext);
  if (typeof ref === "string") {
    throw new Error("string refs are not supported");
  }
  if (typeof props.src !== "string") {
    throw new TypeError(`The \`<Html5Video>\` tag requires a string for \`src\`, but got ${JSON.stringify(props.src)} instead.`);
  }
  const preloadedSrc = usePreload(props.src);
  const onDuration = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => onMediaDuration.bind(null, setDurations), [setDurations]);
  const durationFetched = durations[(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(preloadedSrc)] ?? durations[(0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .getAbsoluteSrc */ .C6)(props.src)];
  validateMediaTrimProps({ startFrom, endAt, trimBefore, trimAfter });
  if (durationInFrames !== undefined) {
    (0,_chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__/* .validateDurationInFrames */ .wI)(durationInFrames, {
      component: "of the <Html5Video /> component",
      allowFloats: true
    });
  }
  const { trimBeforeValue, trimAfterValue } = resolveTrimProps({
    startFrom,
    endAt,
    trimBefore,
    trimAfter
  });
  const effectiveTrimAfter = getMediaTrimAfter({
    durationInFrames,
    trimAfter: trimAfterValue,
    trimBefore: trimBeforeValue
  });
  const loopDuration = effectiveTrimAfter ?? (durationFetched === undefined ? undefined : durationFetched * fps);
  if (loop && loopDuration !== undefined) {
    if (!Number.isFinite(loopDuration)) {
      return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5Video, {
        ...propsOtherThanLoop,
        ref,
        _remotionInternalStack,
        _remotionInternalNativeLoopPassed: true
      });
    }
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Loop, {
      durationInFrames: calculateMediaDuration({
        trimAfter: effectiveTrimAfter,
        mediaDurationInFrames: loopDuration,
        playbackRate: props.playbackRate ?? 1,
        trimBefore: trimBeforeValue
      }),
      layout: "none",
      name,
      showInTimeline: false,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5Video, {
        ...propsOtherThanLoop,
        ref,
        _remotionInternalStack,
        _remotionInternalNativeLoopPassed: true
      })
    });
  }
  if (typeof trimBeforeValue !== "undefined" || typeof effectiveTrimAfter !== "undefined") {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5MediaTrimContext.Provider, {
      value: trimBeforeValue ?? 0,
      children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Sequence, {
        layout: "none",
        from: 0 - (trimBeforeValue ?? 0),
        showInTimeline: false,
        durationInFrames: effectiveTrimAfter === undefined ? undefined : (trimBeforeValue ?? 0) + (effectiveTrimAfter - (trimBeforeValue ?? 0)) / (props.playbackRate ?? 1),
        name,
        children: /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Html5Video, {
          pauseWhenBuffering: shouldPauseWhenBuffering,
          onVideoFrame,
          ...otherProps,
          ref,
          showInTimeline,
          _remotionInternalStack
        })
      })
    });
  }
  validateMediaProps({
    playbackRate: props.playbackRate,
    preservePitch: props.preservePitch,
    volume: props.volume
  }, "Html5Video");
  if (environment.isRendering) {
    return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VideoForRendering, {
      onDuration,
      onVideoFrame: onVideoFrame ?? null,
      ...otherProps,
      ref
    });
  }
  return /* @__PURE__ */ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(VideoForPreview, {
    onlyWarnForMediaSeekingError: false,
    ...otherProps,
    ref,
    onVideoFrame: onVideoFrame ?? null,
    pauseWhenBuffering: shouldPauseWhenBuffering,
    onDuration,
    _remotionInternalStack: _remotionInternalStack ?? null,
    _remotionInternalNativeLoopPassed: _remotionInternalNativeLoopPassed ?? false,
    showInTimeline: showInTimeline ?? true,
    onAutoPlayError: onAutoPlayError ?? undefined
  });
};
var Html5Video = (0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(VideoForwardingFunction);
addSequenceStackTraces(Html5Video);
var Video = Html5Video;
// src/index.ts
checkMultipleRemotionVersions();
var Experimental = {
  Clipper,
  Null,
  useIsPlayer
};
var proxyObj = {};
var Config = new Proxy(proxyObj, {
  get(_, prop) {
    if (prop === "Bundling" || prop === "Rendering" || prop === "Log" || prop === "Puppeteer" || prop === "Output") {
      return Config;
    }
    return () => {
      console.warn("⚠️  The CLI configuration has been extracted from Remotion Core.");
      console.warn("Update the import from the config file:");
      console.warn();
      console.warn("- Delete:");
      console.warn('import {Config} from "remotion";');
      console.warn("+ Replace:");
      console.warn('import {Config} from "@remotion/cli/config";');
      console.warn();
      console.warn("For more information, see https://www.remotion.dev/docs/4-0-migration.");
      process.exit(1);
    };
  }
});
Sequence.displayName = "Sequence";
addSequenceStackTraces(Sequence);
setSequenceComponent(Sequence);
addSequenceStackTraces(Composition);
addSequenceStackTraces(Folder);



/***/ },

/***/ 9382
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GW: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.cq),
/* harmony export */   JC: () => (/* reexport safe */ _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__.Nc)
/* harmony export */ });
/* harmony import */ var _chunk_gbsxtw5k_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1220);




/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		var getProto = Object.getPrototypeOf ? (obj) => (Object.getPrototypeOf(obj)) : (obj) => (obj.__proto__);
/******/ 		var leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			var ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			var def = {};
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + chunkId + ".bundle.js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/getFullHash */
/******/ 	(() => {
/******/ 		__webpack_require__.h = () => ("892fd931ff4a4011")
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		var inProgress = {};
/******/ 		var dataWebpackPrefix = "remotion-mcp:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			8792: 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 		
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkremotion_mcp"] = self["webpackChunkremotion_mcp"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	__webpack_require__(6507);
/******/ 	__webpack_require__(3999);
/******/ 	__webpack_require__(7059);
/******/ 	__webpack_require__(3610);
/******/ 	var __webpack_exports__ = __webpack_require__(3482);
/******/ 	
/******/ })()
;
//# sourceMappingURL=bundle.js.map