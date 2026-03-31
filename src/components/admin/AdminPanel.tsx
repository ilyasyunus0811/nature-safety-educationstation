'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Shield,
  Users,
  BarChart3,
  Settings,
  Trash2,
  Clock,
  CheckCircle,
  FileText,
  Activity,
  Video,
  Plus,
  Edit,
  Save,
  X,
  RefreshCw,
  BookOpen,
  MessageSquare,
  Lightbulb,
  MapPin,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { VideoResource, Announcement, ScenarioTheme, ReflectionData, DisasterInfo, CausalChainGame } from '@/types';
import { ExtendedQuestion, defaultExtendedQuestions, saveExtendedQuestions } from '@/data/reflectionData';
import { defaultDisasterInfo, defaultCausalChainGames, getDisasterInfo, saveDisasterInfo, getCausalChainGames, saveCausalChainGames } from '@/data/disasterData';


interface AdminStats {
  totalUsers: number;
  activeUsersToday: number;
  totalScenariosCompleted: number;
  totalReflections: number;
}

interface UserInfo {
  id: string;
  username: string;
  email: string;
  role: string;
  createdAt: string;
  lastLoginAt: string;
  progress: {
    completedScenarios: string[];
    totalChoices: number;
    goodChoices: number;
  };
  reflectionsCount: number;
}

interface SystemSettings {
  siteName: string;
  version: string;
  maintenanceMode: boolean;
  lastUpdated: string;
}

interface AdminPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// 视频分类选项
const VIDEO_CATEGORIES = [
  { value: '地震自救', label: '地震自救' },
  { value: '火灾逃生', label: '火灾逃生' },
  { value: '暴雨应对', label: '暴雨应对' },
  { value: '高温防护', label: '高温防护' },
  { value: '地质灾害', label: '地质灾害' },
  { value: '综合科普', label: '综合科普' },
];

// 表情选项
const EMOJI_OPTIONS = ['🎬', '🏫', '🏔️', '🔥', '🌧️', '☀️', '🌊', '📚', '💪', '🚒', '🌡️', '📖', '⚠️', '❤️'];

