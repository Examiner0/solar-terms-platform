# 二十四节气文化平台 - 快速启动指南

## 📋 项目概述

这是一个完整的二十四节气文化展示平台，包含：
- ✅ 前端：Vue 3 + Vite + Tailwind CSS
- ✅ 后端：Node.js + Express
- ✅ 数据库：可选 MySQL（或使用内存版本）

## 🎯 系统要求

- Node.js >= 16.0.0
- npm >= 8.0.0
- 现代浏览器（Chrome、Firefox、Safari、Edge）

## 🚀 快速启动（推荐）

### 方案一：一键启动（最简单）⭐ 推荐

#### Windows
```bash
# 在项目根目录双击运行
start-all.bat
```

#### Linux/Mac
```bash
# 在项目根目录执行
chmod +x start-all.sh
./start-all.sh
```

这将自动：
1. 检查并安装前端依赖
2. 检查并安装后端依赖
3. 启动后端服务（端口3002）
4. 启动前端服务（端口5173）

---

### 方案二：使用简化版后端（无需数据库）

**最快速的启动方式，无需配置数据库！**

#### 1. 安装依赖

```bash
# 进入项目根目录
cd vue-project

# 安装前端依赖
npm install

# 进入后端目录安装依赖
cd backend/server-simple
npm install
```

#### 2. 启动后端服务

**Windows:**
```bash
# 双击运行
start-backend.bat
```
或
```bash
cd backend/server-simple
npm start
```

**Linux/Mac:**
```bash
# 在项目根目录执行
chmod +x start-backend.sh
./start-backend.sh
```
或
```bash
cd backend/server-simple
npm start
```

**预期输出：**
```
✅ 二十四节气API服务（简化版）运行在端口 3002
🌐 API地址: http://localhost:3002/api/solar-terms
❤️  健康检查: http://localhost:3002/health
```

#### 3. 启动前端服务

**Windows:**
```bash
# 双击运行
start-frontend.bat
```

**Linux/Mac:**
```bash
chmod +x start-frontend.sh
./start-frontend.sh
```

或手动启动：
```bash
# 在项目根目录
npm run dev
```

**预期输出：**
```
VITE v5.4.21  ready in 841 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

#### 4. 访问应用

在浏览器中打开：**http://localhost:5173/**

---

### 方案三：使用完整版后端（需要MySQL）

如果需要使用数据库持久化数据：

#### 1. 准备数据库

```bash
# 1. 创建数据库
mysql -u root -p
CREATE DATABASE solar_terms_db;
exit;

# 2. 导入数据
mysql -u root -p solar_terms_db < backend/database/database_insert_scripts.sql
```

#### 2. 配置数据库连接

编辑 `backend/server/.env` 文件：

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=你的密码
DB_NAME=solar_terms_db
PORT=3000
```

#### 3. 启动完整版后端

```bash
cd backend/server
npm install
npm start
```

#### 4. 启动前端（同方案一）

---

## 📁 启动脚本说明

### 跨平台启动脚本

| 脚本文件 | 适用平台 | 功能 |
|---------|---------|------|
| `start-all.bat` | Windows | 一键启动前端+后端 |
| `start-all.sh` | Linux/Mac | 一键启动前端+后端 |
| `start-backend.bat` | Windows | 仅启动后端 |
| `start-backend.sh` | Linux/Mac | 仅启动后端 |
| `start-frontend.bat` | Windows | 仅启动前端 |
| `start-frontend.sh` | Linux/Mac | 仅启动前端 |

### 使用示例

**Windows 用户：**
```bash
# 一键启动全部（推荐）
start-all.bat

# 或分别启动
start-backend.bat    # 终端1
start-frontend.bat   # 终端2
```

**Linux/Mac 用户：**
```bash
# 一键启动全部（推荐）
chmod +x start-all.sh
./start-all.sh

# 或分别启动
chmod +x start-backend.sh start-frontend.sh
./start-backend.sh   # 终端1
./start-frontend.sh  # 终端2
```

---

## 🔧 常见问题

### 问题1：端口被占用

**错误：** `Error: listen EADDRINUSE: address already in use`

**解决方案：**
```bash
# Windows
netstat -ano | findstr :3002
taskkill /PID <进程ID> /F

# macOS/Linux
lsof -ti :3002 | xargs kill -9
```

