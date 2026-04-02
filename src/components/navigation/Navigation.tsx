'use client';

import { useGameState } from '@/hooks/useGameState';
import { useThemeStore } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { ViewType } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Gamepad2,
  MessageCircle,
  Video,
  Globe,
  BookOpen,
  PenLine,
  Sun,
  Moon,
  Monitor,
  User,
  LogOut,
  Shield,
  Settings
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface NavigationProps {
  className?: string;
  variant?: 'desktop' | 'mobile';
  onOpenAuth?: () => void;
  onOpenAdmin?: () => void;
}

const navItems: Array<{
  id: ViewType;
  label: string;
  icon: React.ElementType;
  description: string;
}> = [
  { id: 'disaster', label: '灾害科普', icon: BookOpen, description: '自然灾害百科与游戏' },
  { id: 'scenario', label: '教学场景', icon: Gamepad2, description: '沉浸式剧情选择游戏' },
  { id: 'ai', label: 'AI互动', icon: MessageCircle, description: '嵌入式AI助教' },
  { id: 'video', label: '视频资源', icon: Video, description: '应急科普视频' },
  { id: 'map', label: '灾害地图', icon: Globe, description: '中国灾害分布' },
  { id: 'reflection', label: '反思', icon: PenLine, description: '学习反思表单' },
];

export default function Navigation({ className, variant = 'desktop', onOpenAuth, onOpenAdmin }: NavigationProps) {
  const { currentView, setCurrentView } = useGameState();
  const { theme, setTheme } = useThemeStore();
  const { isAuthenticated, user, isAdmin, logout } = useAuth();

  if (variant === 'mobile') {
    return (
      <nav className={cn('fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-t safe-area-bottom', className)}>
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => setCurrentView(item.id)}
              className={cn(
                'flex flex-col items-center gap-1 h-auto py-2 px-3 rounded-xl transition-all',
                currentView === item.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <TooltipProvider>
      <nav className={cn('flex items-center justify-between w-full gap-4', className)}>
        {/* Logo - 左侧 */}
        <div className="flex items-center gap-2.5 flex-shrink-0 -ml-4">
          <img 
            src="/logo.png" 
            alt="自然异闻录" 
            className="w-9 h-9 rounded-lg shadow-md"
          />
          <div className="hidden md:block">
            <h1 className="text-base font-bold bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">
              自然异闻录
            </h1>
            <p className="text-[10px] text-muted-foreground leading-tight">生命安全教育平台</p>
          </div>
        </div>

        {/* Navigation Items - 中间 */}
        <div className="flex items-center gap-1.5 bg-gradient-to-r from-muted/40 via-muted/60 to-muted/40 rounded-2xl px-5 py-2 shadow-sm border border-border/40">
          {navItems.map((item, index) => (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentView(item.id)}
                  className={cn(
                    'rounded-xl transition-all px-4 h-9',
                    currentView === item.id
                      ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white shadow-md hover:from-amber-600 hover:to-red-600'
                      : 'text-muted-foreground hover:text-foreground hover:bg-background/60'
                  )}
                >
                  <item.icon className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline text-sm">{item.label}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.description}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        {/* Right Side: Theme + User - 右侧 */}
        <div className="flex items-center gap-2 flex-shrink-0 -mr-4">
          {/* Theme Toggle */}
          <div className="flex items-center gap-1 bg-muted/50 rounded-full p-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme('light')}
                  className={cn(
                    'rounded-full w-8 h-8',
                    theme === 'light' && 'bg-background shadow-sm'
                  )}
                >
                  <Sun className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>浅色模式</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme('dark')}
                  className={cn(
                    'rounded-full w-8 h-8',
                    theme === 'dark' && 'bg-background shadow-sm'
                  )}
                >
                  <Moon className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>深色模式</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme('system')}
                  className={cn(
                    'rounded-full w-8 h-8',
                    theme === 'system' && 'bg-background shadow-sm'
                  )}
                >
                  <Monitor className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>跟随系统</TooltipContent>
            </Tooltip>
          </div>

          {/* User Menu */}
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full pl-2 pr-3">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mr-2">
                    <span className="text-white text-xs font-medium">
                      {user?.username?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-sm">{user?.username}</span>
                  {isAdmin && (
                    <Badge variant="secondary" className="ml-2 bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300 text-xs py-0 px-1.5">
                      <Shield className="w-3 h-3" />
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{user?.username}</span>
                    <span className="text-xs text-muted-foreground font-normal">{user?.email}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                {isAdmin && (
                  <DropdownMenuItem onClick={onOpenAdmin}>
                    <Settings className="w-4 h-4 mr-2" />
                    管理员面板
                  </DropdownMenuItem>
                )}
                
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  退出登录
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenAuth}
              className="rounded-full"
            >
              <User className="w-4 h-4 mr-2" />
              登录
            </Button>
          )}
        </div>
      </nav>
    </TooltipProvider>
  );
}
