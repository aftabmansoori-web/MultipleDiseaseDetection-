@echo off
cd "%~dp0frontend"
start /b npm run dev > nul 2>&1
timeout /t 5 /nobreak > nul
cd "%~dp0"
start /b python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
echo Servers started. Check http://127.0.0.1:5173
pause