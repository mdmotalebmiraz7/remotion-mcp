// Deterministic synthesized SFX (no downloads, no LLM).
import fs from "node:fs";
import path from "node:path";
const SR = 44100;

function wav(x: Float32Array): Buffer {
  const b = Buffer.alloc(44 + x.length * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(x.length * 2, 40);
  x.forEach((v, i) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 2));
  return b;
}
function rng(seed: number) { let s = seed; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) / 4294967295) * 2 - 1; }; }

const whoosh = () => {
  const n = Math.floor(SR * 0.5), r = rng(7), o = new Float32Array(n);
  let y = 0;
  for (let i = 0; i < n; i++) { const t = i / n; y += (0.03 + 0.45 * Math.sin(Math.PI * t)) * (r() - y); o[i] = y * Math.pow(Math.sin(Math.PI * t), 1.5) * 2.2; }
  return o;
};
const thump = () => {
  const n = Math.floor(SR * 0.6), o = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += (2 * Math.PI * (45 + 90 * Math.exp(-t * 14))) / SR; o[i] = Math.sin(ph) * Math.exp(-t * 7) * 0.95; }
  return o;
};
export function ensureSfx(publicDir: string) {
  const d = path.join(publicDir, "sfx");
  fs.mkdirSync(d, { recursive: true });
  for (const [name, fn] of [["whoosh.wav", whoosh], ["thump.wav", thump]] as const) {
    const f = path.join(d, name);
    if (!fs.existsSync(f)) fs.writeFileSync(f, wav(fn()));
  }
}
