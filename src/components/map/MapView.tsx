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
const disasterTypes = [
  { id: 'earthquake', name: '地震', icon: '🌋', color: 'red', scenarioId: 'earthquake' },
  { id: 'landslide', name: '滑坡', icon: '🏔️', color: 'orange', scenarioId: 'landslide' },
  { id: 'rainstorm', name: '暴雨', icon: '🌧️', color: 'blue', scenarioId: 'rainstorm' },
  { id: 'fire', name: '火灾', icon: '🔥', color: 'amber', scenarioId: 'fire' },
  { id: 'heatwave', name: '高温', icon: '☀️', color: 'yellow', scenarioId: 'heatwave' },
  { id: 'flood', name: '洪水', icon: '🌊', color: 'cyan', scenarioId: 'rainstorm' },
];

// 中国主要灾害分布点
const disasterLocations = [
  { id: '1', name: '汶川', province: '四川', type: 'earthquake', posX: 44, posY: 38, lat: 31.0, lng: 103.4, description: '2008年汶川8.0级地震，造成重大人员伤亡和财产损失。', year: 2008, magnitude: '8.0级', casualties: '69227人死亡，17923人失踪', economicLoss: '8451亿元', secondaryDisaster: '滑坡、泥石流、堰塞湖', lesson: '地震预警系统建设、建筑抗震设计、应急疏散演练' },
  { id: '5', name: '唐山', province: '河北', type: 'earthquake', posX: 70, posY: 22, lat: 39.6, lng: 118.2, description: '1976年唐山7.8级地震，20世纪死亡人数最多的地震之一。', year: 1976, magnitude: '7.8级', casualties: '24.2万人死亡，16.4万人重伤', economicLoss: '约100亿元（当时）', secondaryDisaster: '地面塌陷、砂土液化', lesson: '地震预测研究、建筑抗震标准、灾后救援体系' },
  { id: '6', name: '玉树', province: '青海', type: 'earthquake', posX: 35, posY: 32, lat: 33.0, lng: 96.8, description: '2010年玉树7.1级地震，发生在高原地区，救援难度大。', year: 2010, magnitude: '7.1级', casualties: '2698人死亡，270人失踪', economicLoss: '约800亿元', secondaryDisaster: '山体滑坡、道路中断', lesson: '高原救援技术、物资调配体系、灾后重建经验' },
  { id: '2', name: '舟曲', province: '甘肃', type: 'landslide', posX: 48, posY: 31, lat: 33.8, lng: 104.4, description: '2010年舟曲特大泥石流灾害。', year: 2010, magnitude: '特大泥石流', casualties: '1765人死亡，失踪', economicLoss: '约40亿元', secondaryDisaster: '堰塞湖、河道堵塞', lesson: '地质灾害监测、早期预警系统、避险路线规划' },
  { id: '3', name: '郑州', province: '河南', type: 'rainstorm', posX: 63, posY: 30, lat: 34.7, lng: 113.6, description: '2021年郑州特大暴雨，小时降雨量创历史记录。', year: 2021, magnitude: '特大暴雨', casualties: '380人死亡失踪', economicLoss: '约1200亿元', secondaryDisaster: '城市内涝、地铁淹水', lesson: '城市排水系统、应急避险场所、自救互救技能' },
  { id: '7', name: '长江流域', province: '多省', type: 'flood', posX: 55, posY: 42, lat: 30.5, lng: 114.3, description: '1998年长江特大洪水，全流域性大洪水。', year: 1998, magnitude: '特大洪水', casualties: '4150人死亡', economicLoss: '约2550亿元', secondaryDisaster: '溃堤、农田淹没', lesson: '防洪工程建设、洪水预警系统、转移安置方案' },
  { id: '4', name: '大兴安岭', province: '内蒙古', type: 'fire', posX: 82, posY: 8, lat: 51.7, lng: 124.8, description: '1987年大兴安岭特大森林火灾，持续28天。', year: 1987, magnitude: '特大森林火灾', casualties: '213人死亡', economicLoss: '约5亿元（当时）', secondaryDisaster: '空气污染、生态破坏', lesson: '火灾预防措施、逃生路线规划、灭火器材使用' },
  { id: '8', name: '重庆', province: '重庆', type: 'heatwave', posX: 51, posY: 44, lat: 29.6, lng: 106.5, description: '2022年重庆极端高温，多地气温突破历史极值。', year: 2022, magnitude: '极端高温', casualties: '因热射病死亡多人', economicLoss: '约50亿元', secondaryDisaster: '干旱、森林火险', lesson: '防暑降温措施、森林防火体系、用电安全保障' },
];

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

