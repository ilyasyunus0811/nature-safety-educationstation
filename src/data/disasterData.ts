import { DisasterInfo, CausalChainGame } from '@/types';

// 默认灾害科普数据
export const defaultDisasterInfo: DisasterInfo[] = [
  {
    id: 'volcano',
    name: '火山爆发',
    icon: '🌋',
    image: '/images/volcano.jpg',
    cause: '地球内部高温岩浆在压力作用下冲破地壳，喷发出熔岩、火山灰和气体。主要发生在板块交界处，如环太平洋火山带。',
    characteristics: '喷发剧烈，释放大量热量和有毒气体；熔岩流动速度较慢但破坏力强；火山灰可影响大范围区域气候。',
    prevention: '远离火山活动区域；关注火山预警信息；准备防护口罩和应急物资；喷发时向上风向撤离。',
    relatedScenario: undefined,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'earthquake',
    name: '地震',
    icon: '🏫',
    image: '/images/earthquake.jpg',
    cause: '地壳板块运动导致岩层断裂，释放巨大能量产生地震波。主要发生在板块边界和断裂带附近。',
    characteristics: '突发性强，预警时间短；破坏范围广，可引发海啸、滑坡等次生灾害；主震后常有余震。',
    prevention: '学习"伏地、遮挡、手抓牢"原则；提前固定家具；准备应急包；参加地震演练。',
    relatedScenario: 'earthquake',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'typhoon',
    name: '台风',
    icon: '🌀',
    image: '/images/typhoon.jpg',
    cause: '热带海洋上空湿热空气上升，形成低气压涡旋，在地球自转偏向力作用下旋转增强。',
    characteristics: '路径可预测，有一定预警时间；带来强风、暴雨和风暴潮；影响范围大，持续时间长。',
    prevention: '关注气象预警；加固门窗和室外物品；储备食物和水；避免外出；远离海边和低洼地区。',
    relatedScenario: 'rainstorm',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'landslide',
    name: '山体滑坡',
    icon: '🏔️',
    image: '/images/landslide.jpg',
    cause: '长时间降雨或地震导致山体土石饱和松动，在重力作用下沿斜坡下滑。人类活动如过度开采也会诱发。',
    characteristics: '发生突然，破坏力强；常与暴雨、地震相伴；多发生在山区道路和居民点附近。',
    prevention: '避免在陡坡下建房；暴雨期间远离山体；注意观察裂缝和异常声响；发现征兆立即撤离。',
    relatedScenario: 'landslide',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'flood',
    name: '洪水',
    icon: '🌊',
    image: '/images/flood.jpg',
    cause: '持续暴雨、冰雪融化或水库溃坝导致河流水位暴涨，超出河道泄洪能力，淹没周边地区。',
    characteristics: '影响范围广，持续时间长；可引发泥石流、传染病等次生灾害；对农业和基础设施破坏严重。',
    prevention: '关注洪水预警；准备应急物资和救生设备；向高处转移；避免涉水行走；注意饮水卫生。',
    relatedScenario: 'rainstorm',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'fire',
    name: '森林火灾',
    icon: '🔥',
    image: '/images/wildfire.jpg',
    cause: '自然原因（雷电）或人为因素（烟头、烧荒）引燃森林可燃物，在风力作用下迅速蔓延。',
    characteristics: '蔓延速度快，难以控制；产生大量浓烟和有害气体；可造成生态灾难和财产损失。',
    prevention: '禁止野外用火；发现火情立即报警；火灾时逆风逃生；用湿毛巾捂住口鼻。',
    relatedScenario: 'fire',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'heatwave',
    name: '高温热浪',
    icon: '☀️',
    image: '/images/heatwave.jpg',
    cause: '大气环流异常导致高温天气持续，全球气候变暖使热浪频发且强度增加。',
    characteristics: '持续时间长，影响范围广；可引发中暑、脱水等健康问题；增加用电负荷。',
    prevention: '减少户外活动；保持室内通风降温；多喝水避免中暑；关注老人和儿童。',
    relatedScenario: 'heatwave',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'tsunami',
    name: '海啸',
    icon: '🌊',
    image: '/images/tsunami.jpg',
    cause: '海底地震、火山爆发或海底滑坡引起海水剧烈波动，形成巨大海浪向沿海地区冲击。',
    characteristics: '传播速度快，跨洋传播；登陆时浪高可达数十米；破坏力极强，难以阻挡。',
    prevention: '海啸预警后立即向高处撤离；远离海滩和港口；不要返回危险区域直到警报解除。',
    relatedScenario: undefined,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// 默认因果链游戏数据
export const defaultCausalChainGames: CausalChainGame[] = [
  {
    id: 'game-earthquake',
    disasterId: 'earthquake',
    disasterName: '地震',
    title: '地震形成因果链',
    description: '请将以下步骤按地震形成的逻辑顺序排列',
    steps: [
      { id: 'eq-1', order: 1, content: '板块运动积累应力', description: '地球板块持续运动，在边界处相互挤压' },
      { id: 'eq-2', order: 2, content: '岩层发生变形', description: '应力作用下岩石开始弯曲变形' },
      { id: 'eq-3', order: 3, content: '岩层断裂错动', description: '应力超过岩石强度，发生断裂' },
      { id: 'eq-4', order: 4, content: '能量释放产生地震波', description: '断裂瞬间释放巨大能量' },
      { id: 'eq-5', order: 5, content: '地面震动', description: '地震波传导至地表引起震动' },
    ],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'game-landslide',
    disasterId: 'landslide',
    disasterName: '山体滑坡',
    title: '山体滑坡形成因果链',
    description: '请将以下步骤按山体滑坡形成的逻辑顺序排列',
    steps: [
      { id: 'ls-1', order: 1, content: '持续降雨', description: '大量雨水渗入山体' },
      { id: 'ls-2', order: 2, content: '土壤饱和', description: '土壤吸收大量水分变得松软' },
      { id: 'ls-3', order: 3, content: '土体抗剪强度降低', description: '土层间摩擦力减小' },
      { id: 'ls-4', order: 4, content: '重力作用增强', description: '饱水土体重量增加' },
      { id: 'ls-5', order: 5, content: '山体失稳滑动', description: '土石沿斜坡快速下滑' },
    ],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'game-typhoon',
    disasterId: 'typhoon',
    disasterName: '台风',
    title: '台风形成因果链',
    description: '请将以下步骤按台风形成的逻辑顺序排列',
    steps: [
      { id: 'ty-1', order: 1, content: '热带海洋表面升温', description: '海水温度达到26.5℃以上' },
      { id: 'ty-2', order: 2, content: '大量水汽蒸发上升', description: '湿热空气不断上升' },
      { id: 'ty-3', order: 3, content: '形成低气压涡旋', description: '上升气流形成低压中心' },
      { id: 'ty-4', order: 4, content: '地球自转偏转力作用', description: '涡旋开始旋转' },
      { id: 'ty-5', order: 5, content: '台风发展成熟', description: '风力增强形成台风眼' },
    ],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'game-flood',
    disasterId: 'flood',
    disasterName: '洪水',
    title: '洪水形成因果链',
    description: '请将以下步骤按洪水形成的逻辑顺序排列',
    steps: [
      { id: 'fl-1', order: 1, content: '持续强降雨', description: '大量降水超过土壤渗透能力' },
      { id: 'fl-2', order: 2, content: '地表径流汇集', description: '雨水沿地形流向低处' },
      { id: 'fl-3', order: 3, content: '河流水位上涨', description: '支流汇入主河道' },
      { id: 'fl-4', order: 4, content: '超出河道泄洪能力', description: '河流无法容纳过量来水' },
      { id: 'fl-5', order: 5, content: '洪水泛滥', description: '河水溢出淹没周边地区' },
    ],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// 存储键
const DISASTER_STORAGE_KEY = 'natural-chronicles-disaster-info';
const GAME_STORAGE_KEY = 'natural-chronicles-causal-games';

// 获取灾害信息
export function getDisasterInfo(): DisasterInfo[] {
  if (typeof window === 'undefined') return defaultDisasterInfo;
  
  const stored = localStorage.getItem(DISASTER_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return defaultDisasterInfo;
    }
  }
  return defaultDisasterInfo;
}

// 保存灾害信息
export function saveDisasterInfo(data: DisasterInfo[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(DISASTER_STORAGE_KEY, JSON.stringify(data));
}

// 获取激活的灾害信息
export function getActiveDisasterInfo(): DisasterInfo[] {
  return getDisasterInfo().filter(d => d.isActive);
}

// 获取因果链游戏
export function getCausalChainGames(): CausalChainGame[] {
  if (typeof window === 'undefined') return defaultCausalChainGames;
  
  const stored = localStorage.getItem(GAME_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return defaultCausalChainGames;
    }
  }
  return defaultCausalChainGames;
}

// 保存因果链游戏
export function saveCausalChainGames(data: CausalChainGame[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(data));
}

// 获取激活的因果链游戏
export function getActiveCausalChainGames(): CausalChainGame[] {
  return getCausalChainGames().filter(g => g.isActive);
}
