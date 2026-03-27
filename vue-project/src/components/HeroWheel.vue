<template>
  <section class="h-[900px] relative mt-10 px-12 overflow-hidden flex items-center">
    <!-- 添加调试信息 -->
    <div v-if="!terms || terms.length === 0" class="text-red-500">
      数据加载失败，请检查 solarTerms.js
    </div>
    
    <!-- 左侧内容区域 -->
    <div v-else class="z-10 w-1/3 space-y-6">
      <h2 class="serif-font text-7xl font-black leading-tight mb-6">
        顺天应时<br>
        <span class="text-china-red">万物循迹</span>
      </h2>
      <p class="text-gray-500 text-lg max-w-md leading-relaxed mb-8">
        二十四节气不仅是时间的刻度，更是华夏民族对宇宙观测的智慧结晶。通过"时空之轮"，感受星斗转动间的生命律动。
      </p>
      
      <!-- 节气信息卡片 -->
      <div 
        v-if="currentTerm"
        :key="currentTerm.name"
        class="glass-panel p-8 rounded-[32px] shadow-xl border border-white/50 animate-in fade-in slide-in-from-left-4 duration-700"
      >
        <div class="flex items-center gap-4 mb-4">
          <span class="bg-china-red text-white text-xs px-3 py-1 rounded-full font-bold">
            {{ currentTerm.tag || '节气' }}
          </span>
          <span class="text-gray-400 text-xs font-medium">{{ currentTerm.date || '' }}</span>
        </div>
        <h3 class="serif-font text-5xl font-bold mb-4">{{ currentTerm.name || '立春' }}</h3>
        <p class="text-gray-600 leading-relaxed text-sm mb-6">{{ currentTerm.desc || '暂无描述' }}</p>
        
        <!-- 物候三候 -->
        <div class="flex gap-10 border-t border-gray-100 pt-6">
          <div v-for="(hou, index) in (currentTerm.hou || [])" :key="index">
            <p class="text-[10px] text-gray-400 uppercase mb-1">{{ ['初候', '二候', '三候'][index] }}</p>
            <p 
              class="font-bold cursor-pointer hover:text-china-red transition-colors duration-200"
              @click="openHouDetail(currentTerm.name, index, hou)"
            >
              {{ hou }}
            </p>
          </div>
        </div>
      </div>
      <div v-else class="glass-panel p-8 rounded-[32px]">
        加载节气数据...
      </div>

      <!-- 宜忌卡片（写在一起） -->
      <div 
        v-if="currentTerm?.good || currentTerm?.bad"
        class="bg-white/80 backdrop-blur-sm rounded-[32px] shadow-xl border border-gray-100 overflow-hidden"
      >
        <div class="grid grid-cols-2 divide-x divide-gray-100">
          <!-- 宜 -->
          <div class="p-5 bg-gradient-to-br from-red-50/50 to-pink-50/50">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm">
                ✅
              </div>
              <h3 class="font-bold text-red-700 text-lg">宜 · 顺时而行</h3>
            </div>
            <div class="space-y-3">
              <div 
                v-for="(item, idx) in (currentTerm.good || [])" 
                :key="idx"
                class="border-b border-red-100 last:border-0 pb-2 last:pb-0"
              >
                <div class="font-semibold text-gray-800 text-sm">{{ item.name }}</div>
                <div class="text-xs text-gray-500 mt-0.5">{{ item.desc }}</div>
              </div>
              <div v-if="!currentTerm.good || currentTerm.good.length === 0" class="text-xs text-gray-400">
                暂无宜事建议
              </div>
            </div>
          </div>

          <!-- 忌 -->
          <div class="p-5 bg-gradient-to-br from-gray-50 to-slate-50">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm">
                ⚠️
              </div>
              <h3 class="font-bold text-gray-700 text-lg">忌 · 审慎而行</h3>
            </div>
            <div class="space-y-3">
              <div 
                v-for="(item, idx) in (currentTerm.bad || [])" 
                :key="idx"
                class="border-b border-gray-200 last:border-0 pb-2 last:pb-0"
              >
                <div class="font-semibold text-gray-800 text-sm">{{ item.name }}</div>
                <div class="text-xs text-gray-500 mt-0.5">{{ item.desc }}</div>
              </div>
              <div v-if="!currentTerm.bad || currentTerm.bad.length === 0" class="text-xs text-gray-400">
                暂无忌事建议
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 引入物候详情弹窗 -->
    <HouDetail 
      v-if="HouDetail"
      v-model:visible="showHouDetail"
      :term-name="selectedTerm"
      :hou-name="selectedHouName"
      :hou-content="selectedHouContent"
      :interpretation="houDetailData.interpretation"
      :poetry="houDetailData.poetry"
      :custom="houDetailData.custom"
      :image-url="houDetailData.imageUrl"
    />

    <!-- 3D 轮盘交互 -->
    <div class="absolute right-[-20px] w-[900px] h-[900px] flex items-center justify-center">
      <div class="relative w-full h-full flex items-center justify-center">
        
        <!-- SVG 轮盘 -->
        <svg class="absolute w-full h-full" viewBox="0 0 1000 1000" ref="wheelSvg">
          <!-- 节气节点将通过 JS 动态生成 -->
        </svg>
        
        <!-- 中心装饰 - 放大图片容器 -->
        <div class="absolute w-72 h-72 rounded-full bg-white shadow-2xl flex items-center justify-center overflow-hidden border-[12px] border-white/50 transition-all duration-300 hover:scale-105">
          <img 
            v-if="currentTerm && getCurrentTermImage()"
            :src="getCurrentTermImage()" 
            :alt="currentTerm.name" 
            class="w-full h-full object-cover transition-all duration-1000"
            @error="handleImageError"
          >
          <div v-else class="w-full h-full bg-gradient-to-br from-amber-100 to-orange-100 flex flex-col items-center justify-center">
            <span class="text-4xl mb-2">{{ getTermIcon(currentTerm?.name) }}</span>
            <span class="text-sm text-gray-500">{{ currentTerm?.name || '节气' }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, watch, defineAsyncComponent } from 'vue'

