<template>
  <div class="solar-term-diet">
    <h1 class="main-title">🌿 二十四节气·顺时而食 🌿</h1>
    <p class="subtitle">跟着节气走，不再纠结今天吃什么 —— 帮你解决选择困难症</p>

    <!-- 季节选项卡 -->
    <div class="season-tabs">
      <button 
        v-for="season in seasons" 
        :key="season.name"
        :class="['season-btn', { active: activeSeason === season.name }]"
        @click="activeSeason = season.name"
      >
        <span class="season-icon">{{ season.icon }}</span>
        {{ season.name }}季
      </button>
    </div>

    <!-- 按季节显示的节气网格 -->
    <transition name="fade" mode="out-in">
      <div :key="activeSeason" class="term-grid">
        <div
          v-for="term in filteredTerms"
          :key="term.name"
          class="term-card"
          :class="{ 'spring': term.season === '春', 'summer': term.season === '夏', 'autumn': term.season === '秋', 'winter': term.season === '冬' }"
        >
          <div class="card-header">
            <h2 class="term-name">{{ term.name }}</h2>
            <span class="term-season">{{ term.season }}季</span>
          </div>

          <div class="card-body">
            <!-- 饮食习俗 -->
            <div class="custom-section">
              <h3 class="section-title">🍜 饮食习俗</h3>
              <p class="custom-desc">{{ term.custom }}</p>
            </div>

            <!-- 推荐养生食单 -->
            <div class="recipe-section">
              <h3 class="section-title">🥗 推荐养生食单</h3>
              <ul class="recipe-list">
                <li v-for="(item, index) in term.recipes" :key="index" class="recipe-item">
                  <span class="recipe-name">{{ item.name }}</span>
                  <span class="recipe-desc">{{ item.desc }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- 季节小贴士装饰 -->
          <div class="season-tip">{{ term.tip }}</div>
        </div>
      </div>
    </transition>

    <!-- 底部提示 -->
    <div class="footer-note" v-if="filteredTerms.length">
      <p>✨ 共 {{ filteredTerms.length }} 个节气 · 顺应天时，因地因时制宜 ✨</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SolarTermDiet',
  data() {
    return {
      activeSeason: '春',
      seasons: [
        { name: '春', icon: '🌸' },
        { name: '夏', icon: '☀️' },
        { name: '秋', icon: '🍁' },
        { name: '冬', icon: '❄️' }
      ],
      solarTerms: [
        {
          name: '立春',
          season: '春',
          custom: '吃春饼、咬春（吃萝卜），寓意迎新。北方春饼卷合菜，南方吃春卷。',
          recipes: [
            { name: '韭菜炒河虾', desc: '温阳补肾，助阳气生发' },
            { name: '豆芽拌粉丝', desc: '疏肝理气，清爽解腻' },
            { name: '红枣小米粥', desc: '养脾胃，补气血' }
          ],
          tip: '🌱 宜食辛甘发散之物，少食酸收'
        },
        {
          name: '雨水',
          season: '春',
          custom: '吃春笋、罐罐肉，回娘家送节。此时空气湿润，宜调养脾胃。',
          recipes: [
            { name: '油焖春笋', desc: '通血脉，化痰涎' },
            { name: '山药薏米粥', desc: '健脾祛湿，防春燥' },
            { name: '荠菜馄饨', desc: '清热利尿，平肝和胃' }
          ],
          tip: '☔️ 少食油腻，多食甘味养脾'
        },
        {
          name: '惊蛰',
          season: '春',
          custom: '吃梨润肺，祈远离疾病。部分地区有“炒虫”（炒豆子）习俗。',
          recipes: [
            { name: '冰糖炖雪梨', desc: '润肺止咳，生津止渴' },
            { name: '菠菜猪肝汤', desc: '养肝明目，补血' },
            { name: '芦笋炒百合', desc: '清心安神，助阳气' }
          ],
          tip: '🐞 宜清淡，多吃蔬菜和蛋白质'
        },
        {
          name: '春分',
          season: '春',
          custom: '吃春菜（野苋菜），做春汤；部分地区吃汤圆粘雀嘴。',
          recipes: [
            { name: '香椿炒鸡蛋', desc: '健胃理气，清热解毒' },
            { name: '春菜鱼片汤', desc: '清热安神，鲜美养肝' },
            { name: '枸杞猪肝粥', desc: '补肝血，益精气' }
          ],
          tip: '⚖️ 阴阳平衡，多食时令野菜'
        },
        {
          name: '清明',
          season: '春',
          custom: '吃青团（艾草汁糯米团），冷食习俗；部分地区吃馓子。',
          recipes: [
            { name: '艾草青团', desc: '温经散寒，祛湿止痒' },
            { name: '田螺酿肉', desc: '明目，清热利水' },
            { name: '蒜苗炒腊肉', desc: '杀菌防流感，开胃' }
          ],
          tip: '🌧️ 养肝护肝，少吃发物'
        },
        {
          name: '谷雨',
          season: '春',
          custom: '采茶喝“谷雨茶”，食香椿；北方有“走谷雨”后吃春饼习俗。',
          recipes: [
            { name: '香椿拌豆腐', desc: '健脾开胃，清热解毒' },
            { name: '鲫鱼炖冬瓜', desc: '利水祛湿，益气健脾' },
            { name: '黑木耳炒山药', desc: '润肺益肾，滋阴' }
          ],
          tip: '🌾 祛湿气，防神经痛'
        },
        {
          name: '立夏',
          season: '夏',
          custom: '吃立夏蛋（茶叶蛋），尝三鲜（地三鲜、树三鲜、水三鲜）。',
          recipes: [
            { name: '核桃壳煮蛋', desc: '固肾气，防疰夏' },
            { name: '蚕豆炒火腿', desc: '健脾利湿，补中益气' },
            { name: '苦瓜拌木耳', desc: '清热降火，护心' }
          ],
          tip: '🔥 养心气，多吃苦味'
        },
        {
          name: '小满',
          season: '夏',
          custom: '吃苦菜（败酱草），食麦糕、麦饼；南方有“小满食野菜”习俗。',
          recipes: [
            { name: '蒜泥苦菜', desc: '清热凉血，解毒' },
            { name: '冬瓜薏米老鸭汤', desc: '祛湿消暑，滋阴' },
            { name: '黄瓜拌银耳', desc: '生津止渴，润肺' }
          ],
          tip: '💧 防湿气，忌油腻辛辣'
        },
        {
          name: '芒种',
          season: '夏',
          custom: '煮梅酒，吃君踏菜（宁波）；部分地区有“芒种食新”吃新麦。',
          recipes: [
            { name: '酸梅汤', desc: '生津止渴，除烦安神' },
            { name: '荷叶茯苓粥', desc: '清热解暑，宁心安神' },
            { name: '清炒四季豆', desc: '化湿补脾' }
          ],
          tip: '🍹 防暑祛湿，补充水分'
        },
        {
          name: '夏至',
          season: '夏',
          custom: '吃面（冬至饺子夏至面），岭南吃荔枝、狗肉。',
          recipes: [
            { name: '鸡丝凉面', desc: '开胃消食，补充能量' },
            { name: '苦瓜酿肉', desc: '清心明目，滋补' },
            { name: '丝瓜蛋汤', desc: '清热化痰，凉血' }
          ],
          tip: '🥒 养心阴，多吃瓜类'
        },
        {
          name: '小暑',
          season: '夏',
          custom: '食新米，吃藕；山东吃暑羊（羊肉汤），伏天防苦夏。',
          recipes: [
            { name: '蜜汁糯米藕', desc: '养血健脾，安神' },
            { name: '绿豆百合汤', desc: '清热解毒，润肺' },
            { name: '清炒鳝丝', desc: '补中益气，除风湿' }
          ],
          tip: '🍲 清淡为主，适当吃“苦”'
        },
        {
          name: '大暑',
          season: '夏',
          custom: '喝暑羊（羊肉汤），福建吃荔枝、羊肉和米糟；广东吃仙草。',
          recipes: [
            { name: '冬瓜荷叶茶', desc: '清热解暑，利尿' },
            { name: '莲子银耳羹', desc: '养心安神，润肺' },
            { name: '姜汁菠菜', desc: '暖胃驱寒，防空调病' }
          ],
          tip: '☀️ 避暑湿，多吃健脾食物'
        },
        {
          name: '立秋',
          season: '秋',
          custom: '贴秋膘（吃肉），啃秋（吃西瓜、香瓜）。',
          recipes: [
            { name: '红烧肉', desc: '补虚强身，贴秋膘' },
            { name: '冰糖炖雪梨', desc: '润肺防秋燥' },
            { name: '西芹百合炒腰果', desc: '清肺润肠' }
          ],
          tip: '🍂 少辛增酸，养肺为先'
        },
        {
          name: '处暑',
          season: '秋',
          custom: '吃鸭子（处暑送鸭，无病各家），福建吃白丸子。',
          recipes: [
            { name: '老鸭煲', desc: '滋阴养胃，利水消肿' },
            { name: '山药排骨汤', desc: '健脾补肾' },
            { name: '莲藕炒木耳', desc: '润燥安神' }
          ],
          tip: '🌬️ 防秋燥，多喝水'
        },
        {
          name: '白露',
          season: '秋',
          custom: '喝白露茶，吃龙眼（福州），十样白炖鸡（浙江）。',
          recipes: [
            { name: '白露米酒', desc: '温中散寒，助消化' },
            { name: '银耳莲子羹', desc: '滋阴润肺' },
            { name: '板栗烧鸡', desc: '养胃健脾，补肾强筋' }
          ],
          tip: '🍐 养肺润燥，预防呼吸道'
        },
        {
          name: '秋分',
          season: '秋',
          custom: '吃秋菜（野苋菜），岭南做秋汤；客家吃糯米糍。',
          recipes: [
            { name: '秋葵炒蛋', desc: '助消化，护肠胃' },
            { name: '白萝卜炖羊肉', desc: '补气养血，温中暖下' },
            { name: '石榴汁', desc: '生津止渴，抗氧化' }
          ],
          tip: '🍁 阴阳平衡，温润防燥'
        },
        {
          name: '寒露',
          season: '秋',
          custom: '吃芝麻（芝麻糕、芝麻糊），北京吃螃蟹；饮菊花酒。',
          recipes: [
            { name: '芝麻核桃糊', desc: '补肾益脑，乌发' },
            { name: '清蒸大闸蟹', desc: '活血散瘀（配姜醋）' },
            { name: '莲藕炖排骨', desc: '清热润肺' }
          ],
          tip: '🦀 润肺生津，少食生冷'
        },
        {
          name: '霜降',
          season: '秋',
          custom: '吃柿子（防裂唇），闽南吃鸭肉，广西吃牛肉。',
          recipes: [
            { name: '柿子饼', desc: '润肺涩肠（不宜多食）' },
            { name: '萝卜炖牛腩', desc: '补中益气，暖胃' },
            { name: '山药芡实粥', desc: '健脾固肾' }
          ],
          tip: '🍊 平补气血，防寒保暖'
        },
        {
          name: '立冬',
          season: '冬',
          custom: '吃饺子（交子之时），南方吃鸡鸭鱼肉进补。',
          recipes: [
            { name: '羊肉饺子', desc: '温阳驱寒' },
            { name: '当归生姜羊肉汤', desc: '补血温经' },
            { name: '黑芝麻汤圆', desc: '补肝肾，润五脏' }
          ],
          tip: '❄️ 温补为主，藏精御寒'
        },
        {
          name: '小雪',
          season: '冬',
          custom: '腌寒菜、腌腊肉，吃糍粑（南方）；土家族吃刨汤。',
          recipes: [
            { name: '红糖糍粑', desc: '暖身健脾' },
            { name: '白萝卜炖羊肉', desc: '益气补虚' },
            { name: '黑豆红枣汤', desc: '补肾养血' }
          ],
          tip: '🥬 清内火，防抑郁'
        },
        {
          name: '大雪',
          season: '冬',
          custom: '腌肉（大雪腌肉），鲁北喝红薯粥；进补好时节。',
          recipes: [
            { name: '红薯粥', desc: '暖胃通便' },
            { name: '枸杞乌鸡汤', desc: '滋阴补肾' },
            { name: '韭菜炒核桃', desc: '温肾助阳' }
          ],
          tip: '🍠 补肾藏精，防寒保暖'
        },
        {
          name: '冬至',
          season: '冬',
          custom: '吃饺子（防冻耳），江南吃汤圆；山东滕州喝羊肉汤。',
          recipes: [
            { name: '羊肉白菜饺', desc: '暖中补虚' },
            { name: '桂圆红枣茶', desc: '补心脾，益气血' },
            { name: '姜母鸭', desc: '气血双补' }
          ],
          tip: '🥟 阴阳交接，温补阳气'
        },
        {
          name: '小寒',
          season: '冬',
          custom: '吃腊八粥（初八前后），南京吃菜饭，广东糯米饭。',
          recipes: [
            { name: '腊八粥', desc: '健脾益肾，滋养' },
            { name: '羊肉手抓饭', desc: '温补御寒' },
            { name: '枸杞红枣炖鸡汤', desc: '补气血' }
          ],
          tip: '🔥 防寒补肾，适当运动'
        },
        {
          name: '大寒',
          season: '冬',
          custom: '吃消寒糕（年糕），八宝饭；为立春进补作准备。',
          recipes: [
            { name: '消寒糕（年糕）', desc: '暖身散寒' },
            { name: '虫草花炖排骨', desc: '益肺肾' },
            { name: '黑米核桃粥', desc: '补肾固精' }
          ],
          tip: '⛄️ 固护脾肾，减咸增苦'
        }
      ]
    }
  },
  computed: {
    filteredTerms() {
      return this.solarTerms.filter(term => term.season === this.activeSeason);
    }
  }
}
</script>

