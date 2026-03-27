<template>
  <div class="poetry-seasons">
    <!-- 装饰背景 -->
    <div class="bg-decoration">
      <div class="blur-circle circle-1"></div>
      <div class="blur-circle circle-2"></div>
      <div class="blur-circle circle-3"></div>
    </div>

    <!-- 季节导航栏 -->
    <nav class="season-nav">
      <div class="nav-container">
        <div 
          v-for="season in seasons" 
          :key="season.id"
          class="nav-item"
          :class="{ active: currentSeasonId === season.id }"
          @click="switchSeason(season.id)"
        >
          <span class="nav-icon">{{ season.icon }}</span>
          <span class="nav-name">{{ season.name }}</span>
          <span class="nav-sub">{{ season.subtitle }}</span>
        </div>
      </div>
      <!-- 二十四节气歌 -->
      <div class="season-song-banner">
        <span class="song-icon">🎵</span>
        <span class="song-text">{{ currentSeason.song }}</span>
      </div>
    </nav>

    <!-- 大标题和副标题 -->
    <div class="main-title-section">
      <h1 class="main-title">节气风物诗</h1>
      <p class="subtitle">在诗词中体味物候的美感，感受四季轮回的诗意</p>
    </div>

    <!-- 主内容：分屏展示 -->
    <transition name="fade" mode="out-in">
      <div class="season-container" :key="currentSeason.id" :class="currentSeason.className">
        <!-- 左右分屏布局 -->
        <div class="split-layout">
          <!-- 左侧图片区 -->
          <div class="image-panel">
            <div class="image-wrapper">
              <img 
                :src="getCurrentImage" 
                :alt="currentTerm.name"
                class="season-image"
                @error="handleImageError"
              />
              <div class="image-overlay"></div>
              <div class="term-badge">
                <span class="badge-icon">{{ currentSeason.icon }}</span>
                <span class="badge-name">{{ currentTerm.name }}</span>
              </div>
            </div>
            <!-- 切换按钮 -->
            <div class="nav-buttons">
              <button 
                class="nav-btn prev-btn" 
                @click="prevTerm"
                :disabled="currentTermIndex === 0"
              >
                <span class="btn-icon">←</span>
                <span class="btn-text">上一节气</span>
              </button>
              <div class="term-progress">
                <span class="current">{{ currentTermIndex + 1 }}</span>
                <span class="separator">/</span>
                <span class="total">{{ currentSeason.solarTerms.length }}</span>
              </div>
              <button 
                class="nav-btn next-btn" 
                @click="nextTerm"
                :disabled="currentTermIndex === currentSeason.solarTerms.length - 1"
              >
                <span class="btn-text">下一节气</span>
                <span class="btn-icon">→</span>
              </button>
            </div>
          </div>

          <!-- 右侧诗歌内容区 -->
          <div class="poetry-panel">
            <div class="poetry-content">
              <div class="term-header">
                <div class="term-name">{{ currentTerm.name }}</div>
                <div class="term-date">{{ currentTerm.dateRange }}</div>
              </div>

              <div class="poetry-body">
                <div class="poetry-lines">
                  <p v-for="(line, idx) in currentTerm.poetryLines" :key="idx" class="poetry-line">
                    {{ line }}
                  </p>
                </div>
              </div>

              <div class="term-dots">
                <span 
                  v-for="(term, idx) in currentSeason.solarTerms" 
                  :key="idx"
                  class="dot"
                  :class="{ active: idx === currentTermIndex }"
                  @click="currentTermIndex = idx"
                ></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <footer class="poetry-footer">
      <p>二十四节气 · 风物诗</p>
      <p class="footer-small">每一候，都是大地写给天空的诗句</p>
    </footer>
  </div>
</template>

<script>
// 图片映射表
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