// 使用异步组件加载，避免导入错误
const HouDetail = defineAsyncComponent(() => 
  import('./HouDetail.vue').catch(err => {
    console.error('加载 HouDetail 组件失败:', err)
    return null
  })
)

// 图片文件名映射（与 FourSeasons 组件保持一致）
const imageFileMap = {
  '立春': 'SpringStart.png',
  '雨水': 'Rain.png',
  '惊蛰': 'InsectsAwaken.png',
  '春分': 'Equinox.png',
  '清明': 'PureBrightness.png',
  '谷雨': 'GrainRain.png',
  '立夏': 'SummerStart.png',
  '小满': 'GrainFull.png',
  '芒种': 'GrainInEar.png',
  '夏至': 'SummerSolstice.png',
  '小暑': 'SlightHeat.png',
  '大暑': 'GreatHeat.png',
  '立秋': 'AutumnStart.png',
  '处暑': 'EndOfHeat.png',
  '白露': 'WhiteDew.png',
  '秋分': 'AutumnEquinox.png',
  '寒露': 'ColdDew.png',
  '霜降': 'FirstFrost.png',
  '立冬': 'WinterStart.png',
  '小雪': 'SlightSnow.png',
  '大雪': 'GreatSnow.png',
  '冬至': 'WinterSolstice.png',
  '小寒': 'SlightCold.png',
  '大寒': 'GreatCold.png'
}

// 节气图标映射
const termIconMap = {
  '立春': '🌸',
  '雨水': '💧',
  '惊蛰': '⚡',
  '春分': '⚖️',
  '清明': '🌈',
  '谷雨': '🌾',
  '立夏': '🌻',
  '小满': '🌾',
  '芒种': '🌾',
  '夏至': '☀️',
  '小暑': '🔥',
  '大暑': '🔥',
  '立秋': '🍂',
  '处暑': '🍃',
  '白露': '💧',
  '秋分': '⚖️',
  '寒露': '❄️',
  '霜降': '❄️',
  '立冬': '🍂',
  '小雪': '❄️',
  '大雪': '❄️',
  '冬至': '☃️',
  '小寒': '❄️',
  '大寒': '❄️'
}

