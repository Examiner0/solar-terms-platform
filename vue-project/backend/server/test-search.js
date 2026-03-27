async function testSearch() {
  const testKeywords = [
    '东风解冻',
    '饺子',
    '春天',
    '蛰虫',
    '汤圆'
  ];
  
  console.log('🔍 测试搜索功能\n');
  console.log('==================\n');
  
  for (const keyword of testKeywords) {
    try {
      const response = await fetch(`http://localhost:3000/api/solar-terms/search?q=${encodeURIComponent(keyword)}`);
      const data = await response.json();
      
      console.log(`搜索关键词: "${keyword}"`);
      if (data.success && data.data.length > 0) {
        console.log(`✅ 找到 ${data.data.length} 个结果:`);
        data.data.forEach((term, index) => {
          console.log(`   ${index + 1}. ${term.name} (${term.season}季)`);
        });
      } else {
        console.log('❌ 没有找到结果');
      }
      console.log('');
    } catch (error) {
      console.error(`❌ 搜索 "${keyword}" 失败:`, error.message);
      console.log('');
    }
  }
}

testSearch();
