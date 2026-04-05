// 中国灾害案例共享数据（2008-2025年）
// 数据源统一，确保MapView和ChinaMap使用相同数据

export type DisasterType = 'earthquake' | 'landslide' | 'rainstorm' | 'fire' | 'heatwave' | 'flood' | 'freezing';

export interface ChinaDisaster {
  id: string;
  name: string;
  province: string;
  type: DisasterType;
  lat: number;
  lng: number;
  year: number;
  magnitude?: string;
  description?: string;
  casualties?: string;
  economicLoss?: string;
  secondaryDisaster?: string;
  lesson?: string;
  // SVG坐标（用于地图显示）
  posX?: number;
  posY?: number;
}

// 灾害颜色配置
export const disasterColors: Record<DisasterType, string> = {
  earthquake: '#ef4444',  // 红色 - 地震
  landslide: '#f97316',   // 橙色 - 滑坡
  rainstorm: '#3b82f6',   // 蓝色 - 暴雨
  fire: '#dc2626',        // 深红色 - 火灾
  heatwave: '#eab308',    // 黄色 - 高温
  flood: '#0ea5e9',       // 青色 - 洪水
  freezing: '#64748b',    // 灰色 - 冰冻
};

// 灾害类型名称
export const disasterTypeNames: Record<DisasterType, string> = {
  earthquake: '地震',
  landslide: '滑坡',
  rainstorm: '暴雨',
  fire: '火灾',
  heatwave: '高温',
  flood: '洪水',
  freezing: '冰冻',
};

