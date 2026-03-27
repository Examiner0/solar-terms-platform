#!/bin/bash

# 二十四节气文化平台 - 一键启动脚本 (Linux/Mac)
# 使用方法: chmod +x start-all.sh && ./start-all.sh

echo "🚀 启动二十四节气文化平台（前端+后端）..."
echo "=================================="
echo ""

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"
echo ""

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# 检查并安装前端依赖
if [ ! -d "$SCRIPT_DIR/node_modules" ]; then
    echo "📦 安装前端依赖..."
    cd "$SCRIPT_DIR"
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 前端依赖安装失败"
        exit 1
    fi
    echo "✅ 前端依赖安装成功"
    echo ""
fi

# 检查并安装后端依赖
if [ ! -d "$SCRIPT_DIR/backend/server-simple/node_modules" ]; then
    echo "📦 安装后端依赖..."
    cd "$SCRIPT_DIR/backend/server-simple"
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 后端依赖安装失败"
        exit 1
    fi
    echo "✅ 后端依赖安装成功"
    echo ""
fi

echo "🔥 启动后端服务器..."
cd "$SCRIPT_DIR/backend/server-simple"
npm start &
BACKEND_PID=$!

echo "⏳ 等待后端启动..."
sleep 3

echo "🔥 启动前端服务器..."
cd "$SCRIPT_DIR"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "=================================="
echo "✅ 服务已启动！"
echo ""
echo "前端地址: http://localhost:5173"
echo "后端地址: http://localhost:3002"
echo ""
echo "按 Ctrl+C 停止所有服务..."
echo "=================================="

# 捕获 Ctrl+C 信号
trap "echo ''; echo '正在停止服务...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT

# 等待进程
wait
