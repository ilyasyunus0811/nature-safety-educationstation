'use client';

import { DaofaFeedback as DaofaFeedbackType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, AlertTriangle, XCircle, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface FeedbackCardProps {
  feedback: DaofaFeedbackType;
  onContinue: () => void;
}

export default function FeedbackCard({ feedback, onContinue }: FeedbackCardProps) {
  const typeStyles = {
    success: {
      bg: 'bg-gradient-to-br from-emerald-500/90 to-green-600/90',
      border: 'border-emerald-400/30',
      icon: CheckCircle2,
      iconColor: 'text-emerald-200',
      badge: 'bg-emerald-400/20 text-emerald-100 border-emerald-400/30',
    },
    warning: {
      bg: 'bg-gradient-to-br from-amber-500/90 to-yellow-600/90',
      border: 'border-amber-400/30',
      icon: AlertTriangle,
      iconColor: 'text-amber-200',
      badge: 'bg-amber-400/20 text-amber-100 border-amber-400/30',
    },
    danger: {
      bg: 'bg-gradient-to-br from-red-500/90 to-rose-600/90',
      border: 'border-red-400/30',
      icon: XCircle,
      iconColor: 'text-red-200',
      badge: 'bg-red-400/20 text-red-100 border-red-400/30',
    },
  };

  const style = typeStyles[feedback.type];
  const Icon = style.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      >
        <Card
          className={cn(
            'w-full max-w-md overflow-hidden border shadow-2xl',
            style.bg,
            style.border
          )}
        >
          <CardHeader className="relative">
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Icon className={cn('w-6 h-6', style.iconColor)} />
              </div>
              <div>
                <Badge variant="secondary" className={cn('mb-1', style.badge)}>
                  道法知识点
                </Badge>
                <CardTitle className="text-white text-lg">学习反馈</CardTitle>
              </div>
            </div>
          </CardHeader>

          <CardContent className="relative p-6">
            <div className="absolute inset-0 bg-black/5" />
            
            <div className="relative z-10 space-y-4">
              {/* Content */}
              <div className="p-4 rounded-lg bg-white/10">
                <p className="text-white leading-relaxed">{feedback.content}</p>
              </div>

              {/* Exam Point */}
              <div className="p-4 rounded-lg bg-black/10 border border-white/10">
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="bg-white/10 text-white border-white/20 shrink-0">
                    考点
                  </Badge>
                  <p className="text-white/90 text-sm leading-relaxed">{feedback.exam}</p>
                </div>
              </div>

              {/* Continue Button */}
              <Button
                className={cn(
                  'w-full text-white',
                  feedback.type === 'success' && 'bg-emerald-600 hover:bg-emerald-700',
                  feedback.type === 'warning' && 'bg-amber-600 hover:bg-amber-700',
                  feedback.type === 'danger' && 'bg-red-600 hover:bg-red-700'
                )}
                onClick={onContinue}
              >
                继续探索
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
