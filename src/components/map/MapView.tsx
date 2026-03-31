'use client';

import { useState, useCallback, useMemo, memo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  ExternalLink,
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


// 灾害类型配置
const disasterTypes = [
  { id: 'earthquake', name: '地震', icon: '🏫', color: 'red', scenarioId: 'earthquake' },
  { id: 'landslide', name: '滑坡', icon: '🏔️', color: 'orange', scenarioId: 'landslide' },
  { id: 'rainstorm', name: '暴雨', icon: '🌧️', color: 'blue', scenarioId: 'rainstorm' },
  { id: 'fire', name: '火灾', icon: '🔥', color: 'amber', scenarioId: 'fire' },
  { id: 'heatwave', name: '高温', icon: '☀️', color: 'yellow', scenarioId: 'heatwave' },
  { id: 'flood', name: '洪水', icon: '🌊', color: 'cyan', scenarioId: 'rainstorm' },
];

// 中国主要灾害分布点（扩展版）
const disasterLocations = [
  // 地震类
  { id: '1', name: '汶川', province: '四川', type: 'earthquake', posX: 48.5, posY: 52, description: '2008年汶川8.0级地震，造成重大人员伤亡和财产损失，是新中国成立以来破坏力最大的地震之一。', year: 2008, magnitude: '8.0级', casualties: '69227人死亡，17923人失踪', economicLoss: '8451亿元', secondaryDisaster: '滑坡、泥石流、堰塞湖', lesson: '地震预警系统建设、建筑抗震设计、应急疏散演练' },
  { id: '5', name: '唐山', province: '河北', type: 'earthquake', posX: 72, posY: 28, description: '1976年唐山7.8级地震，20世纪死亡人数最多的地震之一，整座城市几乎被夷为平地。', year: 1976, magnitude: '7.8级', casualties: '24.2万人死亡，16.4万人重伤', economicLoss: '约100亿元（当时）', secondaryDisaster: '地面塌陷、砂土液化', lesson: '地震预测研究、建筑抗震标准、灾后救援体系' },
  { id: '6', name: '玉树', province: '青海', type: 'earthquake', posX: 38, posY: 48, description: '2010年玉树7.1级地震，发生在高原地区，救援难度大。', year: 2010, magnitude: '7.1级', casualties: '2698人死亡，270人失踪', economicLoss: '约800亿元', secondaryDisaster: '山体滑坡、道路中断', lesson: '高原救援技术、物资调配体系、灾后重建经验' },
  { id: '9', name: '邢台', province: '河北', type: 'earthquake', posX: 70, posY: 32, description: '1966年邢台地震群，最大7.2级，是新中国首次大规模抗震救灾行动。', year: 1966, magnitude: '7.2级', casualties: '8064人死亡', economicLoss: '约10亿元（当时）', secondaryDisaster: '地裂缝、喷砂冒水', lesson: '地震预报探索、农村建筑抗震、群众自救互救' },
  { id: '10', name: '海城', province: '辽宁', type: 'earthquake', posX: 80, posY: 20, description: '1975年海城7.3级地震，人类历史上首次成功预报的破坏性地震。', year: 1975, magnitude: '7.3级', casualties: '1328人死亡', economicLoss: '约8亿元（当时）', secondaryDisaster: '地面变形、桥梁损坏', lesson: '地震前兆观测、预警发布机制、人员提前疏散' },
  { id: '11', name: '丽江', province: '云南', type: 'earthquake', posX: 45, posY: 63, description: '1996年丽江7.0级地震，对古城造成严重破坏。', year: 1996, magnitude: '7.0级', casualties: '309人死亡，17057人受伤', economicLoss: '约40亿元', secondaryDisaster: '山体滑坡、房屋倒塌', lesson: '古建筑保护、旅游城市应急、文化遗产修复' },
  { id: '12', name: '九寨沟', province: '四川', type: 'earthquake', posX: 50, posY: 46, description: '2017年九寨沟7.0级地震，发生在著名景区，游客疏散是重点。', year: 2017, magnitude: '7.0级', casualties: '25人死亡，525人受伤', economicLoss: '约200亿元', secondaryDisaster: '滑坡、道路损毁', lesson: '景区应急管理、游客疏散方案、地质灾害防治' },

  // 滑坡类
  { id: '2', name: '舟曲', province: '甘肃', type: 'landslide', posX: 50, posY: 42, description: '2010年舟曲特大泥石流灾害，造成严重人员伤亡。', year: 2010, magnitude: '特大泥石流', casualties: '1765人死亡，失踪', economicLoss: '约40亿元', secondaryDisaster: '堰塞湖、河道堵塞', lesson: '地质灾害监测、早期预警系统、避险路线规划' },
  { id: '13', name: '盐津', province: '云南', type: 'landslide', posX: 48, posY: 58, description: '2006年盐津特大山体滑坡，山体崩塌导致村庄被埋。', year: 2006, magnitude: '特大滑坡', casualties: '36人死亡，失踪', economicLoss: '约2亿元', secondaryDisaster: '道路中断、河流堵塞', lesson: '山区选址避让、滑坡预警监测、紧急转移安置' },
  { id: '14', name: '茂县', province: '四川', type: 'landslide', posX: 49, posY: 48, description: '2017年茂县特大山体滑坡，整个村庄被掩埋。', year: 2017, magnitude: '特大滑坡', casualties: '83人死亡失踪', economicLoss: '约16亿元', secondaryDisaster: '河道堵塞', lesson: '地质灾害隐患排查、村民搬迁安置、监测预警设备' },
  { id: '15', name: '新滩', province: '湖北', type: 'landslide', posX: 65, posY: 55, description: '1985年新滩滑坡，因提前预警无人员伤亡，成功避险典型案例。', year: 1985, magnitude: '大型滑坡', casualties: '成功预警，0死亡', economicLoss: '约5000万元', secondaryDisaster: '涌浪威胁航运', lesson: '长期监测预警、提前转移群众、科学研判决策' },

  // 暴雨/洪涝类
  { id: '3', name: '郑州', province: '河南', type: 'rainstorm', posX: 65, posY: 40, description: '2021年郑州特大暴雨，小时降雨量创历史记录，引发城市内涝。', year: 2021, magnitude: '特大暴雨', casualties: '380人死亡失踪', economicLoss: '约1200亿元', secondaryDisaster: '城市内涝、地铁淹水', lesson: '城市排水系统、应急避险场所、自救互救技能' },
  { id: '7', name: '长江流域', province: '多省', type: 'flood', posX: 60, posY: 52, description: '1998年长江特大洪水，全流域性大洪水。', year: 1998, magnitude: '特大洪水', casualties: '4150人死亡', economicLoss: '约2550亿元', secondaryDisaster: '溃堤、农田淹没', lesson: '防洪工程建设、洪水预警系统、转移安置方案' },
  { id: '16', name: '北京', province: '北京', type: 'rainstorm', posX: 68, posY: 26, description: '2012年北京"7·21"特大暴雨，城市排水系统面临严峻考验。', year: 2012, magnitude: '特大暴雨', casualties: '79人死亡', economicLoss: '约160亿元', secondaryDisaster: '城市内涝、山洪', lesson: '城市排涝能力、应急响应机制、公众避险意识' },
  { id: '17', name: '武汉', province: '湖北', type: 'flood', posX: 62, posY: 52, description: '2016年武汉特大暴雨，城区大面积内涝。', year: 2016, magnitude: '特大暴雨', casualties: '27人死亡', economicLoss: '约80亿元', secondaryDisaster: '城市内涝、交通瘫痪', lesson: '海绵城市建设、地下管网改造、应急排水设备' },
  { id: '18', name: '淮河流域', province: '多省', type: 'flood', posX: 66, posY: 44, description: '2003年淮河流域特大洪水，多省份受灾严重。', year: 2003, magnitude: '特大洪水', casualties: '31人死亡', economicLoss: '约350亿元', secondaryDisaster: '农田淹没、房屋倒塌', lesson: '流域综合治理、行蓄洪区建设、移民安置' },

  // 火灾类
  { id: '4', name: '大兴安岭', province: '内蒙古', type: 'fire', posX: 78, posY: 14, description: '1987年大兴安岭特大森林火灾，持续28天。', year: 1987, magnitude: '特大森林火灾', casualties: '213人死亡', economicLoss: '约5亿元（当时）', secondaryDisaster: '空气污染、生态破坏', lesson: '火灾预防措施、逃生路线规划、灭火器材使用' },
  { id: '19', name: '凉山', province: '四川', type: 'fire', posX: 47, posY: 50, description: '2019年凉山森林火灾，扑火人员遭遇突发险情。', year: 2019, magnitude: '重大森林火灾', casualties: '31人死亡（含27名消防员）', economicLoss: '约3亿元', secondaryDisaster: '山体滑坡风险', lesson: '森林防火体系、专业扑火培训、安全避险知识' },
  { id: '20', name: '天津港', province: '天津', type: 'fire', posX: 70, posY: 24, description: '2015年天津港危险品仓库特别重大火灾爆炸事故。', year: 2015, magnitude: '特别重大火灾爆炸', casualties: '173人死亡失踪', economicLoss: '约300亿元', secondaryDisaster: '环境污染、建筑损毁', lesson: '危险品管理、安全距离规划、应急救援演练' },

  // 高温类
  { id: '8', name: '重庆', province: '重庆', type: 'heatwave', posX: 55, posY: 58, description: '2022年重庆极端高温，多地气温突破历史极值。', year: 2022, magnitude: '极端高温', casualties: '因热射病死亡多人', economicLoss: '约50亿元', secondaryDisaster: '干旱、森林火险', lesson: '防暑降温措施、森林防火体系、用电安全保障' },
  { id: '21', name: '长江中下游', province: '多省', type: 'heatwave', posX: 63, posY: 55, description: '2013年长江中下游持续高温干旱，多省份受灾。', year: 2013, magnitude: '极端高温干旱', casualties: '因中暑死亡数十人', economicLoss: '约600亿元', secondaryDisaster: '干旱、农作物减产', lesson: '高温预警发布、农业抗旱措施、水资源调度' },

  // 台风类
  { id: '22', name: '温州', province: '浙江', type: 'rainstorm', posX: 78, posY: 52, description: '2006年超强台风"桑美"登陆温州，是建国以来最强登陆台风。', year: 2006, magnitude: '超强台风', casualties: '483人死亡', economicLoss: '约190亿元', secondaryDisaster: '风暴潮、暴雨洪涝', lesson: '台风预警响应、渔船回港避风、人员转移安置' },
  { id: '23', name: '汕头', province: '广东', type: 'rainstorm', posX: 75, posY: 68, description: '1922年汕头台风海啸，中国近代最严重的台风灾害。', year: 1922, magnitude: '强台风海啸', casualties: '约8万人死亡', economicLoss: '无法估算', secondaryDisaster: '海啸、风暴潮', lesson: '海堤工程建设、台风防御体系、历史灾害警示' },
  { id: '24', name: '海口', province: '海南', type: 'rainstorm', posX: 65, posY: 82, description: '2014年超强台风"威马逊"登陆海南，为建国以来最强台风。', year: 2014, magnitude: '超强台风', casualties: '88人死亡', economicLoss: '约440亿元', secondaryDisaster: '风暴潮、城市内涝', lesson: '台风防御标准、基础设施抗风、灾后恢复重建' },

  // 综合类
  { id: '25', name: '唐山丰南', province: '河北', type: 'earthquake', posX: 72, posY: 27, description: '1976年唐山地震余震区，持续发生多次强余震。', year: 1976, magnitude: '多次余震', casualties: '累计死亡超百人', economicLoss: '约10亿元', secondaryDisaster: '余震引发滑坡', lesson: '余震防范意识、临时建筑安全、心理疏导' },
  { id: '26', name: '汶川余震区', province: '四川', type: 'landslide', posX: 48, posY: 51, description: '汶川地震后形成的多处堰塞湖和滑坡隐患点。', year: 2008, magnitude: '次生地质灾害', casualties: '后续灾害死亡数十人', economicLoss: '约200亿元', secondaryDisaster: '堰塞湖溃决风险', lesson: '震后地质灾害排查、堰塞湖应急处置、长期监测' },
];

const disasterStats = [
  { type: 'earthquake', count: '5+', label: '地震带区域' },
  { type: 'landslide', count: '1000+', label: '滑坡隐患点' },
  { type: 'flood', count: '七大', label: '江河流域' },
  { type: 'fire', count: '年均', label: '森林火险期' },
];

// 中国主要灾害带分布
const disasterBelts = [
  // 地震带
  { 
    id: 'belt_earthquake_1', 
    name: '华北地震带', 
    type: 'earthquake', 
    riskLevel: 'high',
    description: '包括唐山、邢台、海城等历史大地震区域，是中国地震活动最强烈的地区之一。',
    provinces: '河北、北京、天津、辽宁、山东',
    // 用多边形区域表示（简化坐标）
    polygon: '65,22 78,18 82,30 75,38 68,35 62,28',
  },
  { 
    id: 'belt_earthquake_2', 
    name: '青藏高原地震区', 
    type: 'earthquake', 
    riskLevel: 'high',
    description: '包括汶川、玉树、丽江等大地震区域，地震活动频繁。',
    provinces: '四川、云南、青海、西藏',
    polygon: '30,45 55,40 50,55 45,70 35,65 28,55',
  },
  { 
    id: 'belt_earthquake_3', 
    name: '台湾地震带', 
    type: 'earthquake', 
    riskLevel: 'high',
    description: '环太平洋地震带的一部分，地震频繁。',
    provinces: '台湾',
    polygon: '82,70 88,68 90,78 85,82 80,78',
  },
  { 
    id: 'belt_earthquake_4', 
    name: '南北地震带', 
    type: 'earthquake', 
    riskLevel: 'medium',
    description: '贯穿中国中部，从宁夏到云南的南北向地震带。',
    provinces: '宁夏、甘肃、四川、云南',
    polygon: '45,35 52,38 50,65 42,68 38,55 40,42',
  },
  
  // 洪涝区
  { 
    id: 'belt_flood_1', 
    name: '长江中下游洪涝区', 
    type: 'flood', 
    riskLevel: 'high',
    description: '中国最易发生洪涝灾害的区域，夏季暴雨集中。',
    provinces: '湖北、湖南、江西、安徽、江苏、浙江',
    polygon: '55,48 72,45 75,58 65,68 55,62 50,55',
  },
  { 
    id: 'belt_flood_2', 
    name: '淮河流域洪涝区', 
    type: 'flood', 
    riskLevel: 'medium',
    description: '淮河流域易发生洪涝，历史上多次大洪水。',
    provinces: '河南、安徽、江苏',
    polygon: '60,38 72,36 70,48 62,50 58,45',
  },
  { 
    id: 'belt_flood_3', 
    name: '珠江三角洲洪涝区', 
    type: 'flood', 
    riskLevel: 'medium',
    description: '台风暴雨频繁，易发生城市内涝。',
    provinces: '广东、广西',
    polygon: '60,72 75,68 78,80 65,85 58,78',
  },
  
  // 滑坡高发区
  { 
    id: 'belt_landslide_1', 
    name: '西南滑坡高发区', 
    type: 'landslide', 
    riskLevel: 'high',
    description: '地形复杂、降雨充沛，滑坡泥石流灾害频发。',
    provinces: '四川、云南、贵州、甘肃南部',
    polygon: '42,48 55,45 58,62 48,68 38,60 40,50',
  },
  { 
    id: 'belt_landslide_2', 
    name: '黄土高原滑坡区', 
    type: 'landslide', 
    riskLevel: 'medium',
    description: '黄土质地疏松，易发生滑坡。',
    provinces: '陕西、甘肃、宁夏',
    polygon: '48,35 60,32 58,45 50,48 45,42',
  },
  
  // 台风影响区
  { 
    id: 'belt_typhoon_1', 
    name: '东南沿海台风区', 
    type: 'rainstorm', 
    riskLevel: 'high',
    description: '台风登陆频繁区域，暴雨、风暴潮灾害严重。',
    provinces: '浙江、福建、广东、海南',
    polygon: '70,55 82,52 85,72 75,80 68,70 68,60',
  },
  
  // 高温干旱区
  { 
    id: 'belt_heatwave_1', 
    name: '长江中下游高温区', 
    type: 'heatwave', 
    riskLevel: 'medium',
    description: '夏季高温持续时间长，易出现极端高温。',
    provinces: '湖北、湖南、江西、重庆',
    polygon: '50,52 68,50 65,62 55,65 48,58',
  },
  
  // 森林火险区
  { 
    id: 'belt_fire_1', 
    name: '东北林火高风险区', 
    type: 'fire', 
    riskLevel: 'medium',
    description: '春季干燥，森林火灾风险高。',
    provinces: '内蒙古、黑龙江、吉林',
    polygon: '72,8 88,5 90,25 78,28 70,20',
  },
  { 
    id: 'belt_fire_2', 
    name: '西南林火高风险区', 
    type: 'fire', 
    riskLevel: 'high',
    description: '干季漫长，森林火灾风险高。',
    provinces: '四川、云南',
    polygon: '40,50 55,48 52,65 42,68 38,58',
  },
];

// 风险等级颜色配置
const riskLevelColors: Record<string, { bg: string; border: string; text: string }> = {
  high: { bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.4)', text: 'text-red-600' },
  medium: { bg: 'rgba(251, 191, 36, 0.15)', border: 'rgba(251, 191, 36, 0.4)', text: 'text-amber-600' },
  low: { bg: 'rgba(34, 197, 94, 0.15)', border: 'rgba(34, 197, 94, 0.4)', text: 'text-green-600' },
};

// 中国省份列表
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
const provinceRiskData: Record<string, { 
  risks: Array<{ type: string; level: 'high' | 'medium' | 'low'; description: string }>;
  tips: string[];
}> = {
  '北京': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '处于华北地震带边缘，有一定地震风险' },
      { type: 'rainstorm', level: 'medium', description: '夏季暴雨可能导致城市内涝' },
    ],
    tips: ['熟悉地震避险场所位置', '暴雨天避免进入地下通道']
  },
  '天津': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '华北地震带区域，历史上发生过较大地震' },
      { type: 'flood', level: 'medium', description: '沿海城市，可能受风暴潮影响' },
    ],
    tips: ['了解地震应急知识', '台风季节关注预警信息']
  },
  '河北': { 
    risks: [
      { type: 'earthquake', level: 'high', description: '华北地震带核心区域，唐山地震历史教训深刻' },
      { type: 'flood', level: 'medium', description: '夏季暴雨洪涝风险' },
    ],
    tips: ['掌握地震应急避险技能', '农村地区注意房屋抗震']
  },
  '四川': { 
    risks: [
      { type: 'earthquake', level: 'high', description: '青藏高原地震区，地震活动频繁' },
      { type: 'landslide', level: 'high', description: '山区地形，滑坡泥石流风险高' },
      { type: 'fire', level: 'medium', description: '森林火灾高风险区域' },
    ],
    tips: ['山区居民注意地质灾害预警', '掌握地震逃生技能', '干季注意防火']
  },
  '云南': { 
    risks: [
      { type: 'earthquake', level: 'high', description: '地震多发区域' },
      { type: 'landslide', level: 'high', description: '山区地形复杂，地质灾害多发' },
    ],
    tips: ['了解地震避险知识', '雨季避免进入危险山区']
  },
  '广东': { 
    risks: [
      { type: 'rainstorm', level: 'high', description: '台风频繁登陆区域，暴雨洪涝风险高' },
      { type: 'flood', level: 'medium', description: '珠江流域洪涝风险' },
    ],
    tips: ['台风季节做好防范准备', '关注暴雨预警', '避免在低洼地区停留']
  },
  '浙江': { 
    risks: [
      { type: 'rainstorm', level: 'high', description: '台风影响区，暴雨和风暴潮风险' },
      { type: 'flood', level: 'medium', description: '夏季洪涝风险' },
    ],
    tips: ['台风来临前做好防范', '沿海地区注意风暴潮']
  },
  '福建': { 
    risks: [
      { type: 'rainstorm', level: 'high', description: '台风登陆频繁，暴雨风险高' },
      { type: 'flood', level: 'medium', description: '山区洪涝风险' },
    ],
    tips: ['关注台风预警信息', '山区注意山洪']
  },
  '海南': { 
    risks: [
      { type: 'rainstorm', level: 'high', description: '台风主要影响区域' },
      { type: 'flood', level: 'medium', description: '暴雨洪涝风险' },
    ],
    tips: ['台风季节密切关注预警', '做好物资储备']
  },
  '湖北': { 
    risks: [
      { type: 'flood', level: 'high', description: '长江中下游洪涝高风险区' },
      { type: 'heatwave', level: 'medium', description: '夏季高温持续时间长' },
    ],
    tips: ['汛期关注洪水预警', '高温天气注意防暑']
  },
  '湖南': { 
    risks: [
      { type: 'flood', level: 'high', description: '长江流域洪涝风险' },
      { type: 'heatwave', level: 'medium', description: '夏季高温' },
    ],
    tips: ['熟悉撤离路线', '暴雨期间避免涉水']
  },
  '江西': { 
    risks: [
      { type: 'flood', level: 'high', description: '长江中下游洪涝区' },
      { type: 'heatwave', level: 'medium', description: '夏季高温' },
    ],
    tips: ['关注汛期预警信息', '低洼地区提前转移']
  },
  '安徽': { 
    risks: [
      { type: 'flood', level: 'high', description: '淮河、长江流域洪涝风险' },
      { type: 'heatwave', level: 'medium', description: '夏季高温' },
    ],
    tips: ['汛期关注河流水位', '做好防汛准备']
  },
  '江苏': { 
    risks: [
      { type: 'flood', level: 'medium', description: '长江、淮河流域洪涝风险' },
      { type: 'rainstorm', level: 'medium', description: '台风暴雨影响' },
    ],
    tips: ['城市内涝注意避险', '台风季节做好准备']
  },
  '河南': { 
    risks: [
      { type: 'rainstorm', level: 'high', description: '极端暴雨风险，郑州7·20教训深刻' },
      { type: 'flood', level: 'medium', description: '淮河流域洪涝' },
    ],
    tips: ['暴雨天避免外出', '熟悉应急避险场所', '了解自救互救知识']
  },
  '重庆': { 
    risks: [
      { type: 'heatwave', level: 'high', description: '极端高温频发' },
      { type: 'flood', level: 'medium', description: '长江流域洪涝' },
      { type: 'landslide', level: 'medium', description: '山区地质灾害风险' },
    ],
    tips: ['高温天气减少户外活动', '山区注意滑坡预警']
  },
  '陕西': { 
    risks: [
      { type: 'landslide', level: 'medium', description: '黄土高原滑坡风险' },
      { type: 'flood', level: 'medium', description: '夏季暴雨洪涝' },
    ],
    tips: ['黄土区域注意滑坡', '暴雨后远离危险边坡']
  },
  '甘肃': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '南北地震带经过' },
      { type: 'landslide', level: 'high', description: '地质灾害多发区' },
    ],
    tips: ['掌握地震避险技能', '雨季远离危险边坡']
  },
  '青海': { 
    risks: [
      { type: 'earthquake', level: 'high', description: '青藏高原地震区' },
    ],
    tips: ['了解高原地区地震应急知识', '准备应急物资']
  },
  '西藏': { 
    risks: [
      { type: 'earthquake', level: 'high', description: '青藏高原地震区' },
      { type: 'landslide', level: 'medium', description: '山区地质灾害' },
    ],
    tips: ['掌握高原应急技能', '注意地震避险']
  },
  '新疆': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '地震多发区' },
      { type: 'fire', level: 'medium', description: '森林草原火灾风险' },
    ],
    tips: ['了解地震应急知识', '干季注意防火']
  },
  '内蒙古': { 
    risks: [
      { type: 'fire', level: 'high', description: '森林火灾高风险区' },
      { type: 'heatwave', level: 'medium', description: '夏季高温' },
    ],
    tips: ['春季注意防火', '了解火灾逃生知识']
  },
  '辽宁': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '华北地震带东延' },
      { type: 'flood', level: 'medium', description: '夏季暴雨洪涝' },
    ],
    tips: ['海城地震成功预报案例值得学习', '暴雨天注意避险']
  },
  '吉林': { 
    risks: [
      { type: 'flood', level: 'medium', description: '夏季暴雨洪涝' },
      { type: 'fire', level: 'medium', description: '森林火灾风险' },
    ],
    tips: ['春季注意森林防火', '汛期关注预警']
  },
  '黑龙江': { 
    risks: [
      { type: 'flood', level: 'medium', description: '松花江流域洪涝' },
      { type: 'fire', level: 'medium', description: '森林火灾风险' },
    ],
    tips: ['注意森林防火', '汛期做好防汛准备']
  },
  '山西': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '华北地震带' },
      { type: 'landslide', level: 'medium', description: '黄土滑坡风险' },
    ],
    tips: ['了解地震应急知识', '黄土区域注意边坡稳定']
  },
  '贵州': { 
    risks: [
      { type: 'landslide', level: 'high', description: '地质灾害多发区' },
      { type: 'flood', level: 'medium', description: '暴雨洪涝' },
    ],
    tips: ['雨季远离危险边坡', '注意山体变化']
  },
  '宁夏': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '南北地震带' },
      { type: 'landslide', level: 'medium', description: '黄土滑坡风险' },
    ],
    tips: ['了解地震应急知识', '注意地质灾害预警']
  },
  '广西': { 
    risks: [
      { type: 'flood', level: 'medium', description: '珠江流域洪涝' },
      { type: 'rainstorm', level: 'medium', description: '台风暴雨影响' },
    ],
    tips: ['汛期关注预警', '台风季节做好准备']
  },
  '上海': { 
    risks: [
      { type: 'rainstorm', level: 'medium', description: '台风暴雨影响' },
      { type: 'flood', level: 'medium', description: '城市内涝风险' },
    ],
    tips: ['台风季节做好防范', '暴雨天避免外出']
  },
  '山东': { 
    risks: [
      { type: 'earthquake', level: 'medium', description: '郯庐地震带经过' },
      { type: 'flood', level: 'medium', description: '夏季暴雨洪涝' },
    ],
    tips: ['了解地震应急知识', '汛期关注预警']
  },
  '台湾': { 
    risks: [
      { type: 'earthquake', level: 'high', description: '环太平洋地震带，地震频繁' },
      { type: 'rainstorm', level: 'high', description: '台风频繁经过' },
    ],
    tips: ['地震避险知识必备', '台风季节做好准备']
  },
};

