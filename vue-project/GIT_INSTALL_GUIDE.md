# Git安装和配置指南

## 🔍 问题：Git命令无法识别

错误信息：
```
git : 无法将"git"项识别为 cmdlet、函数、脚本文件或可运行程序的名称
```

## 📦 解决方案

### 方案一：手动安装Git（推荐）

#### 步骤1：下载Git安装包

1. 访问Git官网：https://git-scm.com/download/win
2. 点击 "Click here to download" 下载最新版本
3. 或者直接访问：https://github.com/git-for-windows/git/releases
4. 下载 `Git-2.xx.x-64-bit.exe` 文件

#### 步骤2：安装Git

1. 双击下载的安装包
2. 按照安装向导的提示进行安装
3. **重要**：在 "Adjusting your PATH environment" 步骤中，选择：
   - ✅ "Git from the command line and also from 3rd-party software"（推荐）
   - 这样Git会自动添加到系统环境变量中

4. 其他选项可以保持默认设置
5. 点击 "Install" 完成安装

#### 步骤3：验证安装

安装完成后，**关闭并重新打开PowerShell**，然后运行：
```powershell
git --version
```

如果显示版本号（如 `git version 2.xx.x.windows.x`），说明安装成功。

### 方案二：使用GitHub Desktop（图形界面）

如果您不想使用命令行，可以安装GitHub Desktop：

1. 访问：https://desktop.github.com
2. 下载并安装GitHub Desktop
3. 使用图形界面管理代码仓库

## 🚀 安装Git后的操作

### 1. 配置Git用户信息

```powershell
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱@example.com"
```

### 2. 初始化仓库

```powershell
# 进入项目目录
cd D:\桌面\毕设real\vue-project

# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "初始提交：二十四节气平台"
```

### 3. 连接到GitHub

#### 3.1 创建GitHub仓库

1. 访问 https://github.com
2. 登录您的账号（如果没有，请先注册）
3. 点击右上角的 "+" → "New repository"
4. 填写仓库信息：
   - Repository name: `solar-terms-platform`（或其他名称）
   - Description: 二十四节气平台
   - 选择 Public（公开）或 Private（私有）
   - ❌ 不要勾选 "Add a README file"（因为本地已有文件）
5. 点击 "Create repository"

#### 3.2 推送代码到GitHub

```powershell
# 添加远程仓库（替换为您的GitHub用户名和仓库名）
git remote add origin https://github.com/您的用户名/solar-terms-platform.git

# 推送代码
git branch -M main
git push -u origin main
```

## 🔧 常见问题

### 问题1：安装后仍然无法识别git命令

**解决方法**：
1. 关闭所有PowerShell窗口
2. 重新打开PowerShell
3. 如果还是不行，重启电脑

### 问题2：推送时需要登录

**解决方法**：
Git会弹出登录窗口，输入您的GitHub用户名和密码即可。
注意：GitHub已不再支持密码登录，需要使用Personal Access Token。

**创建Personal Access Token**：
1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 选择权限：勾选 `repo` 权限
4. 点击 "Generate token"
5. 复制生成的token（只显示一次，请妥善保存）
6. 在Git推送时，密码处输入这个token

### 问题3：推送失败

**可能的原因**：
- 网络问题
- 仓库地址错误
- 权限不足

**解决方法**：
```powershell
# 检查远程仓库地址
git remote -v

# 如果地址错误，重新设置
git remote set-url origin https://github.com/正确的用户名/正确的仓库名.git
```

## 📝 完整操作流程

安装Git后，按照以下步骤操作：

```powershell
# 1. 配置Git
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱@example.com"

# 2. 进入项目目录
cd D:\桌面\毕设real\vue-project

# 3. 初始化仓库
git init

# 4. 添加文件
git add .

# 5. 提交
git commit -m "初始提交：二十四节气平台"

# 6. 连接远程仓库（替换为您的实际地址）
git remote add origin https://github.com/您的用户名/solar-terms-platform.git

# 7. 推送
git branch -M main
git push -u origin main
```

## 🎯 下一步

完成Git安装和代码推送后，您可以：

1. **部署到Vercel**：访问 https://vercel.com，导入GitHub仓库
2. **部署到Railway**：访问 https://railway.app，部署后端和数据库

详细部署步骤请查看 [QUICK_DEPLOY.md](./QUICK_DEPLOY.md)
