import { parseBrief, applyEdits } from "./dsl.js";
import { lintSource } from "./lint.js";
import assert from "node:assert";
import { lintProject, initProject } from "./core.js";
const b=`reel dark-tech 30
hook Stop making *boring* videos | 2
list Why | Fast; Local; Cheap | 4
stat 87.5% | faster renders | 3
cta Try it *now* | github.com/you | 3`;
const r=parseBrief(b);assert(r.spec,r.errors.join());assert.equal(r.spec!.scenes.length,4);assert.equal((r.spec!.scenes[2] as any).value,87.5);assert.equal((r.spec!.scenes[2] as any).decimals,1);assert(parseBrief("hook").errors.length>0);assert.match(applyEdits(b,"-2\n2: hook New | 2").brief!,/hook New/);
const bad=`const x = interpolate(frame, [0,10], [0,1]);\nconst c = "#ff0000";\n<Video src="a"/>\nconst r = Math.random();\nstyle={{transition:"all 1s"}}`;const names=lintSource("bad.tsx",bad).map(i=>i.rule);for(const k of ["clamp","inline hex","OffthreadVideo","non-deterministic","CSS animation"])assert(names.some(n=>n.includes(k)),"missing rule: "+k);
const good=`interpolate(frame,[0,10],[0,1],{easing:t.ease.out,extrapolateLeft:"clamp",extrapolateRight:"clamp"})`;assert.equal(lintSource("g.tsx",good).length,0);
const dir=initProject("selftest");const own=lintProject(dir,true);assert.equal(own.length,0,"template violates its own rules:\n"+own.map(i=>`${i.file}:${i.line} ${i.rule}`).join("\n"));console.log("all tests passed");
