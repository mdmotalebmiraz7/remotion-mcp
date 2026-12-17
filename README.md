# Remotion Live Studio (v0.4.0)

Create motion-graphics videos with Remotion. The Studio is designed around **your own uploaded audio** — AI voice generation has been removed from the workflow.

## Google Colab (recommended quick start)
1. Upload this ZIP to Google Colab.
2. Open `tools/colab_one_click.ipynb` and run its single cell.
3. Copy the private MCP URL into your connected assistant.
4. Ask the assistant to create a video. Open the Live Studio link printed by Colab.
5. Upload an MP3/WAV/M4A/AAC/OGG/FLAC recording in **Add your own voice recording**.
6. Render again. Your recording is added to the exported MP4.

## Local setup
Requirements: Node.js 20+, Python 3.10+, FFmpeg (for uploaded audio), Chrome Headless Shell (downloaded by Remotion on first render). Run `SETUP-DESKTOP.bat` once, then `START-DESKTOP.bat`.

```bash
npm install
npm run build
npm test
npm run http
```

For the local MCP endpoint, set `RMCP_TOKEN` and `PORT` before starting `dist/http.js`. For an easy Windows start, use `START.bat`.

## Desktop app (Electron)
The Electron shell opens the local Studio URL. Start the Studio service first, then run:

```bash
npm install
npm run desktop
```

Build installers: `npm run dist:win`, `npm run dist:mac`, or `npm run dist:linux`.

## GitHub release workflow
Push this project to a GitHub repository. The workflow in `.github/workflows/release.yml` builds Windows, macOS and Linux installers when you push a version tag such as `v0.4.0`. Download installers from the GitHub Release page.

## Brief syntax
```text
reel dark-tech 30
hook Stop making *boring* videos | 2.5
list Why | Fast; Local; Clear | 4
stat 87.5% | faster editing | 3
image C:\assets\photo.jpg | A short caption | 3
cta Try it *now* | example.com | 3
```

The dashboard shows the latest rendered video, scene frames, render progress and plain-language activity messages. The uploaded audio is used on the next render of the current project.

**Audio note:** audio is muxed into the exported video with FFmpeg. If the recording is shorter than the video, the export ends with the audio (`-shortest`). Use a recording that matches your intended video duration.


## Audio-to-SRT subtitles

In the Colab Live Studio, upload an MP3/WAV/M4A/AAC/OGG/FLAC recording, choose Auto detect, বাংলা, or English, then select **Create SRT subtitles from audio**. The generated `captions.srt` is saved in the current project's `out/` folder and is downloadable from the Studio. Install the optional transcription dependency in Colab with `pip install -q faster-whisper` if the setup cell has not already run. No voice generation is used.