<style scoped>
.solar-term-diet {
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px 20px;
  font-family: 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
  background: linear-gradient(145deg, #f9f7f3 0%, #f0efe7 100%);
  min-height: 100vh;
}

.main-title {
  text-align: center;
  font-size: 2.8rem;
  color: #2d5e3b;
  margin-bottom: 8px;
  letter-spacing: 4px;
  text-shadow: 2px 2px 4px rgba(0,40,0,0.1);
}

.subtitle {
  text-align: center;
  font-size: 1.2rem;
  color: #5f6b5b;
  margin-bottom: 32px;
  font-style: italic;
  border-bottom: 2px dashed #b6c8b2;
  padding-bottom: 16px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

/* 季节选项卡样式 */
.season-tabs {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
}

.season-btn {
  background: #e8e3d8;
  border: none;
  padding: 0.7rem 1.8rem;
  font-size: 1.15rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.25s ease;
  color: #4a5a3e;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  font-family: inherit;
}

.season-icon {
  font-size: 1.25rem;
}

.season-btn.active {
  background: #2d5e3b;
  color: white;
  box-shadow: 0 6px 14px rgba(45,94,59,0.3);
  transform: translateY(-2px);
}

.season-btn:hover:not(.active) {
  background: #dbd2c4;
  transform: translateY(-1px);
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.2s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.term-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 28px;
  justify-content: center;
}

.term-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  border-radius: 28px;
  padding: 20px 20px 16px 20px;
  box-shadow: 0 20px 30px -10px rgba(60, 60, 40, 0.15), inset 0 1px 4px rgba(255,255,255,0.8);
  transition: transform 0.25s ease, box-shadow 0.3s ease;
  border-left: 8px solid transparent;
  display: flex;
  flex-direction: column;
}

.term-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 28px 36px -12px rgba(30, 60, 30, 0.35);
}

