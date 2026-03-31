// 场景类型定义
export interface SceneChoice {
  text: string;
  next: string;
  daofa?: DaofaFeedback;
}

export interface DaofaFeedback {
  content: string;
  exam: string;
  type: 'success' | 'warning' | 'danger';
}

export interface SceneData {
  id: string;
  bgColor: string;
  icon: string;
  title: string;
  subtitle?: string;
  text: string;
  image?: string;
  choices: SceneChoice[];
  ending?: {
    type: 'success' | 'warning' | 'danger';
    title: string;
    content: string;
  };
}

// 场景主题定义
export interface ScenarioTheme {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  gradient: string;
  scenes: SceneData[];
}

// 游戏状态
export interface GameState {
  currentView: ViewType;
  currentScenario: string | null;
  currentScene: string | null;
  history: string[];
  choices: Record<string, string>;
  isPlaying: boolean;
  showFeedback: boolean;
  currentFeedback: DaofaFeedback | null;
}

// 视图类型
export type ViewType = 'scenario' | 'ai' | 'video' | 'map' | 'disaster' | 'reflection';

// 反思数据
export interface ReflectionData {
  scenarioId: string;
  scenarioName: string;
  choices: Array<{
    sceneId: string;
    sceneTitle: string;
    choiceText: string;
    reflection: string;
  }>;
  overallReflection: string;
  createdAt: string;
  updatedAt: string;
}

// 进度数据
export interface ProgressData {
  completedScenarios: string[];
  reflections: ReflectionData[];
  lastPlayedAt: string;
  totalChoices: number;
  goodChoices: number;
}

// AI消息
export interface AIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

// AI上下文
export interface AIContext {
  currentScenario: string | null;
  currentScene: string | null;
  recentChoices: string[];
}

// 导航项
export interface NavItem {
  id: ViewType;
  label: string;
  icon: string;
  description: string;
}

// 动画状态
export interface AnimationState {
  introComplete: boolean;
  showIntro: boolean;
  isTransitioning: boolean;
}

// 本地存储键
export const STORAGE_KEYS = {
  GAME_STATE: 'natural-chronicles-game-state',
  PROGRESS: 'natural-chronicles-progress',
  THEME: 'natural-chronicles-theme',
  REFLECTIONS: 'natural-chronicles-reflections',
  INTRO_SHOWN: 'natural-chronicles-intro-shown',
  AUTH_TOKEN: 'natural-chronicles-auth-token',
} as const;

// ========== 用户认证相关 ==========

// 用户角色
export type UserRole = 'user' | 'admin';

// 用户数据
export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
  lastLoginAt: string;
  // 用户数据
  progress: UserProgress;
  chatHistory: AIMessage[];
  reflections: ReflectionData[];
}

// 用户进度（存储在服务器）
export interface UserProgress {
  completedScenarios: string[];
  totalChoices: number;
  goodChoices: number;
  lastPlayedAt: string;
}

// 登录请求
export interface LoginRequest {
  username: string;
  password: string;
}

// 注册请求
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

// 认证响应
export interface AuthResponse {
  success: boolean;
  message: string;
  user?: Omit<User, 'passwordHash'>;
  token?: string;
}

// 当前用户状态
export interface AuthState {
  isAuthenticated: boolean;
  user: Omit<User, 'passwordHash'> | null;
  isLoading: boolean;
}

// ========== 管理员相关 ==========

// 视频资源
export interface VideoResource {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  thumbnail: string;
  bvid: string;
  tags: string[];
  views: string;
  createdAt: string;
  updatedAt: string;
}

// 公告
export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// 管理员统计
export interface AdminStats {
  totalUsers: number;
  activeUsersToday: number;
  totalScenariosCompleted: number;
  totalReflections: number;
}

// ========== 灾害科普相关 ==========

// 灾害类型信息
export interface DisasterInfo {
  id: string;
  name: string;
  icon: string;
  image: string;
  cause: string;       // 成因
  characteristics: string;  // 特点
  prevention: string;  // 防护措施
  relatedScenario?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// 因果链步骤
export interface CausalChainStep {
  id: string;
  order: number;
  content: string;
  description?: string;
}

// 因果链游戏配置
export interface CausalChainGame {
  id: string;
  disasterId: string;
  disasterName: string;
  title: string;
  description: string;
  steps: CausalChainStep[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
