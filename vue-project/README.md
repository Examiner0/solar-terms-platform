# 二十四节气平台

一个基于Vue 3和Node.js的二十四节气信息平台，提供节气查询、物候介绍、饮食习俗和诗词欣赏等功能。

## 🌟 功能特点

- 🔍 **智能搜索**：支持节气名称、物候、饮食、诗词等多维度搜索
- 📅 **节气详情**：展示节气的详细信息、物候变化、饮食习俗和诗词
- 🎨 **精美界面**：采用现代化UI设计，支持季节主题切换
- 📱 **响应式设计**：完美适配各种设备尺寸
- 🌐 **在线部署**：支持云端部署，随时随地访问

## 🛠️ 技术栈

### 前端
- Vue 3 - 渐进式JavaScript框架
- Vite - 下一代前端构建工具
- Tailwind CSS - 实用优先的CSS框架

### 后端
- Node.js - JavaScript运行环境
- Express - Web应用框架
- MySQL2 - MySQL数据库驱动

### 部署
- Vercel - 前端托管平台
- Railway - 后端和数据库托管平台

## 📦 项目结构

```
vue-project/
├── src/                    # 前端源代码
│   ├── components/         # Vue组件
│   ├── utils/             # 工具函数
│   └── App.vue            # 主应用组件
├── backend/               # 后端代码
│   ├── server/            # Express服务器
│   │   ├── routes/        # API路由
│   │   ├── config/        # 配置文件
│   │   └── app.js         # 应用入口
│   └── database/          # 数据库脚本
│       ├── database_schema.sql
│       └── database_insert_scripts.sql
├── public/                # 静态资源
└── package.json           # 项目配置
```

## 🚀 快速开始

### 前置要求

- Node.js >= 18.0.0
- MySQL >= 8.0
- npm 或 yarn

### 本地开发

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd vue-project
   ```

2. **安装前端依赖**
   ```bash
   npm install
   ```

3. **安装后端依赖**
   ```bash
   cd backend/server
   npm install
   ```

4. **配置数据库**
   ```bash
   # 创建数据库
   mysql -u root -p < backend/database/database_schema.sql
   
   # 导入数据
   mysql -u root -p solar_terms_db < backend/database/database_insert_scripts.sql
   ```

5. **配置环境变量**
   ```bash
   # 在 backend/server 目录下创建 .env 文件
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=solar_terms_db
   DB_PORT=3306
   ```

6. **启动服务**
   ```bash
   # 启动后端（在 backend/server 目录）
   npm run dev
   
   # 启动前端（在项目根目录）
   npm run dev
   ```

7. **访问应用**
   - 前端：http://localhost:5173
   - 后端API：http://localhost:3000

## 📖 API文档

### 节气相关

- `GET /api/solar-terms` - 获取所有节气
- `GET /api/solar-terms/season/:season` - 按季节查询
- `GET /api/solar-terms/name/:name` - 按名称查询详情
- `GET /api/solar-terms/search?q=keyword` - 搜索节气

### 健康检查

- `GET /health` - 检查服务状态

## 🌐 部署

详细的部署指南请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📝 开发日志

- ✅ 完成基础架构搭建
- ✅ 实现节气查询功能
- ✅ 添加物候、饮食、诗词信息
- ✅ 优化搜索功能
- ✅ 美化界面设计
- ✅ 准备部署配置

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License

## 👨‍💻 作者

二十四节气平台开发团队

---

**注意**：本项目仅供学习和研究使用，数据来源于公开资料。
