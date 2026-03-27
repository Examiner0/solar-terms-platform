import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import pool from './config/database.js';
import solarTermsRoutes from './routes/solarTerms.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

console.log('🚀 正在启动二十四节气API服务...');
console.log(`📋 数据库配置:`);
console.log(`   主机: ${process.env.DB_HOST || 'localhost'}`);
console.log(`   用户: ${process.env.DB_USER || 'root'}`);
console.log(`   数据库: ${process.env.DB_NAME || 'solar_terms_db'}`);

// 中间件
app.use(helmet());

// CORS配置
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? [process.env.FRONTEND_URL, 'https://vercel.app'].filter(Boolean)
    : ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// 路由
app.use('/api/solar-terms', solarTermsRoutes);

// 健康检查
app.get('/health', async (req, res) => {
  try {
    await pool.execute('SELECT 1');
    res.json({ 
      status: 'OK', 
      message: '二十四节气API服务运行正常',
      database: 'connected'
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'ERROR', 
      message: '数据库连接失败',
      database: 'disconnected',
      error: error.message
    });
  }
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '服务器内部错误' });
});

// 启动服务
async function startServer() {
  try {
    // 测试数据库连接
    const connection = await pool.getConnection();
    console.log('✅ 数据库连接成功');
    connection.release();

    app.listen(PORT, () => {
      console.log(`✅ 二十四节气API服务运行在端口 ${PORT}`);
      console.log(`🌐 API地址: http://localhost:${PORT}/api/solar-terms`);
      console.log(`❤️  健康检查: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('❌ 数据库连接失败:', error.message);
    console.log('\n💡 解决方案:');
    console.log('   1. 确认 MySQL 服务已启动');
    console.log('   2. 检查 .env 文件中的数据库配置');
    console.log('   3. 运行 npm run test-db 测试连接');
    console.log('   4. 参考 backend/database/DATABASE_SETUP.md 文档');
    process.exit(1);
  }
}

startServer();