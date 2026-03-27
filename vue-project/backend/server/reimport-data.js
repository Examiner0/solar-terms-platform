import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function reimportData() {
  let connection;
  
  try {
    console.log('🔗 正在连接数据库...');
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'loveyouwz13.',
      database: process.env.DB_NAME || 'solar_terms_db',
      multipleStatements: true
    });
    
    console.log('✅ 数据库连接成功');
    
    console.log('\n📋 正在清空旧数据...');
    await connection.execute('SET FOREIGN_KEY_CHECKS = 0');
    await connection.execute('TRUNCATE TABLE phenology');
    await connection.execute('TRUNCATE TABLE diet_customs');
    await connection.execute('TRUNCATE TABLE poetry');
    await connection.execute('TRUNCATE TABLE solar_terms');
    await connection.execute('SET FOREIGN_KEY_CHECKS = 1');
    console.log('✅ 旧数据清空成功');
    
    console.log('\n📝 正在读取SQL文件...');
    const sqlFile = path.join(__dirname, '../database/database_insert_scripts.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');
    console.log('✅ SQL文件读取成功');
    
    console.log('\n💾 正在插入数据...');
    await connection.query(sql);
    console.log('✅ 数据插入成功');
    
    console.log('\n🔍 正在验证数据...');
    const [terms] = await connection.execute('SELECT COUNT(*) as count FROM solar_terms');
    const [phenology] = await connection.execute('SELECT COUNT(*) as count FROM phenology');
    const [diet] = await connection.execute('SELECT COUNT(*) as count FROM diet_customs');
    const [poetry] = await connection.execute('SELECT COUNT(*) as count FROM poetry');
    
    console.log('\n📊 数据统计:');
    console.log(`   节气数量: ${terms[0].count}`);
    console.log(`   物候数量: ${phenology[0].count}`);
    console.log(`   饮食习俗数量: ${diet[0].count}`);
    console.log(`   诗词数量: ${poetry[0].count}`);
    
    console.log('\n🎉 数据导入完成！');
    
  } catch (error) {
    console.error('❌ 错误:', error.message);
    console.error(error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

reimportData();
