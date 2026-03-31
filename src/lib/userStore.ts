import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { User, UserProgress, AIMessage, ReflectionData } from '@/types';

// 数据目录
const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

// 确保数据目录存在
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// 读取用户数据
function readUsers(): User[] {
  ensureDataDir();
  try {
    if (fs.existsSync(USERS_FILE)) {
      const data = fs.readFileSync(USERS_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading users file:', error);
  }
  return [];
}

// 保存用户数据
function saveUsers(users: User[]) {
  ensureDataDir();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// 密码哈希
function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + 'natural-chronicles-salt').digest('hex');
}

// 生成用户ID
function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// 生成Token
function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// 创建默认进度
function createDefaultProgress(): UserProgress {
  return {
    completedScenarios: [],
    totalChoices: 0,
    goodChoices: 0,
    lastPlayedAt: '',
  };
}

// 用户存储操作
export const userStore = {
  // 注册用户
  register(username: string, email: string, password: string): { success: boolean; message: string; user?: Omit<User, 'passwordHash'>; token?: string } {
    const users = readUsers();
    
    // 检查用户名是否已存在
    if (users.find(u => u.username === username)) {
      return { success: false, message: '用户名已存在' };
    }
    
    // 检查邮箱是否已存在
    if (users.find(u => u.email === email)) {
      return { success: false, message: '邮箱已被注册' };
    }
    
    // 创建新用户
    const newUser: User = {
      id: generateUserId(),
      username,
      email,
      passwordHash: hashPassword(password),
      role: 'user',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      progress: createDefaultProgress(),
      chatHistory: [],
      reflections: [],
    };
    
    users.push(newUser);
    saveUsers(users);
    
    const { passwordHash, ...userWithoutPassword } = newUser;
    return {
      success: true,
      message: '注册成功',
      user: userWithoutPassword,
      token: generateToken(),
    };
  },
  
  // 登录
  login(username: string, password: string): { success: boolean; message: string; user?: Omit<User, 'passwordHash'>; token?: string } {
    const users = readUsers();
    const user = users.find(u => u.username === username);
    
    if (!user) {
      return { success: false, message: '用户不存在' };
    }
    
    if (user.passwordHash !== hashPassword(password)) {
      return { success: false, message: '密码错误' };
    }
    
    // 更新最后登录时间
    user.lastLoginAt = new Date().toISOString();
    saveUsers(users);
    
    const { passwordHash, ...userWithoutPassword } = user;
    return {
      success: true,
      message: '登录成功',
      user: userWithoutPassword,
      token: generateToken(),
    };
  },
  
  // 获取用户
  getUser(userId: string): Omit<User, 'passwordHash'> | null {
    const users = readUsers();
    const user = users.find(u => u.id === userId);
    if (!user) return null;
    
    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
  
  // 获取所有用户（管理员用）
  getAllUsers(): Omit<User, 'passwordHash'>[] {
    const users = readUsers();
    return users.map(({ passwordHash, ...user }) => user);
  },
  
  // 更新用户进度
  updateProgress(userId: string, progress: Partial<UserProgress>): boolean {
    const users = readUsers();
    const user = users.find(u => u.id === userId);
    if (!user) return false;
    
    user.progress = { ...user.progress, ...progress };
    saveUsers(users);
    return true;
  },
  
  // 保存聊天历史
  saveChatHistory(userId: string, messages: AIMessage[]): boolean {
    const users = readUsers();
    const user = users.find(u => u.id === userId);
    if (!user) return false;
    
    user.chatHistory = messages;
    saveUsers(users);
    return true;
  },
  
  // 获取聊天历史
  getChatHistory(userId: string): AIMessage[] {
    const users = readUsers();
    const user = users.find(u => u.id === userId);
    return user?.chatHistory || [];
  },
  
  // 保存反思
  saveReflection(userId: string, reflection: ReflectionData): boolean {
    const users = readUsers();
    const user = users.find(u => u.id === userId);
    if (!user) return false;
    
    user.reflections.push(reflection);
    saveUsers(users);
    return true;
  },
  
  // 获取统计信息
  getStats(): { totalUsers: number; activeUsersToday: number; totalScenariosCompleted: number; totalReflections: number } {
    const users = readUsers();
    const today = new Date().toISOString().split('T')[0];
    
    return {
      totalUsers: users.length,
      activeUsersToday: users.filter(u => u.lastLoginAt.startsWith(today)).length,
      totalScenariosCompleted: users.reduce((sum, u) => sum + u.progress.completedScenarios.length, 0),
      totalReflections: users.reduce((sum, u) => sum + u.reflections.length, 0),
    };
  },
  
  // 删除用户
  deleteUser(userId: string): boolean {
    const users = readUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) return false;
    
    users.splice(index, 1);
    saveUsers(users);
    return true;
  },
  
  // 初始化管理员账户
  initAdmin() {
    const users = readUsers();
    const adminExists = users.find(u => u.role === 'admin');
    
    if (!adminExists) {
      const adminUser: User = {
        id: 'admin_001',
        username: 'admin',
        email: 'admin@natural-chronicles.com',
        passwordHash: hashPassword('admin123'),
        role: 'admin',
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
        progress: createDefaultProgress(),
        chatHistory: [],
        reflections: [],
      };
      
      users.push(adminUser);
      saveUsers(users);
      console.log('Admin account created: admin / admin123');
    }
  },
};

// 初始化管理员
userStore.initAdmin();

export default userStore;
