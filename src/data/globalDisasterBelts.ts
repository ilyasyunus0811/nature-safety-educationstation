// 全球灾害带数据 - 使用平滑贝塞尔曲线定义

export interface GlobalDisasterBelt {
  id: string;
  name: string;
  nameEn: string;
  type: 'earthquake' | 'volcano' | 'flood' | 'fire' | 'hurricane' | 'heatwave';
  riskLevel: 'high' | 'medium';
  description: string;
  countries: string[];
  // SVG path 使用贝塞尔曲线创建平滑轮廓
  path: string;
}

// 全球主要灾害带
export const globalDisasterBelts: GlobalDisasterBelt[] = [
  // ========== 地震带 ==========
  {
    id: 'belt_pacific_fire',
    name: '环太平洋地震火山带',
    nameEn: 'Ring of Fire',
    type: 'earthquake',
    riskLevel: 'high',
    description: '环绕太平洋的地震和火山活动带，全球约90%的地震发生于此，包括日本、智利、美国西海岸、印尼等地区。',
    countries: '日本、智利、美国、印尼、菲律宾、新西兰、墨西哥、秘鲁',
    // 环太平洋带 - 从日本顺时针绕太平洋
    path: `
      M 170,65 Q 175,55 178,48 Q 180,40 175,32 Q 168,22 158,18
      Q 145,15 130,20 Q 115,28 105,40 Q 98,52 100,65
      Q 102,78 95,90 Q 88,102 78,110 Q 68,118 55,122
      Q 42,126 30,122 Q 18,118 12,108 Q 8,98 15,88
      Q 25,78 40,75 Q 55,72 70,78 Q 85,85 100,88
      Q 118,90 135,85 Q 152,78 165,72 Q 172,68 170,65 Z
    `
  },
  {
    id: 'belt_alpine_himalayan',
    name: '地中海-喜马拉雅地震带',
    nameEn: 'Alpine-Himalayan Belt',
    type: 'earthquake',
    riskLevel: 'high',
    description: '从地中海经土耳其、伊朗、巴基斯坦到喜马拉雅山脉的地震带，是第二大地震活跃区。',
    countries: '土耳其、伊朗、巴基斯坦、印度、尼泊尔、中国、意大利、希腊',
    // 从地中海到喜马拉雅的带状区域
    path: `
      M 48,45 Q 55,42 62,48 Q 70,52 78,48 Q 88,42 95,50
      Q 100,58 102,68 Q 98,78 90,82 Q 82,85 75,80
      Q 68,75 62,78 Q 55,82 48,78 Q 40,72 38,62
      Q 38,52 45,47 Q 46,46 48,45 Z
    `
  },
  {
    id: 'belt_mid_atlantic',
    name: '大西洋中脊地震带',
    nameEn: 'Mid-Atlantic Ridge',
    type: 'earthquake',
    riskLevel: 'medium',
    description: '纵贯大西洋的海底山脉，是板块分离边界，地震和火山活动频繁。',
    countries: '冰岛、亚速尔群岛、圣赫勒拿岛',
    // 大西洋中脊 - 纵向带
    path: `
      M 45,8 Q 50,18 48,32 Q 46,45 48,58 Q 50,72 46,85
      Q 42,95 48,105 Q 52,115 46,125 Q 42,132 46,138
      Q 50,135 52,125 Q 54,115 50,105 Q 48,95 52,85
      Q 55,72 52,58 Q 50,45 52,32 Q 54,18 50,8 Q 48,6 45,8 Z
    `
  },

  // ========== 火山带 ==========
  {
    id: 'belt_pacific_volcano',
    name: '环太平洋火山带',
    nameEn: 'Pacific Volcanic Belt',
    type: 'volcano',
    riskLevel: 'high',
    description: '全球最活跃的火山分布带，包括约452座活火山，占全球活火山的75%以上。',
    countries: '日本、印尼、菲律宾、美国、智利、墨西哥、意大利',
    path: `
      M 155,55 Q 162,50 168,55 Q 172,62 170,72
      Q 165,82 155,88 Q 145,92 135,88 Q 125,82 120,75
      Q 115,68 122,60 Q 130,52 142,50 Q 150,50 155,55 Z
    `
  },

  // ========== 洪水带 ==========
  {
    id: 'belt_asian_monsoon',
    name: '亚洲季风洪涝带',
    nameEn: 'Asian Monsoon Flood Belt',
    type: 'flood',
    riskLevel: 'high',
    description: '受季风影响，夏季降雨集中，包括中国、印度、孟加拉国等人口稠密地区。',
    countries: '中国、印度、孟加拉国、巴基斯坦、尼泊尔、越南、泰国',
    path: `
      M 75,42 Q 95,38 110,50 Q 118,62 112,78
      Q 102,88 88,85 Q 75,80 68,70 Q 62,58 70,48 Q 72,44 75,42 Z
    `
  },
  {
    id: 'belt_european_flood',
    name: '欧洲河流洪涝带',
    nameEn: 'European River Flood Belt',
    type: 'flood',
    riskLevel: 'medium',
    description: '莱茵河、多瑙河等主要河流流域，近年来极端降雨事件增加。',
    countries: '德国、法国、荷兰、比利时、奥地利、匈牙利',
    path: `
      M 42,28 Q 52,25 58,32 Q 62,42 55,52
      Q 48,60 40,58 Q 32,52 35,42 Q 38,32 42,28 Z
    `
  },
  {
    id: 'belt_mississippi_flood',
    name: '密西西比河流域洪涝带',
    nameEn: 'Mississippi Flood Belt',
    type: 'flood',
    riskLevel: 'medium',
    description: '北美最大河流系统，历史上多次发生特大洪水。',
    countries: '美国',
    path: `
      M 22,32 Q 28,30 32,38 Q 34,48 28,58
      Q 22,68 18,62 Q 15,52 18,42 Q 20,34 22,32 Z
    `
  },

  // ========== 台风/飓风带 ==========
  {
    id: 'belt_west_pacific_typhoon',
    name: '西北太平洋台风带',
    nameEn: 'Western Pacific Typhoon Belt',
    type: 'hurricane',
    riskLevel: 'high',
    description: '全球台风最活跃的区域，约占全球热带气旋的1/3，影响东亚和东南亚地区。',
    countries: '菲律宾、日本、韩国、中国、越南',
    path: `
      M 125,50 Q 145,42 158,55 Q 165,72 155,88
      Q 142,98 125,95 Q 110,88 108,72 Q 108,58 118,48 Q 122,46 125,50 Z
    `
  },
  {
    id: 'belt_atlantic_hurricane',
    name: '大西洋飓风带',
    nameEn: 'Atlantic Hurricane Belt',
    type: 'hurricane',
    riskLevel: 'high',
    description: '北大西洋热带气旋多发区，影响美国东南部、加勒比海和中美洲。',
    countries: '美国、古巴、海地、多米尼加、波多黎各、墨西哥',
    path: `
      M 35,52 Q 50,48 62,58 Q 68,72 58,88
      Q 45,95 32,90 Q 22,82 25,68 Q 28,56 35,52 Z
    `
  },
  {
    id: 'belt_indian_cyclone',
    name: '印度洋气旋带',
    nameEn: 'Indian Ocean Cyclone Belt',
    type: 'hurricane',
    riskLevel: 'high',
    description: '孟加拉湾和阿拉伯海热带气旋多发区，历史上造成重大人员伤亡。',
    countries: '印度、孟加拉国、缅甸、斯里兰卡、阿曼',
    path: `
      M 70,58 Q 85,52 98,62 Q 105,78 95,92
      Q 82,100 68,95 Q 58,85 62,72 Q 65,62 70,58 Z
    `
  },

  // ========== 森林火灾带 ==========
  {
    id: 'belt_mediterranean_fire',
    name: '地中海林火带',
    nameEn: 'Mediterranean Fire Belt',
    type: 'fire',
    riskLevel: 'high',
    description: '夏季炎热干燥，森林火灾频发，影响地中海沿岸国家。',
    countries: '西班牙、葡萄牙、意大利、希腊、土耳其、法国',
    path: `
      M 40,42 Q 52,38 62,45 Q 68,55 58,62
      Q 48,68 38,62 Q 32,55 36,48 Q 38,44 40,42 Z
    `
  },
  {
    id: 'belt_california_fire',
    name: '加州林火带',
    nameEn: 'California Fire Belt',
    type: 'fire',
    riskLevel: 'high',
    description: '美国加州夏季干旱多风，近年来森林火灾日益严重。',
    countries: '美国',
    path: `
      M 10,35 Q 18,32 22,42 Q 24,52 18,58
      Q 12,62 8,55 Q 5,48 8,40 Q 10,36 10,35 Z
    `
  },
  {
    id: 'belt_australian_fire',
    name: '澳大利亚林火带',
    nameEn: 'Australian Fire Belt',
    type: 'fire',
    riskLevel: 'high',
    description: '澳大利亚东南部夏季高温干旱，是林火高发区。',
    countries: '澳大利亚',
    path: `
      M 155,115 Q 170,110 178,122 Q 180,138 168,148
      Q 152,152 145,142 Q 142,130 150,118 Q 152,113 155,115 Z
    `
  },
  {
    id: 'belt_siberia_fire',
    name: '西伯利亚林火带',
    nameEn: 'Siberian Fire Belt',
    type: 'fire',
    riskLevel: 'medium',
    description: '俄罗斯西伯利亚地区夏季森林火灾频发，影响范围广。',
    countries: '俄罗斯',
    path: `
      M 85,22 Q 110,18 135,28 Q 145,42 132,55
      Q 115,62 95,55 Q 78,45 82,32 Q 84,25 85,22 Z
    `
  },

  // ========== 高温热浪带 ==========
  {
    id: 'belt_european_heatwave',
    name: '欧洲热浪带',
    nameEn: 'European Heatwave Belt',
    type: 'heatwave',
    riskLevel: 'high',
    description: '近年来欧洲夏季极端高温事件频发，影响公共健康和农业。',
    countries: '法国、德国、西班牙、意大利、英国',
    path: `
      M 38,32 Q 52,28 62,38 Q 68,50 58,60
      Q 48,68 38,62 Q 28,52 32,42 Q 35,35 38,32 Z
    `
  },
  {
    id: 'belt_south_asia_heat',
    name: '南亚高温带',
    nameEn: 'South Asian Heat Belt',
    type: 'heatwave',
    riskLevel: 'high',
    description: '印度次大陆夏季极端高温，威胁数亿人口健康。',
    countries: '印度、巴基斯坦、孟加拉国',
    path: `
      M 75,52 Q 92,48 105,60 Q 108,78 95,88
      Q 78,92 68,82 Q 62,68 72,55 Q 74,52 75,52 Z
    `
  },
  {
    id: 'belt_middle_east_heat',
    name: '中东高温带',
    nameEn: 'Middle East Heat Belt',
    type: 'heatwave',
    riskLevel: 'medium',
    description: '沙漠气候夏季极端高温，部分地区气温可达50°C以上。',
    countries: '沙特阿拉伯、伊朗、伊拉克、科威特、阿联酋',
    path: `
      M 58,48 Q 72,45 82,55 Q 85,68 75,78
      Q 62,82 55,72 Q 52,60 56,52 Q 57,50 58,48 Z
    `
  }
];

