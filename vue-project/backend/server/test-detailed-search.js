async function testSearch() {
  const testKeywords = [
    '东风',
    '东',
    '风'
  ];
  
  console.log('🔍 详细测试搜索功能\n');
  console.log('==================\n');
  
  for (const keyword of testKeywords) {
    try {
      const response = await fetch(`http://localhost:3000/api/solar-terms/search?q=${encodeURIComponent(keyword)}`);
      const data = await response.json();
      
      console.log(`搜索关键词: "${keyword}"`);
      if (data.success && data.data.length > 0) {
        console.log(`✅ 找到 ${data.data.length} 个结果:\n`);
        
        for (const term of data.data) {
          console.log(`   📌 ${term.name} (${term.season}季)`);
          console.log(`      描述: ${term.description}`);
          
          // 获取详细信息
          const detailResponse = await fetch(`http://localhost:3000/api/solar-terms/name/${encodeURIComponent(term.name)}`);
          const detailData = await detailResponse.json();
          
          if (detailData.success && detailData.data) {
            const detail = detailData.data;
            
            if (detail.phenology && detail.phenology.length > 0) {
              console.log(`      物候:`);
              detail.phenology.forEach(p => {
                if (p.content.includes(keyword) || (p.description && p.description.includes(keyword))) {
                  console.log(`        - ${p.phase}: ${p.content}`);
                }
              });
            }
            
            if (detail.diet_customs) {
              if (detail.diet_customs.custom_desc && detail.diet_customs.custom_desc.includes(keyword)) {
                console.log(`      饮食: ${detail.diet_customs.custom_desc}`);
              }
            }
            
            if (detail.poetry && detail.poetry.content && detail.poetry.content.includes(keyword)) {
              console.log(`      诗词: ${detail.poetry.content.substring(0, 50)}...`);
            }
          }
          console.log('');
        }
      } else {
        console.log('❌ 没有找到结果');
      }
      console.log('------------------\n');
    } catch (error) {
      console.error(`❌ 搜索 "${keyword}" 失败:`, error.message);
      console.log('');
    }
  }
}

testSearch();