// 中国灾害案例数据（2008-2025年，按年份从新到旧排序）
// 已修正数据，确保准确性
export const chinaDisasters: ChinaDisaster[] = [
  // 2025年
  {
    id: '1',
    name: '定日地震',
    province: '西藏',
    type: 'earthquake',
    lat: 28.3,
    lng: 87.1,
    year: 2025,
    magnitude: '6.8级',
    description: '2025年1月7日西藏定日县6.8级地震，震中位于珠峰自然保护区，造成重大人员伤亡。',
    casualties: '126人死亡，188人受伤',
    economicLoss: '约200亿元',
    secondaryDisaster: '雪崩、道路中断',
    lesson: '高原地震救援技术、应急物资储备、跨区域协调救援',
    posX: 25,
    posY: 50,
  },
  // 2024年
  {
    id: '2',
    name: '花莲地震',
    province: '台湾',
    type: 'earthquake',
    lat: 23.9,
    lng: 121.5,
    year: 2024,
    magnitude: '7.3级',
    description: '2024年4月3日台湾花莲7.3级地震，东部沿海地区受灾严重。',
    casualties: '18人死亡，1155人受伤',
    economicLoss: '约600亿元',
    secondaryDisaster: '山崩、桥梁倒塌',
    lesson: '建筑抗震设计、海啸预警、跨海峡救援合作',
    posX: 88,
    posY: 55,
  },
  {
    id: '3',
    name: '积石山地震',
    province: '甘肃',
    type: 'earthquake',
    lat: 35.7,
    lng: 102.8,
    year: 2024,
    magnitude: '6.2级',
    description: '2024年12月18日甘肃积石山县6.2级地震，凌晨突发造成重大伤亡。',
    casualties: '151人死亡，982人受伤',
    economicLoss: '约150亿元',
    secondaryDisaster: '山体滑坡、房屋倒塌',
    lesson: '农村建筑抗震、夜间地震预警、快速救援响应',
    posX: 42,
    posY: 33,
  },
  {
    id: '4',
    name: '全国高温',
    province: '多省',
    type: 'heatwave',
    lat: 32.0,
    lng: 110.0,
    year: 2024,
    magnitude: '极端高温',
    description: '2024年全国多地极端高温，气温突破历史极值。',
    casualties: '多地热射病病例',
    economicLoss: '约300亿元',
    secondaryDisaster: '干旱、电力紧张',
    lesson: '防暑降温措施、电力应急保障、脆弱群体保护',
    posX: 55,
    posY: 35,
  },
  // 2023年
  {
    id: '5',
    name: '京津冀暴雨',
    province: '河北',
    type: 'rainstorm',
    lat: 39.0,
    lng: 116.5,
    year: 2023,
    magnitude: '特大暴雨',
    description: '2023年台风杜苏芮引发京津冀特大暴雨，洪涝灾害严重。',
    casualties: '100余人死亡失踪',
    economicLoss: '约1500亿元',
    secondaryDisaster: '山洪、城市内涝',
    lesson: '流域防洪协调、蓄滞洪区管理、暴雨预警响应',
    posX: 62,
    posY: 23,
  },
  // 2022年
  {
    id: '6',
    name: '川渝高温',
    province: '重庆',
    type: 'heatwave',
    lat: 29.6,
    lng: 106.5,
    year: 2022,
    magnitude: '极端高温',
    description: '2022年川渝地区极端高温，多地气温突破45°C。',
    casualties: '多人热射病死亡',
    economicLoss: '约500亿元',
    secondaryDisaster: '干旱、森林火险',
    lesson: '极端高温应对、森林防火体系、电力保障',
    posX: 48,
    posY: 45,
  },
  {
    id: '7',
    name: '重庆山火',
    province: '重庆',
    type: 'fire',
    lat: 29.8,
    lng: 106.8,
    year: 2022,
    magnitude: '重大森林火灾',
    description: '2022年极端高温引发重庆多起山火，扑救难度极大。',
    casualties: '多人伤亡',
    economicLoss: '约80亿元',
    secondaryDisaster: '空气污染、生态破坏',
    lesson: '森林火灾预防、多方协同灭火、志愿者组织',
    posX: 50,
    posY: 46,
  },
  // 2021年
  {
    id: '8',
    name: '郑州暴雨',
    province: '河南',
    type: 'rainstorm',
    lat: 34.7,
    lng: 113.6,
    year: 2021,
    magnitude: '特大暴雨',
    description: '2021年7月郑州特大暴雨，小时降雨量创历史记录。',
    casualties: '398人死亡失踪',
    economicLoss: '约1200亿元',
    secondaryDisaster: '城市内涝、地铁淹水',
    lesson: '城市排水系统、应急避险场所、自救互救技能',
    posX: 60,
    posY: 32,
  },
  {
    id: '28',
    name: '山西洪涝',
    province: '山西',
    type: 'flood',
    lat: 35.5,
    lng: 111.5,
    year: 2021,
    magnitude: '特大秋汛',
    description: '2021年10月山西特大秋汛洪涝，历史罕见的北方秋汛灾害。',
    casualties: '15人死亡',
    economicLoss: '约50亿元',
    secondaryDisaster: '山洪、农田淹没',
    lesson: '北方秋汛防范、水库调度、农田排涝',
    posX: 58,
    posY: 28,
  },
  // 2020年
  {
    id: '9',
    name: '长江洪涝',
    province: '多省',
    type: 'flood',
    lat: 30.5,
    lng: 114.3,
    year: 2020,
    magnitude: '特大洪水',
    description: '2020年长江流域特大洪涝灾害，多省受灾严重。',
    casualties: '200余人死亡失踪',
    economicLoss: '约2000亿元',
    secondaryDisaster: '山洪、泥石流',
    lesson: '流域防洪工程、预警响应机制、群众转移安置',
    posX: 55,
    posY: 40,
  },
  {
    id: '29',
    name: '伽师地震',
    province: '新疆',
    type: 'earthquake',
    lat: 39.8,
    lng: 77.3,
    year: 2020,
    magnitude: '6.4级',
    description: '2020年1月新疆伽师县6.4级地震，西北地区典型地震灾害。',
    casualties: '1人死亡，数十人受伤',
    economicLoss: '约12亿元',
    secondaryDisaster: '房屋倒塌、道路损毁',
    lesson: '西北地区建筑抗震、地震应急响应、少数民族地区救援',
    posX: 20,
    posY: 25,
  },
  // 2019年
  {
    id: '10',
    name: '凉山火灾',
    province: '四川',
    type: 'fire',
    lat: 27.9,
    lng: 102.3,
    year: 2019,
    magnitude: '重大森林火灾',
    description: '2019年凉山州木里县重大森林火灾，扑火人员牺牲。',
    casualties: '31人牺牲',
    economicLoss: '约20亿元',
    secondaryDisaster: '植被破坏、水土流失',
    lesson: '专业扑火队伍建设、火场安全规范、风险评估',
    posX: 45,
    posY: 48,
  },
  {
    id: '25',
    name: '台风利奇马',
    province: '浙江',
    type: 'rainstorm',
    lat: 28.3,
    lng: 121.4,
    year: 2019,
    magnitude: '超强台风',
    description: '2019年8月超强台风"利奇马"登陆浙江温岭，造成严重洪涝灾害。',
    casualties: '56人死亡，14人失踪',
    economicLoss: '约537亿元',
    secondaryDisaster: '洪涝、山洪、泥石流',
    lesson: '台风预警机制、山区防洪、跨省协调救援',
    posX: 74,
    posY: 46,
  },
  // 2018年
  {
    id: '23',
    name: '台风山竹',
    province: '广东',
    type: 'rainstorm',
    lat: 22.0,
    lng: 112.8,
    year: 2018,
    magnitude: '超强台风',
    description: '2018年9月超强台风"山竹"登陆广东台山，是1979年以来影响华南最强的台风。',
    casualties: '6人死亡，多人受伤',
    economicLoss: '约142亿元',
    secondaryDisaster: '风暴潮、城市内涝',
    lesson: '台风预警响应、沿海防护工程、城市排水系统',
    posX: 68,
    posY: 55,
  },
  // 2017年
  {
    id: '11',
    name: '九寨沟地震',
    province: '四川',
    type: 'earthquake',
    lat: 33.3,
    lng: 103.9,
    year: 2017,
    magnitude: '7.0级',
    description: '2017年九寨沟7.0级地震，著名景区受灾严重。',
    casualties: '25人死亡，525人受伤',
    economicLoss: '约150亿元',
    secondaryDisaster: '滑坡、景点损毁',
    lesson: '景区应急疏散、游客安全保障、灾后重建',
    posX: 43,
    posY: 38,
  },
  {
    id: '12',
    name: '茂县滑坡',
    province: '四川',
    type: 'landslide',
    lat: 31.7,
    lng: 103.9,
    year: 2017,
    magnitude: '特大山体滑坡',
    description: '2017年茂县新磨村特大山体滑坡，整村被埋。',
    casualties: '83人死亡失踪',
    economicLoss: '约15亿元',
    secondaryDisaster: '河道堵塞',
    lesson: '地质灾害监测、危险区域识别、早期预警',
    posX: 44,
    posY: 40,
  },
  // 2016年
  {
    id: '13',
    name: '长江洪涝',
    province: '湖北',
    type: 'flood',
    lat: 30.6,
    lng: 114.3,
    year: 2016,
    magnitude: '特大洪水',
    description: '2016年长江中下游特大洪涝，多省份受灾。',
    casualties: '200余人死亡',
    economicLoss: '约1500亿元',
    secondaryDisaster: '城市内涝、农田淹没',
    lesson: '城市防洪排涝、蓄滞洪区运用、保险保障',
    posX: 55,
    posY: 38,
  },
  {
    id: '24',
    name: '台风莫兰蒂',
    province: '福建',
    type: 'rainstorm',
    lat: 24.5,
    lng: 118.3,
    year: 2016,
    magnitude: '超强台风',
    description: '2016年9月超强台风"莫兰蒂"登陆福建厦门，是1949年以来登陆福建最强的台风。',
    casualties: '28人死亡，多人受伤',
    economicLoss: '约120亿元',
    secondaryDisaster: '城市内涝、建筑损毁',
    lesson: '台风防御体系、沿海建筑抗风、应急疏散预案',
    posX: 72,
    posY: 52,
  },
  // 2015年
  {
    id: '14',
    name: '天津港爆炸',
    province: '天津',
    type: 'fire',
    lat: 39.1,
    lng: 117.2,
    year: 2015,
    magnitude: '特别重大爆炸',
    description: '2015年天津港危化品仓库特别重大火灾爆炸事故。',
    casualties: '173人死亡',
    economicLoss: '约100亿元',
    secondaryDisaster: '环境污染、建筑损毁',
    lesson: '危化品管理、安全距离规划、应急响应机制',
    posX: 68,
    posY: 22,
  },
  {
    id: '15',
    name: '山阳滑坡',
    province: '陕西',
    type: 'landslide',
    lat: 33.5,
    lng: 109.9,
    year: 2015,
    magnitude: '大型山体滑坡',
    description: '2015年陕西山阳县山体滑坡，矿山地质灾害。',
    casualties: '8人死亡失踪',
    economicLoss: '约5亿元',
    secondaryDisaster: '矿区破坏',
    lesson: '矿山安全监管、边坡稳定性监测、隐患排查',
    posX: 52,
    posY: 33,
  },
  // 2014年
  {
    id: '22',
    name: '昭通地震',
    province: '云南',
    type: 'earthquake',
    lat: 27.2,
    lng: 103.5,
    year: 2014,
    magnitude: '6.5级',
    description: '2014年8月3日云南昭通鲁甸县6.5级地震，震源深度12公里。',
    casualties: '617人死亡，3143人受伤',
    economicLoss: '约200亿元',
    secondaryDisaster: '山体滑坡、堰塞湖',
    lesson: '农村建筑抗震、地震预警系统、山区救援协调',
    posX: 48,
    posY: 48,
  },
  {
    id: '26',
    name: '台风威马逊',
    province: '海南',
    type: 'rainstorm',
    lat: 20.0,
    lng: 110.8,
    year: 2014,
    magnitude: '超强台风',
    description: '2014年7月超强台风"威马逊"登陆海南文昌，是1949年以来登陆中国最强的台风。',
    casualties: '88人死亡，18人失踪',
    economicLoss: '约446亿元',
    secondaryDisaster: '风暴潮、城市内涝',
    lesson: '超强台风防御、海岛基础设施、应急避难场所',
    posX: 63,
    posY: 62,
  },
  // 2013年
  {
    id: '16',
    name: '雅安地震',
    province: '四川',
    type: 'earthquake',
    lat: 30.3,
    lng: 103.0,
    year: 2013,
    magnitude: '7.0级',
    description: '2013年雅安芦山县7.0级地震，受灾人口众多。',
    casualties: '196人死亡，11470人受伤',
    economicLoss: '约500亿元',
    secondaryDisaster: '山体滑坡、道路中断',
    lesson: '建筑抗震加固、应急物资储备、灾后重建经验',
    posX: 45,
    posY: 42,
  },
  // 2012年
  {
    id: '17',
    name: '北京暴雨',
    province: '北京',
    type: 'rainstorm',
    lat: 39.9,
    lng: 116.4,
    year: 2012,
    magnitude: '特大暴雨',
    description: '2012年北京"7·21"特大暴雨，城市内涝严重。',
    casualties: '79人死亡',
    economicLoss: '约160亿元',
    secondaryDisaster: '城市内涝、交通瘫痪',
    lesson: '城市排水系统升级、应急响应机制、公众防灾意识',
    posX: 65,
    posY: 22,
  },
  // 2010年
  {
    id: '18',
    name: '舟曲泥石流',
    province: '甘肃',
    type: 'landslide',
    lat: 33.8,
    lng: 104.4,
    year: 2010,
    magnitude: '特大泥石流',
    description: '2010年舟曲特大泥石流灾害，县城遭受重创。',
    casualties: '1765人死亡失踪',
    economicLoss: '约40亿元',
    secondaryDisaster: '堰塞湖、河道堵塞',
    lesson: '地质灾害监测、早期预警系统、避险路线规划',
    posX: 43,
    posY: 33,
  },
  {
    id: '19',
    name: '玉树地震',
    province: '青海',
    type: 'earthquake',
    lat: 33.0,
    lng: 96.8,
    year: 2010,
    magnitude: '7.1级',
    description: '2010年玉树7.1级地震，高原救援难度大。',
    casualties: '2698人死亡，270人失踪',
    economicLoss: '约800亿元',
    secondaryDisaster: '山体滑坡、道路中断',
    lesson: '高原救援技术、物资调配体系、灾后重建经验',
    posX: 33,
    posY: 35,
  },
  {
    id: '27',
    name: '关岭滑坡',
    province: '贵州',
    type: 'landslide',
    lat: 25.8,
    lng: 105.5,
    year: 2010,
    magnitude: '特大山体滑坡',
    description: '2010年6月贵州关岭县岗乌镇特大山体滑坡，喀斯特地貌典型地质灾害。',
    casualties: '99人死亡失踪',
    economicLoss: '约10亿元',
    secondaryDisaster: '泥石流、河道堵塞',
    lesson: '喀斯特地貌监测、滑坡预警、危险区域识别',
    posX: 50,
    posY: 50,
  },
  // 2008年
  {
    id: '20',
    name: '汶川地震',
    province: '四川',
    type: 'earthquake',
    lat: 31.0,
    lng: 103.4,
    year: 2008,
    magnitude: '8.0级',
    description: '2008年汶川8.0级特大地震，新中国成立以来破坏性最强。',
    casualties: '69227人死亡，17923人失踪',
    economicLoss: '8451亿元',
    secondaryDisaster: '滑坡、泥石流、堰塞湖',
    lesson: '地震预警系统建设、建筑抗震设计、应急疏散演练',
    posX: 44,
    posY: 38,
  },
  {
    id: '21',
    name: '南方冰灾',
    province: '湖南',
    type: 'freezing',
    lat: 28.2,
    lng: 112.9,
    year: 2008,
    magnitude: '特大冰冻灾害',
    description: '2008年南方特大低温雨雪冰冻灾害，交通电力中断。',
    casualties: '129人死亡',
    economicLoss: '约1500亿元',
    secondaryDisaster: '交通瘫痪、电力中断',
    lesson: '极端天气应对、电网抗冰设计、应急物资储备',
    posX: 55,
    posY: 43,
  },
];

