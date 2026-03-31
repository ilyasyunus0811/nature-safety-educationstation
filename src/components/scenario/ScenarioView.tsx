'use client';

import { useEffect, useMemo, useCallback, memo } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { useProgress } from '@/hooks/useProgress';
import { scenarios, getSceneById, getFirstScene } from '@/data/storyData';
import SceneCard from './SceneCard';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import dynamic from 'next/dynamic';

// 动态导入游戏面板和反馈卡片
const GamePanel = dynamic(() => import('./GamePanel'), {
  ssr: false,
});
const FeedbackCard = dynamic(() => import('./FeedbackCard'), {
  ssr: false,
});

export default function ScenarioView() {
  const {
    currentScenario,
    currentScene,
    isPlaying,
    showFeedback,
    currentFeedback,
    startScenario,
    setCurrentScene,
    makeChoice,
    displayFeedback,
    hideFeedback,
    endScenario,
  } = useGameState();

  const { completedScenarios, markScenarioComplete, incrementChoices } = useProgress();

  // 使用 useMemo 缓存计算结果
  const currentSceneData = useMemo(() => {
    return currentScenario && currentScene ? getSceneById(currentScenario, currentScene) : null;
  }, [currentScenario, currentScene]);

  const currentScenarioData = useMemo(() => {
    return currentScenario ? scenarios.find(s => s.id === currentScenario) : null;
  }, [currentScenario]);

  // 使用 useCallback 缓存事件处理函数
  const handleChoice = useCallback((choiceIndex: number, nextSceneId: string, daofa?: { content: string; exam: string; type: 'success' | 'warning' | 'danger' }) => {
    if (currentScene && daofa) {
      makeChoice(currentScene, String(choiceIndex));
      incrementChoices(daofa.type === 'success');
      displayFeedback(daofa);
    }
    setTimeout(() => {
      setCurrentScene(nextSceneId);
    }, daofa ? 100 : 0);
  }, [currentScene, makeChoice, incrementChoices, displayFeedback, setCurrentScene]);

  const handleFeedbackContinue = useCallback(() => {
    hideFeedback();
  }, [hideFeedback]);

  const handleEnd = useCallback(() => {
    if (currentScenario) {
      markScenarioComplete(currentScenario);
    }
    endScenario();
  }, [currentScenario, markScenarioComplete, endScenario]);

  const handleRestart = useCallback(() => {
    if (currentScenario) {
      const firstScene = getFirstScene(currentScenario);
      if (firstScene) {
        startScenario(currentScenario, firstScene.id);
      }
    }
  }, [currentScenario, startScenario]);

  useEffect(() => {
    if (currentSceneData?.ending && currentScenario) {
      markScenarioComplete(currentScenario);
    }
  }, [currentSceneData?.ending, currentScenario, markScenarioComplete]);

  // 使用 useMemo 缓存场景列表
  const scenarioCards = useMemo(() => {
    return scenarios.map((scenario) => ({
      id: scenario.id,
      scenario,
      isCompleted: completedScenarios.includes(scenario.id),
      firstSceneId: getFirstScene(scenario.id)?.id,
    }));
  }, [completedScenarios]);

  // 处理场景选择
  const handleScenarioSelect = useCallback((scenarioId: string, firstSceneId: string | undefined) => {
    if (firstSceneId) {
      startScenario(scenarioId, firstSceneId);
    }
  }, [startScenario]);

  // Scenario Selection View
  if (!isPlaying || !currentSceneData) {
    return (
      <div className="w-full flex flex-col gap-4">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              沉浸式教学场景
            </h2>
          </div>
          <p className="text-muted-foreground text-sm">
            选择场景开始你的生命安全教育之旅
          </p>
        </div>

        {/* Scenario Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {scenarioCards.map(({ id, scenario, isCompleted, firstSceneId }) => (
            <SceneCard
              key={id}
              scenario={scenario}
              isCompleted={isCompleted}
              onSelect={() => handleScenarioSelect(id, firstSceneId)}
            />
          ))}
        </div>
      </div>
    );
  }

  // Game View
  return (
    <div className="w-full flex flex-col gap-4">
      {/* Back Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleEnd}
        className="text-muted-foreground hover:text-foreground w-fit"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        返回场景列表
      </Button>

      {/* Game Panel */}
      <div className="flex-1">
        <GamePanel
          scene={currentSceneData}
          scenarioName={currentScenarioData?.name || ''}
          onChoice={handleChoice}
          onEnd={handleEnd}
          onRestart={handleRestart}
        />
      </div>

      {/* Feedback Modal */}
      {showFeedback && currentFeedback && (
        <FeedbackCard
          feedback={currentFeedback}
          onContinue={handleFeedbackContinue}
        />
      )}
    </div>
  );
}
