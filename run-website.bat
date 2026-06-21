@echo off
title MovieAI Website Server
cd /d "%~dp0"

echo Starting MovieAI website...
echo.

where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    start "" "http://localhost:8080"
    node server.js
    goto end
)

if exist "C:\Program Files\WindowsApps\OpenAI.Codex_26.506.3741.0_x64__2p2nqsd0c76g0\app\resources\node.exe" (
    start "" "http://localhost:8080"
    "C:\Program Files\WindowsApps\OpenAI.Codex_26.506.3741.0_x64__2p2nqsd0c76g0\app\resources\node.exe" server.js
    goto end
)

if exist "%LOCALAPPDATA%\OpenAI\Codex\bin\node.exe" (
    start "" "http://localhost:8080"
    "%LOCALAPPDATA%\OpenAI\Codex\bin\node.exe" server.js
    goto end
)

echo Node.js was not found.
echo Please install Node.js or open index.html directly in your browser.
pause

:end
