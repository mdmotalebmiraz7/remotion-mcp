#!/usr/bin/env python3
"""
Local Indic Parler-TTS server for remotion-mcp  (free, open source, Bangla-capable).

  pip install torch soundfile numpy transformers sentencepiece
  pip install git+https://github.com/huggingface/parler-tts.git
  python tools/parler_server.py                # http://127.0.0.1:5006
  python tools/parler_server.py --mock         # no model: sine-tone audio, for testing the pipeline only

Then in a brief:   wide dark-tech 30 tts=parler voice=bn-female captions

API
  GET  /health -> {"ok": true, "ready": true|false, "error": null|"...", "model": "...", "device": "...", "mock": false}
                  (the port opens immediately; "ready" turns true when the model has finished loading, /tts answers 503 until then)
  POST /tts    {"text": "...", "voice": "aditi", "style": "warm, expressive", "speed": 1.0} -> audio/wav (PCM16 mono)

Notes
  * Long text is split into sentence chunks (Parler quality drops on very long inputs) and joined with a short pause.
  * "voice" is the speaker name written into the voice description. Bengali: aditi, arjun (recommended), rashmi, tapan, riya, arnav.
  * "style" is free text appended to the description, e.g. "warm, calm, expressive". "speed" < 0.95 -> slow, > 1.05 -> fast.
  * Env: PARLER_MODEL (default ai4bharat/indic-parler-tts), PARLER_DEVICE (cuda/cpu), PARLER_DTYPE (float32|float16|bfloat16),
         PARLER_PORT, PARLER_HOST, PARLER_MAX_CHARS (chunk size, default 220), NGROK_AUTHTOKEN (only with --ngrok).
  * Each speaker should be tested on a real script before you commit to it; the model card lists the recommended speakers.
"""
import argparse, io, json, math, os, re, sys, threading, wave

# Colab ships TensorFlow/JAX with a newer protobuf than parler-tts allows. transformers would still try to import TensorFlow
# ("cannot import name 'runtime_version' from 'google.protobuf'") although we only need PyTorch -> switch the other backends off.
for _k, _v in (("USE_TF", "0"), ("USE_FLAX", "0"), ("USE_JAX", "0"), ("USE_TORCH", "1"), ("TRANSFORMERS_NO_TF", "1"), ("TRANSFORMERS_NO_FLAX", "1"), ("TF_CPP_MIN_LOG_LEVEL", "3")):
    os.environ.setdefault(_k, _v)
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

try:
    import numpy as np
except ImportError:
    sys.exit("numpy is required: pip install numpy")

MODEL_ID = os.environ.get("PARLER_MODEL", "ai4bharat/indic-parler-tts")
MAX_CHARS = int(os.environ.get("PARLER_MAX_CHARS", "220"))
PAUSE_SEC = 0.18
DEFAULT_STYLE = os.environ.get("PARLER_DEFAULT_STYLE", "warm, friendly and natural, like a real person talking, with expressive intonation and natural pauses")
LOCK = threading.Lock()
STATE = {"mock": False, "ready": False, "error": None, "model": None, "tok": None, "dtok": None, "device": "cpu", "sr": 44100}


# ---------------------------------------------------------------- text helpers
def split_text(text: str, limit: int = MAX_CHARS):
    """Sentence-aware chunking (Bangla danda, ., !, ?). Falls back to commas, then hard wrap."""
    text = re.sub(r"\s+", " ", text).strip()
    sentences = [s.strip() for s in re.split(r"(?<=[।॥.!?])\s+", text) if s.strip()]
    chunks, cur = [], ""
    for s in sentences:
        parts = [s]
        if len(s) > limit:
            parts = [p.strip() for p in re.split(r"(?<=[,;:،])\s+", s) if p.strip()]
        for p in parts:
            while len(p) > limit:  # hard wrap on a space
                cut = p.rfind(" ", 0, limit)
                cut = cut if cut > 20 else limit
                if cur:
                    chunks.append(cur); cur = ""
                chunks.append(p[:cut].strip()); p = p[cut:].strip()
            if cur and len(cur) + 1 + len(p) > limit:
                chunks.append(cur); cur = p
            else:
                cur = f"{cur} {p}".strip()
    if cur:
        chunks.append(cur)
    return chunks


def describe(voice: str, style: str, speed: float) -> str:
    name = (voice or "aditi").strip().capitalize()
    pace = "slow" if speed < 0.95 else "fast" if speed > 1.05 else "moderate"
    style = style.strip() if style and style.strip() else DEFAULT_STYLE
    extra = f" The delivery is {style.rstrip('.')}."
    return (f"{name}'s voice is expressive and natural, delivered at a {pace} pace, with clear pronunciation."
            f"{extra} The recording is very high quality, very clear, with no background noise.")


def to_wav(samples: "np.ndarray", sr: int) -> bytes:
    x = np.clip(samples.astype(np.float32), -1.0, 1.0)
    pcm = (x * 32767.0).astype("<i2").tobytes()
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm)
    return buf.getvalue()


