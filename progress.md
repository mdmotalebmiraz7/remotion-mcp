# progress.md
## Completed
- DSL parser + edit ops, lint, sfx synth, frame analysis, MCP server (2 tools + prompt), CLI
- Verified: check (~12s), draft, final (15.5s reel ~2m16s sandbox), -14.2 LUFS, MCP stdio e2e
## In progress
- none
## Next session
- Test on Windows; per-scene render cache; overlapping transitions; whisper captions scene; more scene types

## v0.2.1 audio upgrade (2026-12-17)
- Added `tts=orpheus` adapter for a local OpenAI-compatible Orpheus WAV endpoint; English speaker aliases: tara/leah/jess/leo/dan/zac/mia/zoe.
- Added PCM WAV duration validation and cache keys that include Orpheus endpoint/speed settings.
- Fixed Edge TTS stream completion: early `close` no longer counts as successful audio completion.
- Added parser/provider/duration regression tests and documented the optional local Orpheus bridge.
- Verification in this environment: TypeScript syntax transpilation and DSL Orpheus header/narration test passed. Full npm build/test could not run because npm registry DNS/network access failed while installing dependencies; run `npm install && npm run build && npm test` on the target PC.

## v0.2.2 free Bangla voice (2026-12-17)
- Added `tts=parler` (Indic Parler-TTS) adapter + `tools/parler_server.py` (sentence chunking, style/speed, `--mock`, `--ngrok`), `tools/parler_colab.ipynb`, `tools/START-PARLER.bat`.
- Speakers: bn-female=aditi, bn-male=arjun (+ rashmi/tapan/riya/arnav); cache key includes URL/style/speed; `say` CLI supports RMCP_TTS=parler (writes .wav).
- Verified: tsc build, unit tests, e2e prepareVoice against mock server (Bangla + English scenes, wav timing, SRT cues).
- Not verified: real Parler generation quality, Colab/ngrok tunnel. Next: listen to aditi/arjun on a real script; compare with ElevenLabs; consider Indic-Speak model.

## v0.2.3 / monitor v0.3.2 audio+log fixes (2026-12-17)
- Fixed: default tts could not be set (RMCP_TTS env now read by dsl.ts); Colab notebook sets RMCP_TTS=parler, NO_COLOR=1.
- Fixed: voice failure was a quiet line in check mode and invisible in draft (background). Now `AUDIO NOT CREATED: reason` + draft/final not started; ttsPreflight() waits for Parler /health (RMCP_PARLER_WAIT_MS, default 60s).
- parler_server.py opens the port first and loads the model in a thread (/health ready/error, /tts 503 while loading).
- log.ts: colors only on a TTY (or FORCE_COLOR) -> clean log files. colab_live.py: ANSI strip, separate log timer, per-pane error isolation, only-on-change media updates, Parler log + status, Gradio 6 theme.
- Notebook: GPU check, import check, waits for model before tunnel, drains cloudflared pipe, relays [MCP]/[PARLER] lines.
- Verified in sandbox with mock Parler: loading->ready wait, server-down message, default-parler, Gradio 6.33 dashboard endpoints. NOT verified: real model on a Colab T4.
