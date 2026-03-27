import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

console.log('正在启动服务器...');

// 中间件
app.use(cors());
app.use(express.json());

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: '二十四节气API服务运行正常（简化版）' });
});

// 测试路由
app.get('/test', (req, res) => {
  res.json({ message: '测试成功' });
});

app.listen(PORT, () => {
  console.log(`服务器成功启动在端口 ${PORT}`);
  console.log(`测试地址: http://localhost:${PORT}/test`);
  console.log(`健康检查: http://localhost:${PORT}/health`);
});

console.log('服务器启动代码执行完毕');