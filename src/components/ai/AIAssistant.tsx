'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { AIMessage, STORAGE_KEYS } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Bot, Send, User, Sparkles, Trash2, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const suggestedQuestions = [
  '如何在地震中保护自己？',
  '遇到火灾应该怎么办？',
  '为什么要敬畏生命？',
  '如何帮助他人自救？',
  '高温天气如何防暑？',
];

const WELCOME_MESSAGE: AIMessage = {
  id: 'welcome',
  role: 'assistant',
  content: '你好！我是"自然异闻录"的AI助教 🎓\n\n我可以帮助你：\n• 理解各种灾难场景下的正确决策\n• 学习生命安全知识\n• 反思你的选择背后的意义\n\n有什么问题想问我吗？',
  timestamp: Date.now(),
};

const loadMessages = (): AIMessage[] => {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.GAME_STATE + '-chat');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error('Failed to load chat messages:', e);
  }
  return [WELCOME_MESSAGE];
};

const saveMessages = (messages: AIMessage[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.GAME_STATE + '-chat', JSON.stringify(messages));
  } catch (e) {
    console.error('Failed to save chat messages:', e);
  }
};

export default function AIAssistant() {
  const { currentScenario, currentScene, choices } = useGameState();
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedMessages = loadMessages();
    setMessages(savedMessages);
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && messages.length > 0) saveMessages(messages);
  }, [messages, isMounted]);

  const scrollToBottom = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const sendMessage = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text || isLoading) return;

    const userMessage: AIMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const recentChoices = Object.values(choices).slice(-3);
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({ role: m.role, content: m.content })),
          context: { currentScenario, currentScene, recentChoices },
        }),
      });
      const data = await response.json();

      if (data.success) {
        const assistantMessage: AIMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.message,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage: AIMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: '抱歉，我暂时无法回答。请稍后再试。🙏',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    const newWelcome: AIMessage = {
      id: 'welcome-' + Date.now(),
      role: 'assistant',
      content: '对话已清空。有什么新问题想问我吗？😊',
      timestamp: Date.now(),
    };
    setMessages([newWelcome]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!isMounted) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <Sparkles className="w-6 h-6 animate-pulse text-blue-500" />
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col bg-white dark:bg-slate-900 rounded-xl border shadow-lg overflow-hidden">
      {/* Header - 固定高度 */}
      <div className="flex-shrink-0 border-b bg-gradient-to-r from-blue-500 to-purple-600 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10 bg-white/20 border-2 border-white/30">
              <AvatarFallback className="bg-transparent text-white">
                <Bot className="w-5 h-5" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-white font-bold text-lg flex items-center gap-2">
                AI 智能助教
                <Badge className="bg-white/20 text-white border-0 text-xs">在线</Badge>
              </h2>
              <p className="text-white/80 text-sm">生命安全教育专家</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={clearChat} className="text-white/80 hover:text-white hover:bg-white/10 h-9 w-9" title="清空对话">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Context Badge */}
      {currentScenario && (
        <div className="flex-shrink-0 px-4 py-2 border-b bg-amber-50 dark:bg-amber-900/20">
          <Badge variant="outline" className="bg-amber-100 dark:bg-amber-800/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-700 text-xs">
            <BookOpen className="w-3 h-3 mr-1" />
            正在体验：{currentScenario}场景
          </Badge>
        </div>
      )}

      {/* Messages - 弹性高度，可滚动 */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-800/50">
        <div className="space-y-4 max-w-3xl mx-auto">
          <AnimatePresence mode="popLayout">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={cn('flex gap-3', message.role === 'user' && 'flex-row-reverse')}
              >
                {/* 头像 */}
                <div className="flex-shrink-0">
                  {message.role === 'assistant' ? (
                    <Avatar className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600">
                      <AvatarFallback className="bg-transparent text-white">
                        <Bot className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <Avatar className="w-8 h-8 bg-slate-200 dark:bg-slate-700">
                      <AvatarFallback className="bg-transparent">
                        <User className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>

                {/* 消息气泡 */}
                <div
                  className={cn(
                    'max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                    message.role === 'user'
                      ? 'bg-blue-500 text-white rounded-tr-sm'
                      : 'bg-white dark:bg-slate-700 shadow-sm border rounded-tl-sm'
                  )}
                >
                  <div className="whitespace-pre-wrap break-words">{message.content}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading indicator */}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <Avatar className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600">
                <AvatarFallback className="bg-transparent text-white">
                  <Bot className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-white dark:bg-slate-700 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
                  <span className="text-sm text-muted-foreground">思考中...</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Suggested Questions */}
      {messages.length <= 2 && (
        <div className="flex-shrink-0 px-4 py-3 border-t bg-white dark:bg-slate-800">
          <p className="text-xs text-muted-foreground mb-2">💡 推荐问题：</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.slice(0, 3).map((q, i) => (
              <Button key={i} variant="outline" size="sm" className="text-xs h-8 px-3 rounded-full" onClick={() => sendMessage(q)}>
                {q}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input - 固定高度 */}
      <div className="flex-shrink-0 p-4 border-t bg-white dark:bg-slate-800">
        <div className="flex gap-3 max-w-3xl mx-auto">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入你的问题..."
            disabled={isLoading}
            className="flex-1 rounded-full h-10 px-4"
          />
          <Button onClick={() => sendMessage()} disabled={!input.trim() || isLoading} className="rounded-full w-10 h-10 p-0 bg-blue-500 hover:bg-blue-600">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
