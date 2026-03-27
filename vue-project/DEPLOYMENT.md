# 二十四节气平台部署指南

## 📋 部署方案

- **前端**：Vercel (https://vercel.com)
- **后端**：Railway (https://railway.app)
- **数据库**：Railway MySQL

## 🚀 部署步骤

### 第一步：部署数据库到Railway

1. **注册Railway账号**
   - 访问 https://railway.app
   - 使用GitHub账号登录

2. **创建MySQL数据库**
   - 点击 "New Project"
   - 选择 "Provision MySQL"
   - 等待数据库创建完成

3. **获取数据库连接信息**
   - 点击创建的MySQL服务
   - 进入 "Variables" 标签
   - 记录以下信息：
     - `MYSQLHOST` (主机地址)
     - `MYSQLUSER` (用户名)
     - `MYSQLPASSWORD` (密码)
     - `MYSQLDATABASE` (数据库名)
     - `MYSQLPORT` (端口)

4. **初始化数据库**
   - 在本地使用获取的连接信息连接数据库
   - 执行 `backend/database/database_schema.sql` 创建表结构
   - 执行 `backend/database/database_insert_scripts.sql` 插入数据

### 第二步：部署后端到Railway

1. **准备GitHub仓库**
   - 将项目推送到GitHub仓库
   - 确保后端代码在 `backend/server` 目录下

2. **在Railway创建后端服务**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 选择你的GitHub仓库
   - 设置根目录为 `backend/server`

3. **配置环境变量**
   - 进入后端服务的 "Variables" 标签
   - 添加以下环境变量：
     ```
     DB_HOST=<MYSQLHOST的值>
     DB_USER=<MYSQLUSER的值>
     DB_PASSWORD=<MYSQLPASSWORD的值>
     DB_NAME=<MYSQLDATABASE的值>
     DB_PORT=<MYSQLPORT的值>
     NODE_ENV=production
     PORT=3000
     ```

4. **部署后端**
   - Railway会自动检测并部署
   - 等待部署完成
   - 记录后端服务的URL（如：https://xxx.railway.app）

5. **验证后端**
   - 访问 `https://你的后端URL/health`
   - 应该看到 `{"status":"OK"}`

### 第三步：部署前端到Vercel

1. **注册Vercel账号**
   - 访问 https://vercel.com
   - 使用GitHub账号登录

2. **导入项目**
   - 点击 "New Project"
   - 选择你的GitHub仓库
   - Vercel会自动检测为Vue项目

3. **配置项目**
   - Framework Preset: Vue.js
   - Root Directory: `./` (项目根目录)
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **配置环境变量**
   - 在 "Environment Variables" 部分
   - 添加以下变量：
     ```
     VITE_API_BASE_URL=https://你的后端URL/api
     ```

5. **部署前端**
   - 点击 "Deploy"
   - 等待部署完成
   - Vercel会提供一个免费域名（如：https://xxx.vercel.app）

### 第四步：更新后端CORS配置

1. **修改后端CORS设置**
   - 在Railway后端服务的环境变量中添加：
     ```
     FRONTEND_URL=https://你的前端URL.vercel.app
     ```

2. **修改后端app.js**
   - 找到CORS配置部分
   - 添加前端URL到允许列表

## 🔧 后续优化

### 自定义域名（可选）

1. **在Vercel添加自定义域名**
   - 进入项目设置
   - 选择 "Domains"
   - 添加你的域名
   - 按照提示配置DNS

2. **在Railway添加自定义域名**
   - 进入后端服务设置
   - 选择 "Domains"
   - 添加你的域名

### 性能优化

1. **启用CDN**
   - Vercel自动提供全球CDN
   - Railway也提供CDN加速

2. **数据库优化**
   - 定期备份数据库
   - 添加数据库索引

## 📊 监控和维护

1. **查看日志**
   - Railway: 进入服务 → Deployments → 查看日志
   - Vercel: 进入项目 → Deployments → 查看日志

2. **监控服务状态**
   - Railway: 项目面板显示服务状态
   - Vercel: 项目面板显示部署状态

## ⚠️ 注意事项

1. **免费额度限制**
   - Railway: 每月$5免费额度
   - Vercel: 每月100GB带宽
   - 注意监控使用情况

2. **数据库备份**
   - 定期导出数据库
   - 保存SQL脚本

3. **环境变量安全**
   - 不要在代码中硬编码敏感信息
   - 使用环境变量管理配置

## 🆘 常见问题

### 1. 后端连接数据库失败
- 检查环境变量是否正确
- 确认数据库服务是否运行
- 查看Railway日志

### 2. 前端无法访问后端API
- 检查CORS配置
- 确认后端URL是否正确
- 检查环境变量设置

### 3. 部署失败
- 查看部署日志
- 检查package.json配置
- 确认依赖是否完整

## 📞 技术支持

如遇到问题，可以：
1. 查看Railway和Vercel的官方文档
2. 检查项目GitHub Issues
3. 查看部署日志排查问题
