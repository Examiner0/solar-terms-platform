<template>
  <div class="solar-term-search">
    <!-- 下拉搜索栏 -->
    <div class="search-container">
      <div class="search-wrapper" ref="searchWrapper">
        <div class="search-box" @click="showDropdown = true">
          <svg class="search-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="currentPlaceholder"
            class="search-input"
            @input="handleSearch"
            @focus="showDropdown = true"
            @keydown.enter="handleEnter"
          />
          <button v-if="searchQuery" class="clear-search" @click.stop="clearFilters">×</button>
          <svg class="dropdown-arrow" :class="{ open: showDropdown }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </div>
        
        <!-- 下拉搜索面板 -->
        <div v-if="showDropdown" class="search-dropdown" @click.stop>
          <!-- 搜索建议 -->
          <div class="dropdown-section">
            <div class="section-title">🔍 搜索建议</div>
            <div class="suggestion-tags">
              <span 
                v-for="tag in searchSuggestions" 
                :key="tag"
                class="suggestion-tag"
                @click="quickSearch(tag)"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          
          <!-- 热门搜索 -->
          <div class="dropdown-section">
            <div class="section-title">🔥 热门搜索</div>
            <div class="hot-tags">
              <span 
                v-for="tag in hotSearches" 
                :key="tag"
                class="hot-tag"
                @click="quickSearch(tag)"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          
          <!-- 季节快速筛选 -->
          <div class="dropdown-section">
            <div class="section-title">🌸 按季节筛选</div>
            <div class="season-filter-tags">
              <button
                v-for="season in seasons"
                :key="season"
                :class="['filter-tag', { active: activeSeason === season }]"
                @click="filterBySeason(season)"
              >
                {{ season }}季
              </button>
              <button
                :class="['filter-tag', { active: !activeSeason }]"
                @click="clearFilters"
              >
                全部节气
              </button>
            </div>
          </div>
          
          <!-- 搜索结果预览 -->
          <div v-if="searchQuery && searchResults.length > 0" class="dropdown-section results-section">
            <div class="section-title">📋 搜索结果 ({{ searchResults.length }})</div>
            <div class="preview-results">
              <div 
                v-for="term in searchResults.slice(0, 5)" 
                :key="term.id"
                class="preview-item"
                @click.stop.prevent="showTermDetail(term)"
              >
                <span class="preview-name">{{ term.name }}</span>
                <span class="preview-date">{{ term.date_range }}</span>
                <span class="preview-season" :class="term.season">{{ term.season }}季</span>
              </div>
              <div v-if="searchResults.length > 5" class="more-results" @click="showDropdown = false">
                查看全部 {{ searchResults.length }} 个结果 →
              </div>
            </div>
          </div>
          
          <!-- 无结果提示 -->
          <div v-if="searchQuery && searchResults.length === 0 && !loading" class="dropdown-section no-results-section">
            <div class="no-results-hint">
              <span class="hint-icon">💡</span>
              <span>未找到"{{ searchQuery }}"相关结果</span>
            </div>
            <div class="hint-text">试试搜索：节气名称、物候特征、传统美食等</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 搜索结果 -->
    <div class="search-results">
      <!-- 加载状态 -->
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <span>搜索中...</span>
      </div>

      <!-- 错误状态 -->
      <div v-else-if="error" class="error">
        <span class="error-icon">⚠️</span>
        <span>{{ error }}</span>
      </div>

      <!-- 无结果 -->
      <div v-else-if="!loading && searchResults.length === 0" class="no-results">
        <span class="no-results-icon">🔍</span>
        <span>未找到相关节气</span>
      </div>

      <!-- 搜索结果列表 -->
      <div v-else class="results-grid">
        <div
          v-for="term in searchResults"
          :key="term.id"
          class="term-card"
          @click.stop.prevent="showTermDetail(term)"
        >
          <div class="card-header">
            <h3 class="term-name">{{ term.name }}</h3>
            <span class="term-season">{{ term.season }}季</span>
            <span v-if="term.is_major" class="major-badge">大节气</span>
          </div>
          
          <div class="card-body">
            <p class="term-desc">{{ term.description }}</p>
            <div class="term-meta">
              <span class="term-date">{{ term.date_range }}</span>
              <span class="term-tag">{{ term.tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 节气详情弹窗 -->
    <div v-if="selectedTerm" class="modal-overlay" @click.stop="closeModal($event)">
      <div class="modal-content" @click.stop>
        <!-- 节气主题头部 -->
        <div class="modal-header" :class="`season-${selectedTerm.season}`">
          <div class="header-decoration">
            <div class="decoration-circle"></div>
            <div class="decoration-circle"></div>
            <div class="decoration-circle"></div>
          </div>
          <div class="header-content">
            <h2 class="term-title">{{ selectedTerm.name }}</h2>
            <p class="term-subtitle">{{ selectedTerm.english_name }}</p>
            <div class="term-meta-info">
              <span class="meta-item">
                <span class="meta-icon">🌸</span>
                {{ selectedTerm.season }}季 · {{ selectedTerm.tag }}
              </span>
              <span class="meta-item">
                <span class="meta-icon">📅</span>
                {{ selectedTerm.date_range }}
              </span>
            </div>
          </div>
          <button class="close-btn" @click.stop="closeModal($event)">×</button>
        </div>
        
        <div class="modal-body">
          <!-- 节气描述 -->
          <div class="info-section description-section">
            <div class="section-icon">📖</div>
            <p class="term-description">{{ selectedTerm.description }}</p>
          </div>

          <!-- 物候信息 -->
          <div v-if="selectedTerm.phenology && selectedTerm.phenology.length > 0" class="info-section phenology-section">
            <div class="section-header">
              <span class="section-icon">🌿</span>
              <h3>物候变化</h3>
            </div>
            <div class="phenology-timeline">
              <div v-for="(item, index) in getOrderedPhenology(selectedTerm.phenology)" :key="index" class="phenology-item">
                <div class="phenology-marker">
                  <span class="marker-dot"></span>
                  <span class="marker-line" v-if="index < 2"></span>
                </div>
                <div class="phenology-content">
                  <div class="phenology-header">
                    <span class="phenology-phase">{{ item.phase }}</span>
                    <span class="phenology-title">{{ item.content }}</span>
                  </div>
                  <p v-if="item.description" class="phenology-desc">{{ item.description }}</p>
                  <p v-if="item.poetry_reference" class="phenology-poetry">{{ item.poetry_reference }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- 饮食习俗 -->
          <div v-if="selectedTerm.diet_customs" class="info-section diet-section">
            <div class="section-header">
              <span class="section-icon">🍜</span>
              <h3>饮食习俗</h3>
            </div>
            <div class="diet-content">
              <p class="diet-custom">{{ selectedTerm.diet_customs.custom_desc }}</p>
              <div v-if="selectedTerm.diet_customs.health_tips" class="health-tips">
                <span class="tips-icon">💡</span>
                <span>{{ selectedTerm.diet_customs.health_tips }}</span>
              </div>
              <div v-if="selectedTerm.diet_customs.recipes" class="recipes-section">
                <h4>推荐食谱</h4>
                <div class="recipes-grid">
                  <div v-for="recipe in getRecipes(selectedTerm.diet_customs.recipes)" :key="recipe.name" class="recipe-card">
                    <div class="recipe-icon">🥘</div>
                    <div class="recipe-info">
                      <span class="recipe-name">{{ recipe.name }}</span>
                      <span class="recipe-desc">{{ recipe.desc }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 诗词 -->
          <div v-if="selectedTerm.poetry" class="info-section poetry-section">
            <div class="section-header">
              <span class="section-icon">📜</span>
              <h3>节气诗词</h3>
            </div>
            <div class="poetry-content">
              <div class="poetry-decoration">❝</div>
              <p class="poetry-text">{{ selectedTerm.poetry.content }}</p>
              <div class="poetry-decoration right">❞</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { solarTermsAPI, checkServerStatus } from '../utils/api.js';

export default {
  name: 'SolarTermSearch',
  data() {
    return {
      searchQuery: '',
      activeSeason: '',
      searchResults: [],
      loading: false,
      error: '',
      selectedTerm: null,
      seasons: ['春', '夏', '秋', '冬'],
      serverAvailable: false,
      showDropdown: false,
      currentPlaceholder: '搜索节气、物候、饮食...',
      searchSuggestions: ['立春', '冬至', '饺子', '春饼', '东风解冻', '吃青团'],
      hotSearches: ['立春', '清明', '冬至', '饺子', '汤圆', '踏青'],
      placeholderList: [
        '搜索节气名称...',
        '搜索物候特征...',
        '搜索传统美食...',
        '搜索诗词内容...'
      ],
      placeholderIndex: 0
    };
  },
  mounted() {
    // 检查后端服务是否可用
    this.checkServer();
    // 启动占位符轮播
    this.startPlaceholderRotation();
    // 添加全局点击事件监听
    document.addEventListener('click', this.handleDocumentClick);
  },
  beforeUnmount() {
    if (this.placeholderTimer) {
      clearInterval(this.placeholderTimer);
    }
    // 移除全局点击事件监听
    document.removeEventListener('click', this.handleDocumentClick);
  },
  methods: {
    async checkServer() {
      this.serverAvailable = await checkServerStatus();
    },
    
    startPlaceholderRotation() {
      this.placeholderTimer = setInterval(() => {
        this.placeholderIndex = (this.placeholderIndex + 1) % this.placeholderList.length;
        if (!this.searchQuery) {
          this.currentPlaceholder = this.placeholderList[this.placeholderIndex];
        }
      }, 3000);
    },
    
    handleDocumentClick(event) {
      // 如果弹窗打开或正在加载，不处理点击事件
      if (this.selectedTerm || this.loading) {
        return;
      }
      
      // 如果点击的不是搜索组件内部，则关闭下拉面板
      const searchWrapper = this.$refs.searchWrapper;
      if (searchWrapper && !searchWrapper.contains(event.target)) {
        this.showDropdown = false;
      }
    },
    
    closeDropdown() {
      this.showDropdown = false;
    },
    
    quickSearch(tag) {
      this.searchQuery = tag;
      this.handleSearch();
      this.showDropdown = true;
    },
    
    handleEnter() {
      this.showDropdown = false;
    },
    
    async handleSearch() {
      if (!this.serverAvailable) {
        this.error = '后端服务不可用';
        return;
      }

      if (this.searchQuery.trim() === '') {
        this.searchResults = [];
        return;
      }

      // 最小搜索长度验证
      if (this.searchQuery.trim().length < 2) {
        this.error = '搜索关键词至少需要2个字符';
        this.searchResults = [];
        return;
      }

      this.loading = true;
      this.error = '';

      try {
        const result = await solarTermsAPI.searchTerms(this.searchQuery);
        if (result.success) {
          this.searchResults = result.data;
        } else {
          this.error = result.error || '搜索失败';
        }
      } catch (error) {
        this.error = '搜索过程中发生错误';
        console.error('搜索错误:', error);
      } finally {
        this.loading = false;
      }
    },

    async filterBySeason(season) {
      if (!this.serverAvailable) {
        this.error = '后端服务不可用';
        return;
      }

      this.activeSeason = season;
      this.loading = true;
      this.error = '';

      try {
        const result = await solarTermsAPI.getTermsBySeason(season);
        if (result.success) {
          this.searchResults = result.data;
        } else {
          this.error = result.error || '获取数据失败';
        }
      } catch (error) {
        this.error = '获取数据过程中发生错误';
        console.error('获取数据错误:', error);
      } finally {
        this.loading = false;
      }
    },

    async showTermDetail(term) {
      console.log('🔍 showTermDetail 被调用，节气:', term.name);
      console.log('🔍 serverAvailable:', this.serverAvailable);
      console.log('🔍 loading:', this.loading);
      
      if (!this.serverAvailable) {
        this.error = '后端服务不可用';
        return;
      }

      this.showDropdown = false;
      this.loading = true;
      console.log('🔍 开始获取详情...');

      try {
        const result = await solarTermsAPI.getTermByName(term.name);
        console.log('🔍 API 返回结果:', result);
        
        if (result.success) {
          this.selectedTerm = result.data;
          console.log('🔍 selectedTerm 已设置:', this.selectedTerm);
          // 禁止背景滚动
          document.body.style.overflow = 'hidden';
        } else {
          this.error = result.error || '获取详情失败';
          console.error('🔍 获取详情失败:', this.error);
        }
      } catch (error) {
        this.error = '获取详情过程中发生错误';
        console.error('🔍 获取详情错误:', error);
      } finally {
        this.loading = false;
        console.log('🔍 loading 设置为 false');
      }
    },

    clearFilters() {
      this.activeSeason = '';
      this.searchQuery = '';
      this.searchResults = [];
      this.error = '';
    },

    closeModal(event) {
      if (event) {
        event.stopPropagation();
      }
      this.selectedTerm = null;
      // 恢复背景滚动
      document.body.style.overflow = '';
    },
    
    getRecipes(recipes) {
      if (typeof recipes === 'string') {
        try {
          return JSON.parse(recipes);
        } catch (error) {
          console.error('解析食谱数据失败:', error);
          return [];
        }
      }
      return recipes || [];
    },
    
    getOrderedPhenology(phenology) {
      if (!phenology || !Array.isArray(phenology)) {
        return [];
      }
      
      const phaseOrder = { '初候': 1, '二候': 2, '三候': 3 };
      
      return phenology
        .filter(item => item && item.phase)
        .sort((a, b) => {
          const orderA = phaseOrder[a.phase] || 999;
          const orderB = phaseOrder[b.phase] || 999;
          return orderA - orderB;
        });
    }
  }
};
</script>

<style scoped>
.solar-term-search {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 简洁搜索栏 */
.search-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.search-wrapper {
  position: relative;
  width: 100%;
  max-width: 500px;
}

.search-box {
  position: relative;
  width: 100%;
  cursor: pointer;
}

.search-icon-svg {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #9ca3af;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 14px 40px 14px 48px;
  border: 1px solid #e5e7eb;
  border-radius: 9999px;
  font-size: 15px;
  background: white;
  outline: none;
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.search-input:hover {
  border-color: #d1d5db;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.search-input:focus {
  border-color: #c04851;
  box-shadow: 0 0 0 3px rgba(192, 72, 81, 0.1);
}

.clear-search {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border: none;
  background: #f3f4f6;
  border-radius: 50%;
  color: #6b7280;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.clear-search:hover {
  background: #e5e7eb;
  color: #374151;
}

/* 下拉箭头 */
.dropdown-arrow {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #9ca3af;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.dropdown-arrow.open {
  transform: translateY(-50%) rotate(180deg);
}

/* 下拉搜索面板 */
.search-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  border: 1px solid #e5e7eb;
  z-index: 1000;
  max-height: 500px;
  overflow-y: auto;
  animation: slideDown 0.2s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-section {
  padding: 16px 20px;
  border-bottom: 1px solid #f3f4f6;
}

.dropdown-section:last-child {
  border-bottom: none;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 搜索建议标签 */
.suggestion-tags,
.hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-tag,
.hot-tag {
  padding: 6px 14px;
  background: #f3f4f6;
  border-radius: 20px;
  font-size: 14px;
  color: #4b5563;
  cursor: pointer;
  transition: all 0.2s;
}

.suggestion-tag:hover,
.hot-tag:hover {
  background: #e5e7eb;
  color: #1f2937;
}

.hot-tag {
  background: #fef2f2;
  color: #c04851;
}

.hot-tag:hover {
  background: #fee2e2;
}

/* 季节筛选标签 */
.season-filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-tag {
  padding: 8px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  background: white;
  font-size: 14px;
  color: #4b5563;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-tag:hover {
  border-color: #c04851;
  color: #c04851;
}

.filter-tag.active {
  background: #c04851;
  border-color: #c04851;
  color: white;
}

/* 搜索结果预览 */
.results-section {
  background: #fafafa;
}

.preview-results {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.preview-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: white;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
}

.preview-item:hover {
  background: #fef2f2;
  transform: translateX(4px);
}

.preview-name {
  font-weight: 600;
  color: #1f2937;
  font-size: 15px;
}

.preview-date {
  font-size: 13px;
  color: #9ca3af;
}

.preview-season {
  margin-left: auto;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.preview-season.春 {
  background: #dcfce7;
  color: #166534;
}

.preview-season.夏 {
  background: #fef3c7;
  color: #92400e;
}

.preview-season.秋 {
  background: #ffedd5;
  color: #9a3412;
}

.preview-season.冬 {
  background: #e0f2fe;
  color: #075985;
}

.more-results {
  text-align: center;
  padding: 12px;
  color: #c04851;
  font-size: 14px;
  cursor: pointer;
  font-weight: 500;
}

.more-results:hover {
  text-decoration: underline;
}

/* 无结果提示 */
.no-results-section {
  text-align: center;
  padding: 24px 20px;
}

.no-results-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #6b7280;
  font-size: 14px;
  margin-bottom: 8px;
}

.hint-icon {
  font-size: 18px;
}

.hint-text {
  font-size: 13px;
  color: #9ca3af;
}

/* 搜索结果样式 */
.search-results {
  min-height: 300px;
}

.loading, .error, .no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  color: #64748b;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e2e8f0;
  border-left: 4px solid #c04851;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-icon, .no-results-icon {
  font-size: 48px;
  margin-bottom: 15px;
}

/* 结果网格 */
.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.term-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.term-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  border-color: #c04851;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.term-name {
  font-size: 20px;
  font-weight: bold;
  color: #2d3748;
  margin: 0;
}

.term-season {
  background: #edf2f7;
  color: #4a5568;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
}

.major-badge {
  background: #fed7d7;
  color: #c53030;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
}

.term-desc {
  color: #4a5568;
  line-height: 1.5;
  margin-bottom: 12px;
}

.term-meta {
  display: flex;
  gap: 15px;
  font-size: 14px;
  color: #718096;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: white;
  border-radius: 16px;
  max-width: 700px;
  width: 100%;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  animation: modalSlideIn 0.3s ease;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 节气主题头部 */
.modal-header {
  position: relative;
  padding: 32px 24px;
  color: white;
  overflow: hidden;
}

.modal-header.season-春 {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.modal-header.season-夏 {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.modal-header.season-秋 {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.modal-header.season-冬 {
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
}

.header-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.1;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: white;
}

.decoration-circle:nth-child(1) {
  width: 120px;
  height: 120px;
  top: -30px;
  right: -30px;
}

.decoration-circle:nth-child(2) {
  width: 80px;
  height: 80px;
  bottom: -20px;
  left: 20%;
}

.decoration-circle:nth-child(3) {
  width: 60px;
  height: 60px;
  top: 50%;
  right: 30%;
}

.header-content {
  position: relative;
  z-index: 1;
}

.term-title {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 2px;
}

.term-subtitle {
  margin: 8px 0 16px;
  font-size: 14px;
  opacity: 0.9;
  font-weight: 300;
}

.term-meta-info {
  display: flex;
  gap: 20px;
  font-size: 14px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.meta-icon {
  font-size: 16px;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(255,255,255,0.2);
  border: none;
  color: white;
  font-size: 28px;
  cursor: pointer;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  z-index: 2;
}

.close-btn:hover {
  background: rgba(255,255,255,0.3);
  transform: rotate(90deg);
}

.modal-body {
  padding: 24px;
}

/* 信息区块 */
.info-section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 2px solid #f0f0f0;
}

.section-icon {
  font-size: 24px;
}

.section-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
}

/* 描述区块 */
.description-section {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
  border-radius: 12px;
}

.description-section .section-icon {
  text-align: center;
  font-size: 32px;
  margin-bottom: 12px;
}

.term-description {
  color: #4a5568;
  line-height: 1.8;
  margin: 0;
  font-size: 15px;
  text-align: center;
}

/* 物候时间线 */
.phenology-timeline {
  position: relative;
  padding-left: 20px;
}

.phenology-item {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  position: relative;
}

.phenology-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.marker-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #c04851;
  box-shadow: 0 0 0 4px rgba(192, 72, 81, 0.2);
}

.marker-line {
  width: 2px;
  height: 60px;
  background: linear-gradient(to bottom, #c04851, transparent);
  margin-top: 4px;
}

.phenology-content {
  flex: 1;
  background: #f8f9fa;
  padding: 16px;
  border-radius: 12px;
  border-left: 3px solid #c04851;
}

.phenology-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.phenology-phase {
  background: #c04851;
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
}

.phenology-title {
  font-weight: 600;
  color: #2d3748;
  font-size: 16px;
}

.phenology-desc {
  color: #4a5568;
  line-height: 1.6;
  margin: 8px 0;
  font-size: 14px;
}

.phenology-poetry {
  color: #718096;
  font-style: italic;
  font-size: 13px;
  margin: 8px 0 0;
  padding-left: 12px;
  border-left: 2px solid #e2e8f0;
}

/* 饮食习俗 */
.diet-content {
  background: #fffaf0;
  padding: 20px;
  border-radius: 12px;
}

.diet-custom {
  color: #4a5568;
  line-height: 1.8;
  margin-bottom: 16px;
  font-size: 15px;
}

.health-tips {
  background: #e6fffa;
  padding: 12px 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  font-size: 14px;
  color: #2d3748;
}

.tips-icon {
  font-size: 20px;
}

.recipes-section h4 {
  margin: 16px 0 12px;
  color: #2d3748;
  font-size: 16px;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
}

.recipe-card {
  background: white;
  padding: 16px;
  border-radius: 10px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: all 0.3s;
}

.recipe-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.recipe-icon {
  font-size: 28px;
  flex-shrink: 0;
}

.recipe-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.recipe-name {
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
}

.recipe-desc {
  color: #718096;
  font-size: 12px;
  line-height: 1.4;
}

/* 诗词区块 */
.poetry-section .poetry-content {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  padding: 24px;
  border-radius: 12px;
  position: relative;
}

.poetry-decoration {
  font-size: 48px;
  color: rgba(192, 72, 81, 0.2);
  line-height: 1;
  margin-bottom: 8px;
}

.poetry-decoration.right {
  text-align: right;
  margin-top: 8px;
  margin-bottom: 0;
}

.poetry-text {
  color: #2d3748;
  line-height: 2;
  margin: 0;
  font-size: 16px;
  text-align: center;
  font-style: italic;
  white-space: pre-line;
}

@media (max-width: 768px) {
  .search-container {
    gap: 12px;
  }
  
  .search-box {
    max-width: 100%;
  }
  
  .season-tabs {
    gap: 6px;
  }
  
  .tab-btn {
    padding: 6px 14px;
    font-size: 13px;
  }
  
  .results-grid {
    grid-template-columns: 1fr;
  }
  
  .modal-content {
    margin: 10px;
    max-height: 90vh;
  }
}
</style>