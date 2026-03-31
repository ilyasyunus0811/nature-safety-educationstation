'use client';

import { useState, useEffect, useCallback, Suspense, memo } from 'react';
import dynamic from 'next/dynamic';
import { useGameState } from '@/hooks/useGameState';
import { initializeTheme } from '@/hooks/useTheme';
import Navigation from '@/components/navigation/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Target } from 'lucide-react';

// 动态导入所有非关键组件，提升首屏加载速度
const ScenarioView = dynamic(() => import('@/components/scenario/ScenarioView'), {
  loading: () => <div className="flex items-center justify-center h-64 text-muted-foreground">加载中...</div>,
  ssr: false,
});

const AIAssistant = dynamic(() => import('@/components/ai/AIAssistant'), {
  loading: () => <div className="h-full flex items-center justify-center text-muted-foreground">加载中...</div>,
  ssr: false,
});

const VideoView = dynamic(() => import('@/components/video/VideoView'), {
  loading: () => <div className="p-4 text-center text-muted-foreground">加载视频资源...</div>,
  ssr: false,
});

const MapView = dynamic(() => import('@/components/map/MapView'), {
  loading: () => <div className="p-4 text-center text-muted-foreground">加载地图...</div>,
  ssr: false,
});

const ReflectionView = dynamic(() => import('@/components/reflection/ReflectionView'), {
  loading: () => <div className="p-4 text-center text-muted-foreground">加载反思记录...</div>,
  ssr: false,
});

const DisasterScienceView = dynamic(() => import('@/components/disaster/DisasterScienceView'), {
  loading: () => <div className="p-4 text-center text-muted-foreground">加载灾害科普...</div>,
  ssr: false,
});

const IntroScreen = dynamic(() => import('@/components/intro/IntroScreen'), {
  ssr: false,
});

const AuthDialog = dynamic(() => import('@/components/auth/AuthDialog').then(mod => ({ default: mod.AuthDialog })), {
  ssr: false,
});

const AdminPanel = dynamic(() => import('@/components/admin/AdminPanel').then(mod => ({ default: mod.AdminPanel })), {
  ssr: false,
});

// 简单加载状态
const LoadingSpinner = memo(function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-full min-h-[200px]">
      <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-500 border-t-transparent"></div>
    </div>
  );
});

// 主内容渲染组件
const MainViewRenderer = memo(function MainViewRenderer({ view }: { view: string }) {
  switch (view) {
    case 'ai':
      return <AIAssistant />;
    case 'video':
      return <VideoView />;
    case 'map':
      return <MapView />;
    case 'disaster':
      return <DisasterScienceView />;
    case 'reflection':
      return <ReflectionView />;
    case 'scenario':
    default:
      return <ScenarioView />;
  }
});

export default function Home() {
  const [showIntro, setShowIntro] = useState(false);
  const [introChecked, setIntroChecked] = useState(false);
  const { currentView } = useGameState();
  const [showAuth, setShowAuth] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    initializeTheme();
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      const hasShown = localStorage.getItem('natural-chronicles-intro-shown');
      if (hasShown !== 'true') {
        setShowIntro(true);
      }
      setIntroChecked(true);
    });
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    localStorage.setItem('natural-chronicles-intro-shown', 'true');
  }, []);

  const handleOpenAuth = useCallback(() => setShowAuth(true), []);
  const handleOpenAdmin = useCallback(() => setShowAdmin(true), []);
  const handleCloseAuth = useCallback((open: boolean) => setShowAuth(open), []);
  const handleCloseAdmin = useCallback((open: boolean) => setShowAdmin(open), []);

  const isScenarioPage = currentView === 'scenario';

  return (
    <div className="relative flex flex-col h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      {/* Intro Screen */}
      {showIntro && introChecked && (
        <IntroScreen onComplete={handleIntroComplete} />
      )}

      {/* Header */}
      <header className="flex-shrink-0 z-40 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-3">
          <Navigation
            onOpenAuth={handleOpenAuth}
            onOpenAdmin={handleOpenAdmin}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-4 overflow-y-auto pb-20">
        {isScenarioPage ? (
          <div className="flex flex-col gap-4">
            <div className="flex gap-4 items-start">
              <div className="flex-1">
                <Suspense fallback={<LoadingSpinner />}>
                  <ScenarioView />
                </Suspense>
              </div>

              <div className="hidden xl:block w-[320px] flex-shrink-0 self-start">
                <div className="mt-[90px] h-[520px]">
                  <AIAssistant />
                </div>
              </div>
            </div>

            {/* 学习提示卡片 - 移除动画延迟 */}
            <Card className="bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/20">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-amber-800 dark:text-amber-200">学习提示</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-200/50 dark:bg-amber-800/50 text-xs text-amber-700 dark:text-amber-300">重要</span>
                    </div>
                    <p className="text-amber-700 dark:text-amber-300 leading-relaxed">
                      每个场景都有多个结局，你的选择将影响故事走向。尝试不同的选择，体验不同的结果！
                      建议先完成所有场景的探索，再进行反思总结。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Suspense fallback={<LoadingSpinner />}>
            <MainViewRenderer view={currentView} />
          </Suspense>
        )}
      </main>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
        <Navigation
          variant="mobile"
          onOpenAuth={handleOpenAuth}
          onOpenAdmin={handleOpenAdmin}
        />
      </div>

      {/* Auth Dialog */}
      {showAuth && <AuthDialog open={showAuth} onOpenChange={handleCloseAuth} />}

      {/* Admin Panel */}
      {showAdmin && <AdminPanel open={showAdmin} onOpenChange={handleCloseAdmin} />}
    </div>
  );
}