export function AdminPanel({ open, onOpenChange }: AdminPanelProps) {
  const { isAuthenticated, isAdmin } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [videos, setVideos] = useState<VideoResource[]>([]);
  const [scenarios, setScenarios] = useState<ScenarioTheme[]>([]);
  const [reflections, setReflections] = useState<ReflectionData[]>([]);
  const [settings, setSettings] = useState<SystemSettings | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // 视频编辑状态
  const [editingVideo, setEditingVideo] = useState<VideoResource | null>(null);
  const [showVideoEditor, setShowVideoEditor] = useState(false);
  const [videoForm, setVideoForm] = useState({
    title: '',
    description: '',
    duration: '',
    category: '地震自救',
    thumbnail: '🎬',
    bvid: '',
    tags: '',
    views: '0',
  });

  // 删除确认
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: string; id: string } | null>(null);

  // 拓展思考状态
  const [extendedQuestions, setExtendedQuestions] = useState<ExtendedQuestion[]>([]);
  const [editingExtended, setEditingExtended] = useState<ExtendedQuestion | null>(null);
  const [showExtendedEditor, setShowExtendedEditor] = useState(false);
  const [extendedForm, setExtendedForm] = useState({
    title: '',
    location: '',
    weather: '',
    disaster: '',
    description: '',
    questionsJson: '',
    hintsJson: '',
    isActive: true,
  });

  // 灾害科普状态
  const [disasterData, setDisasterData] = useState<DisasterInfo[]>([]);
  const [causalGames, setCausalGames] = useState<CausalChainGame[]>([]);
  const [editingDisaster, setEditingDisaster] = useState<DisasterInfo | null>(null);
  const [showDisasterEditor, setShowDisasterEditor] = useState(false);
  const [disasterForm, setDisasterForm] = useState({
    name: '',
    icon: '🌋',
    cause: '',
    characteristics: '',
    prevention: '',
    relatedScenario: '',
    isActive: true,
  });

  // 加载管理员数据
  useEffect(() => {
    if (open && isAuthenticated && isAdmin) {
      loadAdminData();
      loadContentData();
      loadExtendedQuestions();
      loadDisasterData();
    }
  }, [open, isAuthenticated, isAdmin]);

  const loadExtendedQuestions = () => {
    const stored = localStorage.getItem('natural-chronicles-extended-questions');
    if (stored) {
      try {
        setExtendedQuestions(JSON.parse(stored));
      } catch {
        setExtendedQuestions(defaultExtendedQuestions);
      }
    } else {
      setExtendedQuestions(defaultExtendedQuestions);
    }
  };

  const loadDisasterData = () => {
    setDisasterData(getDisasterInfo());
    setCausalGames(getCausalChainGames());
  };

  const loadAdminData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin');
      const data = await response.json();

      if (data.success) {
        setStats(data.stats);
        setUsers(data.users);
        setReflections(data.reflections || []);
      }
    } catch (error) {
      console.error('Failed to load admin data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadContentData = async () => {
    try {
      // 加载视频
      const videosRes = await fetch('/api/content/videos');
      const videosData = await videosRes.json();
      if (videosData.success) {
        setVideos(videosData.videos);
      }

      // 加载场景
      const scenariosRes = await fetch('/api/content/scenarios');
      const scenariosData = await scenariosRes.json();
      if (scenariosData.success) {
        setScenarios(scenariosData.scenarios);
      }

      // 加载设置
      const settingsRes = await fetch('/api/content/settings');
      const settingsData = await settingsRes.json();
      if (settingsData.success) {
        setSettings(settingsData.settings);
      }
    } catch (error) {
      console.error('Failed to load content data:', error);
    }
  };

  // 删除用户
  const handleDeleteUser = async (userId: string) => {
    try {
      const response = await fetch('/api/admin', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });

      const data = await response.json();

      if (data.success) {
        loadAdminData();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Failed to delete user:', error);
      alert('删除用户失败');
    }
  };

  // 视频管理
  const handleAddVideo = () => {
    setEditingVideo(null);
    setVideoForm({
      title: '',
      description: '',
      duration: '',
      category: '地震自救',
      thumbnail: '🎬',
      bvid: '',
      tags: '',
      views: '0',
    });
    setShowVideoEditor(true);
  };

  const handleEditVideo = (video: VideoResource) => {
    setEditingVideo(video);
    setVideoForm({
      title: video.title,
      description: video.description,
      duration: video.duration,
      category: video.category,
      thumbnail: video.thumbnail,
      bvid: video.bvid,
      tags: video.tags.join(', '),
      views: video.views,
    });
    setShowVideoEditor(true);
  };

  const handleSaveVideo = async () => {
    if (!videoForm.title || !videoForm.bvid) {
      alert('请填写标题和BV号');
      return;
    }

    try {
      const videoData = {
        ...videoForm,
        tags: videoForm.tags.split(',').map(t => t.trim()).filter(Boolean),
      };

      let response;
      if (editingVideo) {
        response = await fetch('/api/content/videos', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingVideo.id, ...videoData }),
        });
      } else {
        response = await fetch('/api/content/videos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(videoData),
        });
      }

      const data = await response.json();
      if (data.success) {
        setShowVideoEditor(false);
        loadContentData();
        alert(editingVideo ? '视频更新成功' : '视频添加成功');
      } else {
        alert(data.message || '操作失败');
      }
    } catch (error) {
      console.error('Failed to save video:', error);
      alert('保存视频失败');
    }
  };

  const handleDeleteVideo = async (id: string) => {
    try {
      const response = await fetch('/api/content/videos', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await response.json();
      if (data.success) {
        setDeleteConfirm(null);
        loadContentData();
      } else {
        alert(data.message || '删除失败');
      }
    } catch (error) {
      console.error('Failed to delete video:', error);
      alert('删除视频失败');
    }
  };

  // 拓展思考管理
  const handleAddExtended = () => {
    setEditingExtended(null);
    setExtendedForm({
      title: '',
      location: '',
      weather: '',
      disaster: '',
      description: '',
      questionsJson: '[{"id":"q1","question":"问题1","placeholder":"请输入...","minLength":30}]',
      hintsJson: '["提示1","提示2"]',
      isActive: true,
    });
    setShowExtendedEditor(true);
  };

  const handleEditExtended = (question: ExtendedQuestion) => {
    setEditingExtended(question);
    setExtendedForm({
      title: question.title,
      location: question.scenario.location,
      weather: question.scenario.weather,
      disaster: question.scenario.disaster,
      description: question.scenario.description,
      questionsJson: JSON.stringify(question.questions),
      hintsJson: JSON.stringify(question.hints),
      isActive: question.isActive,
    });
    setShowExtendedEditor(true);
  };

  const handleSaveExtended = () => {
    if (!extendedForm.title || !extendedForm.description) {
      alert('请填写标题和场景描述');
      return;
    }

    try {
      const questions = JSON.parse(extendedForm.questionsJson);
      const hints = JSON.parse(extendedForm.hintsJson);

      const now = new Date().toISOString();
      const newQuestion: ExtendedQuestion = {
        id: editingExtended?.id || `eq-${Date.now()}`,
        title: extendedForm.title,
        scenario: {
          location: extendedForm.location,
          weather: extendedForm.weather,
          disaster: extendedForm.disaster,
          description: extendedForm.description,
        },
        questions,
        hints,
        isActive: extendedForm.isActive,
        createdAt: editingExtended?.createdAt || now,
        updatedAt: now,
      };

      let updatedQuestions: ExtendedQuestion[];
      if (editingExtended) {
        updatedQuestions = extendedQuestions.map(q => 
          q.id === editingExtended.id ? newQuestion : q
        );
      } else {
        updatedQuestions = [...extendedQuestions, newQuestion];
      }

      setExtendedQuestions(updatedQuestions);
      saveExtendedQuestions(updatedQuestions);
      setShowExtendedEditor(false);
      alert(editingExtended ? '更新成功' : '添加成功');
    } catch (e) {
      alert('JSON格式错误，请检查问题和提示的格式');
    }
  };

  const handleDeleteExtended = (id: string) => {
    const updatedQuestions = extendedQuestions.filter(q => q.id !== id);
    setExtendedQuestions(updatedQuestions);
    saveExtendedQuestions(updatedQuestions);
    setDeleteConfirm(null);
  };

  const handleToggleExtended = (id: string, isActive: boolean) => {
    const updatedQuestions = extendedQuestions.map(q => 
      q.id === id ? { ...q, isActive, updatedAt: new Date().toISOString() } : q
    );
    setExtendedQuestions(updatedQuestions);
    saveExtendedQuestions(updatedQuestions);
  };

  // 灾害科普管理
  const handleEditDisaster = (disaster: DisasterInfo) => {
    setEditingDisaster(disaster);
    setDisasterForm({
      name: disaster.name,
      icon: disaster.icon,
      cause: disaster.cause,
      characteristics: disaster.characteristics,
      prevention: disaster.prevention,
      relatedScenario: disaster.relatedScenario || '',
      isActive: disaster.isActive,
    });
    setShowDisasterEditor(true);
  };

  const handleSaveDisaster = () => {
    if (!disasterForm.name || !disasterForm.cause) {
      alert('请填写灾害名称和成因');
      return;
    }

    const now = new Date().toISOString();
    const updatedDisaster: DisasterInfo = {
      id: editingDisaster?.id || `disaster-${Date.now()}`,
      name: disasterForm.name,
      icon: disasterForm.icon,
      image: editingDisaster?.image || '/images/default-disaster.jpg',
      cause: disasterForm.cause,
      characteristics: disasterForm.characteristics,
      prevention: disasterForm.prevention,
      relatedScenario: disasterForm.relatedScenario || undefined,
      isActive: disasterForm.isActive,
      createdAt: editingDisaster?.createdAt || now,
      updatedAt: now,
    };

    let updatedData: DisasterInfo[];
    if (editingDisaster) {
      updatedData = disasterData.map(d => 
        d.id === editingDisaster.id ? updatedDisaster : d
      );
    } else {
      updatedData = [...disasterData, updatedDisaster];
    }

    setDisasterData(updatedData);
    saveDisasterInfo(updatedData);
    setShowDisasterEditor(false);
    alert(editingDisaster ? '更新成功' : '添加成功');
  };

  const handleToggleDisaster = (id: string, isActive: boolean) => {
    const updatedData = disasterData.map(d => 
      d.id === id ? { ...d, isActive, updatedAt: new Date().toISOString() } : d
    );
    setDisasterData(updatedData);
    saveDisasterInfo(updatedData);
  };

  const handleDeleteDisaster = (id: string) => {
    const updatedData = disasterData.filter(d => d.id !== id);
    setDisasterData(updatedData);
    saveDisasterInfo(updatedData);
    setDeleteConfirm(null);
  };

  // 格式化日期
  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // 非管理员不显示
  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[99vw] w-[1800px] max-h-[96vh] overflow-hidden flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            管理员控制面板
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="videos" className="mt-2 flex-1 flex flex-col min-h-0 overflow-hidden">
          <TabsList className="grid w-full grid-cols-7 flex-shrink-0 bg-muted/50 p-1.5 rounded-lg gap-0.5">
            <TabsTrigger value="videos" className="text-xs px-1.5 py-1.5 data-[state=active]:bg-background">
              <Video className="w-3.5 h-3.5 mr-1" />
              <span>视频</span>
            </TabsTrigger>
            <TabsTrigger value="scenarios" className="text-xs px-1.5 py-1.5 data-[state=active]:bg-background">
              <BookOpen className="w-3.5 h-3.5 mr-1" />
              <span>场景</span>
            </TabsTrigger>
            <TabsTrigger value="disaster" className="text-xs px-1.5 py-1.5 data-[state=active]:bg-background">
              <Zap className="w-3.5 h-3.5 mr-1" />
              <span>科普</span>
            </TabsTrigger>
            <TabsTrigger value="extended" className="text-xs px-1.5 py-1.5 data-[state=active]:bg-background">
              <Lightbulb className="w-3.5 h-3.5 mr-1" />
              <span>反思</span>
            </TabsTrigger>
            <TabsTrigger value="overview" className="text-xs px-1.5 py-1.5 data-[state=active]:bg-background">
              <BarChart3 className="w-3.5 h-3.5 mr-1" />
              <span>概览</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="text-xs px-1.5 py-1.5 data-[state=active]:bg-background">
              <Users className="w-3.5 h-3.5 mr-1" />
              <span>用户</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="text-xs px-1.5 py-1.5 data-[state=active]:bg-background">
              <Settings className="w-3.5 h-3.5 mr-1" />
              <span>设置</span>
            </TabsTrigger>
          </TabsList>

          {/* 视频管理 */}
          <TabsContent value="videos" className="mt-2 overflow-y-auto flex-1 pr-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-lg">视频资源管理</CardTitle>
                    <CardDescription>管理平台视频资源，添加、编辑或删除视频</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        loadContentData();
                      }}
                    >
                      <RefreshCw className="w-4 h-4 mr-1" />
                      刷新
                    </Button>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleAddVideo();
                      }}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      添加视频
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {videos.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      暂无视频资源
                    </div>
                  ) : (
                    videos.map((video) => (
                      <div
                        key={video.id}
                        className="flex items-center p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors gap-4"
                      >
                        {/* 缩略图 */}
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-2xl shrink-0">
                          {video.thumbnail}
                        </div>
                        
                        {/* 视频信息 */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold truncate text-base">{video.title}</span>
                            <Badge variant="secondary" className="text-xs shrink-0">
                              {video.category}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>BV: {video.bvid}</span>
                            <span>时长: {video.duration}</span>
                            <span>{video.views} 观看</span>
                          </div>
                        </div>

                        {/* 操作按钮 - 上下排列 */}
                        <div className="flex flex-col gap-1.5 shrink-0">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleEditVideo(video);
                            }}
                          >
                            <Edit className="w-3.5 h-3.5 mr-1" />
                            编辑
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setDeleteConfirm({ type: 'video', id: video.id });
                            }}
                          >
                            <Trash2 className="w-3.5 h-3.5 mr-1" />
                            删除
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* 添加说明 */}
                <div className="mt-4 p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>提示：</strong>添加视频时，BV号请填写B站视频的真实BV号（如 BV1ri4y1u7NX），
                    用户可以直接在平台内观看视频。
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 场景管理 */}
          <TabsContent value="scenarios" className="mt-2 overflow-y-auto flex-1 pr-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">教学场景管理</CardTitle>
                <CardDescription>查看和管理教学场景内容</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {scenarios.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      暂无场景数据
                    </div>
                  ) : (
                    scenarios.map((scenario) => (
                      <div
                        key={scenario.id}
                        className="p-4 rounded-lg border bg-card"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-3xl">{scenario.icon}</div>
                            <div>
                              <h3 className="font-medium">{scenario.name}</h3>
                              <p className="text-sm text-muted-foreground">{scenario.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="outline">{scenario.scenes.length} 个场景</Badge>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                          {scenario.scenes.slice(0, 4).map((scene) => (
                            <div key={scene.id} className="p-2 rounded bg-muted/50 truncate">
                              {scene.icon} {scene.title}
                            </div>
                          ))}
                          {scenario.scenes.length > 4 && (
                            <div className="p-2 rounded bg-muted/50 text-muted-foreground">
                              +{scenario.scenes.length - 4} 更多
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* 说明 */}
                <div className="mt-4 p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>提示：</strong>场景内容存储在代码中，如需修改场景剧情，请联系开发人员。
                    您可以在「系统设置」中查看数据文件位置。
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 灾害科普管理 */}
          <TabsContent value="disaster" className="mt-2 overflow-y-auto flex-1 pr-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-lg">灾害科普管理</CardTitle>
                    <CardDescription>管理灾害百科信息和因果链游戏</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  灾害类型列表
                </h4>
                <div className="space-y-3">
                  {disasterData.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      暂无灾害数据
                    </div>
                  ) : (
                    disasterData.map((disaster) => (
                      <div
                        key={disaster.id}
                        className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-red-500/20 flex items-center justify-center text-xl shrink-0">
                              {disaster.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">{disaster.name}</span>
                                {disaster.isActive ? (
                                  <Badge className="bg-green-500/90 text-white text-xs">启用</Badge>
                                ) : (
                                  <Badge variant="outline" className="text-xs">禁用</Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground line-clamp-1">{disaster.cause}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Switch
                              checked={disaster.isActive}
                              onCheckedChange={(checked) => handleToggleDisaster(disaster.id, checked)}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleEditDisaster(disaster);
                              }}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-500 hover:text-red-600 hover:bg-red-50"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setDeleteConfirm({ type: 'disaster', id: disaster.id });
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-4 p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>提示：</strong>灾害科普数据支持编辑和启用/禁用操作。因果链游戏数据暂存于本地存储中。
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 拓展思考管理 */}
          <TabsContent value="extended" className="mt-2 overflow-y-auto flex-1 pr-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-lg">拓展思考管理</CardTitle>
                    <CardDescription>管理反思板块的拓展思考题目</CardDescription>
                  </div>
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAddExtended();
                    }}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    添加题目
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {extendedQuestions.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      暂无拓展思考题目
                    </div>
                  ) : (
                    extendedQuestions.map((question) => (
                      <div
                        key={question.id}
                        className="p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-medium">{question.title}</span>
                              {question.isActive ? (
                                <Badge className="bg-green-500/90 text-white text-xs">启用</Badge>
                              ) : (
                                <Badge variant="outline" className="text-xs">禁用</Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {question.scenario.location}
                              </span>
                              <span>|</span>
                              <span>{question.scenario.disaster}</span>
                              <span>|</span>
                              <span>{question.questions.length} 个问题</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                              {question.scenario.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Switch
                              checked={question.isActive}
                              onCheckedChange={(checked) => handleToggleExtended(question.id, checked)}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleEditExtended(question);
                              }}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-500 hover:text-red-600 hover:bg-red-50"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setDeleteConfirm({ type: 'extended', id: question.id });
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-4 p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>提示：</strong>拓展思考题目用于检验学习成效，让学生应用所学知识分析实际场景。
                    可以设置多个问题，系统会自动检查字数要求。
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 数据概览 */}
          <TabsContent value="overview" className="mt-2 overflow-y-auto flex-1 pr-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Activity className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : stats ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0 }}
                >
                  <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
                    <CardHeader className="pb-2">
                      <CardDescription className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        总用户数
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                        {stats.totalUsers}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
                    <CardHeader className="pb-2">
                      <CardDescription className="flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        今日活跃
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                        {stats.activeUsersToday}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
                    <CardHeader className="pb-2">
                      <CardDescription className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        场景完成
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                        {stats.totalScenariosCompleted}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="bg-gradient-to-br from-amber-500/10 to-amber-600/10 border-amber-500/20">
                    <CardHeader className="pb-2">
                      <CardDescription className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        学习反思
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                        {stats.totalReflections}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                暂无数据
              </div>
            )}

            {/* 统计信息 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Video className="w-4 h-4" />
                    视频统计
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold">{videos.length}</div>
                      <div className="text-sm text-muted-foreground">视频总数</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">
                        {new Set(videos.map(v => v.category)).size}
                      </div>
                      <div className="text-sm text-muted-foreground">分类数</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    场景统计
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold">{scenarios.length}</div>
                      <div className="text-sm text-muted-foreground">场景主题</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">
                        {scenarios.reduce((sum, s) => sum + s.scenes.length, 0)}
                      </div>
                      <div className="text-sm text-muted-foreground">场景总数</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 用户管理 */}
          <TabsContent value="users" className="mt-2 overflow-y-auto flex-1 pr-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">用户列表</CardTitle>
                <CardDescription>
                  管理平台用户，查看用户活动状态
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {users.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      暂无用户
                    </div>
                  ) : (
                    users.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <span className="text-white font-medium">
                              {user.username.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{user.username}</span>
                              {user.role === 'admin' && (
                                <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300">
                                  <Shield className="w-3 h-3 mr-1" />
                                  管理员
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {user.email}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="hidden md:block text-sm text-muted-foreground text-right">
                            <div className="flex items-center gap-1 justify-end">
                              <Clock className="w-3 h-3" />
                              {formatDate(user.lastLoginAt)}
                            </div>
                            <div className="flex items-center gap-1 mt-1 justify-end">
                              <CheckCircle className="w-3 h-3" />
                              完成 {user.progress.completedScenarios.length} 个场景
                            </div>
                          </div>

                          {user.role !== 'admin' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setDeleteConfirm({ type: 'user', id: user.id });
                              }}
                              className="text-red-500 hover:text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 系统设置 */}
          <TabsContent value="settings" className="mt-2 overflow-y-auto flex-1 pr-2">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">管理员账户</CardTitle>
                  <CardDescription>
                    默认管理员账户信息
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <div>
                      <div className="font-medium">用户名</div>
                      <div className="text-sm text-muted-foreground">admin</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <div>
                      <div className="font-medium">密码</div>
                      <div className="text-sm text-muted-foreground">admin123</div>
                    </div>
                    <Badge variant="outline" className="text-amber-600 border-amber-200">
                      建议修改
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">系统信息</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">系统名称</span>
                    <span className="font-medium">{settings?.siteName || '自然异闻录'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">版本</span>
                    <span className="font-medium">{settings?.version || '1.0.0'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">数据存储</span>
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      本地文件存储
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">最后更新</span>
                    <span className="font-medium text-sm">
                      {settings?.lastUpdated ? formatDate(settings.lastUpdated) : '-'}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">功能说明</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• <strong>视频管理</strong>：可以添加、编辑、删除B站视频资源</p>
                    <p>• <strong>场景管理</strong>：查看教学场景内容和结构</p>
                    <p>• <strong>用户管理</strong>：查看用户列表，删除普通用户（管理员不可删除）</p>
                    <p>• <strong>数据统计</strong>：查看平台使用数据统计</p>
                    <p>• 视频添加时需填写正确的B站BV号，如：BV1ri4y1u7NX</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* 视频编辑器对话框 */}
        <Dialog open={showVideoEditor} onOpenChange={setShowVideoEditor}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingVideo ? '编辑视频' : '添加视频'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">标题 *</Label>
                <Input
                  id="title"
                  value={videoForm.title}
                  onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                  placeholder="视频标题"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bvid">BV号 *</Label>
                <Input
                  id="bvid"
                  value={videoForm.bvid}
                  onChange={(e) => setVideoForm({ ...videoForm, bvid: e.target.value })}
                  placeholder="如：BV1ri4y1u7NX"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>分类 *</Label>
                  <Select
                    value={videoForm.category}
                    onValueChange={(value) => setVideoForm({ ...videoForm, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {VIDEO_CATEGORIES.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">时长</Label>
                  <Input
                    id="duration"
                    value={videoForm.duration}
                    onChange={(e) => setVideoForm({ ...videoForm, duration: e.target.value })}
                    placeholder="如：5:30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>图标</Label>
                  <Select
                    value={videoForm.thumbnail}
                    onValueChange={(value) => setVideoForm({ ...videoForm, thumbnail: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EMOJI_OPTIONS.map((emoji) => (
                        <SelectItem key={emoji} value={emoji}>
                          {emoji}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="views">播放量</Label>
                  <Input
                    id="views"
                    value={videoForm.views}
                    onChange={(e) => setVideoForm({ ...videoForm, views: e.target.value })}
                    placeholder="如：10万"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">描述</Label>
                <Textarea
                  id="description"
                  value={videoForm.description}
                  onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })}
                  placeholder="视频描述"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">标签（逗号分隔）</Label>
                <Input
                  id="tags"
                  value={videoForm.tags}
                  onChange={(e) => setVideoForm({ ...videoForm, tags: e.target.value })}
                  placeholder="如：地震, 自救, 逃生"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowVideoEditor(false)}>
                  <X className="w-4 h-4 mr-1" />
                  取消
                </Button>
                <Button onClick={handleSaveVideo}>
                  <Save className="w-4 h-4 mr-1" />
                  保存
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* 删除确认对话框 */}
        <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>确认删除</AlertDialogTitle>
              <AlertDialogDescription>
                {deleteConfirm?.type === 'video'
                  ? '确定要删除这个视频吗？此操作不可恢复。'
                  : deleteConfirm?.type === 'extended'
                  ? '确定要删除这个拓展思考题目吗？此操作不可恢复。'
                  : deleteConfirm?.type === 'disaster'
                  ? '确定要删除这个灾害信息吗？此操作不可恢复。'
                  : '确定要删除这个用户吗？此操作不可恢复。'}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>取消</AlertDialogCancel>
              <AlertDialogAction
                className="bg-red-500 hover:bg-red-600"
                onClick={() => {
                  if (deleteConfirm?.type === 'video') {
                    handleDeleteVideo(deleteConfirm.id);
                  } else if (deleteConfirm?.type === 'user') {
                    handleDeleteUser(deleteConfirm.id);
                    setDeleteConfirm(null);
                  } else if (deleteConfirm?.type === 'extended') {
                    handleDeleteExtended(deleteConfirm.id);
                  } else if (deleteConfirm?.type === 'disaster') {
                    handleDeleteDisaster(deleteConfirm.id);
                  }
                }}
              >
                删除
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* 拓展思考编辑器对话框 */}
        <Dialog open={showExtendedEditor} onOpenChange={setShowExtendedEditor}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingExtended ? '编辑拓展思考' : '添加拓展思考'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ext-title">标题 *</Label>
                <Input
                  id="ext-title"
                  value={extendedForm.title}
                  onChange={(e) => setExtendedForm({ ...extendedForm, title: e.target.value })}
                  placeholder="如：山区暴雨灾害应对"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ext-location">地点</Label>
                  <Input
                    id="ext-location"
                    value={extendedForm.location}
                    onChange={(e) => setExtendedForm({ ...extendedForm, location: e.target.value })}
                    placeholder="如：四川省某山区"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ext-weather">天气</Label>
                  <Input
                    id="ext-weather"
                    value={extendedForm.weather}
                    onChange={(e) => setExtendedForm({ ...extendedForm, weather: e.target.value })}
                    placeholder="如：连续3天暴雨"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ext-disaster">灾害类型</Label>
                  <Input
                    id="ext-disaster"
                    value={extendedForm.disaster}
                    onChange={(e) => setExtendedForm({ ...extendedForm, disaster: e.target.value })}
                    placeholder="如：山体滑坡"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ext-description">场景描述 *</Label>
                <Textarea
                  id="ext-description"
                  value={extendedForm.description}
                  onChange={(e) => setExtendedForm({ ...extendedForm, description: e.target.value })}
                  placeholder="详细描述灾害场景，包括时间、地点、人物、事件等..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ext-questions">问题列表 (JSON格式) *</Label>
                <Textarea
                  id="ext-questions"
                  value={extendedForm.questionsJson}
                  onChange={(e) => setExtendedForm({ ...extendedForm, questionsJson: e.target.value })}
                  placeholder='[{"id":"q1","question":"问题内容","placeholder":"输入提示","minLength":30}]'
                  rows={4}
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  格式：数组形式，每项包含id、question、placeholder、minLength字段
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ext-hints">提示列表 (JSON格式)</Label>
                <Textarea
                  id="ext-hints"
                  value={extendedForm.hintsJson}
                  onChange={(e) => setExtendedForm({ ...extendedForm, hintsJson: e.target.value })}
                  placeholder='["提示1","提示2","提示3"]'
                  rows={2}
                  className="font-mono text-sm"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="ext-active">启用状态</Label>
                <Switch
                  id="ext-active"
                  checked={extendedForm.isActive}
                  onCheckedChange={(checked) => setExtendedForm({ ...extendedForm, isActive: checked })}
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowExtendedEditor(false)}>
                  <X className="w-4 h-4 mr-1" />
                  取消
                </Button>
                <Button onClick={handleSaveExtended}>
                  <Save className="w-4 h-4 mr-1" />
                  保存
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* 灾害编辑器对话框 */}
        <Dialog open={showDisasterEditor} onOpenChange={setShowDisasterEditor}>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingDisaster ? '编辑灾害信息' : '添加灾害信息'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="disaster-name">灾害名称 *</Label>
                  <Input
                    id="disaster-name"
                    value={disasterForm.name}
                    onChange={(e) => setDisasterForm({ ...disasterForm, name: e.target.value })}
                    placeholder="如：地震"
                  />
                </div>
                <div className="space-y-2">
                  <Label>图标</Label>
                  <Select
                    value={disasterForm.icon}
                    onValueChange={(value) => setDisasterForm({ ...disasterForm, icon: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {['🌋', '🏫', '🌀', '🏔️', '🌊', '🔥', '☀️', '🌪️', '❄️', '⛈️'].map((emoji) => (
                        <SelectItem key={emoji} value={emoji}>
                          {emoji}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="disaster-cause">成因 *</Label>
                <Textarea
                  id="disaster-cause"
                  value={disasterForm.cause}
                  onChange={(e) => setDisasterForm({ ...disasterForm, cause: e.target.value })}
                  placeholder="灾害形成的原因..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="disaster-characteristics">特点</Label>
                <Textarea
                  id="disaster-characteristics"
                  value={disasterForm.characteristics}
                  onChange={(e) => setDisasterForm({ ...disasterForm, characteristics: e.target.value })}
                  placeholder="灾害的主要特点..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="disaster-prevention">防护措施</Label>
                <Textarea
                  id="disaster-prevention"
                  value={disasterForm.prevention}
                  onChange={(e) => setDisasterForm({ ...disasterForm, prevention: e.target.value })}
                  placeholder="灾害的防护措施..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="disaster-scenario">关联场景ID</Label>
                <Input
                  id="disaster-scenario"
                  value={disasterForm.relatedScenario}
                  onChange={(e) => setDisasterForm({ ...disasterForm, relatedScenario: e.target.value })}
                  placeholder="如：earthquake（可选）"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="disaster-active">启用状态</Label>
                <Switch
                  id="disaster-active"
                  checked={disasterForm.isActive}
                  onCheckedChange={(checked) => setDisasterForm({ ...disasterForm, isActive: checked })}
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowDisasterEditor(false)}>
                  <X className="w-4 h-4 mr-1" />
                  取消
                </Button>
                <Button onClick={handleSaveDisaster}>
                  <Save className="w-4 h-4 mr-1" />
                  保存
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
  );
}
