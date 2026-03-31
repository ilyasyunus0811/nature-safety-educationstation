import fs from 'fs';
import path from 'path';
import { VideoResource, Announcement } from '@/types';

// 数据目录
const DATA_DIR = path.join(process.cwd(), 'data');
const VIDEOS_FILE = path.join(DATA_DIR, 'videos.json');
const ANNOUNCEMENTS_FILE = path.join(DATA_DIR, 'announcements.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

// 确保数据目录存在
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// 读取JSON文件
function readJsonFile<T>(filePath: string, defaultValue: T): T {
  ensureDataDir();
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
  }
  return defaultValue;
}

// 保存JSON文件
function saveJsonFile<T>(filePath: string, data: T) {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// 生成ID
function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// 默认视频资源
const defaultVideos: VideoResource[] = [
  {
    id: '1',
    title: '如果遇到地震该如何自救逃生',
    description: '破坏性地震突然发生留给我们的时间只有12秒，被称为黄金自救12秒。根据所处环境的不同做出适当的自救措施。',
    duration: '4:32',
    category: '地震自救',
    thumbnail: '🏫',
    bvid: 'BV1ri4y1u7NX',
    tags: ['地震', '自救', '逃生'],
    views: '85.6万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: '地震，如果发生在你身边',
    description: '通过一个四口之家的视角，讲述遭遇地震时该如何应对和如何利用身边物件开展自救互救。全国优秀科普微视频。',
    duration: '6:45',
    category: '地震自救',
    thumbnail: '🏔️',
    bvid: 'BV1PLycYZEYM',
    tags: ['地震', '家庭', '互救'],
    views: '42.3万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: '地震科普：防震减灾知识',
    description: '中科院地质地球所出品，详细介绍地震成因、预警机制和科学的防震减灾方法。',
    duration: '12:20',
    category: '地震自救',
    thumbnail: '📚',
    bvid: 'BV1aU4y1V7sK',
    tags: ['地震', '科普', '防震'],
    views: '20.9万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: '8个能在地震中救你一命的知识',
    description: '关键时刻能救命！地震来临时正确的避险姿势、躲避位置选择、震后自救方法等重要知识。',
    duration: '10:15',
    category: '地震自救',
    thumbnail: '💪',
    bvid: 'BV1d4411G7Ua',
    tags: ['地震', '知识', '救命'],
    views: '156万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: '火灾逃生科普视频',
    description: '火灾发生时如何正确逃生？保持镇静、正确报警、选择逃生路线、避免烟雾中毒等关键知识。',
    duration: '5:28',
    category: '火灾逃生',
    thumbnail: '🔥',
    bvid: 'BV1bs421G7GX',
    tags: ['火灾', '逃生', '自救'],
    views: '18.5万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: '发生火灾如何正确逃生',
    description: '保持镇静第一时间报火警，初期火灾可用灭火器扑灭，火势大时迅速撤离的正确方法。',
    duration: '3:45',
    category: '火灾逃生',
    thumbnail: '🚒',
    bvid: 'BV1za4y1v71q',
    tags: ['火灾', '逃生', '灭火器'],
    views: '12.8万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '7',
    title: '暴雨洪灾来袭如何应对',
    description: '暴雨洪灾来袭如何应对？收好这份避险自救攻略，关键时刻能救命！汛期安全知识必学。',
    duration: '8:30',
    category: '暴雨应对',
    thumbnail: '🌧️',
    bvid: 'BV11qa5edEye',
    tags: ['暴雨', '洪灾', '避险'],
    views: '25.6万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    title: '不幸被洪水冲走该如何自救',
    description: '央视网出品，如果不幸被洪水冲走，该如何自救？关键时刻保命知识，建议收藏学习。',
    duration: '2:45',
    category: '暴雨应对',
    thumbnail: '🌊',
    bvid: 'BV1BN411Y7wu',
    tags: ['洪水', '自救', '央视'],
    views: '68.2万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '9',
    title: '安全教育短片大合集',
    description: '全网最全安全教育短片合集：防灾减灾知识、安全标志识别、暴雨防御、防溺水等实用内容。',
    duration: '45:00',
    category: '综合科普',
    thumbnail: '📖',
    bvid: 'BV1cp4y1a7rY',
    tags: ['安全教育', '合集', '防灾'],
    views: '32.1万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '10',
    title: '高温作业及防暑培训',
    description: '夏季高温安全生产培训视频，中暑急救处置方法，防范高温中暑安全教育科普片。',
    duration: '15:20',
    category: '高温防护',
    thumbnail: '☀️',
    bvid: 'BV1db421J7TN',
    tags: ['高温', '中暑', '防暑'],
    views: '8.5万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '11',
    title: '高温天如何预防中暑',
    description: '高温天如何预防中暑！发生中暑后应如何处置？医生给出的专业建议。',
    duration: '4:15',
    category: '高温防护',
    thumbnail: '🌡️',
    bvid: 'BV1f1GJziEgM',
    tags: ['中暑', '预防', '医生'],
    views: '15.3万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '12',
    title: '泥石流、山体滑坡灾害自救',
    description: '地质灾害科普：泥石流、山体滑坡、地震等地质灾害的预防和自救逃生方法。',
    duration: '16:35',
    category: '地质灾害',
    thumbnail: '🏔️',
    bvid: 'BV1xu411B7ei',
    tags: ['泥石流', '滑坡', '地质灾害'],
    views: '22.4万',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// 视频存储操作
export const videoStore = {
  // 获取所有视频
  getAll(): VideoResource[] {
    const videos = readJsonFile<VideoResource[]>(VIDEOS_FILE, []);
    if (videos.length === 0) {
      // 初始化默认视频
      this.initDefault();
      return defaultVideos;
    }
    return videos;
  },

  // 初始化默认视频
  initDefault() {
    saveJsonFile(VIDEOS_FILE, defaultVideos);
  },

  // 添加视频
  add(video: Omit<VideoResource, 'id' | 'createdAt' | 'updatedAt'>): VideoResource {
    const videos = this.getAll();
    const newVideo: VideoResource = {
      ...video,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    videos.push(newVideo);
    saveJsonFile(VIDEOS_FILE, videos);
    return newVideo;
  },

  // 更新视频
  update(id: string, updates: Partial<Omit<VideoResource, 'id' | 'createdAt'>>): VideoResource | null {
    const videos = this.getAll();
    const index = videos.findIndex(v => v.id === id);
    if (index === -1) return null;

    videos[index] = {
      ...videos[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    saveJsonFile(VIDEOS_FILE, videos);
    return videos[index];
  },

  // 删除视频
  delete(id: string): boolean {
    const videos = this.getAll();
    const index = videos.findIndex(v => v.id === id);
    if (index === -1) return false;

    videos.splice(index, 1);
    saveJsonFile(VIDEOS_FILE, videos);
    return true;
  },

  // 按分类获取视频
  getByCategory(category: string): VideoResource[] {
    const videos = this.getAll();
    if (category === 'all') return videos;
    return videos.filter(v => v.category === category);
  },
};

// 公告存储操作
export const announcementStore = {
  // 获取所有公告
  getAll(): Announcement[] {
    return readJsonFile<Announcement[]>(ANNOUNCEMENTS_FILE, []);
  },

  // 获取活动公告
  getActive(): Announcement[] {
    const announcements = this.getAll();
    return announcements.filter(a => a.isActive);
  },

  // 添加公告
  add(announcement: Omit<Announcement, 'id' | 'createdAt' | 'updatedAt'>): Announcement {
    const announcements = this.getAll();
    const newAnnouncement: Announcement = {
      ...announcement,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    announcements.push(newAnnouncement);
    saveJsonFile(ANNOUNCEMENTS_FILE, announcements);
    return newAnnouncement;
  },

  // 更新公告
  update(id: string, updates: Partial<Omit<Announcement, 'id' | 'createdAt'>>): Announcement | null {
    const announcements = this.getAll();
    const index = announcements.findIndex(a => a.id === id);
    if (index === -1) return null;

    announcements[index] = {
      ...announcements[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    saveJsonFile(ANNOUNCEMENTS_FILE, announcements);
    return announcements[index];
  },

  // 删除公告
  delete(id: string): boolean {
    const announcements = this.getAll();
    const index = announcements.findIndex(a => a.id === id);
    if (index === -1) return false;

    announcements.splice(index, 1);
    saveJsonFile(ANNOUNCEMENTS_FILE, announcements);
    return true;
  },
};

// 系统设置
interface SystemSettings {
  siteName: string;
  version: string;
  maintenanceMode: boolean;
  lastUpdated: string;
}

const defaultSettings: SystemSettings = {
  siteName: '自然异闻录',
  version: '1.0.0',
  maintenanceMode: false,
  lastUpdated: new Date().toISOString(),
};

export const settingsStore = {
  get(): SystemSettings {
    return readJsonFile<SystemSettings>(SETTINGS_FILE, defaultSettings);
  },

  update(updates: Partial<SystemSettings>): SystemSettings {
    const settings = this.get();
    const newSettings = {
      ...settings,
      ...updates,
      lastUpdated: new Date().toISOString(),
    };
    saveJsonFile(SETTINGS_FILE, newSettings);
    return newSettings;
  },
};

const contentStore = { videoStore, announcementStore, settingsStore };
export default contentStore;
