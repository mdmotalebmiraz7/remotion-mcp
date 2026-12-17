// Everything heavy runs here, locally. The LLM only sends a tiny brief and reads a tiny report.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { ensureBrowser, openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { applyEdits, parseBrief, type Spec } from "./dsl.js";
import { fmtIssues, lintSource, type Issue } from "./lint.js";
import { ensureSfx } from "./sfx.js";
import { contactSheet, frameStats, motionDiff } from "./analyze.js";
import { c, err, info, log, ok, warn } from "./log.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WORK = process.env.RMCP_DIR ?? path.join(ROOT, "workspace"); // must live inside ROOT (module resolution)
const CHROME = process.env.CHROME_PATH || null;
const TEXT: Record<string, string> = { "dark-tech": "#F4F4F5", "warm-editorial": "#1F1E1B", "warm-premium": "#F4E9DA", "clean-light": "#1A1A1A" };
const DIMS = { reel: [1080, 1920], wide: [1920, 1080], square: [1080, 1080] } as const;

export const safeName = (n?: string) => (n ?? "default").toLowerCase().replace(/[^a-z0-9_-]/g, "-").slice(0, 40) || "default";
const projPath = (name: string) => path.join(WORK, safeName(name));
const write = (f: string, c: string | Buffer) => { fs.mkdirSync(path.dirname(f), { recursive: true }); if (!fs.existsSync(f) || fs.readFileSync(f).compare(Buffer.from(c)) !== 0) fs.writeFileSync(f, c); };

function walk(dir: string, skip: (p: string) => boolean = () => false): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return skip(p) ? [] : e.isDirectory() ? walk(p, skip) : [p];
  });
}

export function initProject(name: string) {
  const dir = projPath(name);
  const tpl = path.join(ROOT, "template");
  for (const f of walk(path.join(tpl, "src"))) {
    const rel = path.relative(tpl, f);
    if (rel.startsWith(path.join("src", "custom"))) { if (!fs.existsSync(path.join(dir, rel))) write(path.join(dir, rel), fs.readFileSync(f)); continue; }
    write(path.join(dir, rel), fs.readFileSync(f)); // kit/scenes/theme always refreshed from template
  }
  const fonts: [string, string][] = [
    ["@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2", "SpaceGrotesk-700.woff2"],
    ["@fontsource/inter/files/inter-latin-500-normal.woff2", "Inter-500.woff2"],
  ];
  for (const [src, dst] of fonts) {
    const s = path.join(ROOT, "node_modules", src), d = path.join(dir, "public", "fonts", dst);
    if (fs.existsSync(s) && !fs.existsSync(d)) { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(s, d); }
  }
  ensureSfx(path.join(dir, "public"));
  return dir;
}

function writeCustom(dir: string, custom: Record<string, string> = {}, used: string[] = []) {
  const cdir = path.join(dir, "src", "custom");
  for (const [n, code] of Object.entries(custom)) {
    if (!/^[A-Z][A-Za-z0-9]*$/.test(n)) throw new Error(`custom name '${n}' must be PascalCase`);
    write(path.join(cdir, n + ".tsx"), code);
  }
  const names = fs.existsSync(cdir) ? fs.readdirSync(cdir).filter((f) => f.endsWith(".tsx")).map((f) => f.slice(0, -4)).filter((n) => used.includes(n)) : [];
  write(path.join(cdir, "index.ts"), names.length ? names.map((n) => `export { default as ${n} } from "./${n}";`).join("\n") + "\n" : "export {};\n");
}

export function lintProject(dir: string, all = false, used: string[] = []): Issue[] {
  const base = path.join(dir, "src");
  const files = walk(base, (p) => !all && !p.includes(path.join("src", "custom"))).filter(
    (f) => /\.tsx?$/.test(f) && !f.endsWith("theme.ts") && !f.endsWith("index.ts") && (all || used.includes(path.basename(f, ".tsx"))),
  );
  return files.flatMap((f) => lintSource(path.relative(dir, f), fs.readFileSync(f, "utf8")));
}

