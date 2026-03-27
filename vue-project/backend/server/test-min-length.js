async function testMinLength() {
  const testKeywords = [
    '东',
    '风',
    '东风',
    '饺子'
  ];
  
  console.log('🔍 测试最小搜索长度功能\n');
  console.log('==================\n');
  
  for (const keyword of testKeywords) {
    try {
      const response = await fetch(`http://localhost:3000/api/solar-terms/search?q=${encodeURIComponent(keyword)}`);
      const data = await response.json();
      
      console.log(`搜索关键词: "${keyword}" (${keyword.length}个字符)`);
      if (data.success) {
        console.log(`✅ 找到 ${data.data.length} 个结果`);
      } else {
        console.log(`❌ 错误: ${data.error}`);
      }
      console.log('');
    } catch (error) {
      console.error(`❌ 搜索 "${keyword}" 失败:`, error.message);
      console.log('');
    }
  }
}

testMinLength();
