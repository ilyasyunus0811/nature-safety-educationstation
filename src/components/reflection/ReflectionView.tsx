'use client';

import { useState, useMemo, useCallback } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { useGameState } from '@/hooks/useGameState';
import { scenarios } from '@/data/storyData';
import { getActiveExtendedQuestions, ExtendedQuestion } from '@/data/reflectionData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  PenLine, 
  Send, 
  CheckCircle2, 
  BookOpen,
  AlertTriangle,
  MapPin,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';

const reflectionQuestions = [
  {
    id: 'q1',
    question: '在刚才的场景决策中，你认为最难的选择是什么？为什么？',
    placeholder: '请详细描述你在决策时的思考过程和内心挣扎...',
    referenceAnswer: '自保与救人的权衡。',
  },
  {
    id: 'q2',
    question: '结合所学知识，你认为应该如何平衡"自救"与"救人"？',
    placeholder: '请从生命教育和道德角度分析这个问题...',
    referenceAnswer: '先自救，后救人。',
  },
  {
    id: 'q3',
    question: '通过这次学习，你对"敬畏生命"有了什么新的理解？',
    placeholder: '请结合具体的场景和选择来阐述你的理解...',
    referenceAnswer: '生命珍贵且独特。',
  },
];

export default function ReflectionView() {
  const { completedScenarios, totalChoices, goodChoices } = useProgress();
  const { currentScenario } = useGameState();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  // 拓展思考状态
  const [extendedQuestions] = useState<ExtendedQuestion[]>(() => {
    if (typeof window !== 'undefined') {
      return getActiveExtendedQuestions();
    }
    return [];
  });
  const [extendedAnswers, setExtendedAnswers] = useState<Record<string, Record<string, string>>>({});
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [extendedSubmitted, setExtendedSubmitted] = useState<Record<string, boolean>>({});

  const completionRate = completedScenarios.length / scenarios.length;
  const choiceQuality = totalChoices > 0 ? goodChoices / totalChoices : 0;

  const handleAnswerChange = useCallback((questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const handleExtendedAnswerChange = useCallback((questionId: string, subQuestionId: string, value: string) => {
    setExtendedAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        [subQuestionId]: value,
      },
    }));
  }, []);

  const handleSubmit = useCallback(() => {
    setIsSubmitting(true);
    setIsSubmitting(false);
    setSubmitted(true);
  }, []);

  const handleExtendedSubmit = useCallback((questionId: string) => {
    setExtendedSubmitted((prev) => ({ ...prev, [questionId]: true }));
  }, []);

  const allAnswered = useMemo(() => {
    return Object.keys(answers).length === reflectionQuestions.length &&
      Object.values(answers).every((a) => a.trim().length >= 10);
  }, [answers]);

  const isExtendedQuestionAnswered = useCallback((question: ExtendedQuestion) => {
    const questionAnswers = extendedAnswers[question.id] || {};
    return question.questions.every(q => 
      (questionAnswers[q.id] || '').trim().length >= q.minLength
    );
  }, [extendedAnswers]);

  const toggleHint = useCallback((questionId: string) => {
    setShowHints(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  }, []);

  const toggleExpand = useCallback((questionId: string) => {
    setExpandedQuestion(prev => prev === questionId ? null : questionId);
  }, []);

  if (submitted) {
    return (
      <div className="w-full min-h-[calc(100vh-200px)] flex items-center justify-center p-4">
        <div className="max-w-2xl w-full animate-in fade-in duration-300">
          <Card className="text-center overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-16 h-16 text-white" />
            </div>
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold mb-2">反思已提交</h2>
              <p className="text-muted-foreground mb-4">
                感谢你的认真思考！以下是参考答案供你参考学习。
              </p>
              <Button onClick={() => setSubmitted(false)}>
                继续反思
              </Button>
            </CardContent>
          </Card>

          {/* 显示参考答案 */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="w-5 h-5 text-blue-500" />
                参考答案
              </CardTitle>
              <CardDescription>对比你的答案，加深对生命教育的理解</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {reflectionQuestions.map((q, index) => (
                <div key={q.id} className="p-4 rounded-lg bg-muted/50">
                  <div className="flex items-start gap-2 mb-2">
                    <Badge variant="outline" className="shrink-0">问题{index + 1}</Badge>
                    <p className="font-medium text-sm">{q.question}</p>
                  </div>
                  
                  <div className="mt-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">📖 参考答案</p>
                    <p className="text-sm text-blue-800 dark:text-blue-200">{q.referenceAnswer}</p>
                  </div>
                  <div className="mt-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
                    <p className="text-sm font-medium text-green-700 dark:text-green-300 mb-1">✏️ 你的答案</p>
                    <p className="text-sm text-green-800 dark:text-green-200">{answers[q.id] || '未作答'}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[calc(100vh-200px)]">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">
          <PenLine className="inline-block w-5 h-5 mr-2 text-green-500" />
          学习反思与思考
        </h2>
        <p className="text-muted-foreground text-sm">深入思考你的学习经历，加深对生命教育的理解</p>
      </div>

      {/* 教学场景进度统计 */}
      <Card className="mb-6 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-emerald-500/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            <span className="text-lg font-bold text-emerald-700 dark:text-emerald-300">教学场景</span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {Math.round(completionRate * 100)}%
              </div>
              <div className="text-xs text-muted-foreground">场景完成</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {totalChoices}
              </div>
              <div className="text-xs text-muted-foreground">决策次数</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {Math.round(choiceQuality * 100)}%
              </div>
              <div className="text-xs text-muted-foreground">正确率</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 拓展思考区域 */}
      {extendedQuestions.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-bold">拓展思考</h3>
            <Badge variant="outline" className="text-xs">应用所学知识</Badge>
          </div>

          <div className="space-y-4">
            {extendedQuestions.map((eq) => (
              <Card key={eq.id} className="overflow-hidden">
                <div
                  className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => toggleExpand(eq.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-lg">
                        📝
                      </div>
                      <div>
                        <h4 className="font-medium">{eq.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {eq.scenario.location}
                          <span className="text-muted-foreground/50">|</span>
                          <AlertCircle className="w-3 h-3" />
                          {eq.scenario.disaster}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {extendedSubmitted[eq.id] && (
                        <Badge className="bg-green-500/90 text-white">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          已完成
                        </Badge>
                      )}
                      {expandedQuestion === eq.id ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </div>

                {expandedQuestion === eq.id && (
                  <>
                    <Separator />
                    <CardContent className="p-4 space-y-4">
                      {/* 场景描述 */}
                      <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200/50 dark:border-blue-800/50">
                        <div className="flex items-center gap-2 mb-3">
                          <MapPin className="w-4 h-4 text-blue-500" />
                          <span className="font-medium text-sm">场景背景</span>
                        </div>
                        <div className="grid grid-cols-3 gap-3 mb-3">
                          <div className="text-center p-2 rounded bg-white/50 dark:bg-black/20">
                            <div className="text-xs text-muted-foreground">地点</div>
                            <div className="text-sm font-medium">{eq.scenario.location}</div>
                          </div>
                          <div className="text-center p-2 rounded bg-white/50 dark:bg-black/20">
                            <div className="text-xs text-muted-foreground">天气</div>
                            <div className="text-sm font-medium">{eq.scenario.weather}</div>
                          </div>
                          <div className="text-center p-2 rounded bg-white/50 dark:bg-black/20">
                            <div className="text-xs text-muted-foreground">灾害</div>
                            <div className="text-sm font-medium text-red-600 dark:text-red-400">{eq.scenario.disaster}</div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {eq.scenario.description}
                        </p>
                      </div>

                      {/* 问题列表 */}
                      <div className="space-y-4">
                        {eq.questions.map((q, qIndex) => (
                            <div key={q.id}>
                              <div className="flex items-start gap-2 mb-2">
                                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                                  <span className="text-xs font-bold text-primary">{qIndex + 1}</span>
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{q.question}</p>
                                  <p className="text-xs text-muted-foreground mt-0.5">
                                    至少 {q.minLength} 字
                                  </p>
                                </div>
                              </div>
                              <Textarea
                                placeholder={q.placeholder}
                                className="min-h-[100px] resize-none"
                                value={(extendedAnswers[eq.id]?.[q.id] || '')}
                                onChange={(e) => handleExtendedAnswerChange(eq.id, q.id, e.target.value)}
                                disabled={extendedSubmitted[eq.id]}
                              />
                              <div className="flex justify-between items-center mt-1 text-xs">
                                <span className="text-muted-foreground">
                                  {(extendedAnswers[eq.id]?.[q.id] || '').trim().length} / {q.minLength} 字
                                </span>
                                <span className={cn(
                                  (extendedAnswers[eq.id]?.[q.id] || '').trim().length >= q.minLength 
                                    ? 'text-green-600' 
                                    : 'text-amber-600'
                                )}>
                                  {(extendedAnswers[eq.id]?.[q.id] || '').trim().length >= q.minLength ? '✓ 达到要求' : '还需更多内容'}
                                </span>
                              </div>
                              
                              {/* 提交后显示参考答案和用户答案 */}
                              {extendedSubmitted[eq.id] && (
                                <div className="mt-4 space-y-3 p-4 rounded-lg bg-muted/30 border">
                                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">📖 参考答案</p>
                                    <p className="text-sm text-blue-800 dark:text-blue-200">{q.referenceAnswer || '暂无参考答案'}</p>
                                  </div>
                                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
                                    <p className="text-sm font-medium text-green-700 dark:text-green-300 mb-1">✏️ 你的答案</p>
                                    <p className="text-sm text-green-800 dark:text-green-200">{extendedAnswers[eq.id]?.[q.id] || '未作答'}</p>
                                  </div>
                                </div>
                              )}
                            </div>
                        ))}
                      </div>

                      {/* 提示 */}
                      <div className="flex items-start gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-amber-600"
                          onClick={() => toggleHint(eq.id)}
                        >
                          <Lightbulb className="w-4 h-4 mr-1" />
                          {showHints[eq.id] ? '隐藏提示' : '显示提示'}
                        </Button>
                      </div>
                      
                      {showHints[eq.id] && (
                        <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50">
                          <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
                            {eq.hints.map((hint, i) => (
                              <li key={i}>• {hint}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* 提交按钮 */}
                      {!extendedSubmitted[eq.id] && (
                        <div className="flex justify-end pt-2">
                          <Button
                            disabled={!isExtendedQuestionAnswered(eq)}
                            onClick={() => handleExtendedSubmit(eq.id)}
                          >
                            <Send className="w-4 h-4 mr-2" />
                            提交答案
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* 基础反思问题 */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-lg font-bold">基础反思</h3>
      </div>

      <div className="space-y-4">
        {reflectionQuestions.map((question, index) => (
          <Card key={question.id}>
            <CardHeader className="pb-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="font-bold text-primary text-sm">{index + 1}</span>
                </div>
                <div className="flex-1">
                  <CardTitle className="text-base">{question.question}</CardTitle>
                  <CardDescription className="mt-1 text-xs">
                    请至少输入10个字符
                  </CardDescription>
                </div>
                {answers[question.id]?.trim().length >= 10 && (
                  <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-xs">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    已完成
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder={question.placeholder}
                className="min-h-[100px] resize-none"
                value={answers[question.id] || ''}
                onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              />
              <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
                <span>
                  {answers[question.id]?.trim().length || 0} / 最少10字符
                </span>
                <span className={cn(
                  answers[question.id]?.trim().length >= 10 ? 'text-green-600' : 'text-amber-600'
                )}>
                  {answers[question.id]?.trim().length >= 10 ? '✓ 达到要求' : '还需要更多内容'}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Submit Button */}
      <div className="mt-6 flex justify-center">
        <Button
          size="lg"
          disabled={!allAnswered || isSubmitting}
          onClick={handleSubmit}
          className="min-w-[200px]"
        >
          {isSubmitting ? (
            <>
              <span className="animate-spin mr-2">⏳</span>
              提交中...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              提交反思报告
            </>
          )}
        </Button>
      </div>

      {/* Tips Card */}
      <Card className="mt-6 bg-amber-500/10 border-amber-500/20">
        <CardContent className="p-4">
          <h4 className="font-bold mb-2 flex items-center gap-2 text-amber-700 dark:text-amber-400 text-sm">
            <AlertTriangle className="w-4 h-4" />
            反思提示
          </h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• 结合具体场景和选择来阐述你的观点</li>
            <li>• 可以引用"道法"知识点来支持你的论述</li>
            <li>• 思考如何将所学应用到实际生活中</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
