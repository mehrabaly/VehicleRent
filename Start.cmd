@echo off
setlocal
cd /d "%~dp0"
set "VITE_SUPABASE_URL="
set "VITE_SUPABASE_PUBLISHABLE_KEY="
if not exist node_modules\.bin\vite.cmd (
  call npm.cmd ci
  if errorlevel 1 goto failed
)
call npm.cmd run dev -- --open --port 5173 --strictPort
if not errorlevel 1 exit /b
:failed
pause
