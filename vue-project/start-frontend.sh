#!/bin/bash

# 二十四节气文化平台 - 前端启动脚本 (Linux/Mac)
# 使用方法: chmod +x start-frontend.sh && ./start-frontend.sh

echo "🚀 启动二十四节气前端服务..."
echo "=================================="

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    exit 1
fi

# 检查 npm 是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装，请先安装 npm"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"
echo ""

# 进入项目根目录
cd "$(dirname "$0")"

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 首次运行，正在安装依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装成功"
    echo ""
fi

echo "🔥 启动前端开发服务器..."
echo ""
echo "前端服务将运行在: http://localhost:5173"
echo "按 Ctrl+C 停止服务"
echo "=================================="
echo ""

# 启动前端
npm run dev
