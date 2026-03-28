<template>
  <footer class="mt-24 px-12 pb-12">
    <!-- 浏览统计信息 -->
    <div class="visit-stats-container mb-8">
      <div class="visit-stats-box">
        <div class="stat-item">
          <span class="stat-icon">👀</span>
          <span class="stat-label">今日浏览</span>
          <span class="stat-value">{{ todayVisits }}</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-icon">📊</span>
          <span class="stat-label">本月浏览</span>
          <span class="stat-value">{{ monthVisits }}</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-icon">🌟</span>
          <span class="stat-label">总浏览量</span>
          <span class="stat-value">{{ totalVisits }}</span>
        </div>
      </div>
    </div>
    
    <div class="flex justify-between items-center text-gray-400 text-[10px] uppercase tracking-widest border-t border-gray-200 pt-12">
      <p>© 2024 时序之轮 CHRONOS WHEEL - 节气文化数字化实验室</p>
      <div class="flex gap-8">
        <a 
          href="#" 
          class="hover:text-china-red transition-colors"
          @click.prevent="handleFooterLink('data')"
        >
          数据源说明
        </a>
        <a 
          href="#" 
          class="hover:text-china-red transition-colors"
          @click.prevent="handleFooterLink('privacy')"
        >
          隐私协议
        </a>
        <a 
          href="#" 
          class="hover:text-china-red transition-colors"
          @click.prevent="handleFooterLink('contact')"
        >
          联系我们
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { statsAPI } from '../utils/api.js'

// 浏览统计数据
const todayVisits = ref(0)
const monthVisits = ref(0)
const totalVisits = ref(0)

// 定时器ID
let statsInterval = null

// 获取统计数据
const fetchStats = async () => {
  try {
    const result = await statsAPI.getStats()
    if (result.success) {
      todayVisits.value = result.data.todayVisits || 0
      monthVisits.value = result.data.monthVisits || 0
      totalVisits.value = result.data.totalVisits || 0
    }
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}

// 页脚链接点击处理
const handleFooterLink = (type) => {
  console.log('点击页脚链接:', type)
  
  // 根据链接类型执行不同操作
  const actions = {
    data: () => {
      alert('数据来源：\n1. 中国气象局\n2. 中国科学院\n3. 国家图书馆古籍资料')
    },
    privacy: () => {
      alert('隐私协议：\n我们承诺保护您的个人信息安全')
    },
    contact: () => {
      const email = 'contact@chronos-wheel.com'
      alert(`联系我们：\n邮箱：${email}\n电话：400-123-4567`)
    }
  }
  
  if (actions[type]) {
    actions[type]()
  }
}

// 组件挂载时获取统计数据
onMounted(() => {
  fetchStats()
  // 每30秒刷新一次统计数据
  statsInterval = setInterval(fetchStats, 30000)
})

// 组件卸载时清除定时器
onUnmounted(() => {
  if (statsInterval) {
    clearInterval(statsInterval)
    statsInterval = null
  }
})

// 暴露方法
defineExpose({
  handleFooterLink
})
</script>

<style scoped>
.visit-stats-container {
  display: flex;
  justify-content: center;
}

.visit-stats-box {
  display: flex;
  align-items: center;
  gap: 24px;
  background: linear-gradient(135deg, #fef2f2 0%, #fff5f5 100%);
  border: 1px solid #fecaca;
  border-radius: 50px;
  padding: 12px 32px;
  box-shadow: 0 2px 8px rgba(192, 72, 81, 0.1);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-icon {
  font-size: 18px;
}

.stat-label {
  font-size: 13px;
  color: #6b7280;
  font-weight: 500;
}

.stat-value {
  font-size: 16px;
  font-weight: 700;
  color: #c04851;
  min-width: 40px;
  text-align: center;
}

.stat-divider {
  width: 1px;
  height: 24px;
  background: #fecaca;
}

@media (max-width: 768px) {
  .visit-stats-box {
    flex-direction: column;
    gap: 12px;
    padding: 16px 24px;
    border-radius: 16px;
  }
  
  .stat-divider {
    width: 100%;
    height: 1px;
  }
  
  .stat-item {
    justify-content: center;
    width: 100%;
  }
}
</style>
