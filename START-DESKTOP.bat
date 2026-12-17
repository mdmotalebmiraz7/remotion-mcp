@echo off
title Remotion Live Studio Desktop
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 20+ first.& pause & exit /b)
where python >nul 2>nul || (echo Install Python 3.10+ first.& pause & exit /b)
if not exist node_modules (call npm install)
call npm run build
python -m pip install --upgrade gradio
call npx electron .