function stageAssets(spec: Spec, dir: string): string[] {
  const errs: string[] = [];
  const pub = path.join(dir, "public");
  const fix = (v: unknown): string | undefined => {
    if (typeof v !== "string" || !v) return undefined;
    const cands = [v, path.join(pub, v)];
    const hit = cands.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
    if (!hit) { errs.push(`asset not found: ${v} (give a full path or put it in ${pub})`); return v; }
    const base = path.basename(hit);
    if (path.resolve(hit) !== path.resolve(pub, base)) fs.copyFileSync(hit, path.join(pub, base));
    return base;
  };
  for (const sc of spec.scenes) if (sc.type === "image" || sc.type === "video") sc.src = fix(sc.src);
  if (spec.music) spec.music = fix(spec.music);
  return errs;
}

let bundleCache: { key: string; url: string } | null = null;
async function getBundle(dir: string) {
  const h = crypto.createHash("sha1");
  for (const f of walk(path.join(dir, "src")).sort()) h.update(f).update(fs.readFileSync(f));
  for (const f of walk(path.join(dir, "public")).sort()) { const s = fs.statSync(f); h.update(f + s.size + s.mtimeMs); }
  const key = dir + h.digest("hex");
  if (bundleCache?.key === key) return bundleCache.url;
  const url = await bundle({ entryPoint: path.join(dir, "src", "index.ts"), publicDir: path.join(dir, "public"), outDir: path.join(dir, ".bundle-" + process.pid) });
  bundleCache = { key, url };
  return url;
}

const TIMEOUT = Number(process.env.RMCP_TIMEOUT_MS) || 120000; // Remotion default is 30s: too short on slow/busy PCs
const CONCURRENCY = Number(process.env.RMCP_CONCURRENCY) || 2; // Remotion default = cores/2 tabs -> ERR_INSUFFICIENT_RESOURCES on small PCs

// ---- one render at a time (global lock) + stale-progress detection ----
const LOCK = path.join(WORK, ".render.lock");
const alive = (pid: unknown) => { if (typeof pid !== "number") return false; try { process.kill(pid, 0); return true; } catch { return false; } };
const lockPid = () => { try { return Number(fs.readFileSync(LOCK, "utf8")) || 0; } catch { return 0; } };
const busyPid = () => { const p = lockPid(); return p && p !== process.pid && alive(p) ? p : 0; };
const takeLock = () => { fs.mkdirSync(WORK, { recursive: true }); fs.writeFileSync(LOCK, String(process.pid)); };
const dropLock = () => { if (lockPid() === process.pid) try { fs.rmSync(LOCK); } catch {} };

async function browser() {
  if (!CHROME) await ensureBrowser();
  return openBrowser("chrome", { browserExecutable: CHROME, logLevel: "error" });
}

const plan = (spec: Spec) => {
  let t = 0;
  return { scenes: spec.scenes.map((sc) => { const dur = Math.max(30, Math.round(sc.sec * spec.fps)); const o = { sc, start: t, dur }; t += dur; return o; }), total: t };
};

export type RunOpts = { name?: string; brief?: string; edits?: string; custom?: Record<string, string>; mode?: "check" | "draft" | "final" | "status"; look?: boolean };