// 颜色配置
const colorClasses: Record<string, string> = {
  red: 'bg-red-500', orange: 'bg-orange-500', blue: 'bg-blue-500',
  amber: 'bg-amber-500', yellow: 'bg-yellow-500', cyan: 'bg-cyan-500',
};

export default function MapView() {
  const [selectedLocation, setSelectedLocation] = useState<typeof disasterLocations[0] | null>(null);
  const [activeTab, setActiveTab] = useState('map');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [selected3DLocation, setSelected3DLocation] = useState<string | null>(null);

  const { setCurrentView, startScenario } = useGameState();

  const filteredLocations = useMemo(() => {
    return selectedType ? disasterLocations.filter(loc => loc.type === selectedType) : disasterLocations;
  }, [selectedType]);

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
      description: loc.description,
      year: loc.year,
      details: `${loc.casualties || ''}\n经济损失: ${loc.economicLoss || '未知'}`,
    }));
  }, [filteredLocations]);

  const getTypeInfo = useCallback((typeId: string) => {
    return disasterTypes.find(t => t.id === typeId) || disasterTypes[0];
  }, []);

  const handleStartLearning = useCallback((location: typeof disasterLocations[0]) => {
    const typeInfo = getTypeInfo(location.type);
    const firstScene = getFirstScene(typeInfo.scenarioId);
    if (firstScene) {
      startScenario(typeInfo.scenarioId, firstScene.id);
      setCurrentView('scenario');
    }
    setSelectedLocation(null);
  }, [getTypeInfo, startScenario, setCurrentView]);

  const handleWatchVideos = useCallback(() => {
    setCurrentView('video');
    setSelectedLocation(null);
  }, [setCurrentView]);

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
        <Button variant={selectedType === null ? 'default' : 'outline'} size="sm" onClick={() => setSelectedType(null)} className="rounded-full text-xs h-7">
          全部
        </Button>
        {disasterTypes.map((type) => (
          <Button key={type.id} variant={selectedType === type.id ? 'default' : 'outline'} size="sm" onClick={() => setSelectedType(type.id)} className="rounded-full text-xs h-7">
            <span className="mr-0.5">{type.icon}</span>
            {type.name}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-2 shrink-0">
          <TabsTrigger value="map"><Globe className="w-4 h-4 mr-1" />平面视图</TabsTrigger>
          <TabsTrigger value="earth"><Target className="w-4 h-4 mr-1" />3D地球视图</TabsTrigger>
        </TabsList>

        {/* 灾害分布地图 - 只用ChinaMap */}
        <TabsContent value="map" className="mt-2">
          <div className="relative rounded-xl overflow-hidden border shadow-lg w-full bg-gradient-to-br from-sky-50 to-blue-100 dark:from-slate-900 dark:to-slate-800" style={{ height: '500px' }}>
            <ChinaMap />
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
                  const loc = disasterLocations.find(l => l.id === id);
                  if (loc) setSelectedLocation(loc);
                }
              }}
              height="320px"
            />
          </div>
        </TabsContent>
      </Tabs>

      {/* 灾害案例列表 */}
      <div className="shrink-0">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            历史灾害案例
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {filteredLocations.map((location) => {
            const typeInfo = getTypeInfo(location.type);
            return (
              <Card key={location.id} className="hover:shadow-lg transition-shadow cursor-pointer hover:scale-[1.02] group" onClick={() => setSelectedLocation(location)}>
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-base ${colorClasses[typeInfo.color] || 'bg-gray-500'}`}>
                      {typeInfo.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate text-sm">{location.name}</div>
                      <div className="text-xs text-muted-foreground">{location.province} · {location.year}年</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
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
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${colorClasses[getTypeInfo(selectedLocation.type).color] || 'bg-gray-500'}`}>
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
