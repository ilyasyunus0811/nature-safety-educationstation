'use client';

import { memo, useCallback } from 'react';
import { ScenarioTheme } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, CheckCircle2, Clock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SceneCardProps {
  scenario: ScenarioTheme;
  isCompleted: boolean;
  progress?: number;
  onSelect: () => void;
}

const SceneCard = memo(function SceneCard({ scenario, isCompleted, progress = 0, onSelect }: SceneCardProps) {
  // 使用 useCallback 缓存点击事件
  const handleClick = useCallback(() => {
    onSelect();
  }, [onSelect]);

  return (
    <Card
      className={cn(
        'relative overflow-hidden cursor-pointer group',
        'bg-gradient-to-br border-0 shadow-md',
        scenario.gradient,
        'transition-all duration-200 ease-out',
        'hover:shadow-xl hover:scale-[1.01] hover:-translate-y-0.5'
      )}
      onClick={handleClick}
    >
      {/* Decorative background - 简化 */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/15 transition-colors duration-200" />

      <CardContent className="relative z-10 p-4">
        {/* Top row: Icon and Status */}
        <div className="flex items-start justify-between mb-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
            {scenario.icon}
          </div>
          {isCompleted ? (
            <Badge className="bg-green-500/90 text-white border-0 text-xs">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              已完成
            </Badge>
          ) : progress > 0 ? (
            <Badge className="bg-amber-500/90 text-white border-0 text-xs">
              <Clock className="w-3 h-3 mr-1" />
              进行中
            </Badge>
          ) : (
            <Badge variant="outline" className="bg-white/20 text-white/90 border-white/30 text-xs">
              <Star className="w-3 h-3 mr-1" />
              新场景
            </Badge>
          )}
        </div>

        {/* Title and Description */}
        <div className="mb-3">
          <h3 className="text-base font-bold text-white mb-0.5">{scenario.name}</h3>
          <p className="text-xs text-white/80 line-clamp-2">{scenario.description}</p>
        </div>

        {/* Action Button */}
        <Button
          className="w-full bg-white/90 hover:bg-white text-gray-800 font-medium text-sm"
          variant="outline"
        >
          <Play className="w-3.5 h-3.5 mr-1.5" />
          {isCompleted ? '重新体验' : progress > 0 ? '继续学习' : '开始体验'}
        </Button>
      </CardContent>
    </Card>
  );
});

export default SceneCard;
