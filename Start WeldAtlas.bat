@echo off
setlocal
title WeldAtlas
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo WeldAtlas needs Node.js to run.
  echo This computer does not have Node.js yet.
  echo.
  echo The Node.js download page will open now.
  echo Install the LTS version, then double-click this file again.
  echo.
  pause
  start "" "https://nodejs.org"
  exit /b 1
)

if not exist "node_modules" (
  echo.
  echo First start: installing parts. This can take a few minutes.
  echo Please wait and do not close this window.
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo Install failed. Check that this computer has internet, then try again.
    echo.
    pause
    exit /b 1
  )
)

if not exist ".next\BUILD_ID" (
  echo.
  echo First start: building WeldAtlas. This can take a few minutes.
  echo Please wait and do not close this window.
  echo.
  call npm run build
  if errorlevel 1 (
    echo.
    echo Build failed. Please send this window text to your helper.
    echo.
    pause
    exit /b 1
  )
)

echo.
echo WeldAtlas is starting.
echo.
echo On this computer, open:      http://localhost:3000
echo On a phone on the same Wi-Fi: http://THIS-COMPUTER-IP:3000
echo   (To find the IP: run ipconfig in another window and look for IPv4 Address.)
echo.
echo Keep this window open while you use WeldAtlas.
echo Close this window to stop WeldAtlas.
echo.

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 4; Start-Process 'http://localhost:3000'"

call npm start

echo.
echo WeldAtlas has stopped.
echo.
pause
endlocal
