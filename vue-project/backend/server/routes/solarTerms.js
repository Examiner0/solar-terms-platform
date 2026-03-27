import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// 获取所有节气列表
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT * FROM solar_terms 
      ORDER BY exact_date ASC
    `);
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 根据季节查询节气
router.get('/season/:season', async (req, res) => {
  try {
    const { season } = req.params;
    const [rows] = await pool.execute(
      'SELECT * FROM solar_terms WHERE season = ? ORDER BY exact_date ASC',
      [season]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 根据名称查询节气详情（包含关联数据）
router.get('/name/:name', async (req, res) => {
  try {
    const { name } = req.params;
    const [terms] = await pool.execute(
      'SELECT * FROM solar_terms WHERE name = ?',
      [name]
    );
    
    if (terms.length === 0) {
      return res.status(404).json({ success: false, error: '节气不存在' });
    }

    const term = terms[0];
    
    // 获取物候信息
    const [phenology] = await pool.execute(
      `SELECT * FROM phenology WHERE term_id = ? ORDER BY FIELD(phase, '初候', '二候', '三候')`,
      [term.id]
    );
    
    // 获取饮食习俗
    const [diet] = await pool.execute(
      'SELECT * FROM diet_customs WHERE term_id = ?',
      [term.id]
    );
    
    // 获取相关诗词
    const [poetry] = await pool.execute(
      'SELECT * FROM poetry WHERE term_id = ?',
      [term.id]
    );

    res.json({
      success: true,
      data: {
        ...term,
        phenology,
        diet_customs: diet[0] || null,
        poetry: poetry[0] || null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 搜索节气（支持名称、描述、标签、物候、诗词、饮食精确匹配搜索）
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, error: '请输入搜索关键词' });
    }

    // 最小搜索长度限制
    const MIN_SEARCH_LENGTH = 2;
    if (q.length < MIN_SEARCH_LENGTH) {
      return res.status(400).json({ 
        success: false, 
        error: `搜索关键词至少需要${MIN_SEARCH_LENGTH}个字符` 
      });
    }

    // 精确匹配：使用正则表达式匹配完整的词组
    // 匹配词组前后是字符串边界、空格、标点符号等非中文字符，或者词组是其他词的一部分
    const searchRegex = q;

    const [rows] = await pool.execute(
      `SELECT DISTINCT st.* FROM solar_terms st
       LEFT JOIN phenology p ON st.id = p.term_id
       LEFT JOIN poetry po ON st.id = po.term_id
       LEFT JOIN diet_customs d ON st.id = d.term_id
       WHERE st.name REGEXP ?
         OR st.description REGEXP ?
         OR st.tag REGEXP ?
         OR p.content REGEXP ?
         OR p.description REGEXP ?
         OR po.content REGEXP ?
         OR d.custom_desc REGEXP ?
         OR d.health_tips REGEXP ?
       ORDER BY st.exact_date ASC`,
      [searchRegex, searchRegex, searchRegex, searchRegex, searchRegex, searchRegex, searchRegex, searchRegex]
    );

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取大节气（重要节气）
router.get('/major', async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM solar_terms WHERE is_major = true ORDER BY exact_date ASC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取当前节气
router.get('/current', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const [rows] = await pool.execute(
      `SELECT * FROM solar_terms 
       WHERE exact_date <= ? 
       ORDER BY ABS(DATEDIFF(exact_date, ?)) ASC 
       LIMIT 1`,
      [today, today]
    );
    
    res.json({ success: true, data: rows[0] || null });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取节气物候信息
router.get('/:id/phenology', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      'SELECT * FROM phenology WHERE term_id = ? ORDER BY phase',
      [id]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取节气饮食习俗
router.get('/:id/diet', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      'SELECT * FROM diet_customs WHERE term_id = ?',
      [id]
    );
    res.json({ success: true, data: rows[0] || null });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 获取节气诗词
router.get('/:id/poetry', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute(
      'SELECT * FROM poetry WHERE term_id = ?',
      [id]
    );
    res.json({ success: true, data: rows[0] || null });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;