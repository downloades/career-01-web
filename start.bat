@echo off
cd /d "%~dp0"

where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js / npm is not installed or not in PATH.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing packages...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

echo Starting dev server... (http://localhost:5171)
call npm run dev -- --open

if errorlevel 1 (
    echo [ERROR] Failed to start server.
    pause
)
