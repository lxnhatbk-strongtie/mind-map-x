@echo off
title XMind Web - Local Server
cd /d "%~dp0"
start "" "http://localhost:3456"
node server.js
pause