// 获取节气图标
const getTermIcon = (termName) => {
  return termIconMap[termName] || '🍃'
}

// 获取当前节气图片（使用 Vite 的 new URL 方式）
const getCurrentTermImage = () => {
  if (!currentTerm.value || !currentTerm.value.name) return null
  
  const fileName = imageFileMap[currentTerm.value.name]
  if (!fileName) return null
  
  try {
    // 使用 new URL 动态导入图片
    return new URL(`/src/assets/images/${fileName}`, import.meta.url).href
  } catch (e) {
    console.warn(`图片加载失败: ${fileName}`, e)
    return null
  }
}

// 图片加载失败处理
const handleImageError = (event) => {
  const termName = currentTerm.value?.name
  event.target.src = `data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23fef3e2"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23b87c4f" font-size="40"%3E${getTermIcon(termName)}%3C/text%3E%3C/svg%3E`
}

// 节气黄历数据
const almanacData = {
  '立春': {
    good: [
      { name: '立春祭', desc: '举行迎春仪式，祈求丰收' },
      { name: '咬春', desc: '吃春饼、春卷，寓意迎新' },
      { name: '踏青', desc: '外出踏青，感受春天气息' }
    ],
    bad: [
      { name: '暴饮暴食', desc: '春季肝气旺，不宜过度饮食' },
      { name: '情绪暴躁', desc: '春属木，宜养肝，忌发怒' }
    ]
  },
  '雨水': {
    good: [
      { name: '回娘家', desc: '出嫁女儿回娘家探望父母' },
      { name: '接寿', desc: '女婿给岳父母送节，祝长寿' },
      { name: '植树', desc: '雨水前后，植树造林好时节' }
    ],
    bad: [
      { name: '冒雨外出', desc: '雨水多，易受寒湿' },
      { name: '贪凉', desc: '乍暖还寒，不宜过早减衣' }
    ]
  },
  '惊蛰': {
    good: [
      { name: '吃梨', desc: '惊蛰吃梨，寓意分离疾病' },
      { name: '祭白虎', desc: '祈求远离是非口舌' },
      { name: '开始运动', desc: '阳气生发，适合开始新的运动计划' }
    ],
    bad: [
      { name: '忽视保暖', desc: '春寒料峭，易感冒' },
      { name: '情绪波动', desc: '春季易怒，需调节情绪' }
    ]
  },
  '春分': {
    good: [
      { name: '立蛋', desc: '春分竖蛋，体验传统游戏' },
      { name: '吃春菜', desc: '采摘野菜，品尝春天' },
      { name: '平衡生活', desc: '昼夜平分，适宜调整工作生活平衡' }
    ],
    bad: [
      { name: '偏食', desc: '饮食宜均衡，忌偏食' },
      { name: '熬夜', desc: '阴阳平衡期，应作息规律' }
    ]
  },
  '清明': {
    good: [
      { name: '祭祖扫墓', desc: '缅怀先人，传承孝道' },
      { name: '踏青', desc: '郊游赏春，感受自然' },
      { name: '放风筝', desc: '放飞风筝，寓意祛病消灾' }
    ],
    bad: [
      { name: '过度悲伤', desc: '祭祖易伤感，需调节情绪' },
      { name: '野外用火', desc: '注意防火安全' }
    ]
  },
  '谷雨': {
    good: [
      { name: '采茶', desc: '谷雨茶，清香怡人' },
      { name: '赏牡丹', desc: '谷雨三朝看牡丹' },
      { name: '播种', desc: '春播最佳时机' }
    ],
    bad: [
      { name: '淋雨', desc: '雨水多，易受湿邪' },
      { name: '久坐不动', desc: '湿气重，需活动' }
    ]
  },
  '立夏': {
    good: [
      { name: '称人', desc: '立夏称体重，祈求健康' },
      { name: '吃蛋', desc: '吃立夏蛋，防疰夏' },
      { name: '午休', desc: '顺应夏季作息，适当午休' }
    ],
    bad: [
      { name: '贪凉', desc: '不宜过度吹空调' },
      { name: '熬夜', desc: '夏季养心，需保证睡眠' }
    ]
  },
  '小满': {
    good: [
      { name: '吃苦菜', desc: '小满吃苦菜，清热解毒' },
      { name: '适度运动', desc: '小满时节，适宜运动排汗' }
    ],
    bad: [
      { name: '贪凉饮冷', desc: '损伤脾胃' },
      { name: '过度出汗', desc: '汗为心液，不宜大汗' }
    ]
  },
  '芒种': {
    good: [
      { name: '煮梅', desc: '青梅煮酒，消夏解暑' },
      { name: '午休', desc: '顺应夏季作息' }
    ],
    bad: [
      { name: '过度劳累', desc: '农忙时节，注意休息' },
      { name: '淋雨', desc: '梅雨季节，避免淋雨' }
    ]
  },
  '夏至': {
    good: [
      { name: '吃面', desc: '夏至吃面，寓意长寿' },
      { name: '静心养神', desc: '夏至养心，静心为上' }
    ],
    bad: [
      { name: '暴晒', desc: '紫外线强，注意防晒' },
      { name: '情绪激动', desc: '养心要静，忌大喜大悲' }
    ]
  },
  '小暑': {
    good: [
      { name: '食新', desc: '品尝新米，感恩丰收' },
      { name: '避暑纳凉', desc: '寻找清凉之地避暑' }
    ],
    bad: [
      { name: '暴饮暴食', desc: '损伤脾胃' },
      { name: '过度运动', desc: '避免中暑' }
    ]
  },
  '大暑': {
    good: [
      { name: '饮伏茶', desc: '喝伏茶，解暑降温' },
      { name: '冬病夏治', desc: '三伏天治疗冬病' }
    ],
    bad: [
      { name: '暴晒', desc: '注意防晒，防中暑' },
      { name: '熬夜', desc: '耗伤阴液' }
    ]
  },
  '立秋': {
    good: [
      { name: '贴秋膘', desc: '适当进补，补充夏季消耗' },
      { name: '润肺', desc: '秋季养肺正当时' }
    ],
    bad: [
      { name: '暴饮暴食', desc: '贴秋膘要适度' },
      { name: '贪凉', desc: '早晚温差大，注意保暖' }
    ]
  },
  '处暑': {
    good: [
      { name: '吃鸭子', desc: '滋阴润燥' },
      { name: '秋游', desc: '欣赏秋景' }
    ],
    bad: [
      { name: '贪凉', desc: '昼夜温差大' },
      { name: '熬夜', desc: '秋乏期需保证睡眠' }
    ]
  },
  '白露': {
    good: [
      { name: '酿米酒', desc: '白露米酒，温中散寒' },
      { name: '添衣', desc: '早晚添衣，预防感冒' }
    ],
    bad: [
      { name: '赤膊', desc: '易受寒凉' },
      { name: '贪凉', desc: '保护关节' }
    ]
  },
  '秋分': {
    good: [
      { name: '吃秋菜', desc: '吃野苋菜，清热解毒' },
      { name: '平衡阴阳', desc: '调整作息，平衡身心' }
    ],
    bad: [
      { name: '暴饮暴食', desc: '秋季消化功能弱' },
      { name: '情绪波动', desc: '保持心态平和' }
    ]
  },
  '寒露': {
    good: [
      { name: '登高', desc: '重阳登高，强身健体' },
      { name: '赏菊', desc: '观赏菊花，陶冶情操' }
    ],
    bad: [
      { name: '贪凉', desc: '寒从脚起' },
      { name: '情绪抑郁', desc: '秋悲需调节' }
    ]
  },
  '霜降': {
    good: [
      { name: '赏红叶', desc: '观赏红叶，感受秋色' },
      { name: '吃柿子', desc: '霜降柿子，润肺止咳' }
    ],
    bad: [
      { name: '贪凉', desc: '易伤阳气' },
      { name: '情绪低落', desc: '保持乐观' }
    ]
  },
  '立冬': {
    good: [
      { name: '吃饺子', desc: '立冬吃饺子，补冬' },
      { name: '补冬', desc: '适当进补，增强体质' }
    ],
    bad: [
      { name: '贪凉', desc: '注意保暖' },
      { name: '熬夜', desc: '伤肾气' }
    ]
  },
  '小雪': {
    good: [
      { name: '腌腊肉', desc: '腌制腊肉，准备过年' },
      { name: '泡脚', desc: '热水泡脚，驱寒保暖' }
    ],
    bad: [
      { name: '受寒', desc: '注意保暖' },
      { name: '情绪抑郁', desc: '多晒太阳' }
    ]
  },
  '大雪': {
    good: [
      { name: '赏雪', desc: '欣赏雪景，陶冶情操' },
      { name: '进补', desc: '大雪进补，开春打虎' }
    ],
    bad: [
      { name: '受寒', desc: '注意保暖' },
      { name: '熬夜', desc: '伤阳气' }
    ]
  },
  '冬至': {
    good: [
      { name: '吃饺子', desc: '冬至吃饺子，不冻耳朵' },
      { name: '祭祖', desc: '冬至祭祖，感恩祈福' }
    ],
    bad: [
      { name: '受寒', desc: '注意保暖' },
      { name: '熬夜', desc: '养护阳气' }
    ]
  },
  '小寒': {
    good: [
      { name: '吃腊八粥', desc: '小寒腊八，温暖身心' },
      { name: '进补', desc: '小寒进补，温补为宜' }
    ],
    bad: [
      { name: '受寒', desc: '注意保暖' },
      { name: '过度劳累', desc: '劳逸结合' }
    ]
  },
  '大寒': {
    good: [
      { name: '迎年', desc: '准备年货，迎接春节' },
      { name: '温补', desc: '大寒温补，储备能量' }
    ],
    bad: [
      { name: '受寒', desc: '严防感冒' },
      { name: '暴饮暴食', desc: '注意饮食节制' }
    ]
  }
}

