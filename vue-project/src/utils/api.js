// 二十四节气API调用工具
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const solarTermsAPI = {
  // 获取所有节气
  async getAllTerms() {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取节气列表失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 根据季节查询
  async getTermsBySeason(season) {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/season/${season}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`获取${season}季节气失败:`, error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 根据名称查询详情
  async getTermByName(name) {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/name/${encodeURIComponent(name)}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`获取${name}详情失败:`, error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 搜索节气
  async searchTerms(query) {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('搜索节气失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 获取大节气
  async getMajorTerms() {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/major`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取大节气失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 获取当前节气
  async getCurrentTerm() {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/current`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取当前节气失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 获取物候信息
  async getPhenology(termId) {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/${termId}/phenology`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取物候信息失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 获取饮食习俗
  async getDietCustoms(termId) {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/${termId}/diet`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取饮食习俗失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 获取诗词
  async getPoetry(termId) {
    try {
      const response = await fetch(`${API_BASE_URL}/solar-terms/${termId}/poetry`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取诗词失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  }
};

// 浏览统计API
export const statsAPI = {
  // 记录访问
  async recordVisit() {
    try {
      const response = await fetch(`${API_BASE_URL}/stats/visit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('记录访问失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  },

  // 获取统计数据
  async getStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/stats`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取统计数据失败:', error);
      return { success: false, error: '网络请求失败' };
    }
  }
};

// 检查后端服务是否可用
export const checkServerStatus = async () => {
  try {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/health`);
    const data = await response.json();
    return data.status === 'OK';
  } catch (error) {
    console.warn('后端服务不可用，将使用本地数据');
    return false;
  }
};