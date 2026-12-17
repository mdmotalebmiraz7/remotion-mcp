import os, re, time, json, inspect, shutil, subprocess
from pathlib import Path
import gradio as gr
ROOT = Path(os.environ.get('RMCP_COLAB_ROOT', Path(__file__).resolve().parents[1]))
WORK = ROOT / 'workspace'
MCP_LOG = Path(os.environ.get('RMCP_MCP_LOG', '/content/remotion-mcp.log'))
MCP_URL = os.environ.get('RMCP_MCP_URL', '')
ANSI = re.compile(r'\x1b\[[0-9;?]*[A-Za-z]')
FRIENDLY = [(r'project ".*?"', 'Your video project is being prepared'),(r'lint:.*', 'Checking your video layout'),(r'bundling project.*', 'Preparing the video preview'),(r'starting headless Chrome.*', 'Starting the video renderer'),(r'render.*?starting in background.*', 'Your video is now rendering'),(r'render(?:ing)? (\d+)%', r'Rendering your video: \1%'),(r'checking frames: scene (\d+)/(\d+).*', r'Checking scene \1 of \2'),(r'scene (\d+) .*: ok', r'Scene \1 looks good'),(r'done .*', 'Your video is ready')]
def friendly_logs():
    try: raw=MCP_LOG.read_text(errors='replace')[-18000:]
    except Exception: raw='Waiting for your first video request…'
    raw=ANSI.sub('',raw)
    out=[]
    for line in raw.splitlines()[-90:]:
        line=re.sub(r'^\s*\d\d:\d\d:\d\d\s*', '', line)
        line=re.sub(r'^\s*[•✓!✗▶◀]+\s*','',line)
        for pat,rep in FRIENDLY:
            if re.search(pat,line,re.I): line=re.sub(pat,rep,line,flags=re.I); break
        if any(x in line.lower() for x in ['token','pid','stack','typescript','bundle-','/content/','traceback']): continue
        if line.strip(): out.append('• '+line.strip()[:180])
    return '\n'.join(out[-45:]) or 'Your studio is ready. Create a video from your connected assistant.'
def projects():
    return sorted([p for p in WORK.iterdir() if p.is_dir() and not p.name.startswith('.')],key=lambda p:p.stat().st_mtime,reverse=True) if WORK.exists() else []
def latest():
    ps=projects(); return ps[0] if ps else None
def status_text():
    p=latest()
    if not p:return 'Ready when you are — ask your connected assistant to create a video.'
    prog=p/'out'/'progress.json'
    try:j=json.loads(prog.read_text()); st=j.get('state','waiting'); pct=j.get('pct',0)
    except: st='waiting';pct=0
    labels={'queued':'Your video is queued','bundling':'Preparing scenes and assets','rendering':f'Rendering your video — {pct}%','done':'Your video is ready','error':'Something needs attention'}
    return f'**{p.name}** · {labels.get(st,"Waiting for render")}'+(f'\n{j.get("msg","")}' if st=='error' else '')
def media_refresh():
    p=latest()
    if not p:return status_text(),gr.update(),gr.update(),gr.update()
    out=p/'out'; vids=sorted(out.glob('*.mp4'),key=lambda x:x.stat().st_mtime,reverse=True) if out.exists() else []
    frames=sorted((out/'frames').glob('*.png')) if (out/'frames').exists() else []
    sheet=out/'sheet.jpg'; imgs=([str(sheet)] if sheet.exists() else [])+[str(x) for x in frames[-12:]]
    video=str(vids[0]) if vids else None
    return status_text(),gr.update(value=video),gr.update(value=imgs),gr.update(value=friendly_logs())
def upload_audio(file):
    p=latest()
    if not p:return 'Create a video project first, then upload your voice recording.'
    if not file:return 'Choose an audio file first.'
    ext=Path(file).suffix.lower()
    if ext not in ['.mp3','.wav','.m4a','.aac','.ogg','.flac']:return 'Please choose MP3, WAV, M4A, AAC, OGG or FLAC.'
    out=p/'out';out.mkdir(parents=True,exist_ok=True)
    for old in out.glob('voiceover.*'): old.unlink(missing_ok=True)
    shutil.copy2(file,out/('voiceover'+ext))
    return f'Audio added to **{p.name}**. Next, create subtitles from this recording or render your video.'

