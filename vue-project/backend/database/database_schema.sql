-- 二十四节气数据库架构
-- 创建数据库
CREATE DATABASE IF NOT EXISTS solar_terms_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE solar_terms_db;

-- 1. 节气表
CREATE TABLE IF NOT EXISTS solar_terms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(20) NOT NULL UNIQUE COMMENT '节气名称',
  english_name VARCHAR(50) COMMENT '英文名称',
  date_range VARCHAR(20) COMMENT '日期范围',
  exact_date DATE COMMENT '精确日期',
  season VARCHAR(10) NOT NULL COMMENT '季节',
  tag VARCHAR(50) COMMENT '标签',
  description TEXT COMMENT '描述',
  is_major BOOLEAN DEFAULT FALSE COMMENT '是否为大节气',
  image_url VARCHAR(255) COMMENT '图片URL',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_season (season),
  INDEX idx_exact_date (exact_date),
  INDEX idx_is_major (is_major)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='节气信息表';

-- 2. 物候表
CREATE TABLE IF NOT EXISTS phenology (
  id INT AUTO_INCREMENT PRIMARY KEY,
  term_id INT NOT NULL COMMENT '节气ID',
  phase VARCHAR(10) NOT NULL COMMENT '候期（初候、二候、三候）',
  content VARCHAR(50) NOT NULL COMMENT '物候内容',
  description TEXT COMMENT '物候描述',
  poetry_reference VARCHAR(255) COMMENT '诗词引用',
  custom TEXT COMMENT '相关习俗',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (term_id) REFERENCES solar_terms(id) ON DELETE CASCADE,
  INDEX idx_term_id (term_id),
  INDEX idx_phase (phase)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='物候信息表';

-- 3. 饮食习俗表
CREATE TABLE IF NOT EXISTS diet_customs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  term_id INT NOT NULL UNIQUE COMMENT '节气ID',
  custom_desc TEXT COMMENT '习俗描述',
  health_tips TEXT COMMENT '养生提示',
  recommended_foods TEXT COMMENT '推荐食物',
  recipes TEXT COMMENT '食谱（JSON格式）',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (term_id) REFERENCES solar_terms(id) ON DELETE CASCADE,
  INDEX idx_term_id (term_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='饮食习俗表';

-- 4. 诗词表
CREATE TABLE IF NOT EXISTS poetry (
  id INT AUTO_INCREMENT PRIMARY KEY,
  term_id INT NOT NULL UNIQUE COMMENT '节气ID',
  title VARCHAR(100) COMMENT '诗词标题',
  content TEXT COMMENT '诗词内容',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (term_id) REFERENCES solar_terms(id) ON DELETE CASCADE,
  INDEX idx_term_id (term_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='诗词表';
