// One-click launcher: install -> build -> server -> tunnel -> prints the connector URL.
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
process.chdir(ROOT);
const PORT = process.env.PORT || "8787";
const win = process.platform === "win32";
const say = (s = "") => console.log(s);
const run = (cmd, args) => spawnSync(cmd, args, { stdio: "inherit", shell: true });
const kids = [];
const bye = () => kids.forEach((k) => { try { k.kill(); } catch {} });
process.on("exit", bye);
process.on("SIGINT", () => process.exit(0));

// 1) dependencies + build
if (!fs.existsSync(path.join(ROOT, "node_modules", "remotion")) || !fs.existsSync(path.join(ROOT, "node_modules", "msedge-tts"))) {
  say("[1/4] Installing dependencies (first time only, a few minutes)...");
  if (run("npm", ["install", "--no-audit", "--no-fund"]).status !== 0) throw new Error("npm install failed");
}
say("[2/4] Building...");
if (run("npm", ["run", "build"]).status !== 0) throw new Error("build failed");

// Chrome for rendering (one-time download)
if (!process.env.CHROME_PATH) {
  try {
    say("      Preparing Chrome Headless Shell (one-time download)...");
    const { ensureBrowser } = await import("@remotion/renderer");
    await ensureBrowser();
  } catch (e) { say("      (Chrome prepare failed, will retry on first render: " + e.message + ")"); }
}

// 2) secret token (stays the same between runs)
const tokenFile = path.join(ROOT, ".token");
const token = fs.existsSync(tokenFile) ? fs.readFileSync(tokenFile, "utf8").trim() : crypto.randomBytes(18).toString("hex");
fs.writeFileSync(tokenFile, token);

// 3) server
say("[3/4] Starting MCP server on port " + PORT + "...");
const server = spawn(process.execPath, ["dist/http.js"], { stdio: ["ignore", "inherit", "inherit"], env: { ...process.env, PORT, RMCP_TOKEN: token } });
kids.push(server);
server.on("exit", (c) => { say("Server stopped (" + c + ")"); process.exit(1); });

// 4) tunnel
async function findCloudflared() {
  const has = spawnSync(win ? "where" : "which", ["cloudflared"], { shell: true });
  if (has.status === 0) return "cloudflared";
  const local = path.join(ROOT, "tools", win ? "cloudflared.exe" : "cloudflared");
  if (fs.existsSync(local)) return local;
  const asset = win ? "cloudflared-windows-amd64.exe" : process.platform === "linux" ? "cloudflared-linux-amd64" : null;
  if (!asset) throw new Error("Install cloudflared first: brew install cloudflared");
  say("      Downloading cloudflared (one-time)...");
  const r = await fetch("https://github.com/cloudflare/cloudflared/releases/latest/download/" + asset);
  if (!r.ok) throw new Error("cloudflared download failed: HTTP " + r.status);
  fs.mkdirSync(path.dirname(local), { recursive: true });
  fs.writeFileSync(local, Buffer.from(await r.arrayBuffer()), { mode: 0o755 });
  return local;
}

say("[4/4] Opening tunnel...");
const cf = await findCloudflared();
const tun = spawn(cf, ["tunnel", "--no-autoupdate", "--url", "http://localhost:" + PORT], { stdio: ["ignore", "pipe", "pipe"], shell: false });
kids.push(tun);
tun.on("exit", (c) => { say("Tunnel stopped (" + c + ")"); process.exit(1); });
let shown = false;
const onData = (d) => {
  const m = String(d).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
  if (!m || shown) return;
  shown = true;
  const url = `${m[0]}/mcp/${token}`;
  if (win) spawnSync("clip", { input: url, shell: true });
  else if (process.platform === "darwin") spawnSync("pbcopy", { input: url });
  say();
  say("==================================================================");
  say(" READY. Add this URL as a connector in Claude.ai / ChatGPT:");
  say();
  say("   " + url);
  say();
  say((win || process.platform === "darwin" ? " (already copied to clipboard)  " : " ") + "Keep this window OPEN while using.");
  say(" The URL changes every time you start. Keep it secret.");
  say("==================================================================");
  say();
};
tun.stdout.on("data", onData);
tun.stderr.on("data", onData);
setTimeout(() => { if (!shown) say("(waiting for tunnel URL... check your internet)"); }, 20000);
