@echo off
title Remotion MCP
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js not found. Installing with winget...
  winget install -e --id OpenJS.NodeJS.LTS
  echo.
  echo Done. CLOSE this window and double-click START.bat again.
  pause
  exit /b
)
node launcher.mjs
echo.
echo Stopped. See messages above.
pause
