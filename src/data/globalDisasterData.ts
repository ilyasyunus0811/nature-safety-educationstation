// 全球灾害案例数据 - 30-50个真实地理位置的灾害案例
export interface GlobalDisasterCase {
  id: string;
  name: string;
  country: string;
  region: string;
  type: 'earthquake' | 'volcano' | 'landslide' | 'flood' | 'rainstorm' | 'fire' | 'heatwave' | 'tsunami' | 'hurricane';
  lat: number;  // 纬度
  lng: number;  // 经度
  year: number;
  magnitude?: string;
  casualties?: string;
  description: string;
  economicLoss?: string;
}

// 全球灾害案例点数据 - 符合地理逻辑分布
export const globalDisasterCases: GlobalDisasterCase[] = [
  // === 环太平洋地震带 - 地震类 ===
  {
    id: 'eq_japan_2011',
    name: '东日本大地震',
    country: '日本',
    region: '东北地区',
    type: 'earthquake',
    lat: 38.3,
    lng: 142.4,
    year: 2011,
    magnitude: '9.0级',
    casualties: '约2万人死亡失踪',
    description: '引发巨大海啸，导致福岛核事故，是日本历史上最严重的自然灾害之一。',
    economicLoss: '约2350亿美元'
  },
  {
    id: 'eq_chile_1960',
    name: '智利大地震',
    country: '智利',
    region: '瓦尔的维亚',
    type: 'earthquake',
    lat: -39.8,
    lng: -73.2,
    year: 1960,
    magnitude: '9.5级',
    casualties: '约6000人死亡',
    description: '人类观测史上记录到的最大地震，引发横跨太平洋的海啸。',
    economicLoss: '约8亿美元（当时）'
  },
  {
    id: 'eq_indonesia_2004',
    name: '印度洋大地震',
    country: '印度尼西亚',
    region: '苏门答腊',
    type: 'earthquake',
    lat: 3.3,
    lng: 95.9,
    year: 2004,
    magnitude: '9.1级',
    casualties: '约23万人死亡',
    description: '引发印度洋大海啸，波及14个国家，是21世纪最致命的自然灾害。',
    economicLoss: '约100亿美元'
  },
  {
    id: 'eq_turkey_2023',
    name: '土耳其-叙利亚地震',
    country: '土耳其',
    region: '卡赫拉曼马拉什',
    type: 'earthquake',
    lat: 37.2,
    lng: 37.0,
    year: 2023,
    magnitude: '7.8级',
    casualties: '超5万人死亡',
    description: '土耳其百年最严重地震，数万栋建筑倒塌。',
    economicLoss: '约340亿美元'
  },
  {
    id: 'eq_china_2008',
    name: '汶川地震',
    country: '中国',
    region: '四川省',
    type: 'earthquake',
    lat: 31.0,
    lng: 103.4,
    year: 2008,
    magnitude: '8.0级',
    casualties: '约7万人死亡',
    description: '新中国成立以来破坏力最大的地震之一。',
    economicLoss: '约8451亿元'
  },
  {
    id: 'eq_nepal_2015',
    name: '尼泊尔地震',
    country: '尼泊尔',
    region: '加德满都',
    type: 'earthquake',
    lat: 27.7,
    lng: 85.3,
    year: 2015,
    magnitude: '7.8级',
    casualties: '约9000人死亡',
    description: '尼泊尔80年来最严重地震，摧毁大量历史文化遗产。',
    economicLoss: '约100亿美元'
  },
  {
    id: 'eq_mexico_1985',
    name: '墨西哥城地震',
    country: '墨西哥',
    region: '墨西哥城',
    type: 'earthquake',
    lat: 19.4,
    lng: -99.1,
    year: 1985,
    magnitude: '8.0级',
    casualties: '约1万人死亡',
    description: '墨西哥城历史上最严重的地震灾害。',
    economicLoss: '约40亿美元'
  },
  {
    id: 'eq_newzealand_2011',
    name: '基督城地震',
    country: '新西兰',
    region: '基督城',
    type: 'earthquake',
    lat: -43.5,
    lng: 172.6,
    year: 2011,
    magnitude: '6.2级',
    casualties: '185人死亡',
    description: '新西兰最致命的自然灾害之一，摧毁大量历史建筑。',
    economicLoss: '约400亿新元'
  },

  // === 火山类 - 环太平洋火山带 ===
  {
    id: 'vol_indonesia_1883',
    name: '喀拉喀托火山爆发',
    country: '印度尼西亚',
    region: '巽他海峡',
    type: 'volcano',
    lat: -6.1,
    lng: 105.4,
    year: 1883,
    magnitude: 'VEI 6级',
    casualties: '约3.6万人死亡',
    description: '人类历史上最猛烈的火山爆发之一，引发大海啸，全球气温下降。',
    economicLoss: '无法估算'
  },
  {
    id: 'vol_philippines_1991',
    name: '皮纳图博火山爆发',
    country: '菲律宾',
    region: '吕宋岛',
    type: 'volcano',
    lat: 15.1,
    lng: 120.4,
    year: 1991,
    magnitude: 'VEI 6级',
    casualties: '约800人死亡',
    description: '20世纪第二大火山爆发，全球气温下降约0.5°C。',
    economicLoss: '约4.5亿美元'
  },
  {
    id: 'vol_usa_1980',
    name: '圣海伦斯火山爆发',
    country: '美国',
    region: '华盛顿州',
    type: 'volcano',
    lat: 46.2,
    lng: -122.2,
    year: 1980,
    magnitude: 'VEI 5级',
    casualties: '57人死亡',
    description: '美国本土最严重的火山灾害，山体被削去约400米。',
    economicLoss: '约11亿美元'
  },
  {
    id: 'vol_italy_79ad',
    name: '维苏威火山爆发',
    country: '意大利',
    region: '庞贝',
    type: 'volcano',
    lat: 40.8,
    lng: 14.4,
    year: 79,
    magnitude: 'VEI 5级',
    casualties: '约1.6万人死亡',
    description: '摧毁庞贝古城，成为考古学重要遗址。',
    economicLoss: '无法估算'
  },

  // === 洪水/暴雨类 - 河流流域和季风区 ===
  {
    id: 'flood_china_1998',
    name: '长江特大洪水',
    country: '中国',
    region: '长江流域',
    type: 'flood',
    lat: 30.5,
    lng: 112.0,
    year: 1998,
    casualties: '约4150人死亡',
    description: '长江全流域特大洪水，波及多省份。',
    economicLoss: '约2550亿元'
  },
  {
    id: 'flood_bangladesh_1998',
    name: '孟加拉国大洪水',
    country: '孟加拉国',
    region: '全国',
    type: 'flood',
    lat: 24.0,
    lng: 90.0,
    year: 1998,
    casualties: '约2000人死亡',
    description: '孟加拉国历史上最严重的洪水之一，约3000万人受灾。',
    economicLoss: '约30亿美元'
  },
  {
    id: 'flood_germany_2021',
    name: '欧洲洪水',
    country: '德国',
    region: '莱茵兰-普法尔茨',
    type: 'flood',
    lat: 50.3,
    lng: 7.0,
    year: 2021,
    casualties: '约200人死亡',
    description: '德国和比利时遭遇百年一遇特大洪水。',
    economicLoss: '约400亿欧元'
  },
  {
    id: 'flood_pakistan_2010',
    name: '巴基斯坦特大洪水',
    country: '巴基斯坦',
    region: '全国',
    type: 'flood',
    lat: 30.0,
    lng: 70.0,
    year: 2010,
    casualties: '约2000人死亡',
    description: '巴基斯坦80年来最严重的洪灾，约2000万人受灾。',
    economicLoss: '约430亿美元'
  },

  // === 台风/飓风类 - 沿海地区 ===
  {
    id: 'hur_usa_2005',
    name: '卡特里娜飓风',
    country: '美国',
    region: '新奥尔良',
    type: 'hurricane',
    lat: 29.9,
    lng: -90.1,
    year: 2005,
    magnitude: '5级飓风',
    casualties: '约1800人死亡',
    description: '美国历史上损失最惨重的自然灾害之一，新奥尔良80%被淹。',
    economicLoss: '约1250亿美元'
  },
  {
    id: 'hur_philippines_2013',
    name: '海燕台风',
    country: '菲律宾',
    region: '莱特岛',
    type: 'hurricane',
    lat: 11.2,
    lng: 125.0,
    year: 2013,
    magnitude: '超强台风',
    casualties: '约6300人死亡',
    description: '有记录以来最强的登陆台风之一。',
    economicLoss: '约130亿美元'
  },
  {
    id: 'hur_japan_1959',
    name: '伊势湾台风',
    country: '日本',
    region: '名古屋',
    type: 'hurricane',
    lat: 35.1,
    lng: 136.9,
    year: 1959,
    magnitude: '超强台风',
    casualties: '约5000人死亡',
    description: '日本战后最严重的台风灾害。',
    economicLoss: '约6亿美元（当时）'
  },
  {
    id: 'hur_caribbean_2017',
    name: '玛丽亚飓风',
    country: '波多黎各',
    region: '全境',
    type: 'hurricane',
    lat: 18.2,
    lng: -66.5,
    year: 2017,
    magnitude: '5级飓风',
    casualties: '约3000人死亡',
    description: '波多黎各历史上最严重的自然灾害，导致全岛停电。',
    economicLoss: '约900亿美元'
  },

  // === 滑坡类 - 山区 ===
  {
    id: 'land_colombia_2017',
    name: '莫科阿泥石流',
    country: '哥伦比亚',
    region: '普图马约省',
    type: 'landslide',
    lat: 1.1,
    lng: -76.6,
    year: 2017,
    casualties: '约300人死亡',
    description: '哥伦比亚近年来最严重的泥石流灾害。',
    economicLoss: '数亿美元'
  },
  {
    id: 'land_sierra_2017',
    name: '塞拉利昂泥石流',
    country: '塞拉利昂',
    region: '弗里敦',
    type: 'landslide',
    lat: 8.5,
    lng: -13.2,
    year: 2017,
    casualties: '约1000人死亡',
    description: '非洲近年来最严重的泥石流灾害。',
    economicLoss: '数千万美元'
  },

  // === 森林火灾类 - 干旱地区 ===
  {
    id: 'fire_australia_2019',
    name: '澳大利亚森林大火',
    country: '澳大利亚',
    region: '新南威尔士',
    type: 'fire',
    lat: -35.0,
    lng: 149.0,
    year: 2019,
    casualties: '约30人死亡，30亿动物死亡',
    description: '澳大利亚历史上最严重的森林火灾，燃烧面积约18万平方公里。',
    economicLoss: '约1000亿美元'
  },
  {
    id: 'fire_usa_2018',
    name: '加州坎普大火',
    country: '美国',
    region: '加利福尼亚',
    type: 'fire',
    lat: 39.8,
    lng: -121.6,
    year: 2018,
    casualties: '85人死亡',
    description: '加州历史上最致命的野火，摧毁天堂镇。',
    economicLoss: '约165亿美元'
  },
  {
    id: 'fire_portugal_2017',
    name: '葡萄牙森林大火',
    country: '葡萄牙',
    region: '中部',
    type: 'fire',
    lat: 40.0,
    lng: -8.0,
    year: 2017,
    casualties: '约100人死亡',
    description: '葡萄牙近年来最严重的森林火灾。',
    economicLoss: '约10亿欧元'
  },
  {
    id: 'fire_brazil_2019',
    name: '亚马逊森林大火',
    country: '巴西',
    region: '亚马逊雨林',
    type: 'fire',
    lat: -3.0,
    lng: -60.0,
    year: 2019,
    casualties: '难以统计',
    description: '亚马逊雨林有记录以来最严重的火灾季之一。',
    economicLoss: '难以估算'
  },

  // === 高温类 - 沙漠和高温区 ===
  {
    id: 'heat_europe_2003',
    name: '欧洲热浪',
    country: '法国',
    region: '全国',
    type: 'heatwave',
    lat: 46.0,
    lng: 2.0,
    year: 2003,
    casualties: '约7万人死亡（全欧洲）',
    description: '欧洲500年来最热的夏季，法国受影响最严重。',
    economicLoss: '约130亿欧元'
  },
  {
    id: 'heat_russia_2010',
    name: '俄罗斯热浪',
    country: '俄罗斯',
    region: '莫斯科',
    type: 'heatwave',
    lat: 55.8,
    lng: 37.6,
    year: 2010,
    casualties: '约5.6万人死亡',
    description: '俄罗斯1000年来最热的夏季，引发大面积森林火灾。',
    economicLoss: '约150亿美元'
  },
  {
    id: 'heat_india_2015',
    name: '印度热浪',
    country: '印度',
    region: '安得拉邦',
    type: 'heatwave',
    lat: 16.5,
    lng: 80.5,
    year: 2015,
    casualties: '约2500人死亡',
    description: '印度历史上最致命的热浪之一。',
    economicLoss: '数亿美元'
  },

  // === 海啸类 ===
  {
    id: 'ts_japan_2011',
    name: '东日本大海啸',
    country: '日本',
    region: '东北地区',
    type: 'tsunami',
    lat: 38.3,
    lng: 141.0,
    year: 2011,
    casualties: '约2万人死亡失踪',
    description: '浪高超过40米，沿海城镇被夷为平地。',
    economicLoss: '约2350亿美元'
  },
  {
    id: 'ts_indian_2004',
    name: '印度洋大海啸',
    country: '印度尼西亚',
    region: '亚齐省',
    type: 'tsunami',
    lat: 5.5,
    lng: 95.3,
    year: 2004,
    casualties: '约23万人死亡',
    description: '历史上最致命的海啸，波及14个国家。',
    economicLoss: '约100亿美元'
  },

  // === 其他重要灾害 ===
  {
    id: 'eq_haiti_2010',
    name: '海地地震',
    country: '海地',
    region: '太子港',
    type: 'earthquake',
    lat: 18.5,
    lng: -72.3,
    year: 2010,
    magnitude: '7.0级',
    casualties: '约22万人死亡',
    description: '加勒比地区最严重的地震灾害之一。',
    economicLoss: '约80亿美元'
  },
  {
    id: 'eq_iran_2003',
    name: '巴姆地震',
    country: '伊朗',
    region: '巴姆',
    type: 'earthquake',
    lat: 29.1,
    lng: 58.4,
    year: 2003,
    magnitude: '6.6级',
    casualties: '约2.6万人死亡',
    description: '摧毁了拥有2000年历史的巴姆古城。',
    economicLoss: '约10亿美元'
  },
  {
    id: 'eq_italy_2016',
    name: '意大利中部地震',
    country: '意大利',
    region: '阿马特里切',
    type: 'earthquake',
    lat: 42.6,
    lng: 13.3,
    year: 2016,
    magnitude: '6.2级',
    casualties: '约300人死亡',
    description: '摧毁了多个历史悠久的山城。',
    economicLoss: '约45亿欧元'
  },
  {
    id: 'flood_india_2013',
    name: '北阿坎德邦洪水',
    country: '印度',
    region: '北阿坎德邦',
    type: 'flood',
    lat: 30.7,
    lng: 79.1,
    year: 2013,
    casualties: '约6000人死亡',
    description: '印度北部山区遭遇特大洪水和泥石流。',
    economicLoss: '约35亿美元'
  },
  {
    id: 'eq_peru_1970',
    name: '秘鲁大地震',
    country: '秘鲁',
    region: '安卡什',
    type: 'earthquake',
    lat: -9.3,
    lng: -78.8,
    year: 1970,
    magnitude: '7.9级',
    casualties: '约7万人死亡',
    description: '引发巨大雪崩，掩埋了云盖镇。',
    economicLoss: '约5亿美元（当时）'
  },
  {
    id: 'eq_armenia_1988',
    name: '亚美尼亚地震',
    country: '亚美尼亚',
    region: '斯皮塔克',
    type: 'earthquake',
    lat: 40.7,
    lng: 44.3,
    year: 1988,
    magnitude: '6.8级',
    casualties: '约2.5万人死亡',
    description: '苏联时期最严重的地震灾害。',
    economicLoss: '约140亿美元'
  },
  {
    id: 'eq_taiwan_1999',
    name: '集集地震',
    country: '中国台湾',
    region: '南投县',
    type: 'earthquake',
    lat: 23.9,
    lng: 120.8,
    year: 1999,
    magnitude: '7.6级',
    casualties: '约2400人死亡',
    description: '台湾20世纪最严重的地震。',
    economicLoss: '约140亿美元'
  },
  {
    id: 'flood_mozambique_2000',
    name: '莫桑比克洪水',
    country: '莫桑比克',
    region: '林波波河流域',
    type: 'flood',
    lat: -25.0,
    lng: 33.0,
    year: 2000,
    casualties: '约800人死亡',
    description: '非洲近年来最严重的洪灾之一。',
    economicLoss: '约4亿美元'
  }
];

