<template>
  <div class="bg-pattern pb-20">
    <!-- 导航栏 -->
    <nav class="sticky top-0 z-50 glass-panel border-b border-gray-200 px-12 py-5 flex justify-between items-center">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-china-red rounded-full flex items-center justify-center text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.41 1.41"></path>
            <path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.34 17.66-1.41 1.41"></path>
            <path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
        </div>
        <span class="serif-font text-2xl font-black tracking-tighter">
          时序之轮 
          <span class="text-sm font-normal text-gray-400 ml-2 uppercase tracking-widest">Chronos Wheel</span>
        </span>
      </div>
      <div class="flex gap-8 text-sm font-medium tracking-wide">
        <a 
          href="#wheel" 
          class="nav-link hover:text-china-red transition-colors cursor-pointer"
          :class="{ active: activeSection === 'wheel' }"
          @click.prevent="scrollToSection('wheel')"
        >
          首页
        </a>
        <a 
          href="#almanac" 
          class="nav-link hover:text-china-red transition-colors cursor-pointer"
          :class="{ active: activeSection === 'almanac' }"
          @click.prevent="scrollToSection('almanac')"
        >
          🔍 节气查询
        </a>
        <a 
          href="#poem" 
          class="nav-link hover:text-china-red transition-colors cursor-pointer"
          :class="{ active: activeSection === 'poem' }"
          @click.prevent="scrollToSection('poem')"
        >
          四季诗词
        </a>
        <a 
          href="#archive" 
          class="nav-link hover:text-china-red transition-colors cursor-pointer"
          :class="{ active: activeSection === 'archive' }"
          @click.prevent="scrollToSection('archive')"
        >
          节气美食
        </a>
      </div>
      <button 
        class="bg-china-red text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg"
        @click="showWelcomeModal"
      >
        ✨ 开始探索
      </button>
    </nav>

    <!-- 节气搜索组件 - 放在最顶部 -->
    <section id="almanac" class="py-6 bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <SolarTermSearch />
    </section>
    
    <!-- 主轮盘区域（时空之轮） -->
    <section id="wheel">
      <Suspense>
        <template #default>
          <HeroWheel />
        </template>
        <template #fallback>
          <div class="h-[900px] flex items-center justify-center">
            <div class="text-gray-500">加载中...</div>
          </div>
        </template>
      </Suspense>
    </section>
    
    <!-- 风物诗动态展示模块 -->
    <section id="poem">
      <PhenologicalPoem />
    </section>
    
    <!-- 跨界知识库档案 -->
    <section id="archive">
      <KnowledgeArchive />
    </section>
    
    <!-- 页脚 -->
    <Footer />
    
    <!-- 欢迎弹窗 -->
    <div v-if="showWelcome" class="welcome-modal-overlay" @click="closeWelcomeModal">
      <div class="welcome-modal" @click.stop>
        <div class="welcome-header">
          <h2>🎉 欢迎来到二十四节气文化平台</h2>
          <button class="close-btn" @click="closeWelcomeModal">×</button>
        </div>
        <div class="welcome-content">
          <p class="welcome-text">
            在这里，您可以探索中国传统二十四节气的奥秘：
          </p>
          <ul class="feature-list">
            <li>🔍 <strong>节气查询</strong> - 搜索节气名称、物候、饮食习俗</li>
            <li>📖 <strong>四季诗词</strong> - 欣赏与节气相关的优美诗词</li>
            <li>🍜 <strong>节气美食</strong> - 了解传统饮食文化和养生食谱</li>
            <li>🌸 <strong>物候变化</strong> - 观察自然界随节气的变化规律</li>
          </ul>
          <div class="welcome-actions">
            <button class="start-btn" @click="startJourney">
              🚀 开始探索之旅
            </button>
            <button class="cancel-btn" @click="closeWelcomeModal">
              稍后再说
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onErrorCaptured, ref, onMounted, onUnmounted } from 'vue'
import HeroWheel from './components/HeroWheel.vue'
import SolarTermSearch from './components/SolarTermSearch.vue'
import KnowledgeArchive from './components/SeasonFood.vue'
import PhenologicalPoem from './components/FourSeasons.vue'
import Footer from './components/Footer.vue'
import { statsAPI } from './utils/api.js'