// 动态导入数据，添加错误处理
let SOLAR_TERMS, getTermAngle
try {
  const solarTermsModule = await import('./solarTerms.js')
  SOLAR_TERMS = solarTermsModule.SOLAR_TERMS
  getTermAngle = solarTermsModule.getTermAngle
  console.log('solarTerms.js 加载成功，节气数量:', SOLAR_TERMS?.length)
  
  // 为每个节气添加宜忌数据和图片信息
  SOLAR_TERMS = SOLAR_TERMS.map(term => ({
    ...term,
    good: almanacData[term.name]?.good || [{ name: '待补充', desc: '节气数据完善中' }],
    bad: almanacData[term.name]?.bad || [{ name: '待补充', desc: '节气数据完善中' }]
  }))
} catch (err) {
  console.error('加载 solarTerms.js 失败:', err)
  SOLAR_TERMS = []
  getTermAngle = () => 0
}

// 使用导入的数据
const terms = ref(SOLAR_TERMS || [])

// 默认显示立春
const currentTerm = ref(terms.value[0] || null)
const wheelSvg = ref(null)

// 控制弹窗显示
const showHouDetail = ref(false)

// 存储当前选中的物候信息
const selectedTerm = ref('')
const selectedHouName = ref('')
const selectedHouContent = ref('')

