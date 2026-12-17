#!/usr/bin/env node
// Remote MCP (Streamable HTTP) for claude.ai / ChatGPT web. Bind to localhost; expose with a tunnel.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { buildServer } from "./mcp.js";
import { c, info, log, warn } from "./log.js";

console.log = console.error;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.PORT ?? 8787);
const tokenFile = path.join(ROOT, ".token");
const TOKEN = process.env.RMCP_TOKEN || (fs.existsSync(tokenFile) ? fs.readFileSync(tokenFile, "utf8").trim() : (() => {
  const t = crypto.randomBytes(18).toString("hex"); fs.writeFileSync(tokenFile, t); return t;
})());
const MOUNT = `/mcp/${TOKEN}`;

const readBody = (req: http.IncomingMessage) => new Promise<string>((res, rej) => {
  let d = ""; req.on("data", (c) => { d += c; if (d.length > 5e6) rej(new Error("too large")); }); req.on("end", () => res(d)); req.on("error", rej);
});

http.createServer(async (req, res) => {
  try {
    const url = (req.url ?? "").split("?")[0];
    if (url !== MOUNT) { warn(`blocked request to ${url.slice(0, 30)} (wrong path/token)`); res.writeHead(404).end("not found"); return; }
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Expose-Headers", "mcp-session-id");
    if (req.method === "OPTIONS") { res.writeHead(204).end(); return; }
    if (req.method !== "POST") { res.writeHead(405, { Allow: "POST" }).end("stateless server: POST only"); return; }
    const raw = await readBody(req);
    try {
      const j = raw ? JSON.parse(raw) : {};
      for (const m of Array.isArray(j) ? j : [j]) {
        if (m.method === "tools/call") info(c.dim(`request: tools/call ${m.params?.name}`));
        else if (m.method) log(c.dim("·"), c.dim(`request: ${m.method}`));
      }
    } catch {}
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    const server = buildServer();
    res.on("close", () => { transport.close(); server.close(); });
    await server.connect(transport);
    await transport.handleRequest(req, res, raw ? JSON.parse(raw) : undefined);
  } catch (e) {
    console.error("request error:", e);
    if (!res.headersSent) res.writeHead(500).end("error");
  }
}).listen(PORT, "127.0.0.1", () => {
  info(`server listening on http://127.0.0.1:${PORT}  (waiting for AI requests, every call will show here)`);
});
