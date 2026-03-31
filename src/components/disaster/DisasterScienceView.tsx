'use client';

import { useState, useCallback, useMemo, memo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  BookOpen, 
  Gamepad2, 
  Play, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  Trophy,
  Lightbulb,
  AlertTriangle,
  Info,
  Sparkles,
  Zap,
  ArrowRight,
  Target,
  Flame,
  CloudRain,
  Mountain,
  Thermometer,
  Wind
} from 'lucide-react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { cn } from '@/lib/utils';
import { DisasterInfo, CausalChainGame } from '@/types';
import { getActiveDisasterInfo, getActiveCausalChainGames } from '@/data/disasterData';
import { useGameState } from '@/hooks/useGameState';
import { getFirstScene } from '@/data/storyData';

// 灾害图标映射
const disasterIconMap: Record<string, { icon: typeof Flame; color: string; bg: string }> = {
  '地震': { icon: Zap, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  '火灾': { icon: Flame, color: 'text-red-500', bg: 'bg-red-500/10' },
  '洪水': { icon: CloudRain, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  '滑坡': { icon: Mountain, color: 'text-amber-600', bg: 'bg-amber-500/10' },
  '高温': { icon: Thermometer, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  '台风': { icon: Wind, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
};

// 灾害emoji映射（用于按钮显示）
const disasterEmojiMap: Record<string, string> = {
  '地震': '🏫',
  '火灾': '🔥',
  '洪水': '🌊',
  '滑坡': '🏔️',
  '高温': '☀️',
  '台风': '🌀',
};

// 灾害详情弹窗组件
const DisasterDetailDialog = memo(function DisasterDetailDialog({
  disaster,
  open,
  onOpenChange,
  onStartScenario
}: {
  disaster: DisasterInfo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStartScenario: (scenarioId: string) => void;
}) {
  if (!disaster) return null;

  const iconConfig = disasterIconMap[disaster.name] || { icon: AlertTriangle, color: 'text-purple-500', bg: 'bg-purple-500/10' };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg overflow-hidden p-0 gap-0">
        {/* 头部渐变区域 */}
        <div className="relative p-6 pb-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 blur-2xl" />
          </div>
          <div className="relative flex items-center gap-4">
            <div className={cn(
              "w-14 h-14 rounded-xl flex items-center justify-center text-3xl",
              iconConfig.bg
            )}>
              <span>{disaster.icon}</span>
            </div>
            <div>
              <DialogTitle className="text-xl font-bold text-white">
                {disaster.name}
              </DialogTitle>
              <Badge variant="outline" className="mt-1 border-white/20 text-white/70">
                自然灾害类型
              </Badge>
            </div>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="p-6 space-y-4">
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
            <h4 className="font-semibold mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-300">
              <div className="w-6 h-6 rounded-md bg-blue-500/20 flex items-center justify-center">
                <Info className="w-3.5 h-3.5" />
              </div>
              成因分析
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{disaster.cause}</p>
          </div>
          
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
            <h4 className="font-semibold mb-2 flex items-center gap-2 text-amber-700 dark:text-amber-300">
              <div className="w-6 h-6 rounded-md bg-amber-500/20 flex items-center justify-center">
                <AlertTriangle className="w-3.5 h-3.5" />
              </div>
              主要特点
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{disaster.characteristics}</p>
          </div>
          
          <div className="p-4 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
            <h4 className="font-semibold mb-2 flex items-center gap-2 text-green-700 dark:text-green-300">
              <div className="w-6 h-6 rounded-md bg-green-500/20 flex items-center justify-center">
                <Lightbulb className="w-3.5 h-3.5" />
              </div>
              防护措施
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{disaster.prevention}</p>
          </div>
          
          {disaster.relatedScenario && (
            <Button 
              className="w-full h-12 text-base font-medium bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-0" 
              onClick={() => {
                onStartScenario(disaster.relatedScenario!);
                onOpenChange(false);
              }}
            >
              <Play className="w-5 h-5 mr-2" />
              开始互动学习场景
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
});

// 因果链拖拽游戏组件
const CausalChainGameComponent = memo(function CausalChainGameComponent({
  game,
  onComplete,
  onSkip
}: {
  game: CausalChainGame;
  onComplete: (gameId: string) => void;
  onSkip: () => void;
}) {
  const [shuffledSteps, setShuffledSteps] = useState<typeof game.steps>(() => {
    return [...game.steps].sort(() => Math.random() - 0.5);
  });
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);

  // 正确顺序的步骤
  const correctSteps = useMemo(() => {
    return [...game.steps].sort((a, b) => a.order - b.order);
  }, [game.steps]);

  const checkAnswer = useCallback(() => {
    const correct = shuffledSteps.every((step, index) => step.order === index + 1);
    setIsCorrect(correct);
    setSubmitted(true);
    if (!correct) {
      setShowCorrectAnswer(true);
    }
  }, [shuffledSteps]);

  const reset = useCallback(() => {
    setShuffledSteps([...game.steps].sort(() => Math.random() - 0.5));
    setSubmitted(false);
    setIsCorrect(false);
    setShowCorrectAnswer(false);
  }, [game.steps]);

  return (
    <Card className="overflow-hidden border-2 border-purple-200 dark:border-purple-800">
      <CardHeader className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Gamepad2 className="w-5 h-5" />
              </div>
              {game.title}
            </CardTitle>
            <CardDescription className="text-white/80 mt-1">{game.description}</CardDescription>
          </div>
          <Badge className="bg-white/20 text-white border-0 shrink-0">
            {game.disasterName}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-5">
        {submitted ? (
          <div className="animate-in fade-in duration-300">
            {isCorrect ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto shadow-lg shadow-green-500/30">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-green-600 dark:text-green-400">完美通关！</h3>
                  <p className="text-muted-foreground mt-1">你已经掌握了{game.disasterName}的形成过程</p>
                </div>
                
                {/* 显示正确答案 */}
                <div className="mt-4 p-4 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 text-left">
                  <h4 className="font-medium text-green-700 dark:text-green-300 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    正确的因果链顺序
                  </h4>
                  <div className="space-y-2">
                    {correctSteps.map((step, index) => (
                      <div key={step.id} className="flex items-start gap-3 p-2 rounded-lg bg-white/50 dark:bg-black/20">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-xs font-bold text-white shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{step.content}</p>
                          {step.description && (
                            <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3 justify-center pt-2">
                  <Button variant="outline" onClick={reset}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    再试一次
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                    onClick={() => onComplete(game.id)}
                  >
                    继续学习
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-6 space-y-4">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center mx-auto shadow-lg shadow-red-500/30">
                    <XCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-red-600 dark:text-red-400 mt-4">顺序有误</h3>
                  <p className="text-muted-foreground mt-1">别灰心，看看正确答案来学习吧！</p>
                </div>
                
                {/* 显示正确答案 */}
                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                  <h4 className="font-medium text-blue-700 dark:text-blue-300 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    参考答案 - 正确的因果链顺序
                  </h4>
                  <div className="space-y-2">
                    {correctSteps.map((step, index) => (
                      <div key={step.id} className="flex items-start gap-3 p-2 rounded-lg bg-white/50 dark:bg-black/20">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-xs font-bold text-white shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{step.content}</p>
                          {step.description && (
                            <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* 显示用户的答案 */}
                <details className="p-4 rounded-xl bg-muted/50">
                  <summary className="font-medium text-sm cursor-pointer">查看你的答案</summary>
                  <div className="mt-3 space-y-2">
                    {shuffledSteps.map((step, index) => (
                      <div key={step.id} className={cn(
                        "flex items-start gap-3 p-2 rounded-lg",
                        step.order === index + 1 
                          ? "bg-green-100 dark:bg-green-900/30" 
                          : "bg-red-100 dark:bg-red-900/30"
                      )}>
                        <div className={cn(
                          "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0",
                          step.order === index + 1 
                            ? "bg-green-500" 
                            : "bg-red-500"
                        )}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{step.content}</p>
                          <p className="text-xs text-muted-foreground">
                            {step.order === index + 1 ? "✓ 位置正确" : `✗ 正确位置应在第${step.order}步`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
                
                <div className="flex gap-3 justify-center pt-2">
                  <Button variant="outline" onClick={reset}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    再试一次
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    onClick={onSkip}
                  >
                    继续学习
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span className="text-purple-700 dark:text-purple-300 font-medium">
                  拖动卡片，按灾害形成的逻辑顺序排列
                </span>
              </div>
            </div>
            <Reorder.Group
              axis="y"
              values={shuffledSteps}
              onReorder={setShuffledSteps}
              className="space-y-2"
            >
              <AnimatePresence>
                {shuffledSteps.map((step, index) => (
                  <Reorder.Item
                    key={step.id}
                    value={step}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <div
                      className={cn(
                        'p-4 rounded-xl border-2 transition-all duration-200',
                        'bg-gradient-to-r from-white to-slate-50 dark:from-slate-900 dark:to-slate-800',
                        'hover:border-purple-300 dark:hover:border-purple-700',
                        'hover:shadow-md hover:shadow-purple-500/5'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0 text-sm font-bold text-white shadow-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{step.content}</p>
                          {step.description && (
                            <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </Reorder.Item>
                ))}
              </AnimatePresence>
            </Reorder.Group>
            <div className="mt-5 flex justify-end">
              <Button 
                onClick={checkAnswer}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                提交答案
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
});

// 灾害卡片组件
const DisasterCard = memo(function DisasterCard({
  disaster,
  onClick
}: {
  disaster: DisasterInfo;
  onClick: () => void;
}) {
  const iconConfig = disasterIconMap[disaster.name] || { icon: AlertTriangle, color: 'text-purple-500', bg: 'bg-purple-500/10' };

  return (
    <Card 
      className="overflow-hidden h-full border-2 transition-all duration-200 cursor-pointer hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-300 dark:hover:border-purple-700 hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500" />
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={cn(
            "w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0",
            iconConfig.bg
          )}>
            <span>{disaster.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg mb-1">{disaster.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {disaster.cause}
            </p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {disaster.characteristics.slice(0, 10)}...
          </Badge>
          <Button variant="ghost" size="sm" className="text-purple-600 dark:text-purple-400">
            了解更多
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
});

// 主组件
export default function DisasterScienceView() {
  const disasters = useMemo(() => getActiveDisasterInfo(), []);
  const games = useMemo(() => getActiveCausalChainGames(), []);
  
  const [selectedDisaster, setSelectedDisaster] = useState<DisasterInfo | null>(null);
  const [activeGameIndex, setActiveGameIndex] = useState(0);
  const [completedGames, setCompletedGames] = useState<Set<string>>(new Set());
  
  // 在客户端加载已完成的关卡
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const saved = localStorage.getItem('causal-chain-completed');
    if (saved) {
      try {
        setCompletedGames(new Set(JSON.parse(saved)));
      } catch {
        // ignore
      }
    }
    setMounted(true);
  }, []);
  
  const { setCurrentView, startScenario } = useGameState();

  const handleStartScenario = useCallback((scenarioId: string) => {
    const firstScene = getFirstScene(scenarioId);
    if (firstScene) {
      startScenario(scenarioId, firstScene.id);
      setCurrentView('scenario');
    }
  }, [startScenario, setCurrentView]);

  const handleGameComplete = useCallback((gameId: string) => {
    // 标记该关卡已完成
    setCompletedGames(prev => {
      const newSet = new Set(prev);
      newSet.add(gameId);
      localStorage.setItem('causal-chain-completed', JSON.stringify([...newSet]));
      return newSet;
    });
    // 跳转到下一关
    if (activeGameIndex < games.length - 1) {
      setActiveGameIndex(activeGameIndex + 1);
    }
  }, [activeGameIndex, games.length]);

  const handleGameSkip = useCallback(() => {
    // 只跳转到下一关，不标记完成
    if (activeGameIndex < games.length - 1) {
      setActiveGameIndex(activeGameIndex + 1);
    }
  }, [activeGameIndex, games.length]);

  return (
    <div className="w-full">
      {/* 头部设计 */}
      <div className="relative mb-8 overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-40 h-40 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
        </div>
        <div className="relative p-8 text-center text-white">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-4">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold mb-2">灾害科普中心</h1>
          <p className="text-white/80 max-w-lg mx-auto">
            了解自然灾害的成因、特点与防护措施，通过互动游戏掌握防灾减灾知识
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="table" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 h-12 bg-muted/50 p-1 rounded-xl">
          <TabsTrigger value="table" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <BookOpen className="w-4 h-4 mr-2" />
            灾害百科
          </TabsTrigger>
          <TabsTrigger value="game" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <Gamepad2 className="w-4 h-4 mr-2" />
            因果链游戏
          </TabsTrigger>
        </TabsList>

        {/* 灾害百科卡片视图 */}
        <TabsContent value="table" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {disasters.map((disaster) => (
              <DisasterCard
                key={disaster.id}
                disaster={disaster}
                onClick={() => setSelectedDisaster(disaster)}
              />
            ))}
          </div>

          {/* 学习提示卡片 */}
          <Card className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-800">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/20">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-purple-800 dark:text-purple-200 mb-1">学习目标</div>
                  <p className="text-purple-700 dark:text-purple-300 leading-relaxed">
                    点击灾害卡片了解详细信息，包括成因分析、主要特点和防护措施。
                    完成学习后可以尝试「因果链游戏」来检验学习效果！
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 因果链游戏 */}
        <TabsContent value="game" className="mt-0">
          <div className="space-y-5">
            {/* 游戏说明 */}
            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-200 dark:border-purple-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                    <Gamepad2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-purple-800 dark:text-purple-200">因果链游戏</div>
                    <div className="text-sm text-muted-foreground">选择任意关卡开始游戏，了解灾害形成的因果关系</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 当前游戏 */}
            {games[activeGameIndex] && (
              <CausalChainGameComponent
                key={games[activeGameIndex].id}
                game={games[activeGameIndex]}
                onComplete={handleGameComplete}
                onSkip={handleGameSkip}
              />
            )}

            {/* 关卡选择 - 可随意选择 */}
            <Card className="bg-muted/30">
              <CardContent className="p-4">
                <h4 className="font-medium mb-3 text-sm flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 text-purple-500" />
                  选择关卡（可自由选择）
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {games.map((game, index) => (
                    <Button
                      key={game.id}
                      variant={activeGameIndex === index ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setActiveGameIndex(index)}
                      className={cn(
                        "justify-start text-sm h-auto py-2 px-3",
                        activeGameIndex === index && "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-0"
                      )}
                    >
                      <span className="text-lg mr-2">{disasterEmojiMap[game.disasterName] || '🎯'}</span>
                      <span className="flex-1 text-left">{game.disasterName}</span>
                      {completedGames.has(game.id) && (
                        <CheckCircle2 className="w-4 h-4 ml-2 text-green-500" />
                      )}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* 灾害详情弹窗 */}
      <DisasterDetailDialog
        disaster={selectedDisaster}
        open={!!selectedDisaster}
        onOpenChange={(open) => !open && setSelectedDisaster(null)}
        onStartScenario={handleStartScenario}
      />
    </div>
  );
}
