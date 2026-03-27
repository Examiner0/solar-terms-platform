# 二十四节气平台 - 快速部署指南

## 🎯 部署目标

将网站部署到网上，让其他人可以通过网址直接浏览网站，无需下载代码。

## 🌐 部署后的效果

- ✅ 获得一个在线网址（如：https://your-app.vercel.app）
- ✅ 任何人都可以通过网址访问网站
- ✅ 不需要下载任何代码
- ✅ 就像访问普通网站一样简单

## 🚀 推荐方案：Vercel一键部署

### 为什么选择Vercel？

- 🆓 完全免费
- 🚀 部署简单，几分钟完成
- 🌍 全球CDN加速
- 🔒 自动HTTPS
- 📱 支持自定义域名

### 部署步骤

#### 第一步：准备GitHub账号

1. 如果没有GitHub账号，访问 https://github.com 注册一个
2. 创建一个新的仓库，用于存放项目代码

#### 第二步：推送代码到GitHub

```bash
# 在项目根目录执行
git init
git add .
git commit -m "初始提交"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

#### 第三步：部署到Vercel

1. **访问Vercel**
   - 打开 https://vercel.com
   - 点击 "Sign Up" 使用GitHub账号登录

2. **导入项目**
   - 点击 "New Project"
   - 选择你刚才推送到GitHub的仓库
   - 点击 "Import"

3. **配置项目**
   - Framework Preset: Vite
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **部署**
   - 点击 "Deploy"
   - 等待2-3分钟
   - 部署成功！

#### 第四步：获取网址

部署完成后，Vercel会提供一个网址：
- 格式：`https://你的项目名.vercel.app`
- 这个网址可以让任何人访问您的网站

### 🎉 完成！

现在您可以：
- 将网址分享给朋友
- 在任何设备上访问网站
- 随时更新内容（推送代码后自动部署）

## 📱 方案二：使用Netlify（备选方案）

如果Vercel遇到问题，可以使用Netlify：

1. 访问 https://www.netlify.com
2. 使用GitHub登录
3. 点击 "New site from Git"
4. 选择GitHub仓库
5. 配置构建命令和输出目录
6. 点击 "Deploy site"

## 🔧 后端部署（如果需要数据库功能）

如果您的网站需要后端API和数据库，需要额外部署后端：

### 选项1：Vercel Serverless Functions

将后端API转换为Vercel Serverless Functions：
- 在项目根目录创建 `api/` 文件夹
- 将Express路由转换为独立的serverless函数
- Vercel会自动部署

### 选项2：Railway（推荐）

1. 访问 https://railway.app
2. 使用GitHub登录
3. 创建MySQL数据库
4. 部署后端服务
5. 更新前端环境变量

详细步骤请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 💡 提示

### 纯前端网站（无需后端）
如果您的网站不需要后端API，可以直接部署到Vercel，非常简单！

### 需要后端的网站
如果需要数据库功能，建议：
1. 先部署前端到Vercel
2. 再部署后端到Railway
3. 更新前端的环境变量

## 🆘 需要帮助？

如果在部署过程中遇到问题：
1. 查看Vercel的部署日志
2. 检查GitHub仓库是否正确
3. 确认package.json配置正确

---

**重要提示**：部署后，您的网站将全天候在线，任何人都可以通过网址访问！
