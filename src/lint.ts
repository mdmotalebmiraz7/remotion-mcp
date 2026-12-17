// The skill's non-negotiable rules, enforced by code instead of by the LLM remembering them.
export type Issue = { file: string; line: number; level: "err" | "warn"; rule: string };

function callBody(src: string, from: number): string {
  let d = 0;
  for (let i = from; i < src.length; i++) {
    if (src[i] === "(") d++;
    else if (src[i] === ")" && --d === 0) return src.slice(from, i + 1);
  }
  return src.slice(from);
}
const lineOf = (s: string, i: number) => s.slice(0, i).split("\n").length;

export function lintSource(file: string, src: string): Issue[] {
  const out: Issue[] = [];
  const add = (i: number, level: Issue["level"], rule: string) => out.push({ file, line: lineOf(src, i), level, rule });
  const re = (r: RegExp, level: Issue["level"], rule: string) => { for (const m of src.matchAll(r)) add(m.index ?? 0, level, rule); };

  re(/Easing\.linear|linearTiming/g, "err", "linear easing forbidden");
  re(/<Video[\s>]/g, "err", "use <OffthreadVideo>, not <Video>");
  re(/Math\.random\(|Date\.now\(|new Date\(|setTimeout|setInterval/g, "err", "non-deterministic: use random(seed)/frame");
  re(/@keyframes|\banimation\s*:|\btransition\s*:/g, "err", "CSS animation/transition does not render: drive from useCurrentFrame");
  re(/#[0-9a-fA-F]{6}\b/g, "err", "inline hex color: use theme");
  re(/(?:gap|margin\w*|padding\w*)\s*:\s*["'`][\d.]+em/g, "warn", "em gap/margin resolves vs parent font-size: use px");
  re(/\p{Extended_Pictographic}/gu, "warn", "emoji icon: draw with CSS/SVG in theme colors");
  re(/<img[\s>]/g, "warn", "use <Img> (waits for load) + KenBurns");

  for (const m of src.matchAll(/interpolate\(/g)) {
    const body = callBody(src, (m.index ?? 0) + "interpolate".length);
    if (/^\(\s*frame\b/.test(body)) {
      if (!/extrapolateLeft|CLAMP/.test(body) || !/extrapolateRight|CLAMP/.test(body)) add(m.index ?? 0, "err", "interpolate(frame) needs clamp both sides");
      if (!/easing/.test(body)) add(m.index ?? 0, "warn", "interpolate(frame) without easing (linear)");
    }
  }
  return out;
}

export const fmtIssues = (xs: Issue[]) => xs.map((x) => `${x.file}:${x.line} ${x.level} ${x.rule}`).join("\n");