def make_srt(file, language):
    p=latest()
    if not p:return 'Create a video project first.', None
    if not file:return 'Upload your audio recording first.', None
    ext=Path(file).suffix.lower()
    if ext not in ['.mp3','.wav','.m4a','.aac','.ogg','.flac']:return 'Please choose a supported audio file.', None
    out=p/'out';out.mkdir(parents=True,exist_ok=True)
    audio=out/('voiceover'+ext)
    if Path(file).resolve()!=audio.resolve(): shutil.copy2(file,audio)
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        return 'Subtitle support is not installed in this Colab session. Run the setup cell: pip install -q faster-whisper', None
    try:
        import torch
        use_cuda=torch.cuda.is_available()
    except Exception: use_cuda=False
    model_name='small'
    try:
        model=WhisperModel(model_name,device='cuda' if use_cuda else 'cpu',compute_type='float16' if use_cuda else 'int8')
        lang=None if language=='Auto detect' else ('bn' if language=='বাংলা' else 'en')
        segments, info=model.transcribe(str(audio),language=lang,beam_size=5,vad_filter=True)
        def stamp(seconds):
            ms=max(0,int(round(seconds*1000))); h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); sec,ms=divmod(ms,1000)
            return f'{h:02d}:{m:02d}:{sec:02d},{ms:03d}'
        rows=[]
        for i,seg in enumerate(segments,1):
            txt=(seg.text or '').strip()
            if txt: rows.append(f'{i}\n{stamp(seg.start)} --> {stamp(seg.end)}\n{txt}')
        if not rows:return 'No speech was detected in this recording.', None
        srt=out/'captions.srt';srt.write_text('\n\n'.join(rows)+'\n',encoding='utf-8')
        detected=getattr(info,'language',None) or 'unknown'
        return f'Subtitles are ready ({detected}). You can download the SRT file below.', str(srt)
    except Exception as e:
        return f'Could not create subtitles. Please try again with a shorter or clearer recording. Details: {str(e)[:220]}', None
CSS='''
:root{--bg:#080d18;--panel:#101a2b;--line:#24344c;--muted:#9aabc2;--cyan:#4de2e8;--blue:#638cff}
.gradio-container{max-width:1500px!important;background:radial-gradient(ellipse at 20% 0%,#172a49 0,#080d18 48%)!important;color:#edf5ff!important}
#hero{padding:28px 32px;border:1px solid #29415e;border-radius:24px;background:linear-gradient(115deg,#132641dd,#0d1728ee);box-shadow:0 18px 60px #0005}
#hero h1{font-size:34px;letter-spacing:-1.2px;margin:0;color:#f4f8ff}#hero p{color:#a9bdd7;margin:8px 0 0}
.panel{background:#101a2bdd!important;border:1px solid #263a55!important;border-radius:18px!important;padding:18px!important}
button.primary{background:linear-gradient(90deg,#3acbd7,#638cff)!important;color:#061321!important;border:0!important;font-weight:700!important}
footer{display:none!important} .prose h3{color:#eaf4ff}
'''
with gr.Blocks(css=CSS,title='Remotion Live Studio',theme=gr.themes.Soft(primary_hue='cyan',neutral_hue='slate')) as demo:
    gr.HTML('<div id="hero"><h1>Remotion <span style="color:#4de2e8">Live Studio</span></h1><p>Create • Preview • Refine • Render — your video workspace</p></div>')
    with gr.Row():
        with gr.Column(scale=7):
            with gr.Group(elem_classes=['panel']):
                gr.Markdown('### Latest video preview')
                status=gr.Markdown('Waiting for your first project…')
                video=gr.Video(label='Latest render',autoplay=False)
                gr.Markdown('### Scene frames and storyboard')
                gallery=gr.Gallery(label='Preview frames from the latest scene check',columns=4,height=260,object_fit='contain')
            with gr.Group(elem_classes=['panel']):
                gr.Markdown('### Add your own audio & subtitles')
                gr.Markdown('Upload your recording. The studio can add it to the video and create a downloadable SRT subtitle file. No AI voice generation.')
                audio=gr.File(label='Your audio recording',file_types=['.mp3','.wav','.m4a','.aac','.ogg','.flac'],type='filepath')
                upload_btn=gr.Button('Add audio to current project',variant='primary')
                upload_result=gr.Markdown()
                upload_btn.click(upload_audio,inputs=audio,outputs=upload_result)
                language=gr.Dropdown(choices=['Auto detect','বাংলা','English'],value='Auto detect',label='Subtitle language')
                srt_btn=gr.Button('Create SRT subtitles from audio',variant='primary')
                srt_result=gr.Markdown()
                srt_file=gr.File(label='Download subtitle file (.srt)',interactive=False)
                srt_btn.click(make_srt,inputs=[audio,language],outputs=[srt_result,srt_file])
        with gr.Column(scale=4):
            with gr.Group(elem_classes=['panel']):
                gr.Markdown('### Studio activity')
                logs=gr.Textbox(label='What is happening',lines=25,interactive=False,autoscroll=True)
                gr.Markdown('<span style="color:#9aabc2">Updates automatically. Messages are written in plain language.</span>')
            with gr.Group(elem_classes=['panel']):
                gr.Markdown('### Connection')
                gr.Textbox(value=MCP_URL,label='Private assistant connection URL',interactive=False)
                gr.Markdown('Keep this Colab session open while your assistant is creating videos.')
    timer=gr.Timer(2)
    timer.tick(media_refresh,outputs=[status,video,gallery,logs],show_progress='hidden')
    demo.load(media_refresh,outputs=[status,video,gallery,logs])
demo.queue().launch(server_name='127.0.0.1' if os.environ.get('RMCP_LOCAL_DESKTOP') else '0.0.0.0',server_port=7860,share=not bool(os.environ.get('RMCP_LOCAL_DESKTOP')),show_error=True,allowed_paths=[str(WORK),str(ROOT)])
