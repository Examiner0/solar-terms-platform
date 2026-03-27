import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function testDatabaseConnection() {
  console.log('🔍 正在测试数据库连接...\n');

  const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'solar_terms_db'
  };

  console.log('📋 数据库配置:');
  console.log(`   主机: ${config.host}`);
  console.log(`   用户: ${config.user}`);
  console.log(`   数据库: ${config.database}\n`);

  try {
    const connection = await mysql.createConnection(config);
    console.log('✅ 数据库连接成功！\n');

    const [tables] = await connection.execute(`
      SELECT TABLE_NAME, TABLE_ROWS 
      FROM information_schema.TABLES 
      WHERE TABLE_SCHEMA = ?
    `, [config.database]);

    console.log('📊 数据表统计:');
    tables.forEach(table => {
      console.log(`   ${table.TABLE_NAME}: ${table.TABLE_ROWS} 条记录`);
    });

    const [solarTerms] = await connection.execute('SELECT COUNT(*) as count FROM solar_terms');
    const [phenology] = await connection.execute('SELECT COUNT(*) as count FROM phenology');
    const [diet] = await connection.execute('SELECT COUNT(*) as count FROM diet_customs');
    const [poetry] = await connection.execute('SELECT COUNT(*) as count FROM poetry');

    console.log('\n📈 数据完整性检查:');
    console.log(`   节气数据: ${solarTerms[0].count}/24 ${solarTerms[0].count === 24 ? '✅' : '❌'}`);
    console.log(`   物候数据: ${phenology[0].count}/72 ${phenology[0].count === 72 ? '✅' : '❌'}`);
    console.log(`   饮食习俗: ${diet[0].count}/24 ${diet[0].count === 24 ? '✅' : '❌'}`);
    console.log(`   诗词数据: ${poetry[0].count}/24 ${poetry[0].count === 24 ? '✅' : '❌'}`);

    await connection.end();
    console.log('\n🎉 数据库测试完成！');

  } catch (error) {
    console.error('❌ 数据库连接失败:', error.message);
    console.log('\n💡 解决方案:');
    console.log('   1. 确认 MySQL 服务已启动');
    console.log('   2. 检查 .env 文件中的数据库配置');
    console.log('   3. 确认数据库已创建并导入了数据');
    console.log('   4. 参考 backend/database/DATABASE_SETUP.md 文档');
    process.exit(1);
  }
}

testDatabaseConnection();