或修改端口：
- 后端：编辑 `backend/server-simple/app.js` 的 `PORT` 变量
- 前端：编辑 `src/utils/api.js` 的 `API_BASE_URL`

### 问题2：npm install 权限错误（Windows）

**错误：** `npm error code EPERM`

**解决方案：**
1. 以管理员身份运行 PowerShell
2. 或执行：
```powershell
npm config set cache $env:USERPROFILE\.npm-cache --global
npm cache clean --force
npm install
```

### 问题3：前端无法连接后端

**检查：**
1. 确认后端已启动（访问 http://localhost:3002/health）
2. 确认 API 地址配置正确（`src/utils/api.js`）
3. 检查浏览器控制台的错误信息

### 问题4：跨域（CORS）问题

后端已配置 CORS，如仍有问题，请检查：
- 后端是否正常运行
- 前端 API 地址是否正确

### 问题5：脚本无法执行（Linux/Mac）

**错误：** `Permission denied`

**解决方案：**
```bash
chmod +x start-all.sh start-backend.sh start-frontend.sh
```

---

## 📁 项目文件说明

### 核心文件

```
vue-project/
├── src/
│   ├── components/
│   │   ├── App.vue                    # 主应用组件
│   │   ├── SolarTermSearch.vue        # 搜索组件（下拉搜索）
│   │   ├── FourSeasons.vue            # 四季诗词组件
│   │   ├── HeroWheel.vue              # 节气轮盘
│   │   ├── SeasonFood.vue             # 季节饮食
│   │   └── Footer.vue                 # 页脚
│   ├── utils/
│   │   └── api.js                    # API调用工具（端口3002）
│   └── assets/images/              # 节气图片
├── backend/
│   ├── server-simple/                # 简化版后端（推荐）
│   │   ├── app.js                    # 服务器入口
│   │   ├── data/
│   │   │   └── solarTermsData.js    # 节气数据
│   │   └── package.json             # 后端依赖
│   ├── server/                      # 完整版后端（MySQL）
│   │   └── ...
│   └── database/
│       └── database_insert_scripts.sql
├── package.json                    # 前端依赖
├── vite.config.js                  # Vite配置
├── start-all.bat                   # Windows一键启动
├── start-all.sh                    # Linux/Mac一键启动
├── start-backend.bat               # Windows后端启动
├── start-backend.sh                # Linux/Mac后端启动
├── start-frontend.bat              # Windows前端启动
├── start-frontend.sh               # Linux/Mac前端启动
└── README.md                       # 项目文档
```

### 关键配置

**前端 API 配置：** `src/utils/api.js`
```javascript
const API_BASE_URL = 'http://localhost:3002/api';
```

**后端端口配置：** `backend/server-simple/app.js`
```javascript
const PORT = process.env.PORT || 3002;
```

---

## 🎨 功能特性

### 搜索功能
- ✅ 下拉搜索面板
- ✅ 搜索建议标签
- ✅ 热门搜索标签
- ✅ 季节快速筛选
- ✅ 实时搜索结果预览
- ✅ 占位符轮播提示
- ✅ 可搜索：节气、物候、饮食习俗、诗词

### 导航功能
- ✅ 固定顶部导航栏
- ✅ 当前选中状态指示
- ✅ 平滑滚动
- ✅ 欢迎弹窗提示

### 展示功能
- ✅ 24节气轮盘
- ✅ 四季诗词展示
- ✅ 节气美食介绍
- ✅ 节气详情弹窗

---

## 🔄 部署到生产环境

### 前端构建

```bash
# 构建生产版本
npm run build

# 预览构建
npm run preview
```

构建产物在 `dist/` 目录中，可部署到任意静态服务器。

### 后端部署

使用 PM2 管理进程：

```bash
npm install -g pm2
cd backend/server-simple
pm2 start app.js --name solar-terms-api
pm2 save
pm2 startup
```

---

## 📞 技术支持

如遇到问题，请检查：
1. Node.js 和 npm 版本
2. 终端输出的错误信息
3. 浏览器控制台的错误信息
4. 网络连接状态

---

## 📝 更新日志

### 最新功能
- 下拉搜索面板，包含搜索建议、热门搜索、季节筛选
- 实时搜索结果预览
- 占位符轮播提示
- 搜索物候、饮食习俗功能
- 四季诗词页面布局优化
- 导航栏优化
- 欢迎弹窗功能
- 跨平台启动脚本（Windows/Linux/Mac）

---

**祝您使用愉快！** 🎉
