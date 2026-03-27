@echo off
chcp 65001 >nul
echo 🚀 启动二十四节气文化平台（前端+后端）...
echo ==================================
echo.

REM 检查 Node.js 是否安装
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js 未安装，请先安装 Node.js
    pause
    exit /b 1
)

echo ✅ Node.js 版本:
node --version
echo ✅ npm 版本:
npm --version
echo.

REM 获取当前目录
set "PROJECT_DIR=%~dp0"

REM 检查并安装前端依赖
if not exist "%PROJECT_DIR%node_modules" (
    echo 📦 安装前端依赖...
    cd /d "%PROJECT_DIR%"
    npm install
    if errorlevel 1 (
        echo ❌ 前端依赖安装失败
        pause
        exit /b 1
    )
    echo ✅ 前端依赖安装成功
    echo.
)

REM 检查并安装后端依赖
if not exist "%PROJECT_DIR%backend\server-simple\node_modules" (
    echo 📦 安装后端依赖...
    cd /d "%PROJECT_DIR%backend\server-simple"
    npm install
    if errorlevel 1 (
        echo ❌ 后端依赖安装失败
        pause
        exit /b 1
    )
    echo ✅ 后端依赖安装成功
    echo.
)

echo 🔥 启动后端服务器...
cd /d "%PROJECT_DIR%backend\server-simple"
start "后端服务" cmd /k "npm start"

echo ⏳ 等待后端启动...
timeout /t 3 /nobreak >nul

echo 🔥 启动前端服务器...
cd /d "%PROJECT_DIR%"
start "前端服务" cmd /k "npm run dev"

echo.
echo ==================================
echo ✅ 服务已启动！
echo.
echo 前端地址: http://localhost:5173
echo 后端地址: http://localhost:3002
echo.
echo 按任意键关闭所有服务...
pause >nul

REM 关闭所有Node进程
taskkill /F /IM node.exe >nul 2>&1
echo 服务已停止
