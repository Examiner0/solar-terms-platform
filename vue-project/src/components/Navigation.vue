<template>
  <nav class="sticky top-0 z-50 glass-panel border-b border-gray-200 px-12 py-5 flex justify-between items-center">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 bg-china-red rounded-full flex items-center justify-center text-white">
        <i data-lucide="sun"></i>
      </div>
      <span class="serif-font text-2xl font-black tracking-tighter">
        时序之轮 
        <span class="text-sm font-normal text-gray-400 ml-2 uppercase tracking-widest">Chronos Wheel</span>
      </span>
    </div>
    <div class="flex gap-8 text-sm font-medium tracking-wide">
      <a href="#" class="hover:text-china-red transition-colors">时空之轮</a>
      <a href="#" class="hover:text-china-red transition-colors">物候风物</a>
      <a href="#" class="hover:text-china-red transition-colors">节气食单</a>
      <a href="#" class="hover:text-china-red transition-colors">关于</a>
    </div>
    <button 
      class="bg-ink-dark text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-china-red transition-all"
      @click="startExploring"
    >
      开启探索
    </button>
  </nav>
</template>

<script setup>
const startExploring = () => {
  console.log('开始探索')
  // 可以在这里添加更多交互逻辑
}
</script>