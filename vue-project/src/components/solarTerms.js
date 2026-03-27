// solarTerms.js
// 二十四节气数据封装

export const SOLAR_TERMS = [
  { 
    name: '立春', date: '2月3-5日', tag: '孟春', 
    desc: '春气始而建立，万物苏醒。',
    hou: ['东风解冻', '蛰虫始振', '鱼陟负冰'],
    img: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=500&q=80',
    isMajor: true // 大节气
  },
  { 
    name: '雨水', date: '2月18-20日', tag: '孟春',
    desc: '气温回升、冰雪融化，降水增多。',
    hou: ['獭祭鱼', '鸿雁来', '草木萌动'],
    img: 'https://images.unsplash.com/photo-1534274938764-4ef5d3953e3f?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '惊蛰', date: '3月5-7日', tag: '仲春',
    desc: '春雷始鸣，惊醒蛰伏冬眠的昆虫。',
    hou: ['桃始华', '仓庚鸣', '鹰化为鸠'],
    img: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '春分', date: '3月20-22日', tag: '仲春',
    desc: '昼夜长短平均，春季九十日之半。',
    hou: ['玄鸟至', '雷乃发声', '始电'],
    img: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=500&q=80',
    isMajor: true
  },
  { 
    name: '清明', date: '4月4-6日', tag: '季春',
    desc: '气清景明，洁齐而清明，万物皆显。',
    hou: ['桐始华', '田鼠化为鴽', '虹始见'],
    img: 'https://images.unsplash.com/photo-1464851707681-f9d5fdaccea8?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '谷雨', date: '4月19-21日', tag: '季春',
    desc: '雨生百谷，降雨量充足。',
    hou: ['萍始生', '鸣鸠拂其羽', '戴胜降于桑'],
    img: 'https://images.unsplash.com/photo-1520699049698-acd2fccb8cc8?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '立夏', date: '5月5-7日', tag: '孟夏',
    desc: '夏气始立，万物生长。',
    hou: ['蝼蝈鸣', '蚯蚓出', '王瓜生'],
    img: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=500&q=80',
    isMajor: true
  },
  { 
    name: '小满', date: '5月20-22日', tag: '孟夏',
    desc: '物至于此小得盈满。',
    hou: ['苦菜秀', '靡草死', '麦秋至'],
    img: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '芒种', date: '6月5-7日', tag: '仲夏',
    desc: '有芒之谷可稼种。',
    hou: ['螳螂生', '鹏始鸣', '反舌无声'],
    img: 'https://images.unsplash.com/photo-1598030343718-b4db3e272bef?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '夏至', date: '6月21-22日', tag: '仲夏',
    desc: '日长之至，日影短至。',
    hou: ['鹿角解', '蜩始鸣', '半夏生'],
    img: 'https://images.unsplash.com/photo-1507525425510-1e2d3997fbae?auto=format&fit=crop&w=500&q=80',
    isMajor: true
  },
  { 
    name: '小暑', date: '7月6-8日', tag: '季夏',
    desc: '温风至，蟋蟀居宇。',
    hou: ['温风至', '蟋蟀居壁', '鹰始挚'],
    img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '大暑', date: '7月22-24日', tag: '季夏',
    desc: '湿热交蒸，大雨时行。',
    hou: ['腐草为萤', '土润溽暑', '大雨时行'],
    img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '立秋', date: '8月7-9日', tag: '孟秋',
    desc: '凉风至，白露生。',
    hou: ['凉风至', '白露降', '寒蝉鸣'],
    img: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=500&q=80',
    isMajor: true
  },
  { 
    name: '处暑', date: '8月22-24日', tag: '孟秋',
    desc: '暑气渐止，天地始肃。',
    hou: ['鹰乃祭鸟', '天地始肃', '禾乃登'],
    img: 'https://images.unsplash.com/photo-1474540412665-1cdae210ae4b?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '白露', date: '9月7-9日', tag: '仲秋',
    desc: '露凝而白，鸿雁来。',
    hou: ['鸿雁来', '玄鸟归', '群鸟养羞'],
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '秋分', date: '9月22-24日', tag: '仲秋',
    desc: '昼夜均，寒暑平。',
    hou: ['雷始收声', '蛰虫坯户', '水始涸'],
    img: 'https://images.unsplash.com/photo-1464278532464-4b4e5aa4a813?auto=format&fit=crop&w=500&q=80',
    isMajor: true
  },
  { 
    name: '寒露', date: '10月8-9日', tag: '季秋',
    desc: '露气寒冷，将凝结也。',
    hou: ['鸿雁来宾', '雀入大水为蛤', '菊有黄华'],
    img: 'https://images.unsplash.com/photo-1445262102384-d56c3b9d8d7e?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '霜降', date: '10月23-24日', tag: '季秋',
    desc: '草木黄落，蛰虫咸俯。',
    hou: ['豺乃祭兽', '草木黄落', '蛰虫咸俯'],
    img: 'https://images.unsplash.com/photo-1455218873509-8097305ee378?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '立冬', date: '11月7-8日', tag: '孟冬',
    desc: '水始冰，地始冻。',
    hou: ['水始冰', '地始冻', '雉入大水为蜃'],
    img: 'https://images.unsplash.com/photo-1455218873509-8097305ee378?auto=format&fit=crop&w=500&q=80',
    isMajor: true
  },
  { 
    name: '小雪', date: '11月22-23日', tag: '孟冬',
    desc: '虹藏不见，天气上升。',
    hou: ['虹藏不见', '天气上升', '闭塞成冬'],
    img: 'https://images.unsplash.com/photo-1483664852095-717a3a6e9fa7?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '大雪', date: '12月6-8日', tag: '仲冬',
    desc: '鹖鴠不鸣，虎始交。',
    hou: ['鹖鴠不鸣', '虎始交', '荔挺出'],
    img: 'https://images.unsplash.com/photo-1483664852095-717a3a6e9fa7?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '冬至', date: '12月21-23日', tag: '仲冬',
    desc: '日短之至，阳气始生。',
    hou: ['蚯蚓结', '麋角解', '水泉动'],
    img: 'https://images.unsplash.com/photo-1483664852095-717a3a6e9fa7?auto=format&fit=crop&w=500&q=80',
    isMajor: true
  },
  { 
    name: '小寒', date: '1月5-7日', tag: '季冬',
    desc: '雁北乡，鹊始巢。',
    hou: ['雁北乡', '鹊始巢', '雉始雊'],
    img: 'https://images.unsplash.com/photo-1483664852095-717a3a6e9fa7?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  },
  { 
    name: '大寒', date: '1月20-21日', tag: '季冬',
    desc: '寒气之逆极，雪盛。',
    hou: ['鸡乳', '征鸟厉疾', '水泽腹坚'],
    img: 'https://images.unsplash.com/photo-1483664852095-717a3a6e9fa7?auto=format&fit=crop&w=500&q=80',
    isMajor: false
  }
]

// 工具函数：根据索引获取节气在轮盘上的角度
// 立春(0)在左(180°)，立夏(6)在上(90°)，立秋(12)在右(0°)，立冬(18)在下(270°)
export const getTermAngle = (index) => {
  // 从立春(180°)开始，顺时针每15°一个节气
  return (index * 15 + 180) % 360
}

// 大节气名称列表
export const MAJOR_TERM_NAMES = ['立春', '春分', '立夏', '夏至', '立秋', '秋分', '立冬', '冬至']