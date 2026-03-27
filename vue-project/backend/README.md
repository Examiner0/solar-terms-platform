# 后端服务文档

## 📁 后端目录结构

```
backend/
├── server/                    # 完整版后端（MySQL数据库）
│   ├── config/
│   │   └── database.js       # 数据库连接配置
│   ├── routes/
│   │   └── solarTerms.js     # API路由逻辑
│   ├── .env                  # 环境变量配置
│   ├── app.js                # 服务器入口
│   ├── package.json          # 依赖配置
│   └── README.md             # 详细使用说明
│
├── server-simple/             # 简化版后端（内存数据）
│   ├── data/
│   │   └── solarTermsData.js # 节气数据
│   ├── app.js                # 服务器入口
│   └── package.json          # 依赖配置
│
└── database/                  # 数据库相关
    └── database_insert_scripts.sql  # 数据库初始化脚本
```

## 🚀 快速启动

### 方案一：简化版（推荐快速测试）

**特点：** 无需数据库，使用内存数据，启动快速

```bash
cd server-simple
npm install
npm run dev
```

**访问：** http://localhost:3000

### 方案二：完整版（生产环境推荐）

**特点：** 使用MySQL数据库，功能完整，数据持久化

#### 1. 数据库准备

```bash
# 创建数据库并导入数据
mysql -u root -p < database/database_insert_scripts.sql
```

#### 2. 配置数据库连接

```bash
cd server
# 编辑 .env 文件
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=你的密码
DB_NAME=solar_terms_db
PORT=3000
```

#### 3. 安装依赖并启动

```bash
npm install
npm run dev
```

## 🌐 API接口文档

### 基础接口

#### 1. 获取所有节气
```http
GET /api/solar-terms
```

**响应示例：**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "立春",
      "season": "春",
      "date_range": "2月3-5日",
      "description": "春季的开始，万物复苏"
    }
  ]
}
```

#### 2. 按季节查询
```http
GET /api/solar-terms/season/{季节}
```

**参数：** `春`、`夏`、`秋`、`冬`

**示例：** `GET /api/solar-terms/season/春`

#### 3. 按名称查询详情
```http
GET /api/solar-terms/name/{节气名}
```

**示例：** `GET /api/solar-terms/name/立春`

**响应：** 包含节气基本信息 + 物候 + 饮食 + 诗词

#### 4. 关键词搜索
```http
GET /api/solar-terms/search?q={关键词}
```

**示例：** `GET /api/solar-terms/search?q=春`

#### 5. 获取大节气
```http
GET /api/solar-terms/major
```

**说明：** 返回重要节气（春分、秋分、夏至、冬至等）

#### 6. 获取当前节气
```http
GET /api/solar-terms/current
```

**说明：** 根据当前日期自动判断当前节气

### 健康检查
```http
GET /health
```

**响应：**
```json
{
  "status": "OK",
  "message": "二十四节气API服务运行正常"
}
```

## 🔧 开发说明

### 开发模式
```bash
npm run dev  # 自动重启
```

### 生产模式
```bash
npm start
```

## 📊 数据库表结构

### solar_terms（节气表）
- `id` - 主键
- `name` - 节气名称
- `english_name` - 英文名称
- `date_range` - 日期范围
- `exact_date` - 精确日期
- `season` - 季节
- `tag` - 标签
- `description` - 描述
- `is_major` - 是否为大节气
- `image_url` - 图片URL

### phenology（物候表）
- `id` - 主键
- `term_id` - 关联节气ID
- `phase` - 候次（一候/二候/三候）
- `content` - 物候内容
- `description` - 详细描述

### diet_customs（饮食习俗表）
- `id` - 主键
- `term_id` - 关联节气ID
- `custom_desc` - 习俗描述
- `health_tips` - 养生提示
- `recommended_foods` - 推荐食物
- `recipes` - 食谱（JSON格式）

### poetry（诗词表）
- `id` - 主键
- `term_id` - 关联节气ID
- `title` - 标题
- `content` - 诗词内容

## 🛠️ 技术栈

- **Node.js** - JavaScript运行环境
- **Express** - Web应用框架
- **MySQL2** - MySQL数据库驱动（完整版）
- **CORS** - 跨域支持
- **dotenv** - 环境变量管理（完整版）
- **helmet** - 安全中间件（完整版）

## 📝 注意事项

1. **简化版** 适合快速测试和开发，数据存储在内存中
2. **完整版** 适合生产环境，需要MySQL数据库支持
3. 默认端口为 `3000`，可在 `.env` 文件中修改
4. 完整版需要先创建数据库并导入初始数据

## 🔍 故障排除

### 端口被占用
```bash
# 修改 .env 文件中的 PORT
PORT=3001
```

### 数据库连接失败
1. 检查MySQL服务是否启动
2. 确认数据库用户名和密码
3. 确认数据库已创建

### CORS错误
后端已配置CORS支持，如仍有问题，检查前端API地址配置