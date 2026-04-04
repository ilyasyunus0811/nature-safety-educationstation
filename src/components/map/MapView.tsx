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
  { id: 'freezing', name: '冰冻', icon: '❄️', color: 'slate', scenarioId: 'rainstorm' },
];

// 中国主要灾害分布点（2008-2025年，按年份从新到旧排序）
const disasterLocations = [
  // 2025年
  { id: '1', name: '定日地震', province: '西藏', type: 'earthquake', posX: 25, posY: 50, lat: 28.3, lng: 87.1, description: '2025年1月7日西藏定日县6.8级地震，震中位于珠峰自然保护区，造成重大人员伤亡。', year: 2025, magnitude: '6.8级', casualties: '126人死亡，188人受伤', economicLoss: '约200亿元', secondaryDisaster: '雪崩、道路中断', lesson: '高原地震救援技术、应急物资储备、跨区域协调救援' },
  // 2024年
  { id: '2', name: '花莲地震', province: '台湾', type: 'earthquake', posX: 88, posY: 55, lat: 23.9, lng: 121.5, description: '2024年4月3日台湾花莲7.3级地震，东部沿海地区受灾严重。', year: 2024, magnitude: '7.3级', casualties: '18人死亡，1155人受伤', economicLoss: '约600亿元', secondaryDisaster: '山崩、桥梁倒塌', lesson: '建筑抗震设计、海啸预警、跨海峡救援合作' },
  { id: '3', name: '积石山地震', province: '甘肃', type: 'earthquake', posX: 42, posY: 33, lat: 35.7, lng: 102.8, description: '2024年12月18日甘肃积石山县6.2级地震，凌晨突发造成重大伤亡。', year: 2024, magnitude: '6.2级', casualties: '151人死亡，982人受伤', economicLoss: '约150亿元', secondaryDisaster: '山体滑坡、房屋倒塌', lesson: '农村建筑抗震、夜间地震预警、快速救援响应' },
  { id: '4', name: '全国高温', province: '多省', type: 'heatwave', posX: 55, posY: 35, lat: 32.0, lng: 110.0, description: '2024年全国多地极端高温，气温突破历史极值。', year: 2024, magnitude: '极端高温', casualties: '多地热射病病例', economicLoss: '约300亿元', secondaryDisaster: '干旱、电力紧张', lesson: '防暑降温措施、电力应急保障、脆弱群体保护' },
  // 2023年
  { id: '5', name: '京津冀暴雨', province: '河北', type: 'rainstorm', posX: 62, posY: 23, lat: 39.0, lng: 116.5, description: '2023年台风杜苏芮引发京津冀特大暴雨，洪涝灾害严重。', year: 2023, magnitude: '特大暴雨', casualties: '100余人死亡失踪', economicLoss: '约1500亿元', secondaryDisaster: '山洪、城市内涝', lesson: '流域防洪协调、蓄滞洪区管理、暴雨预警响应' },
  // 2022年
  { id: '6', name: '川渝高温', province: '重庆', type: 'heatwave', posX: 48, posY: 45, lat: 29.6, lng: 106.5, description: '2022年川渝地区极端高温，多地气温突破45°C。', year: 2022, magnitude: '极端高温', casualties: '多人热射病死亡', economicLoss: '约500亿元', secondaryDisaster: '干旱、森林火险', lesson: '极端高温应对、森林防火体系、电力保障' },
  { id: '7', name: '重庆山火', province: '重庆', type: 'fire', posX: 50, posY: 46, lat: 29.8, lng: 106.8, description: '2022年极端高温引发重庆多起山火，扑救难度极大。', year: 2022, magnitude: '重大森林火灾', casualties: '多人伤亡', economicLoss: '约80亿元', secondaryDisaster: '空气污染、生态破坏', lesson: '森林火灾预防、多方协同灭火、志愿者组织' },
  // 2021年
  { id: '8', name: '郑州暴雨', province: '河南', type: 'rainstorm', posX: 60, posY: 32, lat: 34.7, lng: 113.6, description: '2021年7月郑州特大暴雨，小时降雨量创历史记录。', year: 2021, magnitude: '特大暴雨', casualties: '398人死亡失踪', economicLoss: '约1200亿元', secondaryDisaster: '城市内涝、地铁淹水', lesson: '城市排水系统、应急避险场所、自救互救技能' },
  // 2020年
  { id: '9', name: '长江洪涝', province: '多省', type: 'flood', posX: 55, posY: 40, lat: 30.5, lng: 114.3, description: '2020年长江流域特大洪涝灾害，多省受灾严重。', year: 2020, magnitude: '特大洪水', casualties: '200余人死亡失踪', economicLoss: '约2000亿元', secondaryDisaster: '山洪、泥石流', lesson: '流域防洪工程、预警响应机制、群众转移安置' },
  // 2019年
  { id: '10', name: '凉山火灾', province: '四川', type: 'fire', posX: 45, posY: 48, lat: 27.9, lng: 102.3, description: '2019年凉山州木里县重大森林火灾，扑火人员牺牲。', year: 2019, magnitude: '重大森林火灾', casualties: '31人牺牲', economicLoss: '约20亿元', secondaryDisaster: '植被破坏、水土流失', lesson: '专业扑火队伍建设、火场安全规范、风险评估' },
  // 2017年
  { id: '11', name: '九寨沟地震', province: '四川', type: 'earthquake', posX: 43, posY: 38, lat: 33.3, lng: 103.9, description: '2017年九寨沟7.0级地震，著名景区受灾严重。', year: 2017, magnitude: '7.0级', casualties: '25人死亡，525人受伤', economicLoss: '约150亿元', secondaryDisaster: '滑坡、景点损毁', lesson: '景区应急疏散、游客安全保障、灾后重建' },
  { id: '12', name: '茂县滑坡', province: '四川', type: 'landslide', posX: 44, posY: 40, lat: 31.7, lng: 103.9, description: '2017年茂县新磨村特大山体滑坡，整村被埋。', year: 2017, magnitude: '特大山体滑坡', casualties: '83人死亡失踪', economicLoss: '约15亿元', secondaryDisaster: '河道堵塞', lesson: '地质灾害监测、危险区域识别、早期预警' },
  // 2016年
  { id: '13', name: '长江洪涝', province: '湖北', type: 'flood', posX: 55, posY: 38, lat: 30.6, lng: 114.3, description: '2016年长江中下游特大洪涝，多省份受灾。', year: 2016, magnitude: '特大洪水', casualties: '200余人死亡', economicLoss: '约1500亿元', secondaryDisaster: '城市内涝、农田淹没', lesson: '城市防洪排涝、蓄滞洪区运用、保险保障' },
  // 2015年
  { id: '14', name: '天津港爆炸', province: '天津', type: 'fire', posX: 68, posY: 22, lat: 39.1, lng: 117.2, description: '2015年天津港危化品仓库特别重大火灾爆炸事故。', year: 2015, magnitude: '特别重大爆炸', casualties: '173人死亡', economicLoss: '约100亿元', secondaryDisaster: '环境污染、建筑损毁', lesson: '危化品管理、安全距离规划、应急响应机制' },
  { id: '15', name: '山阳滑坡', province: '陕西', type: 'landslide', posX: 52, posY: 33, lat: 33.5, lng: 109.9, description: '2015年陕西山阳县山体滑坡，矿山地质灾害。', year: 2015, magnitude: '大型山体滑坡', casualties: '8人死亡失踪', economicLoss: '约5亿元', secondaryDisaster: '矿区破坏', lesson: '矿山安全监管、边坡稳定性监测、隐患排查' },
  // 2013年
  { id: '16', name: '雅安地震', province: '四川', type: 'earthquake', posX: 45, posY: 42, lat: 30.3, lng: 103.0, description: '2013年雅安芦山县7.0级地震，受灾人口众多。', year: 2013, magnitude: '7.0级', casualties: '196人死亡，11470人受伤', economicLoss: '约500亿元', secondaryDisaster: '山体滑坡、道路中断', lesson: '建筑抗震加固、应急物资储备、灾后重建经验' },
  // 2012年
  { id: '17', name: '北京暴雨', province: '北京', type: 'rainstorm', posX: 65, posY: 22, lat: 39.9, lng: 116.4, description: '2012年北京"7·21"特大暴雨，城市内涝严重。', year: 2012, magnitude: '特大暴雨', casualties: '79人死亡', economicLoss: '约160亿元', secondaryDisaster: '城市内涝、交通瘫痪', lesson: '城市排水系统升级、应急响应机制、公众防灾意识' },
  // 2010年
  { id: '18', name: '舟曲泥石流', province: '甘肃', type: 'landslide', posX: 43, posY: 33, lat: 33.8, lng: 104.4, description: '2010年舟曲特大泥石流灾害，县城遭受重创。', year: 2010, magnitude: '特大泥石流', casualties: '1765人死亡失踪', economicLoss: '约40亿元', secondaryDisaster: '堰塞湖、河道堵塞', lesson: '地质灾害监测、早期预警系统、避险路线规划' },
  { id: '19', name: '玉树地震', province: '青海', type: 'earthquake', posX: 33, posY: 35, lat: 33.0, lng: 96.8, description: '2010年玉树7.1级地震，高原救援难度大。', year: 2010, magnitude: '7.1级', casualties: '2698人死亡，270人失踪', economicLoss: '约800亿元', secondaryDisaster: '山体滑坡、道路中断', lesson: '高原救援技术、物资调配体系、灾后重建经验' },
  // 2008年
  { id: '20', name: '汶川地震', province: '四川', type: 'earthquake', posX: 44, posY: 38, lat: 31.0, lng: 103.4, description: '2008年汶川8.0级特大地震，新中国成立以来破坏性最强。', year: 2008, magnitude: '8.0级', casualties: '69227人死亡，17923人失踪', economicLoss: '8451亿元', secondaryDisaster: '滑坡、泥石流、堰塞湖', lesson: '地震预警系统建设、建筑抗震设计、应急疏散演练' },
  { id: '21', name: '南方冰灾', province: '湖南', type: 'freezing', posX: 55, posY: 43, lat: 28.2, lng: 112.9, description: '2008年南方特大低温雨雪冰冻灾害，交通电力中断。', year: 2008, magnitude: '特大冰冻灾害', casualties: '129人死亡', economicLoss: '约1500亿元', secondaryDisaster: '交通瘫痪、电力中断', lesson: '极端天气应对、电网抗冰设计、应急物资储备' },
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
  slate: 'bg-slate-500',
};

// 获取所有有灾害的年份（从新到旧）
const getDisasterYears = () => {
  const years = new Set(disasterLocations.map(d => d.year));
  return Array.from(years).sort((a, b) => b - a);
};
const disasterYears = getDisasterYears();

export default function MapView() {
  const [selectedLocation, setSelectedLocation] = useState<typeof disasterLocations[0] | null>(null);
  const [activeTab, setActiveTab] = useState('map');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [selected3DLocation, setSelected3DLocation] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const { setCurrentView, startScenario } = useGameState();

  // 根据类型和年份筛选
  const filteredLocations = useMemo(() => {
    let result = disasterLocations;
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
                  const disasters = disasterLocations.filter(d => d.year === year);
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
                <span className="text-xs text-slate-500">2026</span>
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
                style={{ borderLeftColor: typeInfo.color === 'red' ? '#ef4444' : typeInfo.color === 'orange' ? '#f97316' : typeInfo.color === 'blue' ? '#3b82f6' : typeInfo.color === 'amber' ? '#f59e0b' : typeInfo.color === 'yellow' ? '#eab308' : typeInfo.color === 'cyan' ? '#06b6d4' : '#64748b' }}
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
