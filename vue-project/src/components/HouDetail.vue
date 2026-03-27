<template>
  <!-- 遮罩层 - 点击关闭 -->
  <div 
    v-if="visible"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    @click.self="close"
  >
    <!-- 弹窗卡片 - 你可以完全自定义这个界面的样式 -->
    <div 
      class="bg-white rounded-[32px] shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto animate-in fade-in zoom-in duration-300"
    >
      <!-- 弹窗头部 - 可自定义 -->
      <div class="sticky top-0 bg-white/90 backdrop-blur-sm p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <!-- 显示：立春 · 初候 -->
          <span class="text-sm text-china-red font-bold">{{ termName }}</span>
          <span class="text-gray-400 mx-2">·</span>
          <span class="text-sm text-gray-600">{{ houName }}</span>
          <h2 class="serif-font text-3xl font-bold mt-1">{{ houContent }}</h2>
        </div>
        <button 
          @click="close"
          class="w-10 h-10 rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center"
        >
          <span class="text-2xl text-gray-400">×</span>
        </button>
      </div>

      <!-- 弹窗内容 - 这里完全由你设计！！！ -->
      <div class="p-6">
        <!-- ===== 从这里开始，完全由你自定义 ===== -->
        
        <!-- 示例区块1：物候解释 -->
        <section class="mb-8">
          <h3 class="text-lg font-bold mb-3 flex items-center gap-2">
            <span class="w-1 h-5 bg-china-red rounded-full"></span>
            物候解释
          </h3>
          <p class="text-gray-600 leading-relaxed">
            <!-- 这里可以写动态内容，或者从props传入 -->
            {{ interpretation || '此处填写物候的详细解释...' }}
          </p>
        </section>

        <!-- 示例区块2：相关诗词 -->
        <section class="mb-8">
          <h3 class="text-lg font-bold mb-3 flex items-center gap-2">
            <span class="w-1 h-5 bg-china-red rounded-full"></span>
            相关诗词
          </h3>
          <div class="bg-gray-50 p-4 rounded-2xl italic text-gray-600">
            {{ poetry || '此处填写相关诗词...' }}
          </div>
        </section>

        <!-- 示例区块3：民俗习惯 -->
        <section class="mb-8">
          <h3 class="text-lg font-bold mb-3 flex items-center gap-2">
            <span class="w-1 h-5 bg-china-red rounded-full"></span>
            民俗习惯
          </h3>
          <p class="text-gray-600 leading-relaxed">
            {{ custom || '此处填写相关民俗...' }}
          </p>
        </section>

        <!-- 示例区块4：农事建议 -->
        <section class="mb-8">
          <h3 class="text-lg font-bold mb-3 flex items-center gap-2">
            <span class="w-1 h-5 bg-green-500 rounded-full"></span>
            农事建议
          </h3>
          <p class="text-gray-600 leading-relaxed">
            {{ farming || '此处填写农事建议...' }}
          </p>
        </section>

        <!-- 示例区块5：配图区（如果需要） -->
        <section v-if="imageUrl" class="mb-8">
          <img :src="imageUrl" alt="物候配图" class="rounded-2xl w-full">
        </section>

        <!-- 你可以任意添加更多区块：历史记载、动植物介绍、相关视频等 -->
        
        <!-- ===== 自定义区域结束 ===== -->
      </div>

      <!-- 弹窗底部 - 可自定义 -->
      <div class="sticky bottom-0 bg-white/90 backdrop-blur-sm p-4 border-t border-gray-100 flex justify-end">
        <button 
          @click="close"
          class="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          关闭
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// 接收参数
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  termName: {
    type: String,
    default: ''
  },
  houName: {
    type: String,
    default: ''  // '初候' / '二候' / '三候'
  },
  houContent: {
    type: String,
    default: ''  // 如 '东风解冻'
  },
  // 以下是你可以自定义传入的数据字段
  interpretation: {
    type: String,
    default: '东风解冻是指立春之后，东风送暖，大地开始解冻。古人认为，东风是春天的信风，它的到来意味着寒冬即将结束，万物开始复苏。'
  },
  poetry: {
    type: String,
    default: '"东风解冻，蛰虫始振，鱼陟负冰。"——《礼记·月令》'
  },
  custom: {
    type: String,
    default: '立春这天，民间有"咬春"的习俗，吃春饼、萝卜等，寓意迎接春天。'
  },
  farming: {
    type: String,
    default: '此时气温回升，土壤解冻，农民开始准备春耕，检修农具，积肥送肥。'
  },
  imageUrl: {
    type: String,
    default: ''
  }
})

// 发射事件
const emit = defineEmits(['update:visible', 'close'])

// 关闭弹窗
const close = () => {
  emit('update:visible', false)
  emit('close')
}
</script>