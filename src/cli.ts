#!/usr/bin/env node
import fs from "node:fs";
import { renderVideo, run } from "./core.js";
import { c, info, ok } from "./log.js";
const [cmd, name = "default", a, b] = process.argv.slice(2);
const out=(s:string)=>process.stdout.write(s);
const prog=(s:string)=>{const m=s.match(/(draft|final) (\d+)%/);if(m)info(`render ${m[1]} ${m[2]}%`);else if(s.includes("done"))ok(c.bold(s.trim()));};
(async()=>{if(cmd==="render")await renderVideo(name,(a as "draft"|"final")??"final",prog);else if(cmd==="make"){const r=await run({name,brief:fs.readFileSync(a,"utf8"),mode:"check"});out(r.text+"\n");if(b==="draft"||b==="final")await renderVideo(name,b,prog);}else if(cmd==="check"||cmd==="status")out((await run({name,mode:cmd})).text+"\n");else out("usage: rmcp make <name> <brief.txt> [draft|final] | render <name> draft|final | check <name> | status <name>\n");})().catch(e=>{console.error(e instanceof Error?e.message:e);process.exit(1);});