export default {
  name: 'PoetrySeasons',
  data() {
    return {
      currentSeasonId: 'spring',
      currentTermIndex: 0,
      seasons: [
        {
          id: 'spring',
          name: '春',
          className: 'spring',
          icon: '🌱',
          subtitle: '东风解冻',
          quote: '风拂柳梢，万物以诗回应',
          description: '立春阳气转，雨水沿河边；惊蛰乌鸦叫，春分地皮干；清明忙种麦，谷雨种大田。',
          song: '立春阳气转，雨水沿河边；惊蛰乌鸦叫，春分地皮干；清明忙种麦，谷雨种大田。',
          solarTerms: [
            {
              name: '立春',
              dateRange: '2月3-5日',
              phenologyHint: '东风解冻 · 蛰虫始振 · 鱼陟负冰',
              poetryLines: [
                '东风来了，轻轻推开冰封的门，',
                '泥土深处的虫子翻了个身，',
                '水底的鱼儿驮着碎冰向上游，',
                '春天，就这样悄悄地开始了。'
              ]
            },
            {
              name: '雨水',
              dateRange: '2月18-20日',
              phenologyHint: '獭祭鱼 · 鸿雁来 · 草木萌动',
              poetryLines: [
                '水獭把捕到的鱼摆在岸边，',
                '像是感谢河流的馈赠，',
                '大雁排成人字从南方归来，',
                '小草在雨里探出了头，',
                '天地间，都是新生的味道。'
              ]
            },
            {
              name: '惊蛰',
              dateRange: '3月5-7日',
              phenologyHint: '桃始华 · 仓庚鸣 · 鹰化为鸠',
              poetryLines: [
                '第一声春雷滚过田野，',
                '桃花在枝头羞红了脸，',
                '黄鹂站在树梢唱起了歌，',
                '老鹰藏起锋芒，化作温顺的布谷，',
                '万物，都被雷声叫醒了。'
              ]
            },
            {
              name: '春分',
              dateRange: '3月20-22日',
              phenologyHint: '玄鸟至 · 雷乃发声 · 始电',
              poetryLines: [
                '燕子衔着春泥飞回屋檐，',
                '雷声开始在天边回响，',
                '闪电划破云层，',
                '这一天，白天和黑夜一样长，',
                '光明与温暖，正一点点多起来。'
              ]
            },
            {
              name: '清明',
              dateRange: '4月4-6日',
              phenologyHint: '桐始华 · 田鼠化鴽 · 虹始见',
              poetryLines: [
                '梧桐树开出了淡紫色的花，',
                '田鼠躲进洞里，鹌鹑在草丛欢叫，',
                '雨后初晴，彩虹挂在天边，',
                '人们去山上看看故人，',
                '折一枝柳，把思念寄给春天。'
              ]
            },
            {
              name: '谷雨',
              dateRange: '4月19-21日',
              phenologyHint: '萍始生 · 鸣鸠拂羽 · 戴胜降桑',
              poetryLines: [
                '浮萍在池塘里铺成绿毯，',
                '布谷鸟抖着翅膀催人播种，',
                '戴胜鸟落在桑树枝头，',
                '雨水滋润着百谷，',
                '春天，把最后的温柔都给了大地。'
              ]
            }
          ]
        },
        {
          id: 'summer',
          name: '夏',
          className: 'summer',
          icon: '☀️',
          subtitle: '万物蕃秀',
          quote: '阳光盛大，万物都在热烈地活着',
          description: '立夏鹅毛住，小满雀来全；芒种开了铲，夏至不拿棉；小暑不算热，大暑三伏天。',
          song: '立夏鹅毛住，小满雀来全；芒种开了铲，夏至不拿棉；小暑不算热，大暑三伏天。',
          solarTerms: [
            {
              name: '立夏',
              dateRange: '5月5-7日',
              phenologyHint: '蝼蝈鸣 · 蚯蚓出 · 王瓜生',
              poetryLines: [
                '蝼蛄在田埂上开始了夜唱，',
                '蚯蚓拱开泥土，呼吸新鲜空气，',
                '王瓜的藤蔓悄悄爬上了架，',
                '夏天来了，',
                '万物都在努力地长大。'
              ]
            },
            {
              name: '小满',
              dateRange: '5月20-22日',
              phenologyHint: '苦菜秀 · 靡草死 · 麦秋至',
              poetryLines: [
                '苦菜在田边开出黄花，',
                '喜阴的草在阳光下悄悄枯萎，',
                '麦穗灌满了浆，',
                '还没有饱满，却充满期待，',
                '小满，是人生最好的状态。'
              ]
            },
            {
              name: '芒种',
              dateRange: '6月5-7日',
              phenologyHint: '螳螂生 · 鵙始鸣 · 反舌无声',
              poetryLines: [
                '螳螂破壳而出，挥舞着大刀，',
                '伯劳鸟开始在枝头鸣叫，',
                '反舌鸟收起了歌声，',
                '有芒的麦子快收，',
                '有芒的稻子可种，',
                '这是一个忙着收获、也忙着播种的时节。'
              ]
            },
            {
              name: '夏至',
              dateRange: '6月21-22日',
              phenologyHint: '鹿角解 · 蝉始鸣 · 半夏生',
              poetryLines: [
                '鹿角轻轻脱落，',
                '等待下一个轮回，',
                '蝉在树干上破壳而出，',
                '开始了整个夏天的歌唱，',
                '半夏从阴湿的角落长出来，',
                '这一天，白昼最长，',
                '阳光，正盛。'
              ]
            },
            {
              name: '小暑',
              dateRange: '7月6-8日',
              phenologyHint: '温风至 · 蟋蟀居壁 · 鹰始击',
              poetryLines: [
                '风里带着热气，',
                '蟋蟀躲进了墙角，',
                '老鹰飞向高高的天空，',
                '人们摇着蒲扇，',
                '吃着西瓜，',
                '等着夜晚的凉风。'
              ]
            },
            {
              name: '大暑',
              dateRange: '7月22-24日',
              phenologyHint: '腐草为萤 · 土润溽暑 · 大雨时行',
              poetryLines: [
                '腐草化作了萤火虫，',
                '在夜里闪着点点星光，',
                '土地湿热，万物疯长，',
                '大雨说来就来，',
                '这是夏天最热烈的时候，',
                '也是生命最旺盛的时候。'
              ]
            }
          ]
        },
        {
          id: 'autumn',
          name: '秋',
          className: 'autumn',
          icon: '🍂',
          subtitle: '禾谷丰登',
          quote: '风里有果实的香气，大地在低语丰收',
          description: '立秋忙打靛，处暑动刀镰；白露烟上架，秋分不生田；寒露不算冷，霜降变了天。',
          song: '立秋忙打靛，处暑动刀镰；白露烟上架，秋分不生田；寒露不算冷，霜降变了天。',
          solarTerms: [
            {
              name: '立秋',
              dateRange: '8月7-9日',
              phenologyHint: '凉风至 · 白露降 · 寒蝉鸣',
              poetryLines: [
                '风，终于有了凉意，',
                '清晨的叶子上有了露珠，',
                '寒蝉在枝头轻轻鸣叫，',
                '咬一口秋瓜，',
                '贴一贴秋膘，',
                '夏天走了，秋天来了。'
              ]
            },
            {
              name: '处暑',
              dateRange: '8月22-24日',
              phenologyHint: '鹰乃祭鸟 · 天地始肃 · 禾乃登',
              poetryLines: [
                '老鹰捕到猎物，整齐地摆着，',
                '像是在祭祀天地，',
                '暑气退了，天地有了肃穆，',
                '庄稼成熟了，',
                '金黄的稻谷弯下了腰，',
                '丰收的季节到了。'
              ]
            },
            {
              name: '白露',
              dateRange: '9月7-8日',
              phenologyHint: '鸿雁来 · 玄鸟归 · 群鸟养羞',
              poetryLines: [
                '清晨的草叶上，',
                '露珠白白的，亮亮的，',
                '鸿雁排成人字飞向南方，',
                '燕子也启程了，',
                '鸟儿们忙着储存食物，',
                '准备过冬了。'
              ]
            },
            {
              name: '秋分',
              dateRange: '9月22-24日',
              phenologyHint: '雷始收声 · 蛰虫坯户 · 水始涸',
              poetryLines: [
                '雷声收起了它的脾气，',
                '蛰虫在洞口垒起泥巴，',
                '河水渐渐变浅，',
                '这一天，昼夜平分，',
                '秋意渐浓，',
                '天地一片安宁。'
              ]
            },
            {
              name: '寒露',
              dateRange: '10月8-9日',
              phenologyHint: '鸿雁来宾 · 雀入大水为蛤 · 菊有黄华',
              poetryLines: [
                '最后一批大雁飞过天空，',
                '麻雀不见了，海边多了蛤蜊，',
                '菊花开了，',
                '黄的白的紫的，',
                '秋天，深了。'
              ]
            },
            {
              name: '霜降',
              dateRange: '10月23-24日',
              phenologyHint: '豺乃祭兽 · 草木黄落 · 蛰虫咸俯',
              poetryLines: [
                '豺狼把猎物摆在洞口，',
                '像是在感谢大地的馈赠，',
                '草木枯黄，叶子落了一地，',
                '蛰虫钻进了土里，',
                '柿子红了，像一盏盏小灯笼，',
                '这是秋天最后的告别。'
              ]
            }
          ]
        },
        {
          id: 'winter',
          name: '冬',
          className: 'winter',
          icon: '❄️',
          subtitle: '闭藏养静',
          quote: '雪落无声，万物在寂静中积蓄力量',
          description: '立冬交十月，小雪地封严；大雪河茬上，冬至不行船；小寒近腊月，大寒整一年。',
          song: '立冬交十月，小雪地封严；大雪河茬上，冬至不行船；小寒近腊月，大寒整一年。',
          solarTerms: [
            {
              name: '立冬',
              dateRange: '11月7-8日',
              phenologyHint: '水始冰 · 地始冻 · 雉入大水为蜃',
              poetryLines: [
                '水开始结冰，',
                '薄薄的，亮亮的，',
                '大地封冻，',
                '野鸡不见了，海边多了大蛤，',
                '吃一顿热腾腾的饺子，',
                '暖暖地过冬吧。'
              ]
            },
            {
              name: '小雪',
              dateRange: '11月22-23日',
              phenologyHint: '虹藏不见 · 天气上升 · 地气下降 · 闭塞成冬',
              poetryLines: [
                '彩虹不再出现，',
                '天空的阳气上升，',
                '大地的阴气下降，',
                '天地不通，万物闭藏，',
                '雪，开始下了，',
                '细细的，轻轻的，',
                '腊肉挂上了屋檐。'
              ]
            },
            {
              name: '大雪',
              dateRange: '12月6-8日',
              phenologyHint: '鹖鴠不鸣 · 虎始交 · 荔挺出',
              poetryLines: [
                '寒号鸟不再鸣叫，',
                '老虎开始寻找伴侣，',
                '荔草在雪下抽出新芽，',
                '雪越下越大，',
                '天地一片洁白，',
                '冬天里，也有生机。'
              ]
            },
            {
              name: '冬至',
              dateRange: '12月21-23日',
              phenologyHint: '蚯蚓结 · 麋角解 · 水泉动',
              poetryLines: [
                '蚯蚓在土里蜷成一团，',
                '麋鹿的角轻轻脱落，',
                '山里的泉水开始流动，',
                '这一天，黑夜最长，',
                '从今天起，',
                '白天一天天变长，',
                '春天，不远了。'
              ]
            },
            {
              name: '小寒',
              dateRange: '1月5-7日',
              phenologyHint: '雁北乡 · 鹊始巢 · 雉始鸲',
              poetryLines: [
                '大雁开始向北飞去，',
                '喜鹊忙着筑巢，',
                '雉鸡在山间鸣叫，',
                '天寒地冻，',
                '腊梅花开了，',
                '香气幽幽，',
                '春天已经在路上了。'
              ]
            },
            {
              name: '大寒',
              dateRange: '1月20-21日',
              phenologyHint: '鸡始乳 · 征鸟厉疾 · 水泽腹坚',
              poetryLines: [
                '母鸡开始孵蛋，',
                '鹰隼盘旋在天空觅食，',
                '河里的冰结到了最深处，',
                '一年中最冷的时候，',
                '打扫屋子，准备过年，',
                '冬天即将过去，',
                '春天，就要来了。'
              ]
            }
          ]
        }
      ]
    }
  },
  computed: {
    currentSeason() {
      return this.seasons.find(s => s.id === this.currentSeasonId)
    },
    currentTerm() {
      return this.currentSeason.solarTerms[this.currentTermIndex]
    },
    getCurrentImage() {
      if (!this.currentTerm.name) return null
      const fileName = imageFileMap[this.currentTerm.name]
      if (!fileName) return null
      try {
        return new URL(`/src/assets/images/${fileName}`, import.meta.url).href
      } catch (e) {
        return null
      }
    }
  },
  watch: {
    currentSeasonId() {
      this.currentTermIndex = 0
    }
  },
  methods: {
    switchSeason(seasonId) {
      this.currentSeasonId = seasonId
    },
    nextTerm() {
      if (this.currentTermIndex < this.currentSeason.solarTerms.length - 1) {
        this.currentTermIndex++
      }
    },
    prevTerm() {
      if (this.currentTermIndex > 0) {
        this.currentTermIndex--
      }
    },
    handleImageError(event) {
      event.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect width="100" height="100" fill="%23e8d9c4"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%238b735a" font-size="40"%3E🌸%3C/text%3E%3C/svg%3E'
    },
    // 获取物候注释
    getPhenologyNote(termName) {
      const notes = {
        '立春': '东风送暖，冰雪消融，万物复苏之始',
        '雨水': '春雨滋润，草木萌动，候鸟北归',
        '惊蛰': '春雷惊醒蛰虫，桃花盛开，春耕开始',
        '春分': '昼夜平分，燕子归来，春雷始鸣',
        '清明': '天清地明，桐花开放，祭祖踏青',
        '谷雨': '雨生百谷，浮萍生长，养蚕时节',
        '立夏': '夏日开始，蝼蛄鸣叫，蚯蚓出土',
        '小满': '麦粒渐满，苦菜开花，靡草枯萎',
        '芒种': '有芒之谷可种，螳螂出生，伯劳鸣叫',
        '夏至': '白昼最长，鹿角脱落，蝉鸣始起',
        '小暑': '热浪来袭，蟋蟀避热，老鹰高飞',
        '大暑': '酷热至极，萤火虫现，雷雨频繁',
        '立秋': '凉风送爽，白露初降，寒蝉鸣叫',
        '处暑': '暑气渐消，老鹰祭鸟，谷物成熟',
        '白露': '大雁南飞，燕子归去，露水变白',
        '秋分': '昼夜平分，雷声渐收，蛰虫封门',
        '寒露': '大雁来宾，菊花盛开，雀入水为蛤',
        '霜降': '豺狼祭兽，草木黄落，蛰虫冬眠',
        '立冬': '水面结冰，土地冻结，万物收藏',
        '小雪': '彩虹不见，天地闭塞，初雪将至',
        '大雪': '寒号鸟静，老虎交配，荔草发芽',
        '冬至': '白昼最短，蚯蚓蜷曲，麋角脱落',
        '小寒': '大雁北归，喜鹊筑巢，雉鸡鸣叫',
        '大寒': '母鸡孵蛋，猛禽捕食，冰封河泽'
      }
      return notes[termName] || '物候变化，顺应自然'
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.poetry-seasons {
  min-height: 100vh;
  background: linear-gradient(145deg, #fef9ef 0%, #fff7eb 100%);
  font-family: 'Inter', 'Noto Serif SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #2c2418;
  position: relative;
  overflow-x: hidden;
}

/* 装饰背景 */
.bg-decoration {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.blur-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
}

.circle-1 {
  width: 400px;
  height: 400px;
  background: #e6d5b8;
  top: -100px;
  right: -100px;
}

.circle-2 {
  width: 500px;
  height: 500px;
  background: #d4e0c0;
  bottom: -150px;
  left: -150px;
}

.circle-3 {
  width: 300px;
  height: 300px;
  background: #f5e2c6;
  top: 40%;
  left: 30%;
}

/* 季节导航栏 */
.season-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 252, 245, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(210, 180, 140, 0.3);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
}

.nav-container {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  padding: 0.75rem 1rem;
  gap: 0.5rem;
}

.nav-item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.8rem 1rem;
  border-radius: 3rem;
  cursor: pointer;
  transition: all 0.3s ease;
  background: transparent;
  border: 1px solid transparent;
}

.nav-item:hover {
  background: rgba(200, 170, 130, 0.1);
  transform: translateY(-2px);
}

.nav-item.active {
  background: linear-gradient(135deg, #e8dccc, #d8c8a8);
  border-color: #c9b28b;
  box-shadow: 0 6px 14px rgba(100, 70, 40, 0.15);
}

.nav-icon {
  font-size: 1.6rem;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
}

.nav-name {
  font-size: 1.3rem;
  font-weight: 700;
  font-family: 'Noto Serif SC', serif;
}

.nav-sub {
  font-size: 0.7rem;
  color: #8b765c;
  letter-spacing: 1px;
}

.nav-item.active .nav-sub {
  color: #5a3e28;
}

/* 二十四节气歌横幅 */
.season-song-banner {
  max-width: 900px;
  margin: 0 auto;
  padding: 0.6rem 1.5rem 1rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  border-top: 1px dashed rgba(190, 160, 120, 0.3);
}

.song-icon {
  font-size: 1.2rem;
  color: #b5956e;
}

.song-text {
  font-size: 0.95rem;
  color: #7d6548;
  letter-spacing: 1px;
  font-family: 'Noto Serif SC', serif;
  line-height: 1.6;
}

/* 大标题和副标题 */
.main-title-section {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 3rem 1rem 2rem;
  background: rgba(255, 252, 245, 0.8);
  backdrop-filter: blur(4px);
  border-bottom: 1px solid rgba(210, 180, 140, 0.2);
}

.main-title {
  font-size: 3.5rem;
  font-weight: 700;
  font-family: 'Noto Serif SC', serif;
  color: #2c2418;
  margin-bottom: 1rem;
  letter-spacing: 6px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

.subtitle {
  font-size: 1.2rem;
  color: #8b765c;
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 2px;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
}

/* 季节容器 */
.season-container {
  position: relative;
  z-index: 2;
  min-height: calc(100vh - 200px);
}

/* 左右分屏布局 */
.split-layout {
  display: flex;
  min-height: calc(100vh - 80px);
}

/* 左侧图片面板 */
.image-panel {
  flex: 1;
  position: relative;
  background: #2c2418;
  overflow: hidden;
}

.image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.season-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.image-panel:hover .season-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 100%);
  pointer-events: none;
}

.term-badge {
  position: absolute;
  bottom: 100px;
  left: 30px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  padding: 0.8rem 1.5rem;
  border-radius: 3rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  z-index: 2;
}

.badge-icon {
  font-size: 2rem;
}

.badge-name {
  font-size: 1.5rem;
  font-weight: 600;
  font-family: 'Noto Serif SC', serif;
  color: #2c2418;
}

/* 切换按钮 */
.nav-buttons {
  position: absolute;
  bottom: 30px;
  left: 30px;
  right: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  z-index: 2;
}

.nav-btn {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
  font-weight: 500;
  color: #2c2418;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.nav-btn:hover:not(:disabled) {
  background: white;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.prev-btn:hover:not(:disabled) {
  transform: translateX(-4px);
}

.next-btn:hover:not(:disabled) {
  transform: translateX(4px);
}

.nav-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.btn-icon {
  font-size: 1.2rem;
}

.term-progress {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  padding: 0.5rem 1.2rem;
  border-radius: 2rem;
  color: white;
  font-size: 1rem;
  font-weight: 500;
  font-family: monospace;
}

.current {
  font-size: 1.2rem;
  font-weight: 700;
}

.separator {
  margin: 0 0.2rem;
}

/* 右侧诗歌面板 */
.poetry-panel {
  flex: 1;
  background: rgba(255, 252, 245, 0.95);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  overflow-y: auto;
}

.poetry-content {
  max-width: 550px;
  width: 100%;
}

/* 节气头部 */
.term-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #eedfcb;
}

.term-name {
  font-size: 3rem;
  font-weight: 600;
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 4px;
  margin-bottom: 0.5rem;
}

.spring .term-name { color: #5b8c5a; }
.summer .term-name { color: #da7b3c; }
.autumn .term-name { color: #b86f2c; }
.winter .term-name { color: #4a7b8c; }

.term-date {
  font-size: 1.3rem;
  color: #a88864;
  font-family: monospace;
  letter-spacing: 1px;
}

/* 诗歌主体 */
.poetry-body {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.poetry-icon {
  font-size: 1.5rem;
  opacity: 0.6;
  min-width: 2rem;
}

.spring .poetry-icon { color: #6b9c6a; }
.summer .poetry-icon { color: #e08e4a; }
.autumn .poetry-icon { color: #c8813c; }
.winter .poetry-icon { color: #5a8f9e; }

.poetry-lines {
  flex: 1;
}

.poetry-line {
  font-size: 1.3rem;
  line-height: 1.8;
  color: #3e3326;
  margin-bottom: 0.5rem;
  font-family: 'Noto Serif SC', serif;
  letter-spacing: 0.5px;
}

.poetry-line:last-child {
  margin-bottom: 0;
}

/* ========== 物候展示 - 优化版 ========== */
.phenology-wrapper {
  margin: 2rem 0 1.5rem;
  padding: 1rem 1.5rem;
  background: rgba(245, 240, 230, 0.5);
  border-radius: 1rem;
  border-left: 4px solid #c9b28b;
}

.phenology-label {
  font-size: 0.8rem;
  color: #a08060;
  letter-spacing: 2px;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}

.phenology-content {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.phenology-item {
  font-size: 1.1rem;
  font-weight: 500;
  color: #5a4a3a;
  letter-spacing: 1px;
  font-family: 'Noto Serif SC', serif;
  padding-left: 1rem;
  position: relative;
}

.phenology-item::before {
  content: '·';
  position: absolute;
  left: 0;
  color: #c9b28b;
}

.spring .phenology-wrapper { border-left-color: #7cb87a; }
.summer .phenology-wrapper { border-left-color: #e89a5a; }
.autumn .phenology-wrapper { border-left-color: #d48c4a; }
.winter .phenology-wrapper { border-left-color: #6a9bad; }

.spring .phenology-item { color: #5a8c58; }
.summer .phenology-item { color: #c87a3c; }
.autumn .phenology-item { color: #b86f2c; }
.winter .phenology-item { color: #4a7b8c; }

/* 物候注释 */
.phenology-note {
  margin-top: 0.8rem;
  padding: 0.6rem 0.8rem;
  background: rgba(200, 180, 150, 0.15);
  border-radius: 0.5rem;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.note-icon {
  font-size: 0.9rem;
  flex-shrink: 0;
}

.note-text {
  font-size: 0.85rem;
  color: #7a6a5a;
  line-height: 1.5;
  font-style: italic;
}

.spring .phenology-note { background: rgba(120, 180, 120, 0.12); }
.summer .phenology-note { background: rgba(230, 160, 100, 0.12); }
.autumn .phenology-note { background: rgba(200, 140, 80, 0.12); }
.winter .phenology-note { background: rgba(100, 160, 180, 0.12); }

/* ========== 二十四节气歌 - 美化放大版 ========== */
.season-song-wrapper {
  margin: 1.5rem 0 2rem;
  padding: 1rem 1.2rem;
  background: rgba(220, 200, 170, 0.15);
  border-radius: 1.5rem;
  text-align: center;
}

.song-decoration {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
}

.song-icon {
  font-size: 1rem;
  color: #b5956e;
}

.song-label {
  font-size: 0.7rem;
  letter-spacing: 2px;
  color: #b5956e;
  text-transform: uppercase;
  font-weight: 500;
}

.song-content {
  font-size: 1rem;
  line-height: 1.7;
  color: #7b644a;
  letter-spacing: 1px;
  font-family: 'Noto Serif SC', serif;
  font-weight: 500;
  text-align: center;
}

.spring .song-content { color: #6b8c5a; }
.summer .song-content { color: #c87a3c; }
.autumn .song-content { color: #b86f2c; }
.winter .song-content { color: #5a7b8c; }

/* 进度指示器 */
.term-dots {
  display: flex;
  justify-content: center;
  gap: 0.8rem;
  margin-top: 1.5rem;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #d4c5b0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot:hover {
  background: #b5956e;
  transform: scale(1.2);
}

.dot.active {
  width: 24px;
  border-radius: 4px;
  background: #8b6e4e;
}

/* 页脚 */
.poetry-footer {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 2rem 1rem 2.5rem;
  border-top: 1px solid #ecdccb;
  background: rgba(255, 248, 235, 0.6);
}

.poetry-footer p {
  font-size: 0.85rem;
  color: #ab8e6c;
  margin-bottom: 0.3rem;
}

.footer-small {
  font-size: 0.7rem;
  color: #c6aa86;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 响应式 */
@media (max-width: 900px) {
  .split-layout {
    flex-direction: column;
  }
  
  .image-panel {
    min-height: 400px;
  }
  
  .term-badge {
    bottom: 80px;
    left: 20px;
  }
  
  .badge-name {
    font-size: 1.2rem;
  }
  
  .nav-buttons {
    left: 20px;
    right: 20px;
    bottom: 20px;
  }
  
  .nav-btn {
    padding: 0.6rem 1.2rem;
  }
  
  .btn-text {
    display: none;
  }
  
  .poetry-panel {
    padding: 2rem 1.5rem;
  }
  
  .term-name {
    font-size: 2rem;
  }
  
  .poetry-line {
    font-size: 0.95rem;
  }
  
  .song-content {
    font-size: 0.9rem;
  }
  
  .nav-container {
    flex-wrap: wrap;
  }
  
  .nav-item {
    flex: auto;
    min-width: 70px;
    padding: 0.5rem;
  }
  
  .nav-name {
    font-size: 0.9rem;
  }
  
  .nav-icon {
    font-size: 1.1rem;
  }
  
  .nav-sub {
    display: none;
  }
}

@media (max-width: 550px) {
  .image-panel {
    min-height: 350px;
  }
  
  .term-badge {
    bottom: 70px;
    padding: 0.5rem 1rem;
  }
  
  .badge-icon {
    font-size: 1.5rem;
  }
  
  .badge-name {
    font-size: 1rem;
  }
  
  .term-progress {
    padding: 0.3rem 0.8rem;
    font-size: 0.8rem;
  }
  
  .current {
    font-size: 1rem;
  }
  
  .poetry-panel {
    padding: 1.5rem;
  }
  
  .term-name {
    font-size: 1.6rem;
  }
  
  .poetry-line {
    font-size: 0.85rem;
  }
  
  /* 物候字体放大 */
  .phenology-item {
    font-size: 1.0rem;  /* 从 0.85rem 放大到 0.95rem */
    font-weight: 500;
    color: #7d6548;
    letter-spacing: 1px;
    font-family: 'Noto Serif SC', serif;
  }

  /* 节气歌标签字体调小 */
  .song-label {
    font-size: 1.0rem;  /* 从 0.7rem 调小到 0.6rem */
    letter-spacing: 2px;
    color: #b5956e;
    text-transform: uppercase;
    font-weight: 500;
  }
    
  .song-content {
  font-size: 1rem;         /* 二十四节气歌正文字体大小 */
  line-height: 1.7;
  color: #7b644a;
  letter-spacing: 1px;
  font-family: 'Noto Serif SC', serif;
  font-weight: 500;
  text-align: center;
}
  
  .dot.active {
    width: 20px;
  }
}

/* 响应式标题样式 */
@media (max-width: 900px) {
  .main-title {
    font-size: 2.5rem;
    letter-spacing: 4px;
  }
  
  .subtitle {
    font-size: 1rem;
    letter-spacing: 1px;
  }
  
  .main-title-section {
    padding: 2rem 1rem 1.5rem;
  }
  
  .season-container {
    min-height: calc(100vh - 180px);
  }
}

@media (max-width: 550px) {
  .main-title {
    font-size: 1.8rem;
    letter-spacing: 3px;
  }
  
  .subtitle {
    font-size: 0.9rem;
    letter-spacing: 1px;
  }
  
  .main-title-section {
    padding: 1.5rem 1rem 1rem;
  }
  
  .season-container {
    min-height: calc(100vh - 160px);
  }
}
</style>