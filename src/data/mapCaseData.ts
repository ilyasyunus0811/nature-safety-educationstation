// 地图案例数据存储
// 使用 localStorage 持久化存储

export interface MapCase {
  id: string;
  name: string;
  type: string;
  lat: number;
  lng: number;
  description: string;
  details: string;
  knowledgePoint: string;
  active: boolean;
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'map-cases-data';

// 默认案例数据
const defaultCases: MapCase[] = [
  {
    id: '1',
    name: '汶川地震',
    type: '地震',
    lat: 31.0,
    lng: 103.4,
    description: '2008年汶川大地震，震级8.0级',
    details: '2008年5月12日14时28分，四川省汶川县发生里氏8.0级特大地震。地震造成69227人遇难，17923人失踪，374643人受伤，直接经济损失8451亿元。',
    knowledgePoint: '敬畏生命与价值抉择',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '2',
    name: '唐山地震',
    type: '地震',
    lat: 39.6,
    lng: 118.2,
    description: '1976年唐山地震，震级7.8级',
    details: '1976年7月28日3时42分，河北省唐山市发生里氏7.8级地震。地震造成24.2万人死亡，16.4万人重伤。',
    knowledgePoint: '生命韧性与互助精神',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '3',
    name: '北京暴雨',
    type: '暴雨',
    lat: 39.9,
    lng: 116.4,
    description: '2012年北京特大暴雨',
    details: '2012年7月21日至22日，北京遭遇特大暴雨，平均降雨量164毫米，最大降雨量519毫米。造成79人死亡，经济损失116.4亿元。',
    knowledgePoint: '珍爱生命与社会贡献',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '4',
    name: '郑州暴雨',
    type: '暴雨',
    lat: 34.7,
    lng: 113.6,
    description: '2021年郑州特大暴雨',
    details: '2021年7月20日，郑州市遭遇历史罕见特大暴雨，一小时降雨量达201.9毫米，打破中国大陆小时降雨量纪录。造成重大人员伤亡和财产损失。',
    knowledgePoint: '珍爱生命与城市内涝应对',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '5',
    name: '天津港火灾',
    type: '火灾',
    lat: 39.1,
    lng: 117.2,
    description: '2015年天津港火灾爆炸',
    details: '2015年8月12日，天津港危险品仓库发生火灾爆炸事故，造成173人死亡、797人受伤。',
    knowledgePoint: '科学避险与安全意识',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '6',
    name: '大兴安岭火灾',
    type: '火灾',
    lat: 51.7,
    lng: 124.8,
    description: '1987年大兴安岭特大森林火灾',
    details: '1987年5月6日至6月2日，大兴安岭发生特大森林火灾，过火面积101万公顷，烧毁木材85.3万立方米。',
    knowledgePoint: '逆境自强与团结协作',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '7',
    name: '舟曲泥石流',
    type: '泥石流',
    lat: 34.0,
    lng: 104.4,
    description: '2010年甘肃舟曲特大泥石流',
    details: '2010年8月8日，甘肃省舟曲县发生特大泥石流灾害，造成1765人死亡失踪。',
    knowledgePoint: '预警意识与避险能力',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '8',
    name: '深圳滑坡',
    type: '滑坡',
    lat: 22.6,
    lng: 114.1,
    description: '2015年深圳光明新区滑坡',
    details: '2015年12月20日，深圳市光明新区发生滑坡事故，73人死亡，4人失踪。',
    knowledgePoint: '安全意识与风险识别',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '9',
    name: '长江流域洪水',
    type: '洪水',
    lat: 30.5,
    lng: 114.3,
    description: '1998年长江特大洪水',
    details: '1998年夏季，长江流域发生特大洪水，受灾人口超过1亿人，直接经济损失约2000亿元。',
    knowledgePoint: '抗洪精神与责任担当',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: '10',
    name: '南方高温',
    type: '高温',
    lat: 28.2,
    lng: 112.9,
    description: '2022年南方极端高温',
    details: '2022年夏季，中国南方遭遇历史罕见高温干旱，多地气温突破历史极值，持续时间长达70余天。',
    knowledgePoint: '关爱生命与气候适应',
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now()
  }
];

// 获取所有案例
export function getMapCases(): MapCase[] {
  if (typeof window === 'undefined') return defaultCases;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load map cases:', e);
  }

  // 首次使用，保存默认数据
  saveMapCases(defaultCases);
  return defaultCases;
}

// 保存案例
export function saveMapCases(cases: MapCase[]): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  } catch (e) {
    console.error('Failed to save map cases:', e);
  }
}

// 获取单个案例
export function getMapCase(id: string): MapCase | undefined {
  const cases = getMapCases();
  return cases.find(c => c.id === id);
}

// 添加案例
export function addMapCase(caseData: Omit<MapCase, 'id' | 'createdAt' | 'updatedAt'>): MapCase {
  const cases = getMapCases();
  const newCase: MapCase = {
    ...caseData,
    id: Date.now().toString(),
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  cases.push(newCase);
  saveMapCases(cases);
  return newCase;
}

// 更新案例
export function updateMapCase(id: string, updates: Partial<MapCase>): MapCase | undefined {
  const cases = getMapCases();
  const index = cases.findIndex(c => c.id === id);
  if (index === -1) return undefined;

  cases[index] = {
    ...cases[index],
    ...updates,
    updatedAt: Date.now()
  };
  saveMapCases(cases);
  return cases[index];
}

// 删除案例
export function deleteMapCase(id: string): boolean {
  const cases = getMapCases();
  const index = cases.findIndex(c => c.id === id);
  if (index === -1) return false;

  cases.splice(index, 1);
  saveMapCases(cases);
  return true;
}

// 获取活跃案例
export function getActiveMapCases(): MapCase[] {
  return getMapCases().filter(c => c.active);
}

// 获取案例类型统计
export function getCaseTypeStats(): Record<string, number> {
  const cases = getActiveMapCases();
  return cases.reduce((acc, c) => {
    acc[c.type] = (acc[c.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}
