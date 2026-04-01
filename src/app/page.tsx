'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState('scenario');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-100">
        <p>加载中...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="w-9 h-9 rounded-lg" />
            <div>
              <h1 className="font-bold text-amber-600">自然异闻录</h1>
              <p className="text-xs text-slate-500">生命安全教育平台</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">测试页面</h1>
          <p className="text-muted-foreground mb-8">当前视图: {view}</p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { id: 'scenario', name: '教学场景', icon: '🎮' },
              { id: 'ai', name: 'AI互动', icon: '🤖' },
              { id: 'video', name: '视频资源', icon: '📹' },
              { id: 'map', name: '灾害地图', icon: '🗺️' },
              { id: 'disaster', name: '灾害科普', icon: '📚' },
              { id: 'reflection', name: '学习反思', icon: '📝' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`p-4 rounded-lg border transition-all ${
                  view === item.id
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white hover:bg-slate-50 border-slate-200'
                }`}
              >
                <span className="text-2xl block mb-2">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 p-4 bg-green-100 rounded-lg max-w-md mx-auto">
            <p className="text-green-700">✅ 如果你看到这个页面不再刷新，说明问题已解决！</p>
          </div>
        </div>
      </main>
    </div>
  );
}
