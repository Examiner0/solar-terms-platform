import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { solarTermsData, phenologyData, poetryData, dietCustomsData } from './data/solarTermsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3002;  // 改为3002端口

console.log('正在启动二十四节气API服务...');
console.log('当前目录:', __dirname);

// 中间件
app.use(cors());
app.use(express.json());

// 统计数据文件路径
const STATS_FILE = join(__dirname, 'data', 'visit-stats.json');

// 浏览统计存储
let visitStats = {
  totalVisits: 0,
  dailyVisits: {},
  monthlyVisits: {},
  lastVisitDate: null
};

// 从文件加载统计数据
function loadStatsFromFile() {
  try {
    if (existsSync(STATS_FILE)) {
      const data = readFileSync(STATS_FILE, 'utf8');
      const parsed = JSON.parse(data);
      visitStats = {
        totalVisits: parsed.totalVisits || 0,
        dailyVisits: parsed.dailyVisits || {},
        monthlyVisits: parsed.monthlyVisits || {},
        lastVisitDate: parsed.lastVisitDate || null
      };
      console.log('✅ 已从文件加载统计数据');
      console.log(`   总浏览量: ${visitStats.totalVisits}`);
    } else {
      console.log('📄 统计文件不存在，将创建新文件');
    }
  } catch (error) {
    console.error('❌ 加载统计数据失败:', error.message);
    console.log('📄 将使用默认统计数据');
  }
}

// 保存统计数据到文件
function saveStatsToFile() {
  try {
    writeFileSync(STATS_FILE, JSON.stringify(visitStats, null, 2), 'utf8');
    console.log('💾 统计数据已保存到文件');
  } catch (error) {
    console.error('❌ 保存统计数据失败:', error.message);
  }
}

// 初始化统计数据
function initStats() {
  const today = new Date().toISOString().split('T')[0];
  const thisMonth = today.substring(0, 7);
  
  if (!visitStats.dailyVisits[today]) {
    visitStats.dailyVisits[today] = 0;
  }
  if (!visitStats.monthlyVisits[thisMonth]) {
    visitStats.monthlyVisits[thisMonth] = 0;
  }
}

// 记录访问
function recordVisit() {
  const today = new Date().toISOString().split('T')[0];
  const thisMonth = today.substring(0, 7);
  
  visitStats.totalVisits++;
  visitStats.dailyVisits[today] = (visitStats.dailyVisits[today] || 0) + 1;
  visitStats.monthlyVisits[thisMonth] = (visitStats.monthlyVisits[thisMonth] || 0) + 1;
  visitStats.lastVisitDate = new Date().toISOString();
  
  // 每次访问后保存到文件
  saveStatsToFile();
}

// 获取统计数据
function getStats() {
  const today = new Date().toISOString().split('T')[0];
  const thisMonth = today.substring(0, 7);
  
  return {
    totalVisits: visitStats.totalVisits,
    todayVisits: visitStats.dailyVisits[today] || 0,
    monthVisits: visitStats.monthlyVisits[thisMonth] || 0,
    lastVisitDate: visitStats.lastVisitDate,
    dailyVisits: visitStats.dailyVisits,
    monthlyVisits: visitStats.monthlyVisits
  };
}

// 加载统计数据
loadStatsFromFile();

// 初始化
initStats();

// 定期保存统计数据（每5分钟）
setInterval(saveStatsToFile, 5 * 60 * 1000);

// 进程退出时保存数据
process.on('SIGINT', () => {
  console.log('\n🛑 正在关闭服务器...');
  saveStatsToFile();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 正在关闭服务器...');
  saveStatsToFile();
  process.exit(0);
});

