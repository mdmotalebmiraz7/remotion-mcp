// Compact line-based brief -> spec. ~10x fewer tokens than writing TSX or JSON.
export type Scene = { type: string; sec: number; [k: string]: unknown };
export type Spec = {
  format: "reel" | "wide" | "square"; palette: string; pal?: string[]; fps: number; music?: string; sfx: boolean; scenes: Scene[];
  captions: boolean;
};

const TYPES = ["hook", "title", "list", "stat", "image", "video", "logo", "cta", "custom"];
const DEF_SEC: Record<string, number> = { hook: 2.5, title: 3, list: 4, stat: 3, image: 3, video: 5, logo: 4, cta: 3, custom: 4 };
const FIELDS: Record<string, string[]> = {
  hook: ["text"], title: ["text", "sub"], list: ["head", "items"], stat: ["stat", "label"],
  image: ["src", "caption"], video: ["src"], logo: ["text", "tagline"], cta: ["text", "sub"], custom: ["name"],
};
const REQUIRED: Record<string, string[]> = {
  hook: ["text"], title: ["text"], list: ["items"], stat: ["stat", "label"], image: ["src"], video: ["src"], logo: ["text"], cta: ["text"], custom: ["name"],
};

export const splitBrief = (brief: string) => {
  const lines = brief.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
  const first = lines[0]?.split(/\s+/)[0]?.toLowerCase();
  const hasHeader = !!first && !TYPES.includes(first);
  return { header: hasHeader ? lines[0] : "", scenes: hasHeader ? lines.slice(1) : lines };
};

export function parseBrief(brief: string): { spec?: Spec; errors: string[] } {
  const errors: string[] = [];
  const { header, scenes } = splitBrief(brief);
  const spec: Spec = { format: "reel", palette: "dark-tech", fps: 30, sfx: true, captions: false, scenes: [] };
  for (const tok of header.split(/\s+/).filter(Boolean)) {
    const k = tok.toLowerCase();
    if (["reel", "wide", "square"].includes(k)) spec.format = k as Spec["format"];
    else if (/^\d+$/.test(k)) spec.fps = Math.min(60, Math.max(15, Number(k)));
    else if (k === "nosfx") spec.sfx = false;
    else if (k.startsWith("music=")) spec.music = tok.slice(6);
    else if (k === "captions") spec.captions = true;
    else if (k.includes(",") && k.includes("#")) {
      const p = k.split(",");
      if (p.length === 4 && p.every((h) => /^#[0-9a-f]{6}$/.test(h))) spec.pal = p;
      else errors.push("header: custom palette = 4 hex colors bg,primary,accent,text e.g. #0a0a0f,#7c3aed,#22d3ee,#f4f4f5");
    } else spec.palette = k;
  }
  if (!spec.pal && !["dark-tech", "warm-editorial", "warm-premium", "clean-light"].includes(spec.palette))
    errors.push(`header: unknown palette '${spec.palette}'`);

  scenes.forEach((rawLine, i) => {
    const n = i + 1;
    const m = rawLine.match(/^(\w+)\s*(.*)$/);
    if (!m || !TYPES.includes(m[1].toLowerCase())) { errors.push(`scene ${n}: unknown type (use ${TYPES.join("/")})`); return; }
    const type = m[1].toLowerCase();
    const f = m[2].split("|").map((s) => s.trim());
    let sec = DEF_SEC[type];
    if (f.length > 1 && /^\d+(\.\d+)?$/.test(f[f.length - 1])) sec = Number(f.pop());
    if (type === "list" && f.length === 1) f.unshift("");
    const names = FIELDS[type];
    const o: Record<string, string> = {};
    names.forEach((nm, j) => { if (f[j]) o[nm] = f[j]; });
    for (const r of REQUIRED[type]) if (!o[r]) errors.push(`scene ${n} (${type}): missing ${r}`);
    if (sec < 1 || sec > 60) errors.push(`scene ${n}: seconds must be 1-60`);
    const sc: Scene = { type, sec };
    if (type === "list") { sc.head = o.head; sc.items = (o.items ?? "").split(";").map((s) => s.trim()).filter(Boolean); }
    else if (type === "stat") {
      const sm = (o.stat ?? "").match(/^([^\d.-]*)(-?[\d,]*\.?\d+)(.*)$/);
      if (!sm) errors.push(`scene ${n} (stat): value like 87.5% / $1.2M / 10x`);
      else {
        const num = sm[2].replace(/,/g, "");
        Object.assign(sc, { prefix: sm[1], value: Number(num), decimals: (num.split(".")[1] ?? "").length, suffix: sm[3], label: o.label });
      }
    } else Object.assign(sc, o);
    spec.scenes.push(sc);
  });
  if (!spec.scenes.length) errors.push("no scenes");
  return { spec: errors.length ? undefined : spec, errors };
}

/** edit ops: "N: scene line" replace | "+N: scene line" insert before N | "-N" delete | "h: header" */
export function applyEdits(brief: string, ops: string): { brief?: string; error?: string } {
  const { header, scenes } = splitBrief(brief);
  let h = header;
  const list = [...scenes];
  for (const raw of ops.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    let m;
    if ((m = raw.match(/^h:\s*(.*)$/i))) h = m[1];
    else if ((m = raw.match(/^-(\d+)$/))) { const i = Number(m[1]) - 1; if (!list[i]) return { error: `no scene ${m[1]}` }; list.splice(i, 1); }
    else if ((m = raw.match(/^\+(\d+):\s*(.*)$/))) list.splice(Math.min(Number(m[1]) - 1, list.length), 0, m[2]);
    else if ((m = raw.match(/^(\d+):\s*(.*)$/))) { const i = Number(m[1]) - 1; if (!list[i]) return { error: `no scene ${m[1]}` }; list[i] = m[2]; }
    else return { error: `bad op '${raw}' (use "N: line", "+N: line", "-N", "h: header")` };
  }
  return { brief: [h, ...list].filter(Boolean).join("\n") };
}
