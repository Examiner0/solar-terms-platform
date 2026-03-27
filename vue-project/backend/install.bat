@echo off
echo ====================================
echo 二十四节气后端依赖安装脚本
echo ====================================
echo.

echo 正在配置npm缓存目录...
npm config set cache %USERPROFILE%\.npm-cache --global

echo 正在清理npm缓存...
npm cache clean --force

echo.
echo 正在安装依赖...
npm install

if %errorLevel% equ 0 (
    echo.
    echo ====================================
    echo ✅ 依赖安装成功！
    echo ====================================
    echo.
    echo 下一步操作：
    echo 1. 启动服务：npm run dev
    echo 2. 访问API：http://localhost:3000
    echo.
) else (
    echo.
    echo ====================================
    echo ❌ 安装失败
    echo ====================================
    echo.
    echo 请尝试以下解决方案：
    echo 1. 以管理员身份运行此脚本
    echo 2. 关闭杀毒软件后重试
    echo 3. 手动执行：npm install
    echo.
)

pause