// API路由 - 获取所有节气
app.get('/api/solar-terms', (req, res) => {
  try {
    res.json({ success: true, data: solarTermsData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 按季节查询
app.get('/api/solar-terms/season/:season', (req, res) => {
  try {
    const { season } = req.params;
    const filtered = solarTermsData.filter(term => term.season === season);
    res.json({ success: true, data: filtered });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 按名称查询详情
app.get('/api/solar-terms/name/:name', (req, res) => {
  try {
    const { name } = req.params;
    const term = solarTermsData.find(t => t.name === name);
    
    if (!term) {
      return res.status(404).json({ success: false, error: '节气不存在' });
    }

    const phenology = phenologyData.filter(p => p.term_id === term.id);
    const poetry = poetryData.find(p => p.term_id === term.id);
    const diet = dietCustomsData.find(d => d.term_id === term.id);

    res.json({
      success: true,
      data: {
        ...term,
        phenology,
        poetry: poetry || null,
        diet_customs: diet || null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 搜索节气（支持节气名称、描述、标签、物候、饮食习俗、诗词内容搜索）
app.get('/api/solar-terms/search', (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, error: '请输入搜索关键词' });
    }

    // 先搜索节气基本信息
    let results = solarTermsData.filter(term => 
      term.name.includes(q) || 
      term.description.includes(q) || 
      term.tag.includes(q)
    );

    // 搜索物候信息，找到包含关键词的物候
    const matchingPhenology = phenologyData.filter(p => 
      p.content.includes(q) || 
      p.description.includes(q)
    );

    // 根据物候找到对应的节气并添加到结果中
    matchingPhenology.forEach(p => {
      const term = solarTermsData.find(t => t.id === p.term_id);
      if (term && !results.find(r => r.id === term.id)) {
        results.push(term);
      }
    });

    // 搜索饮食习俗信息
    const matchingDiet = dietCustomsData.filter(d => 
      d.custom_desc.includes(q) || 
      d.health_tips.includes(q) || 
      d.recommended_foods.includes(q) ||
      d.recipes.includes(q)
    );

    // 根据饮食习俗找到对应的节气并添加到结果中
    matchingDiet.forEach(d => {
      const term = solarTermsData.find(t => t.id === d.term_id);
      if (term && !results.find(r => r.id === term.id)) {
        results.push(term);
      }
    });

    // 搜索诗词内容
    const matchingPoetry = poetryData.filter(p => 
      p.content.includes(q) || 
      p.title.includes(q)
    );

    // 根据诗词找到对应的节气并添加到结果中
    matchingPoetry.forEach(p => {
      const term = solarTermsData.find(t => t.id === p.term_id);
      if (term && !results.find(r => r.id === term.id)) {
        results.push(term);
      }
    });

    // 按id排序
    results.sort((a, b) => a.id - b.id);

    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取大节气
app.get('/api/solar-terms/major', (req, res) => {
  try {
    const majorTerms = solarTermsData.filter(term => term.is_major);
    res.json({ success: true, data: majorTerms });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取当前节气
app.get('/api/solar-terms/current', (req, res) => {
  try {
    res.json({ success: true, data: solarTermsData[0] || null });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取节气物候信息
app.get('/api/solar-terms/:id/phenology', (req, res) => {
  try {
    const { id } = req.params;
    const phenology = phenologyData.filter(p => p.term_id === parseInt(id));
    res.json({ success: true, data: phenology });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取节气饮食习俗
app.get('/api/solar-terms/:id/diet', (req, res) => {
  try {
    const { id } = req.params;
    const diet = dietCustomsData.find(d => d.term_id === parseInt(id));
    res.json({ success: true, data: diet || null });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取节气诗词
app.get('/api/solar-terms/:id/poetry', (req, res) => {
  try {
    const { id } = req.params;
    const poetry = poetryData.find(p => p.term_id === parseInt(id));
    res.json({ success: true, data: poetry || null });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 浏览统计 - 记录访问
app.post('/api/stats/visit', (req, res) => {
  try {
    recordVisit();
    res.json({ 
      success: true, 
      message: '访问记录成功',
      data: getStats()
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 浏览统计 - 获取统计数据
app.get('/api/stats', (req, res) => {
  try {
    res.json({ 
      success: true, 
      data: getStats()
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: '二十四节气API服务运行正常（简化版）',
    stats: getStats()
  });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({ error: '接口不存在' });
});

app.listen(PORT, () => {
  console.log(`✅ 二十四节气API服务（简化版）运行在端口 ${PORT}`);
  console.log(`🌐 API地址: http://localhost:${PORT}/api/solar-terms`);
  console.log(`❤️  健康检查: http://localhost:${PORT}/health`);
});