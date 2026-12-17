import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { run } from "./core.js";
import { block, c, err, log } from "./log.js";

const GRAMMAR =
  "Line1 (optional): reel|wide|square PALETTE FPS [nosfx] [music=file] [captions]. Palettes: dark-tech warm-editorial warm-premium clean-light | #bg,#pri,#acc,#txt. " +
  "Then one scene per line, fields split by |, last numeric = seconds, *word* = highlight. " +
  "hook TEXT|S; title T|SUB|S; list HEAD|a;b;c|S; stat 87.5%|LABEL|S; image FILE|CAPTION|S; video FILE|S; logo NAME|TAGLINE|S; cta TEXT|SUB|S; custom Name|S. Audio: upload your own voiceover in the Live Studio; generated voices are not used. stat value needs Latin digits.";

type R = { text: string; image?: Buffer };
const reply = (r: R) => ({
  content: [
    { type: "text" as const, text: r.text },
    ...(r.image ? [{ type: "image" as const, data: r.image.toString("base64"), mimeType: "image/jpeg" }] : []),
  ],
});

/** wraps every tool call with live terminal logging */
const safe = async (tool: string, a: Record<string, unknown>, f: () => Promise<R>) => {
  const t0 = Date.now();
  log(c.bold(c.mag("▶ " + tool)), c.dim(`name=${a.name ?? "default"} mode=${a.mode ?? "check"}${a.look ? " look" : ""}`));
  if (typeof a.brief === "string") block("   brief received:", a.brief, c.cyan);
  if (typeof a.edits === "string") block("   edits received:", a.edits, c.cyan);
  if (a.custom) log(c.dim("·"), c.dim("   custom components: " + Object.keys(a.custom as object).join(", ")));
  try {
    const r = await f();
    const bad = /errors?:|error:|not rendered|NOT started|AUDIO NOT CREATED|missing|not found/i.test(r.text);
    block(`${bad ? c.yellow("◀ report") : c.green("◀ report")} ${c.dim(((Date.now() - t0) / 1000).toFixed(1) + "s")}`, r.text, bad ? c.yellow : c.green);
    return reply(r);
  } catch (e) {
    err(`${tool} failed: ${String((e as Error).message ?? e).slice(0, 300)}`);
    return { ...reply({ text: "error: " + String((e as Error).message ?? e).slice(0, 400) }), isError: true };
  }
};

export function buildServer() {
  const server = new McpServer({ name: "remotion-mcp", version: "0.2.0" });

  server.tool(
    "video_make",
    "Make/check a motion-graphics video locally from a compact brief. " + GRAMMAR +
      " mode: check (default; lint + frame analysis, fast) | draft | final (background render). look=true attaches 1 contact-sheet image. Reuses saved brief if `brief` omitted.",
    {
      brief: z.string().optional(),
      name: z.string().optional(),
      mode: z.enum(["check", "draft", "final", "status"]).optional(),
      look: z.boolean().optional(),
      custom: z.record(z.string()).optional().describe("{PascalName: tsx} for `custom` scenes; linted"),
    },
    (a) => safe("video_make", a, () => run(a)),
  );

  server.tool(
    "video_edit",
    "Patch the saved brief instead of resending it. Lines: `N: scene line` replace, `+N: scene line` insert before N, `-N` delete, `h: header`. Then runs mode (default check).",
    { edits: z.string(), name: z.string().optional(), mode: z.enum(["check", "draft", "final"]).optional(), look: z.boolean().optional() },
    (a) => safe("video_edit", a, () => run(a)),
  );

  server.prompt("video", "Lean video prompt", { idea: z.string() }, ({ idea }) => ({
    messages: [{ role: "user", content: { type: "text", text: `Video idea: ${idea}\nWrite ONE brief (${GRAMMAR}) and call video_make. If the report lists problems, fix with video_edit. Reply in 1 line.` } }],
  }));

  return server;
}
