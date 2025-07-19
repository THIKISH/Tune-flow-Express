@echo off
echo Starting TuneFlow Application...
echo.

echo Starting Backend Server...
start "TuneFlow Server" cmd /k "cd server && npm start"

echo Waiting 3 seconds for server to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend Client...
start "TuneFlow Client" cmd /k "cd client && npm start"

echo.
echo TuneFlow is starting up!
echo Server will be available at: http://localhost:5000
echo Client will be available at: http://localhost:3000
echo.
echo Press any key to close this window...
pause > nul 