// 颜色配置
const colorClasses: Record<string, string> = {
  red: 'bg-red-500', orange: 'bg-orange-500', blue: 'bg-blue-500',
  amber: 'bg-amber-500', yellow: 'bg-yellow-500', cyan: 'bg-cyan-500',
};

// 灾害标记组件
const DisasterMarker = memo(function DisasterMarker({
  location,
  typeInfo,
  isHovered,
  onHover,
  onClick,
}: {
  location: typeof disasterLocations[0];
  typeInfo: typeof disasterTypes[0];
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onClick: () => void;
}) {
  // 根据灾害类型返回动画类
  const getAnimationClass = (type: string) => {
    switch (type) {
      case 'earthquake':
        return 'animate-pulse'; // 地震：脉冲
      case 'fire':
        return 'animate-[blink_1s_ease-in-out_infinite]'; // 火灾：闪烁
      case 'flood':
      case 'rainstorm':
        return ''; // 洪水/暴雨：使用波纹效果
      case 'heatwave':
        return 'animate-pulse'; // 高温：脉冲
      case 'landslide':
        return 'animate-pulse'; // 滑坡：脉冲
      default:
        return 'animate-pulse';
    }
  };

  return (
    <div
      className="absolute cursor-pointer z-10"
      style={{ left: `${location.posX}%`, top: `${location.posY}%`, transform: 'translate(-50%, -50%)' }}
      onMouseEnter={() => onHover(location.id)}
      onMouseLeave={() => onHover(null)}
      onClick={onClick}
    >
      {/* 波纹效果层（洪水/暴雨使用） */}
      {(location.type === 'flood' || location.type === 'rainstorm') && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={cn(
            "absolute w-6 h-6 rounded-full bg-blue-400/30",
            "animate-[ripple_2s_ease-out_infinite]"
          )} />
          <div className={cn(
            "absolute w-6 h-6 rounded-full bg-blue-400/20",
            "animate-[ripple_2s_ease-out_infinite_0.5s]"
          )} />
        </div>
      )}
      
      {/* 火焰光晕效果（火灾使用） */}
      {location.type === 'fire' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute w-8 h-8 rounded-full bg-orange-400/20 animate-pulse" />
        </div>
      )}
      
      <div className={cn(
        "w-6 h-6 rounded-full flex items-center justify-center text-sm shadow-lg transition-all",
        colorClasses[typeInfo.color] || 'bg-gray-500',
        getAnimationClass(location.type),
        isHovered ? 'ring-3 ring-white/50 scale-125' : ''
      )}>
        {typeInfo.icon}
      </div>

      {isHovered && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-white dark:bg-slate-800 rounded-lg shadow-xl p-2.5 min-w-[140px] z-30 border text-sm">
          <div className="flex items-center gap-2 mb-1">
            <span>{typeInfo.icon}</span>
            <span className="font-medium">{location.name}</span>
          </div>
          <div className="text-xs text-muted-foreground">{location.province} · {location.year}年</div>
          <div className="flex items-center gap-1 mt-1.5 text-xs text-blue-500">
            <span>点击查看详情</span>
            <ChevronRight className="w-3 h-3" />
          </div>
        </div>
      )}
    </div>
  );
});

