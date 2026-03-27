@echo off
echo ====================================
echo 二十四节气后端安装脚本
echo ====================================

REM 检查是否以管理员权限运行
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo 错误：请以管理员身份运行此脚本
    echo 右键点击 -> 以管理员身份运行
    pause
    exit /b 1
)

echo 正在安装后端依赖...

REM 设置用户目录缓存
npm config set cache %USERPROFILE%\.npm-cache --global

REM 清理缓存
npm cache clean --force

REM 安装依赖
npm install

if %errorLevel% equ 0 (
    echo.
    echo ✅ 依赖安装成功！
    echo.
    echo 下一步操作：
    echo 1. 配置数据库（修改 .env 文件）
    echo 2. 启动服务：npm run dev
) else (
    echo.
    echo ❌ 依赖安装失败，请检查错误信息
)

pause