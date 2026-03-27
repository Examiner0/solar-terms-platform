# 二十四节气平台 - 数据库版后端使用指南

## 🎯 项目说明

本项目已从文件存储方案升级为数据库存储方案，提供更强大的数据管理能力和更好的扩展性。

## 📁 项目结构

```
backend/
├── database/                    # 数据库相关文件
│   ├── database_schema.sql      # 数据库建表脚本
│   ├── database_insert_scripts.sql  # 数据插入脚本
│   └── DATABASE_SETUP.md        # 数据库配置详细说明
├── server/                      # 数据库版后端（推荐使用）
│   ├── config/
│   │   └── database.js          # 数据库连接配置
│   ├── routes/
│   │   └── solarTerms.js        # API路由
│   ├── .env.example             # 环境变量配置示例
│   ├── app.js                   # 主应用文件
│   ├── test-db.js               # 数据库连接测试脚本
│   ├── init-database.bat        # Windows数据库初始化脚本
│   ├── init-database.sh         # Linux/Mac数据库初始化脚本
│   └── package.json
└── server-simple/               # 简化版后端（文件存储）
    └── ...
```

## 🚀 快速开始

### 第一步：安装 MySQL 数据库

确保您的系统已安装 MySQL 5.7+ 或 MySQL 8.0+

### 第二步：初始化数据库

**Windows 用户：**
```bash
cd backend/server
init-database.bat
```

**Linux/Mac 用户：**
```bash
cd backend/server
chmod +x init-database.sh
./init-database.sh
```

或手动执行：
```bash
mysql -u root -p < backend/database/database_schema.sql
mysql -u root -p < backend/database/database_insert_scripts.sql
```

### 第三步：配置数据库连接

```bash
cd backend/server
cp .env.example .env
```

编辑 `.env` 文件，修改数据库密码：
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=solar_terms_db
PORT=3000
```

### 第四步：安装依赖

```bash
npm install
```

### 第五步：测试数据库连接

```bash
npm run test-db
```

如果看到以下输出，说明数据库连接成功：
```
✅ 数据库连接成功！
📊 数据表统计:
   solar_terms: 24 条记录
   phenology: 72 条记录
   diet_customs: 24 条记录
   poetry: 24 条记录
```

### 第六步：启动服务

```bash
npm run dev
```

服务启动后访问：
- API 地址: http://localhost:3000/api/solar-terms
- 健康检查: http://localhost:3000/health

## 📊 数据库表结构

### 1. solar_terms（节气表）
- 存储24个节气的基本信息
- 包含名称、英文名、日期、季节、描述等字段

### 2. phenology（物候表）
- 存储72个物候数据（每个节气3个物候）
- 包含候期、内容、描述、诗词引用、习俗等字段

### 3. diet_customs（饮食习俗表）
- 存储24个节气的饮食习俗
- 包含习俗描述、养生提示、推荐食物、食谱等字段

### 4. poetry（诗词表）
- 存储24个节气对应的现代诗词
- 包含标题和内容字段

## 🔌 API 接口

### 基础接口
- `GET /api/solar-terms` - 获取所有节气列表
- `GET /api/solar-terms/season/:season` - 按季节查询节气
- `GET /api/solar-terms/name/:name` - 按名称查询节气详情
- `GET /api/solar-terms/search?q=关键词` - 搜索节气
- `GET /api/solar-terms/major` - 获取大节气
- `GET /api/solar-terms/current` - 获取当前节气

### 关联数据接口
- `GET /api/solar-terms/:id/phenology` - 获取节气物候信息
- `GET /api/solar-terms/:id/diet` - 获取节气饮食习俗
- `GET /api/solar-terms/:id/poetry` - 获取节气诗词

## 🔧 常见问题

### 1. 数据库连接失败
- 检查 MySQL 服务是否启动
- 确认 `.env` 文件中的数据库配置是否正确
- 运行 `npm run test-db` 进行诊断

### 2. 端口被占用
修改 `.env` 文件中的 `PORT` 配置

### 3. 数据不完整
重新执行数据库初始化脚本

## 📝 开发建议

1. **生产环境**：配置合理的数据库连接池参数
2. **安全性**：不要将 `.env` 文件提交到版本控制
3. **性能优化**：为常用查询字段添加索引
4. **数据备份**：定期备份数据库

## 🆚 与简化版对比

| 特性 | 数据库版 (server) | 简化版 (server-simple) |
|------|------------------|----------------------|
| 数据存储 | MySQL 数据库 | JSON 文件 |
| 数据完整性 | ✅ 完整（72物候、24诗词） | ❌ 不完整 |
| 并发性能 | ✅ 高 | ⚠️ 低 |
| 扩展性 | ✅ 强 | ⚠️ 有限 |
| 部署复杂度 | ⚠️ 需配置数据库 | ✅ 简单 |
| 适用场景 | 生产环境 | 开发测试 |

## 📚 相关文档

- [数据库详细配置说明](./database/DATABASE_SETUP.md)
- [API 接口文档](./server/README.md)
