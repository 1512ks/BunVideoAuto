@echo off
rem Mo That Tuyet Bang qua web server cuc bo.
rem Mo thang index.html bang file:// thi trinh duyet chan video/anh nen, phai chay qua http.
cd /d "%~dp0"
echo Dang bat server tai http://localhost:8777 ...
start "That Tuyet Bang - server (dong cua so nay de tat)" /min python serve.py
timeout /t 2 >nul
start "" "http://localhost:8777/index.html"
echo.
echo Da mo trinh duyet. Nhan F11 de toan man hinh.
echo De tat: dong cua so "That Tuyet Bang - server".
timeout /t 4 >nul