export async function run(o: RunOpts): Promise<{ text: string; image?: Buffer }> {
  const name = safeName(o.name);
  const dir = initProject(name);
  const briefFile = path.join(dir, "brief.txt");
  let brief = o.brief ?? (fs.existsSync(briefFile) ? fs.readFileSync(briefFile, "utf8") : "");
  if (o.edits) {
    const r = applyEdits(brief, o.edits);
    if (r.error) return { text: "edit error: " + r.error };
    brief = r.brief!;
  }
  const mode = o.mode ?? "check";
  if (mode === "status") return { text: readProgress(dir) };
  if (!brief) return { text: "no brief yet: send `brief`" };

  const parsed = parseBrief(brief);
  if (!parsed.spec) { warn("brief has errors, nothing rendered"); return { text: "brief errors:\n" + parsed.errors.join("\n") }; }
  const spec = parsed.spec;
  info(`project "${name}": ${spec.scenes.length} scenes [${spec.scenes.map((x) => x.type).join(" > ")}]`);
  fs.writeFileSync(briefFile, brief.endsWith("\n") ? brief : brief + "\n");
  const used = spec.scenes.filter((s) => s.type === "custom").map((s) => String(s.name));
  writeCustom(dir, o.custom, used);
  const missing = used.filter((n) => !fs.existsSync(path.join(dir, "src", "custom", n + ".tsx")));
  if (missing.length) return { text: `custom component(s) missing: ${missing.join(", ")} -> send in \`custom\` {Name: tsx}` };
  const aerr = stageAssets(spec, dir);
  if (aerr.length) return { text: aerr.join("\n") };

  const issues = lintProject(dir, false, used);
  const errs = issues.filter((i) => i.level === "err");
  (errs.length ? warn : ok)(`lint: ${errs.length} errors, ${issues.length - errs.length} warnings`);
  const [w, h] = DIMS[spec.format];
  const { scenes, total } = plan(spec);
  const head = `spec ok: ${spec.scenes.length} scenes ${(total / spec.fps).toFixed(1)}s ${w}x${h}@${spec.fps}`;
  const lintTxt0 = issues.length ? `lint: ${errs.length} err ${issues.length - errs.length} warn\n${fmtIssues(issues)}` : "lint: ok";
  const lintTxt = lintTxt0;
  if (errs.length) return { text: `${head}\n${lintTxt}\n(not rendered: fix errors)` };

  if (mode === "draft" || mode === "final") {
    const busy = busyPid();
    if (busy) return { text: `${head}\nrender already running (pid ${busy}). Wait for it to finish (mode=status) - starting another one overloads the PC.` };
    const out = path.join(dir, "out");
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, "spec.json"), JSON.stringify(spec));
    fs.writeFileSync(path.join(out, "progress.json"), JSON.stringify({ state: "queued", kind: mode, pct: 0 }));
    const cli = path.join(ROOT, "dist", "cli.js");
    info(`${mode} render starting in background (progress prints here)`);
    const child = spawn(process.execPath, [cli, "render", name, mode], { stdio: ["ignore", 2, 2], windowsHide: true });
    if (child.pid) { fs.mkdirSync(WORK, { recursive: true }); fs.writeFileSync(LOCK, String(child.pid)); }
    child.unref();
    return { text: `${head}\n${lintTxt}\n${mode} render started in background -> ${path.join(out, mode + ".mp4")}\n(check later with mode=status, or just open the file)` };
  }

  // ---- check: stills + numeric analysis ----
  info("bundling project (cached if unchanged)...");
  const serveUrl = await getBundle(dir);
  info("starting headless Chrome...");
  const b = await browser();
  const fdir = path.join(dir, "out", "frames");
  fs.rmSync(fdir, { recursive: true, force: true });
  fs.mkdirSync(fdir, { recursive: true });
  const textHex = spec.pal ? spec.pal[3] : TEXT[spec.palette] ?? "#FFFFFF";
  const tall = spec.format === "reel";
  const probs: string[] = [];
  const sheet: string[] = [];
  try {
    const comp = await selectComposition({ serveUrl, id: "Main", inputProps: spec, puppeteerInstance: b, logLevel: "error", timeoutInMilliseconds: TIMEOUT });
    const shot = async (n: number, k: string, frame: number) => {
      const output = path.join(fdir, `s${n}_${k}.png`);
      await renderStill({ composition: comp, serveUrl, output, frame: Math.min(frame, comp.durationInFrames - 1), inputProps: spec, scale: 0.5, puppeteerInstance: b, overwrite: true, imageFormat: "png", logLevel: "error", timeoutInMilliseconds: TIMEOUT });
      return output;
    };
    for (let i = 0; i < scenes.length; i++) {
      const { sc, start, dur } = scenes[i];
      const n = i + 1;
      const p: string[] = [];
      log(c.cyan("•"), `checking frames: scene ${n}/${scenes.length} (${sc.type})`);
      const a = await shot(n, "a", start + 1);
      const bb = await shot(n, "b", start + 14);
      const s = await shot(n, "s", start + Math.min(Math.round(dur * 0.6), 50));
      const files = [bb, s];
      if (scenes.length <= 5) files.push(await shot(n, "e", start + dur - 4));
      sheet.push(s);
      let edge = 0, safe = 0, blank = false;
      for (const f of files) { const st = await frameStats(f, textHex, tall); edge = Math.max(edge, st.edge); safe = Math.max(safe, st.safe); if (f === s && st.std < 4) blank = true; }
      if (edge > 0.002) p.push(`text touches edge ${(edge * 100).toFixed(1)}%`);
      if (safe > 0.002) p.push(`text in platform UI zone ${(safe * 100).toFixed(1)}%`);
      if (blank) p.push("blank frame");
      if ((await motionDiff(a, bb)) < 0.6 && sc.type !== "custom") p.push("nothing moves in first 14 frames");
      if (p.length) probs.push(`s${n} ${sc.type}: ${p.join("; ")}`);
      (p.length ? warn : ok)(`scene ${n} ${sc.type}: ${p.length ? p.join("; ") : "ok"}`);
    }
    fs.writeFileSync(path.join(dir, "out", "sheet.jpg"), await contactSheet(sheet));
  } finally {
    await b.close({ silent: true });
  }
  const sheetBuf = fs.readFileSync(path.join(dir, "out", "sheet.jpg"));
  return { text: `${head}\n${lintTxt}\nframes: ${probs.length ? "\n" + probs.join("\n") : "all ok"}\nsheet: ${path.join(dir, "out", "sheet.jpg")}`, image: o.look ? sheetBuf : undefined };
}