// 获取所有有灾害的年份（从新到旧）
export function getDisasterYears(): number[] {
  const years = new Set(chinaDisasters.map(d => d.year));
  return Array.from(years).sort((a, b) => b - a);
}

// 根据年份筛选灾害
export function filterDisastersByYear(year: number | null): ChinaDisaster[] {
  if (!year) return chinaDisasters;
  return chinaDisasters.filter(d => d.year === year);
}

// 根据类型筛选灾害
export function filterDisastersByType(type: DisasterType | null): ChinaDisaster[] {
  if (!type) return chinaDisasters;
  return chinaDisasters.filter(d => d.type === type);
}

// 根据省份筛选灾害
export function filterDisastersByProvince(province: string): ChinaDisaster[] {
  return chinaDisasters.filter(d => d.province === province || d.province === '多省');
}

// 获取灾害统计信息
export function getDisasterStats() {
  const typeCount: Record<DisasterType, number> = {
    earthquake: 0,
    landslide: 0,
    rainstorm: 0,
    fire: 0,
    heatwave: 0,
    flood: 0,
    freezing: 0,
  };

  chinaDisasters.forEach(d => {
    typeCount[d.type]++;
  });

  return {
    total: chinaDisasters.length,
    byType: typeCount,
    years: getDisasterYears(),
  };
}
