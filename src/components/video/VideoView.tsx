'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Play, Clock, BookOpen, ExternalLink, Search, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { VideoResource } from '@/types';

// 视频分类
const categories = [
  { id: 'all', name: '全部', icon: '📚' },
  { id: '地震自救', name: '地震自救', icon: '🏫' },
  { id: '火灾逃生', name: '火灾逃生', icon: '🔥' },
  { id: '暴雨应对', name: '暴雨应对', icon: '🌧️' },
  { id: '高温防护', name: '高温防护', icon: '☀️' },
  { id: '地质灾害', name: '地质灾害', icon: '🏔️' },
  { id: '综合科普', name: '综合科普', icon: '📖' },
];

export default function VideoView() {
  const [videoResources, setVideoResources] = useState<VideoResource[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoResource | null>(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // 加载视频数据
  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/content/videos');
      const data = await response.json();
      if (data.success) {
        setVideoResources(data.videos);
      }
    } catch (error) {
      console.error('Failed to load videos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 过滤视频
  const filteredVideos = videoResources.filter((video) => {
    const matchesCategory = activeCategory === 'all' || video.category === activeCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // 播放视频
  const playVideo = (video: VideoResource) => {
    setSelectedVideo(video);
    setShowPlayer(true);
  };

  // 在新窗口打开
  const openInNewTab = (bvid: string) => {
    window.open(`https://www.bilibili.com/video/${bvid}`, '_blank');
  };

  return (
    <div className="w-full min-h-[calc(100vh-200px)]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          <Play className="inline-block w-6 h-6 mr-2 text-red-500" />
          视频资源
        </h2>
        <p className="text-muted-foreground">精选B站应急科普视频，提升安全意识和自救能力</p>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6 space-y-4"
      >
        {/* Search */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜索视频（地震、火灾、暴雨...）"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
              className="rounded-full"
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.name}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Video Count */}
      {(searchQuery || activeCategory !== 'all') && (
        <p className="text-sm text-muted-foreground text-center mb-4">
          找到 {filteredVideos.length} 个相关视频
        </p>
      )}

      {/* Loading State */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        /* Video Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer h-full flex flex-col">
                  {/* Thumbnail */}
                  <div
                    className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center flex-shrink-0"
                    onClick={() => playVideo(video)}
                  >
                    <span className="text-5xl">{video.thumbnail}</span>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button size="lg" className="rounded-full w-14 h-14 p-0 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30">
                        <Play className="w-6 h-6 text-white fill-white ml-1" />
                      </Button>
                    </div>
                    <Badge variant="secondary" className="absolute bottom-2 right-2 bg-black/70 text-white border-0 text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {video.duration}
                    </Badge>
                    <Badge variant="secondary" className="absolute top-2 left-2 bg-red-500/90 text-white border-0 text-xs">
                      B站
                    </Badge>
                  </div>

                  <CardHeader className="pb-2 flex-shrink-0">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base line-clamp-2 leading-tight">{video.title}</CardTitle>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        <BookOpen className="w-3 h-3 mr-1" />
                        {video.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{video.views}观看</span>
                    </div>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col justify-between">
                    <CardDescription className="line-clamp-2 text-sm">
                      {video.description}
                    </CardDescription>
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className="flex-1 text-xs"
                        onClick={() => playVideo(video)}
                      >
                        <Play className="w-3 h-3 mr-1" />
                        播放
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openInNewTab(video.bvid)}
                      >
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredVideos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">没有找到相关视频</p>
          <Button
            variant="link"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
          >
            清除筛选条件
          </Button>
        </div>
      )}

      {/* Info Card */}
      {!isLoading && videoResources.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border-red-500/20">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
                <span>🎬 视频资源来自B站科普平台</span>
                <span className="hidden md:block">|</span>
                <span>总计 {videoResources.length} 个精选视频</span>
                <span className="hidden md:block">|</span>
                <span>点击播放即可观看</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Video Player Dialog */}
      <Dialog open={showPlayer} onOpenChange={setShowPlayer}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 overflow-hidden">
          <DialogHeader className="p-4 border-b">
            <div className="flex items-center justify-between">
              <DialogTitle className="flex items-center gap-2 text-base md:text-lg">
                <Play className="w-5 h-5 text-red-500 shrink-0" />
                <span className="line-clamp-1">{selectedVideo?.title}</span>
              </DialogTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => openInNewTab(selectedVideo?.bvid || '')}
                className="text-xs shrink-0"
              >
                <ExternalLink className="w-4 h-4 mr-1" />
                B站打开
              </Button>
            </div>
          </DialogHeader>
          <div className="aspect-video bg-black">
            {selectedVideo && (
              <iframe
                src={`https://player.bilibili.com/player.html?bvid=${selectedVideo.bvid}&autoplay=1&high_quality=1&danmaku=0`}
                className="w-full h-full"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            )}
          </div>
          {selectedVideo && (
            <div className="p-4 bg-muted/50">
              <p className="text-sm text-muted-foreground">{selectedVideo.description}</p>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge variant="outline" className="text-xs">
                  {selectedVideo.category}
                </Badge>
                <span className="text-xs text-muted-foreground">{selectedVideo.duration}</span>
                <span className="text-xs text-muted-foreground">{selectedVideo.views}观看</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