// 灾害类型颜色配置
export const disasterTypeColors: Record<string, { color: string; bgColor: string; icon: string; name: string }> = {
  earthquake: { 
    color: '#ef4444', 
    bgColor: 'rgba(239, 68, 68, 0.25)', 
    icon: '🌋', 
    name: '地震' 
  },
  volcano: { 
    color: '#dc2626', 
    bgColor: 'rgba(220, 38, 38, 0.3)', 
    icon: '🌋', 
    name: '火山' 
  },
  landslide: { 
    color: '#f97316', 
    bgColor: 'rgba(249, 115, 22, 0.25)', 
    icon: '🏔️', 
    name: '滑坡/泥石流' 
  },
  flood: { 
    color: '#0ea5e9', 
    bgColor: 'rgba(14, 165, 233, 0.25)', 
    icon: '🌊', 
    name: '洪水' 
  },
  rainstorm: { 
    color: '#3b82f6', 
    bgColor: 'rgba(59, 130, 246, 0.25)', 
    icon: '🌧️', 
    name: '暴雨' 
  },
  hurricane: { 
    color: '#8b5cf6', 
    bgColor: 'rgba(139, 92, 246, 0.25)', 
    icon: '🌀', 
    name: '台风/飓风' 
  },
  fire: { 
    color: '#f59e0b', 
    bgColor: 'rgba(245, 158, 11, 0.25)', 
    icon: '🔥', 
    name: '火灾' 
  },
  heatwave: { 
    color: '#eab308', 
    bgColor: 'rgba(234, 179, 8, 0.25)', 
    icon: '☀️', 
    name: '高温' 
  },
  tsunami: { 
    color: '#06b6d4', 
    bgColor: 'rgba(6, 182, 212, 0.25)', 
    icon: '🌊', 
    name: '海啸' 
  },
};
