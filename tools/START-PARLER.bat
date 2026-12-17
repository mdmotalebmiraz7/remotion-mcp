@echo off
title Parler TTS server
cd /d "%~dp0\.."
where python >nul 2>nul
if errorlevel 1 (
  echo Python not found. Install Python 3.10+ from python.org, then run this again.
  pause
  exit /b
)
python -c "import parler_tts" >nul 2>nul
if errorlevel 1 (
  echo Installing Parler-TTS packages - first time only, large download...
  pip install torch soundfile numpy transformers sentencepiece
  pip install git+https://github.com/huggingface/parler-tts.git
)
python tools\parler_server.py
pause