/* 季节边框色 */
.spring {
  border-left-color: #9bc89b;
}
.summer {
  border-left-color: #f7b731;
}
.autumn {
  border-left-color: #e67e22;
}
.winter {
  border-left-color: #3498db;
}

.card-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16px;
  border-bottom: 2px dotted #d0dbc9;
  padding-bottom: 10px;
}

.term-name {
  font-size: 2rem;
  font-weight: 700;
  color: #1e3a2a;
  line-height: 1.2;
  margin: 0;
  letter-spacing: 2px;
}

.term-season {
  font-size: 1rem;
  background: #e5e9e0;
  padding: 4px 12px;
  border-radius: 40px;
  color: #2c4b34;
  font-weight: 600;
}

.card-body {
  flex: 1;
}

.section-title {
  font-size: 1.2rem;
  margin: 16px 0 10px 0;
  color: #446644;
  display: flex;
  align-items: center;
  gap: 8px;
  border-left: 5px solid #aac0a5;
  padding-left: 12px;
}

.custom-desc {
  font-size: 0.98rem;
  line-height: 1.6;
  color: #2d3e2d;
  background: #f4f8f0;
  padding: 12px 14px;
  border-radius: 20px;
  margin: 0;
  box-shadow: inset 0 2px 5px rgba(0,0,0,0.02);
}

