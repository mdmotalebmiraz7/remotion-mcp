# CLAUDE.md — remotion-mcp
Goal: minimize LLM tokens/calls for Remotion video making. Brief DSL in -> local pipeline -> compact text report out.
## Architecture decisions
- Skill content lives as code: `template/src/{theme,kit,scenes}.tsx` (not as prompt text).
- Spec passed to Remotion as inputProps (calculateMetadata sets size/fps/duration) -> bundle once, edits don't rebundle.
- Lint (`src/lint.ts`) enforces skill rules; analysis (`src/analyze.ts`) replaces LLM visual inspection; sheet.jpg only returned if look=true.
- draft/final render in detached background process (MCP client timeouts); progress in `out/progress.json`.
- Workspace must stay inside repo root (node_modules resolution). stdout is MCP channel: console.log -> stderr.
## Hardware/env
- Node 20+, Chrome Headless Shell (auto-download or CHROME_PATH), optional ffmpeg (loudnorm 2-pass -14 LUFS).
- remotion packages pinned to 4.0.550 (all @remotion/* must match exactly).
## Known issues / limits
- Contact-sheet/edge checks are heuristics (text-color pixel match); `custom` scenes skip motion check.
- Transitions are exit+enter (no overlap); per-scene render cache not implemented.
- Not tested on Windows paths yet.
- Narration: `scene ... ~ text` -> src/voice.ts (Edge TTS / ElevenLabs -> mp3; Orpheus / Parler -> wav, mp3Seconds reads real length, scene.sec stretched, cues -> out/subtitles.srt). Audio mixed by Remotion (<Audio> in Main.tsx); no ffmpeg needed except loudnorm.
- Only one background render at a time (workspace/.render.lock); each process bundles into .bundle-<pid>.
- `tts=parler`: HTTP adapter in src/voice.ts -> tools/parler_server.py (Indic Parler-TTS, Bangla). wav length via wavSeconds. Server `--mock` mode for pipeline tests. Real-model generation unverified in sandbox (no GPU/HF access).
