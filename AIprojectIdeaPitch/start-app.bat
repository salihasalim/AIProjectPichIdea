@echo off
echo Starting AI Project Idea Pitch Application...
echo.

echo Starting Backend API...
start "Backend API" cmd /k "cd /d %~dp0 && dotnet run"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo Starting Frontend Application...
start "Frontend App" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo Both applications are starting...
echo Backend API: https://localhost:7146
echo Frontend: http://localhost:4200
echo.
echo Press any key to close this window...
pause >nul