.recipe-list {
  list-style: none;
  padding: 0;
  margin: 10px 0 0 0;
}

.recipe-item {
  display: flex;
  align-items: baseline;
  padding: 8px 0;
  border-bottom: 1px dashed #d4dfcb;
  font-size: 0.95rem;
}

.recipe-item:last-child {
  border-bottom: none;
}

.recipe-name {
  font-weight: 700;
  color: #376b45;
  min-width: 110px;
  font-size: 1rem;
}

.recipe-desc {
  color: #4b5847;
  margin-left: 10px;
  font-style: italic;
}

.season-tip {
  margin-top: 18px;
  font-size: 0.88rem;
  background: #fffde7;
  padding: 8px 15px;
  border-radius: 30px;
  color: #776b47;
  text-align: center;
  border: 1px solid #ecd9b4;
  font-weight: 500;
  box-shadow: 0 3px 6px rgba(0,0,0,0.03);
}

.footer-note {
  margin-top: 3rem;
  padding: 1rem;
  text-align: center;
  color: #6a7a60;
  font-size: 0.9rem;
  border-top: 1px dashed #cbdcc2;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

/* 响应式调整 */
@media (max-width: 700px) {
  .main-title {
    font-size: 2rem;
  }
  .subtitle {
    font-size: 1rem;
    margin-bottom: 24px;
  }
  .term-grid {
    grid-template-columns: 1fr;
  }
  .recipe-item {
    flex-wrap: wrap;
  }
  .recipe-name {
    min-width: 100%;
    margin-bottom: 3px;
  }
  .recipe-desc {
    margin-left: 0;
  }
  .season-btn {
    padding: 0.5rem 1.2rem;
    font-size: 1rem;
  }
}
</style>
