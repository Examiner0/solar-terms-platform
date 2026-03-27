// src/composables/useTerms.js
import { ref, readonly } from 'vue'

// 节气数据
const terms = ref([
  { name: '立春', date: '2月3-5日', tag: '孟春', desc: '春气始而建立，万物苏醒。', 
    hou: ['东风解冻', '蛰虫始振', '鱼陟负冰'], 
    img: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=500&q=80' },
  { name: '雨水', date: '2月18-20日', tag: '孟春', desc: '气温回升、冰雪融化，降水增多。', 
    hou: ['獭祭鱼', '鸿雁来', '草木萌动'], 
    img: 'https://images.unsplash.com/photo-1534274938764-4ef5d3953e3f?auto=format&fit=crop&w=500&q=80' },
  { name: '惊蛰', date: '3月5-7日', tag: '仲春', desc: '春雷始鸣，惊醒蛰伏冬眠的昆虫。', 
    hou: ['桃始华', '仓庚鸣', '鹰化为鸠'], 
    img: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=500&q=80' }
  // ... 更多节气数据
])

const currentTerm = ref(terms.value[2]) // 默认惊蛰

export function useTerms() {
  const selectTerm = (term) => {
    currentTerm.value = term
  }

  return {
    terms: readonly(terms),
    currentTerm,
    selectTerm
  }
}