@echo off
title Remotion Live Studio Setup
cd /d "%~dp0"
where node >nul 2>nul || (echo Please install Node.js 20 LTS.& pause & exit /b)
where python >nul 2>nul || (echo Please install Python 3.10+.& pause & exit /b)
call npm install
python -m pip install --upgrade gradio
call npm run build
echo.
echo Setup complete. Double-click START-DESKTOP.bat to open the app.
pause