// 存储当前物候的详细数据
const houDetailData = ref({
  interpretation: '',
  poetry: '',
  custom: '',
  imageUrl: ''
})

// 导入物候数据
import { getHouDetail } from './houData.js'

// 打开物候详情弹窗
const openHouDetail = (termName, houIndex, houContent) => {
  selectedTerm.value = termName
  selectedHouName.value = ['初候', '二候', '三候'][houIndex]
  selectedHouContent.value = houContent
  
  // 获取详细的物候数据
  const detail = getHouDetail(termName, houIndex)
  
  houDetailData.value = {
    interpretation: detail.interpretation,
    poetry: detail.poetry,
    custom: detail.custom,
    farming: detail.farming,
    imageUrl: getCurrentTermImage() || ''
  }
  
  showHouDetail.value = true
}

// 创建轮盘节点
const createWheel = () => {
  if (!wheelSvg.value) {
    console.warn('wheelSvg 元素未找到')
    return
  }
  
  if (!terms.value || terms.value.length === 0) {
    console.warn('节气数据为空')
    return
  }
  
  console.log('开始创建轮盘，节气数量:', terms.value.length)
  
  // 清空现有内容
  wheelSvg.value.innerHTML = ''
  
  const centerX = 500
  const centerY = 500
  const radius = 380
  
  terms.value.forEach((term, index) => {
    const targetAngle = getTermAngle ? getTermAngle(index) : (index * 15)
    const angle = (targetAngle * Math.PI) / 180
    
    const x = centerX + radius * Math.cos(angle)
    const y = centerY + radius * Math.sin(angle)
    
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g")
    group.setAttribute('class', 'term-group')
    group.setAttribute('cursor', 'pointer')
    group.setAttribute('data-term', term.name)
    
    // 添加圆形
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle")
    circle.setAttribute('cx', x)
    circle.setAttribute('cy', y)
    circle.setAttribute('r', term.isMajor ? '42' : '36')
    circle.setAttribute('fill', term.name === currentTerm.value?.name ? '#C04851' : 'white')
    circle.setAttribute('stroke', '#C04851')
    circle.setAttribute('stroke-width', term.name === currentTerm.value?.name ? '3' : '2')
    circle.setAttribute('style', 'filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));')
    
    // 添加文字
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text")
    text.setAttribute('x', x)
    text.setAttribute('y', y + 7)
    text.setAttribute('text-anchor', 'middle')
    text.setAttribute('dominant-baseline', 'middle')
    text.setAttribute('font-size', term.isMajor ? '18' : '15')
    text.setAttribute('font-weight', term.isMajor ? '700' : '600')
    text.setAttribute('font-family', '"Noto Serif SC", "Microsoft YaHei", serif')
    text.setAttribute('fill', term.name === currentTerm.value?.name ? 'white' : '#16181D')
    text.textContent = term.name
    
    group.appendChild(circle)
    group.appendChild(text)
    
    // 悬停效果
    group.addEventListener('mouseenter', () => {
      circle.setAttribute('r', term.isMajor ? '48' : '42')
      circle.setAttribute('stroke-width', '4')
      text.setAttribute('font-size', term.isMajor ? '20' : '17')
    })
    
    group.addEventListener('mouseleave', () => {
      circle.setAttribute('r', term.isMajor ? '42' : '36')
      circle.setAttribute('stroke-width', term.name === currentTerm.value?.name ? '3' : '2')
      text.setAttribute('font-size', term.isMajor ? '18' : '15')
    })
    
    group.addEventListener('click', () => {
      selectTerm(term)
    })
    
    wheelSvg.value.appendChild(group)
  })
  
  console.log('轮盘创建完成')
}

const selectTerm = (term) => {
  currentTerm.value = term
  createWheel()
}

// 监听当前节气变化，重新绘制轮盘
watch(currentTerm, () => {
  createWheel()
})

// 初始化轮盘
onMounted(() => {
  console.log('HeroWheel 组件已挂载')
  if (terms.value && terms.value.length > 0) {
    createWheel()
  } else {
    console.error('节气数据为空，请检查 solarTerms.js 文件')
  }
})
</script>

<style scoped>
/* 添加必要的样式 */
.glass-panel {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
}

/* 中心图片容器动画 */
.absolute.w-72.h-72 {
  transition: all 0.3s ease;
  box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.2);
}

.absolute.w-72.h-72:hover {
  transform: scale(1.05);
  box-shadow: 0 25px 40px -12px rgba(0, 0, 0, 0.25);
}
</style>