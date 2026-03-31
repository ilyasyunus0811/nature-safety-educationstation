'use client';

import { memo, useCallback } from 'react';
import { SceneData, DaofaFeedback } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Home, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GamePanelProps {
  scene: SceneData;
  scenarioName: string;
  onChoice: (choiceIndex: number, nextSceneId: string, daofa?: DaofaFeedback) => void;
  onEnd: () => void;
  onRestart: () => void;
}

const GamePanel = memo(function GamePanel({ scene, scenarioName, onChoice, onEnd, onRestart }: GamePanelProps) {
  const isEnding = scene.ending !== undefined;

  // 使用 useCallback 缓存选择事件
  const handleChoice = useCallback((index: number, next: string, daofa?: DaofaFeedback) => {
    onChoice(index, next, daofa);
  }, [onChoice]);

  return (
    <div className="w-full max-w-3xl mx-auto animate-in fade-in-0 duration-300">
      <Card
        className={cn(
          'overflow-hidden border-0 shadow-2xl',
          'bg-gradient-to-br',
          scene.bgColor
        )}
      >
        {/* Scene Header */}
        <CardHeader className="relative">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{scene.icon}</span>
              <div>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 mb-1">
                  {scenarioName}
                </Badge>
                <CardTitle className="text-white text-xl">{scene.title}</CardTitle>
              </div>
            </div>
          </div>
        </CardHeader>

        <Separator className="bg-white/10" />

        {/* Scene Content */}
        <CardContent className="relative p-6">
          <div className="absolute inset-0 bg-black/5" />
          
          <div className="relative z-10">
            {/* Story Text */}
            <p className="text-white/90 text-lg leading-relaxed mb-6">
              {scene.text}
            </p>

            {/* Ending */}
            {isEnding && scene.ending && (
              <div
                className={cn(
                  'p-6 rounded-xl mb-6',
                  scene.ending.type === 'success' && 'bg-green-500/20 border border-green-400/30',
                  scene.ending.type === 'warning' && 'bg-yellow-500/20 border border-yellow-400/30',
                  scene.ending.type === 'danger' && 'bg-red-500/20 border border-red-400/30'
                )}
              >
                <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                  {scene.ending.type === 'success' && '🎉 '}
                  {scene.ending.type === 'warning' && '🤔 '}
                  {scene.ending.type === 'danger' && '😔 '}
                  {scene.ending.title}
                </h3>
                <p className="text-white/90 leading-relaxed">{scene.ending.content}</p>
              </div>
            )}

            {/* Choices */}
            {!isEnding && (
              <div className="space-y-3">
                <p className="text-white/70 text-sm mb-4">请选择你的行动：</p>
                {scene.choices.map((choice, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left h-auto py-4 px-5',
                      'bg-white/10 hover:bg-white/20 text-white border-white/20',
                      'transition-all duration-200 group'
                    )}
                    onClick={() => handleChoice(index, choice.next, choice.daofa)}
                  >
                    <span className="flex items-center gap-3 w-full">
                      <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm font-medium shrink-0">
                        {index + 1}
                      </span>
                      <span className="flex-1">{choice.text}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </Button>
                ))}
              </div>
            )}

            {/* End Actions */}
            {isEnding && (
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <Button
                  variant="outline"
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white border-white/20"
                  onClick={onRestart}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  重新体验
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white border-white/20"
                  onClick={onEnd}
                >
                  <Home className="w-4 h-4 mr-2" />
                  返回场景列表
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

export default GamePanel;
