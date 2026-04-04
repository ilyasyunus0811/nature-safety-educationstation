'use client';

import { useState, useCallback, useMemo, memo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Globe,
  AlertTriangle,
  Shield,
  Play,
  Video,
  Target,
  ChevronRight,
  Users,
  DollarSign,
  AlertCircle,
  MapPin,
  Info,
  Clock,
} from 'lucide-react';
import { useGameState } from '@/hooks/useGameState';
import { getFirstScene } from '@/data/storyData';
import { cn } from '@/lib/utils';
import dynamic from 'next/dynamic';
import ChinaMap from './ChinaMap';
import {
  chinaDisasters,
  disasterColors,
  disasterTypeNames,
  getDisasterYears,
  type ChinaDisaster,
  type DisasterType,
} from '@/data/chinaDisasters';

// 动态导入3D地球组件
const Earth3D = dynamic(() => import('./Earth3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl">
      <div className="text-white text-sm">加载3D地球中...</div>
    </div>
  ),
});

// 灾害类型配置
const disasterTypes: { id: DisasterType | null; name: string; icon: string; color: string; scenarioId?: string }[] = [
  { id: null, name: '全部', icon: '📋', color: 'slate' },
  { id: 'earthquake', name: '地震', icon: '🌋', color: 'red', scenarioId: 'earthquake' },
  { id: 'landslide', name: '滑坡', icon: '🏔️', color: 'orange', scenarioId: 'landslide' },
  { id: 'rainstorm', name: '暴雨', icon: '🌧️', color: 'blue', scenarioId: 'rainstorm' },
  { id: 'fire', name: '火灾', icon: '🔥', color: 'amber', scenarioId: 'fire' },
  { id: 'heatwave', name: '高温', icon: '☀️', color: 'yellow', scenarioId: 'heatwave' },
  { id: 'flood', name: '洪水', icon: '🌊', color: 'cyan', scenarioId: 'rainstorm' },
  { id: 'freezing', name: '冰冻', icon: '❄️', color: 'slate', scenarioId: 'rainstorm' },
];

// 颜色配置
const colorClasses: Record<string, string> = {
  red: 'bg-red-500', orange: 'bg-orange-500', blue: 'bg-blue-500',
  amber: 'bg-amber-500', yellow: 'bg-yellow-500', cyan: 'bg-cyan-500',
  slate: 'bg-slate-500',
};

// 获取所有有灾害的年份（从新到旧）
const disasterYears = getDisasterYears();

// 省份列表
const provinces = [
  '北京', '天津', '河北', '山西', '内蒙古',
  '辽宁', '吉林', '黑龙江',
  '上海', '江苏', '浙江', '安徽', '福建', '江西', '山东',
  '河南', '湖北', '湖南', '广东', '广西', '海南',
  '重庆', '四川', '贵州', '云南', '西藏',
  '陕西', '甘肃', '青海', '宁夏', '新疆',
  '台湾', '香港', '澳门'
];

// 省份风险评估数据
const provinceRiskData: Record<string, { risks: Array<{ type: string; level: string; description: string }>; tips: string[] }> = {
  '四川': { risks: [{ type: 'earthquake', level: 'high', description: '青藏高原地震区，地震活动频繁' }], tips: ['掌握地震逃生技能'] },
  '河北': { risks: [{ type: 'earthquake', level: 'high', description: '华北地震带核心区域' }], tips: ['掌握地震应急避险技能'] },
  '广东': { risks: [{ type: 'rainstorm', level: 'high', description: '台风频繁登陆区域' }], tips: ['台风季节做好防范准备'] },
  '河南': { risks: [{ type: 'rainstorm', level: 'high', description: '极端暴雨风险' }], tips: ['暴雨天避免外出'] },
};

