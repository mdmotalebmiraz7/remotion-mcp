// Local "eyes": numeric frame checks so the LLM never has to look at images.
import sharp from "sharp";

const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

export async function frameStats(file: string, textHex: string, tall: boolean) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const [tr, tg, tb] = rgb(textHex);
  const mx = Math.round(w * 0.04), my = Math.round(h * 0.04);
  let sum = 0, sq = 0, edge = 0, edgeN = 0, safe = 0, safeN = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 3;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sum += l; sq += l * l;
    const isText = Math.abs(r - tr) + Math.abs(g - tg) + Math.abs(b - tb) < 90;
    if (x < mx || x >= w - mx || y < my || y >= h - my) { edgeN++; if (isText) edge++; }
    if (tall && (y < h * 0.08 || y >= h * 0.9)) { safeN++; if (isText) safe++; }
  }
  const N = w * h, mean = sum / N;
  return { std: Math.sqrt(Math.max(0, sq / N - mean * mean)), edge: edge / edgeN, safe: safeN ? safe / safeN : 0 };
}

export async function motionDiff(a: string, b: string) {
  const load = (f: string) => sharp(f).resize(64, 64, { fit: "fill" }).greyscale().raw().toBuffer();
  const [x, y] = await Promise.all([load(a), load(b)]);
  let d = 0;
  for (let i = 0; i < x.length; i++) d += Math.abs(x[i] - y[i]);
  return d / x.length;
}

export async function contactSheet(files: string[], thumbW = 300): Promise<Buffer> {
  const thumbs = await Promise.all(files.map((f) => sharp(f).resize({ width: thumbW }).png().toBuffer()));
  const meta = await Promise.all(thumbs.map((t) => sharp(t).metadata()));
  const cols = Math.min(4, thumbs.length), rows = Math.ceil(thumbs.length / cols);
  const th = Math.max(...meta.map((m) => m.height ?? 0));
  return sharp({ create: { width: cols * thumbW, height: rows * th, channels: 3, background: "#000" } })
    .composite(thumbs.map((input, i) => ({ input, left: (i % cols) * thumbW, top: Math.floor(i / cols) * th })))
    .jpeg({ quality: 70 }).toBuffer();
}