// 添加错误捕获
onErrorCaptured((err, instance, info) => {
  console.error('组件错误捕获:', err)
  console.error('错误信息:', info)
  return false // 阻止错误继续传播
})

console.log('父组件已加载')

// 当前选中的导航项
const activeSection = ref('wheel')

// 欢迎弹窗显示状态
const showWelcome = ref(false)

// 浏览统计数据
const visitStats = ref({
  totalVisits: 0,
  todayVisits: 0,
  monthVisits: 0
})

// 显示欢迎弹窗
const showWelcomeModal = () => {
  showWelcome.value = true
}

// 关闭欢迎弹窗
const closeWelcomeModal = () => {
  showWelcome.value = false
}

// 从欢迎弹窗开始探索
const startJourney = () => {
  closeWelcomeModal()
  scrollToSection('wheel')
}

// 监听滚动，更新当前选中状态
const handleScroll = () => {
  const sections = ['wheel', 'almanac', 'poem', 'archive']
  const scrollPosition = window.scrollY + 100

  for (const sectionId of sections) {
    const element = document.getElementById(sectionId)
    if (element) {
      const offsetTop = element.offsetTop
      const offsetHeight = element.offsetHeight
      
      if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
        activeSection.value = sectionId
        break
      }
    }
  }
}

// 导航链接点击处理（平滑滚动）
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeSection.value = sectionId
  } else {
    // 兼容旧的滚动方式
    if (sectionId === 'wheel') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}

// 记录访问
const recordVisit = async () => {
  try {
    const result = await statsAPI.recordVisit()
    if (result.success) {
      visitStats.value = result.data
      console.log('📊 访问统计:', visitStats.value)
    }
  } catch (error) {
    console.error('记录访问失败:', error)
  }
}

// 获取统计数据
const fetchStats = async () => {
  try {
    const result = await statsAPI.getStats()
    if (result.success) {
      visitStats.value = result.data
    }
  } catch (error) {
    console.error('获取统计数据失败:', error)
  }
}

// 组件挂载时添加滚动监听和记录访问
onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // 记录访问
  recordVisit()
})

// 组件卸载时移除滚动监听
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style>
/* 全局样式 */
html {
  scroll-behavior: smooth;
}

.serif-font {
  font-family: 'Georgia', 'Times New Roman', '宋体', serif;
}

/* 添加滚动边距，避免被固定导航栏遮挡 */
section {
  scroll-margin-top: 80px;
}

/* 可选：为每个区域添加过渡效果 */
section {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 为不同区域添加延迟 */
section:nth-child(1) { animation-delay: 0.1s; }
section:nth-child(2) { animation-delay: 0.2s; }
section:nth-child(3) { animation-delay: 0.3s; }
section:nth-child(4) { animation-delay: 0.4s; }

/* 导航栏链接样式 */
.nav-link {
  position: relative;
  padding: 8px 0;
  transition: all 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #c04851;
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.nav-link.active {
  color: #c04851;
  font-weight: 600;
}

/* 欢迎弹窗样式 */
.welcome-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.welcome-modal {
  background: white;
  border-radius: 16px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.4s ease;
  overflow: hidden;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.welcome-header {
  background: linear-gradient(135deg, #c04851 0%, #e07a82 100%);
  color: white;
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.welcome-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 28px;
  cursor: pointer;
  padding: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.3s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.welcome-content {
  padding: 28px;
}

.welcome-text {
  font-size: 1.1rem;
  color: #4a5568;
  margin-bottom: 20px;
  line-height: 1.6;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 28px 0;
}

.feature-list li {
  padding: 12px 0;
  border-bottom: 1px solid #e2e8f0;
  font-size: 1rem;
  color: #2d3748;
  display: flex;
  align-items: center;
  gap: 8px;
}

.feature-list li:last-child {
  border-bottom: none;
}

.feature-list strong {
  color: #c04851;
}

.welcome-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.start-btn {
  background: linear-gradient(135deg, #c04851 0%, #e07a82 100%);
  color: white;
  border: none;
  padding: 14px 32px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(192, 72, 81, 0.3);
}

.start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(192, 72, 81, 0.4);
}

.cancel-btn {
  background: #f7fafc;
  color: #4a5568;
  border: 1px solid #e2e8f0;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.cancel-btn:hover {
  background: #edf2f7;
}
</style>