# ---------------------------------------------------------------- engines
def load_model():
    import torch
    from transformers import AutoTokenizer
    from parler_tts import ParlerTTSForConditionalGeneration

    device = os.environ.get("PARLER_DEVICE") or ("cuda:0" if torch.cuda.is_available() else "cpu")
    dtype = getattr(torch, os.environ.get("PARLER_DTYPE", "float32"))
    print(f"[parler] loading {MODEL_ID} on {device} ({dtype}) ... first run downloads ~3.5 GB", flush=True)
    model = ParlerTTSForConditionalGeneration.from_pretrained(MODEL_ID, torch_dtype=dtype).to(device)
    STATE.update(
        model=model, device=device, sr=int(model.config.sampling_rate),
        tok=AutoTokenizer.from_pretrained(MODEL_ID),
        dtok=AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path),
    )
    if device == "cpu":
        print("[parler] WARNING: running on CPU - expect it to be very slow. A GPU (or free Colab T4) is strongly recommended.", flush=True)


def synth_chunk(chunk: str, description: str) -> "np.ndarray":
    if STATE["mock"]:  # deterministic tone, length ~ text length; lets you test timing/captions/mixing without a model
        sr = STATE["sr"]; secs = max(0.6, len(chunk) * 0.06)
        t = np.arange(int(sr * secs)) / sr
        env = np.minimum(1, np.minimum(t / 0.03, (secs - t) / 0.05))
        return (0.2 * np.sin(2 * math.pi * 220 * t) * env).astype(np.float32)
    import torch
    dev = STATE["device"]
    ids = STATE["dtok"](description, return_tensors="pt").input_ids.to(dev)
    pids = STATE["tok"](chunk, return_tensors="pt").input_ids.to(dev)
    with torch.no_grad():
        out = STATE["model"].generate(input_ids=ids, prompt_input_ids=pids)
    return out.float().cpu().numpy().squeeze().astype(np.float32)


def synthesize(text: str, voice: str, style: str, speed: float) -> bytes:
    chunks = split_text(text)
    if not chunks:
        raise ValueError("empty text")
    desc = describe(voice, style, speed)
    sr = STATE["sr"]
    gap = np.zeros(int(sr * PAUSE_SEC), dtype=np.float32)
    parts = []
    with LOCK:  # one generation at a time (GPU memory)
        for i, c in enumerate(chunks):
            print(f"[parler] {i + 1}/{len(chunks)} ({voice}): {c[:60]}{'...' if len(c) > 60 else ''}", flush=True)
            if i:
                parts.append(gap)
            parts.append(synth_chunk(c, desc))
    return to_wav(np.concatenate(parts), sr)


# ---------------------------------------------------------------- http
class Handler(BaseHTTPRequestHandler):
    def _send(self, code, body: bytes, ctype="application/json"):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.rstrip("/") in ("", "/health", "health"):
            self._send(200, json.dumps({"ok": True, "ready": STATE["ready"], "error": STATE["error"], "model": MODEL_ID, "device": STATE["device"], "mock": STATE["mock"]}).encode())
        else:
            self._send(404, b'{"error":"not found"}')

    def do_POST(self):
        if self.path.rstrip("/") not in ("/tts", "/v1/audio/speech"):
            return self._send(404, b'{"error":"not found"}')
        if STATE["error"]:
            return self._send(500, json.dumps({"error": "model failed to load: " + STATE["error"]}).encode())
        if not STATE["ready"]:
            return self._send(503, json.dumps({"error": "model still loading, try again in a minute"}).encode())
        try:
            n = int(self.headers.get("Content-Length", "0"))
            req = json.loads(self.rfile.read(n) or b"{}")
            text = req.get("text") or req.get("input") or ""
            wav = synthesize(str(text), str(req.get("voice") or "aditi"), str(req.get("style") or ""), float(req.get("speed") or 1.0))
            self._send(200, wav, "audio/wav")
        except Exception as e:  # report to the client (remotion-mcp prints it) and keep serving
            print(f"[parler] ERROR: {e}", file=sys.stderr, flush=True)
            self._send(500, json.dumps({"error": str(e)}).encode())

    def log_message(self, *a):  # quiet
        pass


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--host", default=os.environ.get("PARLER_HOST", "127.0.0.1"))
    ap.add_argument("--port", type=int, default=int(os.environ.get("PARLER_PORT", "5006")))
    ap.add_argument("--mock", action="store_true", help="skip the model; return tones (pipeline testing)")
    ap.add_argument("--ngrok", action="store_true", help="open a public tunnel (for Colab). Needs: pip install pyngrok and NGROK_AUTHTOKEN")
    args = ap.parse_args()

    STATE["mock"] = args.mock
    if args.mock:
        STATE["ready"] = True
    if args.ngrok:
        from pyngrok import ngrok
        if os.environ.get("NGROK_AUTHTOKEN"):
            ngrok.set_auth_token(os.environ["NGROK_AUTHTOKEN"])
        url = ngrok.connect(args.port).public_url
        print(f"\n[parler] PUBLIC URL: {url}\n[parler] On your PC:  set RMCP_PARLER_URL={url}   (then START.bat)\n", flush=True)
    # Open the port FIRST, then load the model in the background: clients get "loading" (503 / ready=false)
    # instead of "connection refused" during the multi-minute first download.
    srv = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"[parler] listening on http://{args.host}:{args.port}  (mock={args.mock})", flush=True)
    if not args.mock:
        def _load():
            try:
                load_model()
                STATE["ready"] = True
                print("[parler] model ready", flush=True)
            except BaseException as e:  # keep serving so /health can report the reason
                import traceback
                traceback.print_exc()
                STATE["error"] = f"{type(e).__name__}: {e}"
                print(f"[parler] MODEL LOAD FAILED: {STATE['error']}", flush=True)
        threading.Thread(target=_load, daemon=True).start()
    else:
        print("[parler] model ready (mock)", flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
