# 数据库配置说明

## 一、环境要求

- MySQL 5.7+ 或 MySQL 8.0+
- Node.js 14+
- npm 或 yarn

## 二、数据库初始化步骤

### 1. 安装 MySQL 数据库

如果您还没有安装 MySQL，请先下载并安装：
- Windows: [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)
- Mac: `brew install mysql`
- Linux: `sudo apt-get install mysql-server`

### 2. 启动 MySQL 服务

**Windows:**
```bash
net start mysql
```

**Mac/Linux:**
```bash
sudo systemctl start mysql
# 或
sudo service mysql start
```

### 3. 创建数据库和表结构

在命令行中执行以下命令：

```bash
# 登录 MySQL
mysql -u root -p

# 执行建表脚本
source backend/database/database_schema.sql

# 执行数据插入脚本
source backend/database/database_insert_scripts.sql

# 退出 MySQL
exit;
```

或者直接执行：

```bash
mysql -u root -p < backend/database/database_schema.sql
mysql -u root -p < backend/database/database_insert_scripts.sql
```

### 4. 配置数据库连接

复制环境变量配置文件：

```bash
cd backend/server
cp .env.example .env
```

编辑 `.env` 文件，修改数据库连接信息：

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=solar_terms_db
PORT=3000
```

### 5. 安装后端依赖

```bash
cd backend/server
npm install
```

### 6. 启动后端服务

```bash
npm run dev
```

服务启动后，可以访问：
- API 地址: http://localhost:3000/api/solar-terms
- 健康检查: http://localhost:3000/health

## 三、数据库表结构

### 1. solar_terms（节气表）
存储二十四节气的基本信息，包括名称、英文名、日期、季节、描述等。

### 2. phenology（物候表）
存储每个节气的三候信息，包括候期、内容、描述、诗词引用、习俗等。

### 3. diet_customs（饮食习俗表）
存储每个节气的饮食习俗、养生提示、推荐食物、食谱等。

### 4. poetry（诗词表）
存储每个节气对应的现代诗词内容。

## 四、API 接口说明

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

## 五、常见问题

### 1. 连接数据库失败
- 检查 MySQL 服务是否启动
- 确认 `.env` 文件中的数据库配置是否正确
- 确认数据库用户名和密码是否正确

### 2. 端口被占用
修改 `.env` 文件中的 `PORT` 配置，改为其他端口。

### 3. 数据库字符集问题
确保数据库和表的字符集为 `utf8mb4`，排序规则为 `utf8mb4_unicode_ci`。

## 六、数据备份与恢复

### 备份数据库
```bash
mysqldump -u root -p solar_terms_db > backup.sql
```

### 恢复数据库
```bash
mysql -u root -p solar_terms_db < backup.sql
```

## 七、开发建议

1. **生产环境**：建议使用数据库连接池，配置合理的连接数限制
2. **安全性**：不要将 `.env` 文件提交到版本控制系统
3. **性能优化**：为常用查询字段添加索引
4. **数据完整性**：使用外键约束确保数据一致性