// 灾害卡片组件
const DisasterCard = memo(function DisasterCard({
  location,
  typeInfo,
  onClick,
}: {
  location: typeof disasterLocations[0];
  typeInfo: typeof disasterTypes[0];
  onClick: () => void;
}) {
  const bgColorClasses: Record<string, string> = {
    red: 'bg-red-500/20', orange: 'bg-orange-500/20', blue: 'bg-blue-500/20',
    amber: 'bg-amber-500/20', yellow: 'bg-yellow-500/20', cyan: 'bg-cyan-500/20',
  };

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer hover:scale-[1.02] group" onClick={onClick}>
      <CardContent className="p-3">
        <div className="flex items-start gap-3">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0 ${bgColorClasses[typeInfo.color] || 'bg-gray-500/20'}`}>
            {typeInfo.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium truncate">{location.name}</div>
            <div className="text-xs text-muted-foreground">{location.province} · {location.year}年</div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </CardContent>
    </Card>
  );
});

export default function MapView() {
  const [selectedLocation, setSelectedLocation] = useState<typeof disasterLocations[0] | null>(null);
  const [selectedBelt, setSelectedBelt] = useState<typeof disasterBelts[0] | null>(null);
  const [activeTab, setActiveTab] = useState('map');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const [showBelts, setShowBelts] = useState(true);
  const [selectedProvince, setSelectedProvince] = useState<string>('');

  const { setCurrentView, startScenario } = useGameState();

  const filteredLocations = useMemo(() => {
    return selectedType ? disasterLocations.filter(loc => loc.type === selectedType) : disasterLocations;
  }, [selectedType]);

  const filteredBelts = useMemo(() => {
    return selectedType ? disasterBelts.filter(belt => belt.type === selectedType) : disasterBelts;
  }, [selectedType]);
  
  // 获取选中省份的风险数据
  const provinceRisk = useMemo(() => {
    if (!selectedProvince) return null;
    return provinceRiskData[selectedProvince] || null;
  }, [selectedProvince]);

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

      {/* 省份选择器 - "如果你在这里" */}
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
            {selectedProvince && (
              <Badge variant="outline" className="text-xs">
                查看当地灾害风险
              </Badge>
            )}
          </div>
          
          {/* 风险评估结果 */}
          {provinceRisk && (
            <div className="mt-3 pt-3 border-t border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">{selectedProvince}的灾害风险评估</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {provinceRisk.risks.map((risk, index) => {
                  const typeInfo = getTypeInfo(risk.type);
                  return (
                    <div 
                      key={index}
                      className={cn(
                        "p-2 rounded-lg text-xs",
                        risk.level === 'high' ? 'bg-red-500/10 border border-red-500/20' :
                        risk.level === 'medium' ? 'bg-amber-500/10 border border-amber-500/20' :
                        'bg-green-500/10 border border-green-500/20'
                      )}
                    >
                      <div className="flex items-center gap-1 mb-1">
                        <span>{typeInfo.icon}</span>
                        <span className="font-medium">{typeInfo.name}</span>
                        <Badge variant="outline" className={cn(
                          "text-[10px] h-4 px-1",
                          risk.level === 'high' ? 'border-red-500/50 text-red-600' :
                          risk.level === 'medium' ? 'border-amber-500/50 text-amber-600' :
                          'border-green-500/50 text-green-600'
                        )}>
                          {risk.level === 'high' ? '高风险' : risk.level === 'medium' ? '中风险' : '低风险'}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-[10px] leading-relaxed">{risk.description}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 p-2 rounded-lg bg-green-500/5 border border-green-500/20">
                <div className="flex items-center gap-1 mb-1">
                  <Shield className="w-3 h-3 text-green-500" />
                  <span className="text-xs font-medium text-green-700 dark:text-green-300">防范建议</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {provinceRisk.tips.map((tip, index) => (
                    <Badge key={index} variant="secondary" className="text-[10px] h-5">
                      {tip}
                    </Badge>
                  ))}
                </div>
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
          <TabsTrigger value="map"><Globe className="w-4 h-4 mr-1" />灾害分布</TabsTrigger>
          <TabsTrigger value="earth"><Target className="w-4 h-4 mr-1" />3D地球</TabsTrigger>
        </TabsList>

        {/* 灾害分布地图 */}
        <TabsContent value="map" className="mt-2">
          <div className="relative rounded-xl overflow-hidden border shadow-md w-full" style={{ height: '320px' }}>
            {/* 中国地图背景 */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 500" preserveAspectRatio="xMidYMid meet">
              {/* 背景渐变 */}
              <defs>
                <linearGradient id="bgGradientMap" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#dcfce7" />
                </linearGradient>
                <linearGradient id="chinaGradientMap" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fef9c3" />
                  <stop offset="50%" stopColor="#fef3c7" />
                  <stop offset="100%" stopColor="#fde68a" />
                </linearGradient>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="2" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.1"/>
                </filter>
              </defs>
              
              {/* 背景 */}
              <rect width="600" height="500" fill="url(#bgGradientMap)" className="dark:fill-slate-800" />
              
              {/* 网格线 */}
              <g stroke="rgba(59,130,246,0.08)" strokeWidth="0.5">
                {[...Array(12)].map((_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 40 + 20} x2="600" y2={i * 40 + 20} />
                ))}
                {[...Array(15)].map((_, i) => (
                  <line key={`v${i}`} x1={i * 40 + 20} y1="0" x2={i * 40 + 20} y2="500" />
                ))}
              </g>
              
              {/* 中国地图主体轮廓 - 更精细的路径 */}
              <path
                d="M 130,55 
                   L 145,48 L 165,45 L 185,50 L 205,48 L 225,52 L 245,45 L 265,40 L 285,35 L 310,30 
                   L 335,28 L 360,25 L 385,30 L 410,35 L 430,42 L 450,38 L 470,42 L 485,50 
                   L 495,65 L 505,80 L 510,95 L 505,110 L 495,125 L 485,140 L 490,155 
                   L 500,165 L 515,175 L 525,190 L 530,205 L 525,220 L 515,235 
                   L 520,250 L 530,260 L 535,275 L 530,290 L 520,305 L 510,320 
                   L 500,335 L 490,350 L 480,365 L 470,380 L 455,395 L 440,410 
                   L 425,425 L 410,435 L 395,445 L 380,455 L 365,460 L 350,465 
                   L 335,470 L 320,468 L 305,465 L 290,460 L 275,455 L 260,450 
                   L 245,445 L 230,440 L 215,435 L 200,430 L 185,420 L 170,410 
                   L 155,398 L 140,385 L 125,370 L 115,355 L 105,340 L 95,325 
                   L 85,310 L 78,295 L 72,280 L 68,265 L 65,250 L 62,235 
                   L 60,220 L 58,205 L 55,190 L 52,175 L 50,160 L 52,145 
                   L 55,130 L 60,115 L 68,100 L 78,85 L 90,72 L 105,62 
                   L 118,58 Z"
                fill="url(#chinaGradientMap)"
                stroke="rgba(180,83,9,0.3)"
                strokeWidth="2"
                filter="url(#shadow)"
                className="dark:fill-slate-600 dark:stroke-slate-400"
              />
              
              {/* 东北地区（东北三省突出部分） */}
              <path
                d="M 430,42 L 450,38 L 470,42 L 485,50 L 495,65 L 505,80 L 510,95 L 505,110 L 495,125 L 485,140 L 490,155 L 500,165 L 490,155 L 485,140 L 495,125 L 505,110 L 510,95 L 505,80 L 495,65 L 485,50 L 470,42 L 450,38 L 430,42 Z"
                fill="url(#chinaGradientMap)"
                stroke="rgba(180,83,9,0.3)"
                strokeWidth="1.5"
                className="dark:fill-slate-600 dark:stroke-slate-400"
              />
              
              {/* 海南岛 */}
              <ellipse cx="320" cy="480" rx="28" ry="18" fill="url(#chinaGradientMap)" stroke="rgba(180,83,9,0.3)" strokeWidth="1.5" className="dark:fill-slate-600 dark:stroke-slate-400" />
              
              {/* 台湾岛 */}
              <ellipse cx="520" cy="395" rx="12" ry="22" fill="url(#chinaGradientMap)" stroke="rgba(180,83,9,0.3)" strokeWidth="1.5" className="dark:fill-slate-600 dark:stroke-slate-400" />
              
              {/* 南海诸岛示意框 */}
              <rect x="420" y="450" width="55" height="45" fill="none" stroke="rgba(180,83,9,0.3)" strokeWidth="1" rx="3" className="dark:stroke-slate-400" />
              <text x="448" y="475" textAnchor="middle" fontSize="8" fill="rgba(180,83,9,0.6)" className="dark:fill-slate-400">南海诸岛</text>
              
              {/* 主要城市标记 */}
              <g>
                {/* 北京 */}
                <circle cx="415" cy="115" r="5" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
                <text x="425" y="118" fontSize="9" fill="#333" fontWeight="500" className="dark:fill-slate-200">北京</text>
                
                {/* 上海 */}
                <circle cx="480" cy="235" r="4" fill="#3b82f6" stroke="#fff" strokeWidth="1.5" />
                <text x="488" y="238" fontSize="8" fill="#333" className="dark:fill-slate-200">上海</text>
                
                {/* 广州 */}
                <circle cx="395" cy="410" r="4" fill="#22c55e" stroke="#fff" strokeWidth="1.5" />
                <text x="403" y="413" fontSize="8" fill="#333" className="dark:fill-slate-200">广州</text>
                
                {/* 成都 */}
                <circle cx="215" cy="305" r="4" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
                <text x="223" y="308" fontSize="8" fill="#333" className="dark:fill-slate-200">成都</text>
                
                {/* 武汉 */}
                <circle cx="370" cy="290" r="4" fill="#8b5cf6" stroke="#fff" strokeWidth="1.5" />
                <text x="378" y="293" fontSize="8" fill="#333" className="dark:fill-slate-200">武汉</text>
                
                {/* 西安 */}
                <circle cx="295" cy="235" r="4" fill="#ec4899" stroke="#fff" strokeWidth="1.5" />
                <text x="303" y="238" fontSize="8" fill="#333" className="dark:fill-slate-200">西安</text>
              </g>
              
              {/* 地图标题 */}
              <text x="300" y="25" textAnchor="middle" fontSize="12" fill="rgba(180,83,9,0.7)" fontWeight="600" className="dark:fill-amber-400">中国自然灾害分布图</text>
            </svg>
            
            {/* 灾害带区域显示 */}
            {showBelts && (
              <svg className="absolute inset-0 w-full h-full z-5" viewBox="0 0 100 100" preserveAspectRatio="none">
                {filteredBelts.map((belt) => {
                  const colors = riskLevelColors[belt.riskLevel] || riskLevelColors.medium;
                  const points = belt.polygon.split(' ').map(p => {
                    const [x, y] = p.split(',');
                    return `${x},${y}`;
                  }).join(' ');
                  
                  return (
                    <g key={belt.id}>
                      <polygon
                        points={points}
                        fill={colors.bg}
                        stroke={colors.border}
                        strokeWidth="0.5"
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => setSelectedBelt(belt)}
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* 灾害点标记 */}
            {filteredLocations.map((location) => {
              const typeInfo = getTypeInfo(location.type);
              return (
                <DisasterMarker
                  key={location.id}
                  location={location}
                  typeInfo={typeInfo}
                  isHovered={hoveredLocation === location.id}
                  onHover={setHoveredLocation}
                  onClick={() => setSelectedLocation(location)}
                />
              );
            })}

            {/* 灾害带开关 */}
            <div className="absolute top-2 left-2 z-20">
              <Button 
                variant="secondary" 
                size="sm" 
                className={`h-7 text-xs bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm ${showBelts ? 'ring-2 ring-blue-500' : ''}`}
                onClick={() => setShowBelts(!showBelts)}
              >
                <Globe className="w-3 h-3 mr-1" />
                {showBelts ? '隐藏灾害带' : '显示灾害带'}
              </Button>
            </div>

            {/* 图例 */}
            <div className="absolute bottom-2 left-2 z-20">
              <Card className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm shadow-sm">
                <CardContent className="p-2">
                  <div className="text-xs font-medium mb-1">灾害类型</div>
                  <div className="grid grid-cols-2 gap-1 text-xs">
                    {disasterTypes.map((type) => (
                      <div key={type.id} className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${colorClasses[type.color] || 'bg-gray-500'}`} />
                        <span className="text-muted-foreground">{type.name}</span>
                      </div>
                    ))}
                  </div>
                  {showBelts && (
                    <>
                      <div className="border-t my-1.5" />
                      <div className="text-xs font-medium mb-1">风险等级</div>
                      <div className="flex gap-2 text-xs">
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded bg-red-500/40" />
                          <span className="text-muted-foreground">高</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded bg-amber-500/40" />
                          <span className="text-muted-foreground">中</span>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* 统计 */}
            <div className="absolute top-2 right-2 z-20">
              <Card className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm shadow-sm">
                <CardContent className="p-2 text-center">
                  <div className="text-lg font-bold text-blue-600">{filteredLocations.length}</div>
                  <div className="text-xs text-muted-foreground">灾害点</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* 3D地球视图 */}
        <TabsContent value="earth" className="mt-2">
          <div className="relative rounded-xl overflow-hidden border shadow-md bg-gradient-to-br from-slate-900 to-blue-900 w-full" style={{ height: '320px' }}>
            <iframe
              src="https://3d-app.yunser.com/earth"
              className="w-full h-full absolute inset-0"
              title="3D Earth"
              loading="lazy"
            />
            <div className="absolute top-2 left-2 z-20">
              <Card className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm shadow-sm">
                <CardContent className="p-2">
                  <div className="text-xs text-muted-foreground space-y-0.5">
                    <p>🖱️ 拖动旋转地球</p>
                    <p>🔍 滚轮缩放视图</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="absolute top-2 right-2 z-20">
              <Button variant="secondary" size="sm" className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-xs h-7" onClick={() => window.open('https://3d-app.yunser.com/earth', '_blank')}>
                <ExternalLink className="w-3 h-3 mr-1" />全屏
              </Button>
            </div>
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
          <span className="text-xs text-muted-foreground">按年份排序</span>
        </div>
        
        {/* 时间线 */}
        <Card className="mb-3 bg-gradient-to-r from-amber-500/5 to-orange-500/5 border-amber-500/20">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-medium">灾害时间线</span>
            </div>
            <div className="relative overflow-x-auto pb-1">
              <div className="flex items-center gap-1 min-w-max">
                {Array.from(new Set(disasterLocations.map(l => l.year))).sort((a, b) => a - b).map((year) => (
                  <Button
                    key={year}
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      // 滚动到对应年份的卡片
                      const cards = document.querySelectorAll(`[data-year="${year}"]`);
                      if (cards.length > 0) {
                        cards[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className={cn(
                      "h-7 px-2 text-xs shrink-0",
                      "hover:bg-amber-500/10 hover:text-amber-600"
                    )}
                  >
                    {year}
                  </Button>
                ))}
              </div>
            </div>
            <div className="mt-2 pt-2 border-t border-amber-500/20">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>从 {Math.min(...disasterLocations.map(l => l.year))} 年</span>
                <div className="flex items-center gap-1">
                  <div className="w-20 h-1.5 bg-gradient-to-r from-amber-500/20 via-red-500/30 to-orange-500/20 rounded-full" />
                </div>
                <span>到 {Math.max(...disasterLocations.map(l => l.year))} 年</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* 按年份分组的灾害卡片 */}
        {Array.from(new Set(filteredLocations.map(l => l.year))).sort((a, b) => b - a).map((year) => (
          <div key={year} className="mb-3" data-year={year}>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs">{year}年</Badge>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {filteredLocations.filter(l => l.year === year).map((location) => {
                const typeInfo = getTypeInfo(location.type);
                return <DisasterCard key={location.id} location={location} typeInfo={typeInfo} onClick={() => setSelectedLocation(location)} />;
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 统计信息 */}
      <Card className="bg-gradient-to-r from-blue-500/5 to-cyan-500/5 border-blue-500/20 shrink-0">
        <CardContent className="p-3">
          <div className="grid grid-cols-4 gap-2 text-center">
            {disasterStats.map((stat) => {
              const typeInfo = getTypeInfo(stat.type);
              return (
                <div key={stat.type} className="p-2 rounded-lg bg-background/50">
                  <span className="text-lg">{typeInfo.icon}</span>
                  <div className="text-sm font-bold">{stat.count}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* 详情对话框 */}
      <Dialog open={!!selectedLocation} onOpenChange={() => setSelectedLocation(null)}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="text-xl">{getTypeInfo(selectedLocation?.type || '').icon}</span>
              {selectedLocation?.name} - {selectedLocation?.province}
            </DialogTitle>
          </DialogHeader>
          {selectedLocation && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline">📅 {selectedLocation.year}年</Badge>
                <Badge variant="outline">⚠️ {selectedLocation.magnitude}</Badge>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <h4 className="font-medium mb-1 flex items-center gap-2 text-sm">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />事件描述
                </h4>
                <p className="text-sm text-muted-foreground">{selectedLocation.description}</p>
              </div>
              
              {/* 伤亡与损失数据 */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                  <h4 className="font-medium mb-1 flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                    <Users className="w-4 h-4" />伤亡情况
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedLocation.casualties || '数据不详'}</p>
                </div>
                <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                  <h4 className="font-medium mb-1 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
                    <DollarSign className="w-4 h-4" />经济损失
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedLocation.economicLoss || '数据不详'}</p>
                </div>
              </div>
              
              {/* 次生灾害 */}
              {selectedLocation.secondaryDisaster && (
                <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                  <h4 className="font-medium mb-1 flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400">
                    <AlertCircle className="w-4 h-4" />次生灾害
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedLocation.secondaryDisaster}</p>
                </div>
              )}
              
              <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                <h4 className="font-medium mb-1 flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-green-500" />学习要点
                </h4>
                <p className="text-sm text-muted-foreground">{selectedLocation.lesson}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button className="w-full" size="sm" onClick={() => handleStartLearning(selectedLocation)}>
                  <Play className="w-4 h-4 mr-1" />开始学习
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={handleWatchVideos}>
                  <Video className="w-4 h-4 mr-1" />观看视频
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 灾害带详情对话框 */}
      <Dialog open={!!selectedBelt} onOpenChange={() => setSelectedBelt(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="text-xl">{getTypeInfo(selectedBelt?.type || '').icon}</span>
              {selectedBelt?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedBelt && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline">
                  <span className="mr-1">{getTypeInfo(selectedBelt.type).icon}</span>
                  {getTypeInfo(selectedBelt.type).name}
                </Badge>
                <Badge className={cn(
                  selectedBelt.riskLevel === 'high' 
                    ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' 
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300'
                )}>
                  {selectedBelt.riskLevel === 'high' ? '高风险区域' : '中风险区域'}
                </Badge>
              </div>
              
              <div className="p-3 rounded-lg bg-muted/50">
                <h4 className="font-medium mb-1 flex items-center gap-2 text-sm">
                  <Globe className="w-4 h-4 text-blue-500" />区域概述
                </h4>
                <p className="text-sm text-muted-foreground">{selectedBelt.description}</p>
              </div>
              
              <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                <h4 className="font-medium mb-1 flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
                  <Target className="w-4 h-4" />覆盖省份
                </h4>
                <p className="text-sm text-muted-foreground">{selectedBelt.provinces}</p>
              </div>
              
              <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                <h4 className="font-medium mb-1 flex items-center gap-2 text-sm">
                  <Shield className="w-4 h-4 text-amber-500" />防范建议
                </h4>
                <p className="text-sm text-muted-foreground">
                  {selectedBelt.type === 'earthquake' && '了解地震应急避险知识，熟悉避难场所位置，准备应急物资包，参加地震演练。'}
                  {selectedBelt.type === 'flood' && '关注天气预报和预警信息，熟悉撤离路线，避免在低洼地区停留，准备应急物资。'}
                  {selectedBelt.type === 'landslide' && '暴雨期间避免进入山区，注意观察山体变化，发现异常及时撤离并报告。'}
                  {selectedBelt.type === 'rainstorm' && '关注台风预警信息，提前加固门窗，避免外出，远离广告牌和危险建筑。'}
                  {selectedBelt.type === 'heatwave' && '减少户外活动，注意防暑降温，多喝水，关注老人和儿童健康。'}
                  {selectedBelt.type === 'fire' && '注意用火安全，禁止野外用火，发现火情及时报警，掌握灭火器使用方法。'}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Button className="w-full" size="sm" onClick={() => {
                  const typeInfo = getTypeInfo(selectedBelt.type);
                  const firstScene = getFirstScene(typeInfo.scenarioId);
                  if (firstScene) {
                    startScenario(typeInfo.scenarioId, firstScene.id);
                    setCurrentView('scenario');
                  }
                  setSelectedBelt(null);
                }}>
                  <Play className="w-4 h-4 mr-1" />开始学习
                </Button>
                <Button variant="outline" className="w-full" size="sm" onClick={() => {
                  setCurrentView('video');
                  setSelectedBelt(null);
                }}>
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
