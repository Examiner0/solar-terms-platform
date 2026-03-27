async function testAPI() {
  try {
    const response = await fetch('http://localhost:3000/api/solar-terms/name/立春');
    const data = await response.json();
    
    console.log('\n📊 API返回数据:');
    console.log('==================\n');
    
    if (data.success && data.data) {
      const term = data.data;
      
      console.log(`节气名称: ${term.name}`);
      console.log(`英文名: ${term.english_name}`);
      console.log(`季节: ${term.season}`);
      console.log(`标签: ${term.tag}`);
      console.log(`描述: ${term.description}\n`);
      
      if (term.phenology && term.phenology.length > 0) {
        console.log('🌿 物候信息:');
        term.phenology.forEach((item, index) => {
          console.log(`  ${index + 1}. ${item.phase}: ${item.content}`);
          if (item.description) {
            console.log(`     描述: ${item.description}`);
          }
          if (item.poetry_reference) {
            console.log(`     诗词引用: ${item.poetry_reference}`);
          }
        });
        console.log('');
      } else {
        console.log('❌ 没有物候数据\n');
      }
      
      if (term.diet_customs) {
        console.log('🍜 饮食习俗:');
        console.log(`  ${term.diet_customs.custom_desc}`);
        if (term.diet_customs.health_tips) {
          console.log(`  健康提示: ${term.diet_customs.health_tips}`);
        }
        if (term.diet_customs.recipes) {
          console.log('  推荐食谱:');
          term.diet_customs.recipes.forEach(recipe => {
            console.log(`    - ${recipe.name}: ${recipe.desc}`);
          });
        }
        console.log('');
      } else {
        console.log('❌ 没有饮食习俗数据\n');
      }
      
      if (term.poetry) {
        console.log('📜 诗词:');
        console.log(`  ${term.poetry.content}`);
        console.log('');
      } else {
        console.log('❌ 没有诗词数据\n');
      }
      
    } else {
      console.log('❌ API返回数据格式错误');
    }
    
  } catch (error) {
    console.error('❌ 错误:', error.message);
  }
}

testAPI();
