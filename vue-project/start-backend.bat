@echo off
echo ====================================
echo 二十四节气 - 启动后端服务
echo ====================================
echo.
cd /d "%~dp0backend\server-simple"
echo 当前目录: %CD%
echo.
echo 正在启动后端服务...
echo.
node app.js
echo.
echo 后端服务已停止
pause