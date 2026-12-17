# Colab one-click monitor

1. Upload this ZIP into Google Colab.
2. Open `tools/colab_one_click.ipynb`.
3. Run its single code cell.
4. The cell prints each installation stage and streams command output live:
   Node.js repository setup, Node.js + FFmpeg, npm dependencies, MCP build,
   Python packages, Parler TTS, and Cloudflare tunnel download/startup.
5. Copy the MCP connector URL printed in the cell into your chatbot.
6. Open the Gradio dashboard link to monitor video preview, frames, audio, SRT,
   and MCP logs. All generation prompts and commands remain in your chatbot.

The first Parler model download can take time; its output is relayed into the
same cell. Keep the Colab runtime active while your chatbot is connected.

## v0.3.2 - what changed (audio + logs)
- Narration default is now **Parler** in Colab (`RMCP_TTS=parler`). Before, a brief without `tts=parler` silently used Edge TTS, which usually fails from Colab.
- The connector URL is printed only **after** the Parler model is loaded (the cell waits and prints "[waiting] ..."). Choose a **T4 GPU** runtime first.
- If narration is impossible the report now starts with `AUDIO NOT CREATED: <reason>` and draft/final renders are **not started** (no silent videos).
- Logs: no more `[90m...[0m` color garbage; the dashboard has a separate **Voice server** log + a green/orange/red voice-server status line; logs have their own timer so a broken video file can no longer freeze them; MCP lines are also printed in the cell as `[MCP] ...`.
- The Cloudflare tunnel output is now drained for the whole session (before, the pipe could fill up and the connector would stop answering).

## Default voice and emotion
- Default narration voice: Indic Parler-TTS **aditi** (`bn-female`) with an expressive "warm, friendly, natural" delivery built in. `voice=bn-male` = arjun.
- Per-scene emotion (optional): `hook ... | 3 ~ [happy] আজ খুব ভালো দিন।`  Presets: happy excited sad calm serious news angry fear friendly story. Any text also works: `[soft and shy]`.
- Change the global default delivery with env `PARLER_DEFAULT_STYLE` before starting the notebook cell.

## v0.3.4 - Parler "runtime_version" fix
Symptom: `[parler] MODEL LOAD FAILED ... cannot import name 'runtime_version' from 'google.protobuf'`.
Cause: Colab has TensorFlow preinstalled; parler-tts downgrades protobuf, and `transformers` then crashes while importing TensorFlow.
Fix: TensorFlow/JAX are switched off for the voice server (`USE_TF=0 USE_FLAX=0 USE_JAX=0 USE_TORCH=1`). IMPORTANT: use the NEW cell from `tools/colab_one_click.ipynb` of this zip - the notebook cell is not inside the uploaded zip, so an old cell keeps the old behaviour.

## v0.3.5 - protobuf tokenizer fix + Hugging Face token
Symptom: the model downloads and its weights load, then `[parler] MODEL LOAD FAILED: ImportError: cannot import name 'runtime_version' from 'google.protobuf'` (raised while loading the tokenizer), so Step 8/9 (MCP URL + dashboard) never start.
Cause: installing parler-tts downgrades `protobuf` to 4.x, but `sentencepiece` needs a newer one.
Fix: the cell now runs `pip install -U "protobuf>=6.33.5"` AFTER the Parler install and verifies the import before Step 7.

Also new: the cell reads the Colab Secret `HF_TOKEN` (Notebook access ON) and passes it to the voice server.
`ai4bharat/indic-parler-tts` is gated: accept its terms once on huggingface.co with the SAME account that owns the token (403 "not in the authorized list" = terms not accepted yet).

IMPORTANT: the cell lives in `tools/colab_one_click.ipynb`, not in the uploaded ZIP's runtime. Always open the NEW notebook (or paste its cell) - an old cell keeps the old behaviour.