export default function MapView() {
  const [selectedLocation, setSelectedLocation] = useState<ChinaDisaster | null>(null);
  const [activeTab, setActiveTab] = useState('map');
  const [selectedType, setSelectedType] = useState<DisasterType | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [selected3DLocation, setSelected3DLocation] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const { setCurrentView, startScenario } = useGameState();

  // 根据类型和年份筛选
  const filteredLocations = useMemo(() => {
    let result = chinaDisasters;
    if (selectedType) {
      result = result.filter(loc => loc.type === selectedType);
    }
    if (selectedYear) {
      result = result.filter(loc => loc.year === selectedYear);
    }
    return result;
  }, [selectedType, selectedYear]);

  const provinceRisk = useMemo(() => {
    if (!selectedProvince) return null;
    return provinceRiskData[selectedProvince] || null;
  }, [selectedProvince]);

  const earth3DMarkers = useMemo(() => {
    return filteredLocations.map(loc => ({
      id: loc.id,
      name: loc.name,
      lat: loc.lat,
      lng: loc.lng,
      type: loc.type,
      description: loc.description || '',
      year: loc.year,
      details: `${loc.casualties || ''}\n经济损失: ${loc.economicLoss || '未知'}`,
    }));
  }, [filteredLocations]);

  const getTypeInfo = useCallback((typeId: DisasterType) => {
    return disasterTypes.find(t => t.id === typeId) || disasterTypes[1];
  }, []);

  const handleStartLearning = useCallback((location: ChinaDisaster) => {
    const typeInfo = getTypeInfo(location.type);
    if (typeInfo.scenarioId) {
      const firstScene = getFirstScene(typeInfo.scenarioId);
      if (firstScene) {
        startScenario(typeInfo.scenarioId, firstScene.id);
        setCurrentView('scenario');
      }
    }
    setSelectedLocation(null);
  }, [getTypeInfo, startScenario, setCurrentView]);

  const handleWatchVideos = useCallback(() => {
    setCurrentView('video');
    setSelectedLocation(null);
  }, [setCurrentView]);

  // 处理地图上点击灾害点
  const handleSelectDisasterFromMap = useCallback((disaster: ChinaDisaster) => {
    setSelectedLocation(disaster);
  }, []);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Header */}
      <div className="text-center shrink-0">
        <h2 className="text-xl md:text-2xl font-bold mb-1">
          <Globe className="inline-block w-5 h-5 mr-2 text-blue-500" />
          灾害地图
        </h2>
        <p className="text-sm text-muted-foreground">探索中国自然灾害分布，学习防灾减灾知识</p>
      </div>

      {/* 省份选择器 */}
      <Card className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-500/20 shrink-0">
        <CardContent className="p-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium">如果你在</span>
            </div>
            <Select value={selectedProvince} onValueChange={setSelectedProvince}>
              <SelectTrigger className="w-[140px] h-8 text-sm">
                <SelectValue placeholder="选择省份" />
              </SelectTrigger>
              <SelectContent>
                {provinces.map((province) => (
                  <SelectItem key={province} value={province} className="text-sm">
                    {province}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {provinceRisk && (
            <div className="mt-3 pt-3 border-t border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">{selectedProvince}的灾害风险评估</span>
              </div>
              <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-xs">
                {provinceRisk.risks.map((risk, i) => (
                  <div key={i}>{risk.description}</div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 灾害类型筛选 */}
      <div className="flex flex-wrap justify-center gap-1.5 shrink-0">
        {disasterTypes.map((type) => (
          <Button
            key={type.id ?? 'all'}
            variant={selectedType === type.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedType(type.id)}
            className="rounded-full text-xs h-7"
          >
            <span className="mr-0.5">{type.icon}</span>
            {type.name}
          </Button>
        ))}
      </div>

      {/* Main Content - 地图区域扩展到全宽 */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-2 shrink-0">
          <TabsTrigger value="map"><Globe className="w-4 h-4 mr-1" />平面视图</TabsTrigger>
          <TabsTrigger value="earth"><Target className="w-4 h-4 mr-1" />3D地球视图</TabsTrigger>
        </TabsList>

        {/* 灾害分布地图 - 点击灾害点可查看详情 */}
        <TabsContent value="map" className="mt-2">
          <div className="relative rounded-xl overflow-hidden border shadow-lg w-full bg-gradient-to-br from-sky-50 to-blue-100 dark:from-slate-900 dark:to-slate-800 h-[480px] md:h-[550px] lg:h-[600px] xl:h-[650px]">
            <ChinaMap
              onSelectDisaster={handleSelectDisasterFromMap}
            />
          </div>
        </TabsContent>

        {/* 3D地球视图 */}
        <TabsContent value="earth" className="mt-2">
          <div className="relative rounded-xl overflow-hidden border shadow-md w-full" style={{ height: '320px' }}>
            <Earth3D
              markers={earth3DMarkers}
              selectedId={selected3DLocation}
              onSelectMarker={(id) => {
                setSelected3DLocation(id);
                if (id) {
                  const loc = chinaDisasters.find(l => l.id === id);
                  if (loc) setSelectedLocation(loc);
                }
              }}
              height="320px"
            />
          </div>
        </TabsContent>
      </Tabs>

      {/* 地图声明 */}
      <div className="text-center py-2 px-4">
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          本地图数据仅供参考，实际边界以官方公布为准。地图完整表示中国领土，包括台湾地区、南海诸岛等。本地图仅用于科普教育仅参考！
        </p>
      </div>

      {/* 灾害案例列表 */}
      <div className="shrink-0">
        {/* 大时间线 - 可滑动选择 */}
        <Card className="mb-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 border-blue-200 dark:border-slate-600">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-semibold">灾害时间线</span>
              </div>
              {selectedYear && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedYear(null)}
                  className="text-xs h-7 px-2"
                >
                  显示全部
                </Button>
              )}
            </div>
            {/* 横向可滑动时间线 */}
            <div className="relative overflow-x-auto pb-2 scrollbar-thin">
              <div className="flex items-center gap-2 min-w-max">
                {/* 全部按钮 */}
                <button
                  onClick={() => setSelectedYear(null)}
                  className={cn(
                    "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all",
                    selectedYear === null
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                      : "bg-white dark:bg-slate-600 text-slate-600 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-slate-500"
                  )}
                >
                  全部
                </button>
                {/* 分隔线 */}
                <div className="w-px h-8 bg-slate-300 dark:bg-slate-500" />
                {/* 年份按钮 */}
                {disasterYears.map((year, index) => {
                  const disasters = chinaDisasters.filter(d => d.year === year);
                  const disasterCount = disasters.length;
                  return (
                    <div key={year} className="flex items-center">
                      <button
                        onClick={() => setSelectedYear(year)}
                        className={cn(
                          "flex-shrink-0 flex flex-col items-center px-4 py-2 rounded-xl transition-all min-w-[70px]",
                          selectedYear === year
                            ? "bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/30 scale-105"
                            : "bg-white dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-blue-100 dark:hover:bg-slate-500 hover:scale-102"
                        )}
                      >
                        <span className="text-base font-bold">{year}</span>
                        <span className={cn(
                          "text-xs mt-0.5",
                          selectedYear === year ? "text-blue-100" : "text-slate-400"
                        )}>
                          {disasterCount}个案例
                        </span>
                      </button>
                      {/* 连接线 */}
                      {index < disasterYears.length - 1 && (
                        <div className="w-6 h-0.5 bg-gradient-to-r from-blue-300 to-indigo-300 dark:from-slate-500 dark:to-slate-600 mx-1" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {/* 滑动杆选择器 */}
            <div className="mt-4 pt-3 border-t border-blue-200 dark:border-slate-600">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500">2008</span>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {selectedYear || '全部年份'}
                </span>
                <span className="text-xs text-slate-500">2025</span>
              </div>
              <input
                type="range"
                min={0}
                max={disasterYears.length}
                value={selectedYear ? disasterYears.indexOf(selectedYear) + 1 : 0}
                onChange={(e) => {
                  const index = parseInt(e.target.value);
                  if (index === 0) {
                    setSelectedYear(null);
                  } else {
                    setSelectedYear(disasterYears[index - 1]);
                  }
                }}
                className="w-full h-2 bg-gradient-to-r from-slate-200 to-blue-300 dark:from-slate-600 dark:to-blue-600 rounded-lg appearance-none cursor-pointer slider-thumb"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${selectedYear ? ((disasterYears.indexOf(selectedYear) + 1) / disasterYears.length * 100) : 0}%, #e2e8f0 ${selectedYear ? ((disasterYears.indexOf(selectedYear) + 1) / disasterYears.length * 100) : 0}%, #e2e8f0 100%)`
                }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px] text-slate-400">← 拖动选择年份 →</span>
                <button
                  onClick={() => setSelectedYear(null)}
                  className="text-[10px] text-blue-500 hover:text-blue-600"
                >
                  重置
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 列表标题 */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            灾害案例列表
          </h3>
          <span className="text-sm text-muted-foreground">共 {filteredLocations.length} 个案例</span>
        </div>

        {/* 单列卡片列表 */}
        <div className="flex flex-col gap-3">
          {filteredLocations.map((location) => {
            const typeInfo = getTypeInfo(location.type);
            return (
              <Card
                key={location.id}
                className="hover:shadow-lg transition-all cursor-pointer hover:scale-[1.01] group border-l-4"
                style={{ borderLeftColor: disasterColors[location.type] }}
                onClick={() => setSelectedLocation(location)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* 图标 */}
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md",
                      colorClasses[typeInfo.color] || 'bg-gray-500'
                    )}>
                      {typeInfo.icon}
                    </div>
                    {/* 信息 */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-lg">{location.name}</span>
                        <Badge variant="outline" className="text-xs">{location.year}年</Badge>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {location.province}
                        </span>
                        {location.magnitude && (
                          <span className="text-red-500 dark:text-red-400 font-medium">
                            {location.magnitude}
                          </span>
                        )}
                      </div>
                    </div>
                    {/* 箭头 */}
                    <ChevronRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 灾害详情弹窗 */}
      <Dialog open={!!selectedLocation} onOpenChange={() => setSelectedLocation(null)}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedLocation && (
                <>
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-sm"
                    style={{ backgroundColor: disasterColors[selectedLocation.type] }}
                  >
                    {getTypeInfo(selectedLocation.type).icon}
                  </span>
                  {selectedLocation.name}灾害
                </>
              )}
            </DialogTitle>
          </DialogHeader>
          {selectedLocation && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline">{selectedLocation.province}</Badge>
                <Badge variant="outline">{selectedLocation.year}年</Badge>
                {selectedLocation.magnitude && <Badge variant="destructive">{selectedLocation.magnitude}</Badge>}
              </div>
              <p className="text-sm text-muted-foreground">{selectedLocation.description}</p>
              {selectedLocation.casualties && (
                <div className="flex items-start gap-2 text-sm">
                  <Users className="w-4 h-4 mt-0.5 text-red-500" />
                  <div><span className="font-medium">伤亡情况：</span>{selectedLocation.casualties}</div>
                </div>
              )}
              {selectedLocation.economicLoss && (
                <div className="flex items-start gap-2 text-sm">
                  <DollarSign className="w-4 h-4 mt-0.5 text-amber-500" />
                  <div><span className="font-medium">经济损失：</span>{selectedLocation.economicLoss}</div>
                </div>
              )}
              {selectedLocation.secondaryDisaster && (
                <div className="flex items-start gap-2 text-sm">
                  <AlertCircle className="w-4 h-4 mt-0.5 text-orange-500" />
                  <div><span className="font-medium">次生灾害：</span>{selectedLocation.secondaryDisaster}</div>
                </div>
              )}
              {selectedLocation.lesson && (
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-green-700 dark:text-green-300">学习要点</span>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400">{selectedLocation.lesson}</p>
                </div>
              )}
              <div className="flex gap-2 pt-2">
                <Button className="flex-1" size="sm" onClick={() => handleStartLearning(selectedLocation)}>
                  <Play className="w-4 h-4 mr-1" />开始学习
                </Button>
                <Button variant="outline" className="flex-1" size="sm" onClick={handleWatchVideos}>
                  <Video className="w-4 h-4 mr-1" />观看视频
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