function readProgress(dir: string) {
  const f = path.join(dir, "out", "progress.json");
  if (!fs.existsSync(f)) return "no render yet";
  const p = JSON.parse(fs.readFileSync(f, "utf8"));
  if (["queued", "voice", "bundling", "rendering"].includes(p.state) && p.pid && !alive(p.pid)) return `STALE: ${p.kind} render died at ${p.state} ${p.pct}% (process ${p.pid} is gone). Run mode=draft again.`;
  if (p.state === "error") return `last render FAILED (saved result, not a new check): ${p.msg}\nrun mode=draft again to retry`;
  return p.state === "done" ? `done: ${p.file}${p.note ? " (" + p.note + ")" : ""}` : p.state === "error" ? `error: ${p.msg}` : `${p.kind} ${p.state} ${p.pct}%`;
}

function newestAudio(out: string): string | null {
  if (!fs.existsSync(out)) return null;
  const candidates = fs.readdirSync(out).filter((f) => /^voiceover\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(f)).map((f) => path.join(out, f));
  return candidates[0] ?? null;
}

// ---- blocking render, used by CLI (and by the detached background process) ----
export async function renderVideo(nameIn: string, kind: "draft" | "final", emit: (s: string) => void = () => {}) {
  const name = safeName(nameIn);
  const dir = initProject(name);
  const out = path.join(dir, "out");
  const pf = path.join(out, "progress.json");
  fs.mkdirSync(out, { recursive: true });
  const setP = (x: object) => fs.writeFileSync(pf, JSON.stringify({ kind, pid: process.pid, ...x }));
  try {
    const other = busyPid();
    if (other) throw new Error(`another render is already running (pid ${other})`);
    takeLock();
    const parsed = parseBrief(fs.readFileSync(path.join(dir, "brief.txt"), "utf8"));
    if (!parsed.spec) throw new Error(parsed.errors.join("; "));
    const spec = parsed.spec;
    writeCustom(dir, {}, spec.scenes.filter((s) => s.type === "custom").map((s) => String(s.name)));
    const aerr = stageAssets(spec, dir);
    if (aerr.length) throw new Error(aerr.join("; "));
    // Voice generation is intentionally disabled. The user supplies a recorded audio file in the Studio.
    setP({ state: "bundling", pct: 0 });
    info(`${kind} render: bundling...`);
    const serveUrl = await getBundle(dir);
    const file = path.join(out, kind + ".mp4");
    // try with CONCURRENCY tabs, then once more with 1 tab if the PC runs out of resources / times out
    const tries = [CONCURRENCY, 1];
    for (let i = 0; i < tries.length; i++) {
      const b = await browser();
      let last = -1;
      try {
        const comp = await selectComposition({ serveUrl, id: "Main", inputProps: spec, puppeteerInstance: b, logLevel: "error", timeoutInMilliseconds: TIMEOUT });
        await renderMedia({
          composition: comp, serveUrl, codec: "h264", outputLocation: file, inputProps: spec, puppeteerInstance: b, logLevel: "error",
          crf: kind === "final" ? 16 : 30, scale: kind === "final" ? 1 : 0.5,
          concurrency: tries[i], timeoutInMilliseconds: TIMEOUT,
          onProgress: (p) => { const pct = Math.round(p.progress * 100); if (pct === last) return; last = pct; setP({ state: "rendering", pct }); if (pct % 10 === 0) emit(`\r${kind} ${pct}%`); },
        });
        break;
      } catch (e) {
        const msg = String((e as Error).message ?? e);
        if (i < tries.length - 1 && /INSUFFICIENT_RESOURCES|Timed out|timeout|crash|Target closed/i.test(msg)) {
          warn(`render failed (${msg.slice(0, 120)}) - retrying with 1 tab`);
          setP({ state: "bundling", pct: 0 });
          await new Promise((r) => setTimeout(r, 3000));
          continue;
        }
        throw e;
      } finally { await b.close({ silent: true }); }
    }
    let note = "";
    const uploadedAudio = newestAudio(out);
    if (uploadedAudio) {
      const ff = spawnSync("ffmpeg", ["-y", "-i", file, "-i", uploadedAudio, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", file + ".audio.mp4"], { encoding: "utf8" });
      if (ff.status !== 0) throw new Error("Could not add uploaded audio. Please check that FFmpeg is installed and the audio file is valid.");
      fs.renameSync(file + ".audio.mp4", file);
      note = "Your uploaded audio was added to the video.";
    }
    if (kind === "final" && (spec.sfx || spec.music || uploadedAudio)) note = [note, loudnorm(file)].filter(Boolean).join(" ");
    setP({ state: "done", pct: 100, file, note });
    emit(`\ndone ${file} ${note}\n`);
    return file;
  } catch (e) {
    setP({ state: "error", msg: String((e as Error).message ?? e).slice(0, 300) });
    throw e;
  } finally {
    dropLock();
    try { fs.rmSync(path.join(dir, ".bundle-" + process.pid), { recursive: true, force: true }); } catch {}
  }
}

/** two-pass loudnorm to -14 LUFS, TP -1 (needs ffmpeg on PATH; skipped otherwise) */
function loudnorm(file: string): string {
  const has = spawnSync(process.platform === "win32" ? "where" : "which", ["ffmpeg"]);
  if (has.status !== 0) return "ffmpeg not found: loudness not normalized";
  const T = "I=-14:TP=-1:LRA=11";
  const p1 = spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-af", `loudnorm=${T}:print_format=json`, "-f", "null", "-"], { encoding: "utf8" });
  const m = (p1.stderr ?? "").match(/\{[\s\S]*?"target_offset"[\s\S]*?\}/);
  if (!m) return "loudnorm measure failed";
  const j = JSON.parse(m[0]);
  const tmp = file + ".tmp.mp4";
  const p2 = spawnSync("ffmpeg", ["-y", "-hide_banner", "-i", file, "-c:v", "copy", "-af",
    `loudnorm=${T}:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`, "-ar", "48000", tmp], { encoding: "utf8" });
  if (p2.status !== 0) return "loudnorm apply failed";
  fs.renameSync(tmp, file);
  return `loudnorm: ${Number(j.input_i).toFixed(1)} -> -14 LUFS`;
}
