# 二十四节气后端API服务

## 功能特性

- ✅ 完整的节气数据查询
- ✅ 按季节筛选
- ✅ 关键词搜索
- ✅ 关联数据查询（物候、饮食、诗词）
- ✅ 当前节气查询
- ✅ 大节气查询

## 安装依赖

```bash
cd server
npm install
```

## 环境配置

1. 复制 `.env` 文件并修改数据库配置：
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=solar_terms_db
PORT=3000
```

2. 创建数据库并执行插入脚本：
```bash
mysql -u root -p < ../database_insert_scripts.sql
```

## 启动服务

```bash
# 开发模式（自动重启）
npm run dev

# 生产模式
npm start
```

服务将运行在：http://localhost:3000

## API接口文档

### 基础接口

**获取所有节气**
```http
GET /api/solar-terms
```

**按季节查询**
```http
GET /api/solar-terms/season/{season}
```
参数：`春`、`夏`、`秋`、`冬`

**按名称查询详情**
```http
GET /api/solar-terms/name/{name}
```

**搜索节气**
```http
GET /api/solar-terms/search?q={keyword}
```

**获取大节气**
```http
GET /api/solar-terms/major
```

**获取当前节气**
```http
GET /api/solar-terms/current
```

### 关联数据接口

**获取物候信息**
```http
GET /api/solar-terms/{id}/phenology
```

**获取饮食习俗**
```http
GET /api/solar-terms/{id}/diet
```

**获取诗词**
```http
GET /api/solar-terms/{id}/poetry
```

### 健康检查

```http
GET /health
```

## 响应格式

### 成功响应
```json
{
  "success": true,
  "data": [...]
}
```

### 错误响应
```json
{
  "success": false,
  "error": "错误信息"
}
```

## 数据库结构

### 节气表 (solar_terms)
- id, name, english_name, date_range, exact_date
- season, tag, description, is_major, image_url

### 物候表 (phenology) 
- id, term_id, phase, content, description, poetry_reference, custom

### 饮食习俗表 (diet_customs)
- id, term_id, custom_desc, health_tips, recommended_foods, recipes

### 诗词表 (poetry)
- id, term_id, title, content

## 部署说明

### 生产环境部署
1. 设置环境变量
2. 安装 PM2：`npm install -g pm2`
3. 启动服务：`pm2 start app.js --name solar-terms-api`
4. 设置开机自启：`pm2 startup && pm2 save`

### Docker 部署
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```