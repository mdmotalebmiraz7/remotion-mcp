// Live terminal log (stderr only: stdout is reserved for the MCP protocol in stdio mode).
// Colors only on a real terminal. When stderr is a file/pipe (Colab log file, dashboards) raw ANSI codes show up as "[90m...[0m" garbage.
// FORCE_COLOR=1 turns them back on; NO_COLOR=1 always turns them off.
const on = !process.env.NO_COLOR && (!!process.stderr.isTTY || !!process.env.FORCE_COLOR);
const paint = (n: number) => (s: string) => (on ? `\x1b[${n}m${s}\x1b[0m` : s);
export const c = { dim: paint(90), red: paint(31), green: paint(32), yellow: paint(33), blue: paint(34), mag: paint(35), cyan: paint(36), bold: paint(1) };
const ts = () => new Date().toLocaleTimeString("en-GB");
const out = (s: string) => process.stderr.write(s + "\n");

export const log = (tag: string, msg: string) => out(`${c.dim(ts())} ${tag} ${msg}`);
export const info = (msg: string) => log(c.cyan("•"), msg);
export const ok = (msg: string) => log(c.green("✓"), msg);
export const warn = (msg: string) => log(c.yellow("!"), msg);
export const err = (msg: string) => log(c.red("✗"), msg);
export const block = (title: string, body: string, color: (s: string) => string = c.dim, max = 1200) => {
  const lines = body.slice(0, max).split("\n").map((l) => "      " + color(l));
  out(`${title}\n${lines.join("\n")}${body.length > max ? "\n      " + c.dim("…(truncated)") : ""}`);
};