// 风险等级颜色配置
export const beltRiskColors: Record<string, { 
  bg: string; 
  border: string; 
  text: string;
  glow: string;
}> = {
  high: { 
    bg: 'rgba(239, 68, 68, 0.2)', 
    border: 'rgba(239, 68, 68, 0.5)', 
    text: 'text-red-600',
    glow: 'rgba(239, 68, 68, 0.35)'
  },
  medium: { 
    bg: 'rgba(251, 191, 36, 0.18)', 
    border: 'rgba(251, 191, 36, 0.45)', 
    text: 'text-amber-600',
    glow: 'rgba(251, 191, 36, 0.28)'
  },
};

// 灾害类型与灾害带颜色映射
export const beltTypeColors: Record<string, { 
  bg: string; 
  border: string;
  glow: string;
}> = {
  earthquake: { 
    bg: 'rgba(239, 68, 68, 0.22)', 
    border: 'rgba(239, 68, 68, 0.5)',
    glow: 'rgba(239, 68, 68, 0.35)'
  },
  volcano: { 
    bg: 'rgba(220, 38, 38, 0.25)', 
    border: 'rgba(220, 38, 38, 0.55)',
    glow: 'rgba(220, 38, 38, 0.4)'
  },
  flood: { 
    bg: 'rgba(14, 165, 233, 0.2)', 
    border: 'rgba(14, 165, 233, 0.45)',
    glow: 'rgba(14, 165, 233, 0.3)'
  },
  fire: { 
    bg: 'rgba(245, 158, 11, 0.22)', 
    border: 'rgba(245, 158, 11, 0.5)',
    glow: 'rgba(245, 158, 11, 0.35)'
  },
  hurricane: { 
    bg: 'rgba(139, 92, 246, 0.2)', 
    border: 'rgba(139, 92, 246, 0.45)',
    glow: 'rgba(139, 92, 246, 0.3)'
  },
  heatwave: { 
    bg: 'rgba(234, 179, 8, 0.2)', 
    border: 'rgba(234, 179, 8, 0.45)',
    glow: 'rgba(234, 179, 8, 0.3)'
  },
};
