'use client';

import { memo, useState, useMemo } from 'react';

// 灾害类型
type DisasterType = 'earthquake' | 'landslide' | 'rainstorm' | 'fire' | 'heatwave' | 'flood';

// 灾害点数据
interface DisasterLocation {
  id: string;
  name: string;
  province: string;
  type: DisasterType;
  lat: number;
  lng: number;
  year: number;
  magnitude?: string;
}

// 真实灾害案例数据 - 26个点位（优化坐标）
const disasterLocations: DisasterLocation[] = [
  // 地震 (8个)
  { id: 'e1', name: '汶川', province: '四川', type: 'earthquake', lat: 31.0, lng: 103.4, year: 2008, magnitude: '8.0级' },
  { id: 'e2', name: '唐山', province: '河北', type: 'earthquake', lat: 39.6, lng: 118.2, year: 1976, magnitude: '7.8级' },
  { id: 'e3', name: '玉树', province: '青海', type: 'earthquake', lat: 33.0, lng: 96.8, year: 2010, magnitude: '7.1级' },
  { id: 'e4', name: '海城', province: '辽宁', type: 'earthquake', lat: 40.7, lng: 122.7, year: 1975, magnitude: '7.3级' },
  { id: 'e5', name: '邢台', province: '河北', type: 'earthquake', lat: 37.1, lng: 114.5, year: 1966, magnitude: '7.2级' },
  { id: 'e6', name: '丽江', province: '云南', type: 'earthquake', lat: 26.9, lng: 100.2, year: 1996, magnitude: '7.0级' },
  { id: 'e7', name: '九寨沟', province: '四川', type: 'earthquake', lat: 33.3, lng: 103.9, year: 2017, magnitude: '7.0级' },
  { id: 'e8', name: '花莲', province: '台湾', type: 'earthquake', lat: 23.9, lng: 121.5, year: 2024, magnitude: '7.3级' },
  // 滑坡 (4个)
  { id: 'l1', name: '舟曲', province: '甘肃', type: 'landslide', lat: 33.8, lng: 104.4, year: 2010, magnitude: '特大泥石流' },
  { id: 'l2', name: '茂县', province: '四川', type: 'landslide', lat: 31.7, lng: 103.9, year: 2017, magnitude: '特大滑坡' },
  { id: 'l3', name: '盐津', province: '云南', type: 'landslide', lat: 28.1, lng: 104.2, year: 2006, magnitude: '特大滑坡' },
  { id: 'l4', name: '新滩', province: '湖北', type: 'landslide', lat: 30.8, lng: 110.8, year: 1985, magnitude: '大型滑坡' },
  // 暴雨 (5个)
  { id: 'r1', name: '郑州', province: '河南', type: 'rainstorm', lat: 34.7, lng: 113.6, year: 2021, magnitude: '特大暴雨' },
  { id: 'r2', name: '北京', province: '北京', type: 'rainstorm', lat: 39.9, lng: 116.4, year: 2012, magnitude: '特大暴雨' },
  { id: 'r3', name: '温州', province: '浙江', type: 'rainstorm', lat: 27.9, lng: 120.7, year: 2006, magnitude: '超强台风暴雨' },
  { id: 'r4', name: '汕头', province: '广东', type: 'rainstorm', lat: 23.4, lng: 116.7, year: 1922, magnitude: '强台风海啸' },
  { id: 'r5', name: '海口', province: '海南', type: 'rainstorm', lat: 20.0, lng: 110.3, year: 2014, magnitude: '超强台风' },
  // 火灾 (3个)
  { id: 'f1', name: '大兴安岭', province: '内蒙古', type: 'fire', lat: 51.7, lng: 124.8, year: 1987, magnitude: '特大森林火灾' },
  { id: 'f2', name: '凉山', province: '四川', type: 'fire', lat: 27.9, lng: 102.3, year: 2019, magnitude: '重大森林火灾' },
  { id: 'f3', name: '天津港', province: '天津', type: 'fire', lat: 39.1, lng: 117.2, year: 2015, magnitude: '特别重大火灾爆炸' },
  // 高温 (3个)
  { id: 'h1', name: '重庆', province: '重庆', type: 'heatwave', lat: 29.6, lng: 106.5, year: 2022, magnitude: '极端高温' },
  { id: 'h2', name: '武汉', province: '湖北', type: 'heatwave', lat: 30.6, lng: 114.3, year: 2013, magnitude: '极端高温' },
  { id: 'h3', name: '南京', province: '江苏', type: 'heatwave', lat: 32.1, lng: 118.8, year: 2022, magnitude: '极端高温' },
  // 洪水 (3个)
  { id: 'fl1', name: '长江流域', province: '多省', type: 'flood', lat: 30.5, lng: 114.3, year: 1998, magnitude: '特大洪水' },
  { id: 'fl2', name: '淮河流域', province: '多省', type: 'flood', lat: 33.5, lng: 116.5, year: 2003, magnitude: '特大洪水' },
  { id: 'fl3', name: '珠江流域', province: '广东', type: 'flood', lat: 23.1, lng: 113.3, year: 1994, magnitude: '特大洪水' },
];

// 灾害颜色配置
const disasterColors: Record<DisasterType, string> = {
  earthquake: '#ef4444',
  landslide: '#f97316',
  rainstorm: '#3b82f6',
  fire: '#dc2626',
  heatwave: '#eab308',
  flood: '#0ea5e9',
};

// 省份灾害风险等级配置
type RiskLevel = 'high' | 'medium' | 'low';

const provinceRiskLevel: Record<string, RiskLevel> = {
  // 高风险 - 地震带
  '四川': 'high',
  '云南': 'high',
  '青海': 'high',
  '甘肃': 'high',
  '西藏': 'high',
  '河北': 'high',
  '台湾': 'high',
  // 中风险 - 洪水/台风/高温
  '河南': 'medium',
  '湖北': 'medium',
  '湖南': 'medium',
  '江西': 'medium',
  '广东': 'medium',
  '广西': 'medium',
  '海南': 'medium',
  '浙江': 'medium',
  '福建': 'medium',
  '江苏': 'medium',
  '安徽': 'medium',
  '重庆': 'medium',
  '贵州': 'medium',
  '陕西': 'medium',
  '山西': 'medium',
  '山东': 'medium',
  '辽宁': 'medium',
  '吉林': 'medium',
  '黑龙江': 'medium',
  '内蒙古': 'medium',
  '北京': 'medium',
  '天津': 'medium',
  '上海': 'medium',
  // 低风险
  '新疆': 'low',
  '宁夏': 'low',
};

// 省份颜色配置（根据风险等级）
const provinceColors: Record<RiskLevel, { fill: string; stroke: string }> = {
  high: { fill: '#fef2f2', stroke: '#fca5a5' },    // 浅红色调
  medium: { fill: '#fefce8', stroke: '#fde047' },  // 浅黄色调
  low: { fill: '#f0fdf4', stroke: '#86efac' },     // 浅绿色调
};

// 中国省份SVG路径（优化版）
const provincePaths: Record<string, string> = {
  '新疆': 'M 80,120 L 120,100 L 180,105 L 230,120 L 265,165 L 285,230 L 280,310 L 260,385 L 215,430 L 155,440 L 95,415 L 55,360 L 40,285 L 45,205 L 60,145 L 80,120 Z',
  '西藏': 'M 55,360 L 95,415 L 155,440 L 215,430 L 250,440 L 285,500 L 305,570 L 290,645 L 245,695 L 170,710 L 95,680 L 45,620 L 25,545 L 35,465 L 55,360 Z',
  '内蒙古': 'M 230,120 L 265,90 L 340,70 L 430,60 L 520,68 L 610,78 L 695,88 L 760,105 L 795,140 L 805,185 L 790,230 L 745,265 L 680,280 L 605,268 L 530,250 L 460,235 L 395,225 L 340,228 L 295,240 L 285,230 L 265,165 L 230,120 Z',
  '青海': 'M 260,385 L 280,310 L 320,290 L 375,305 L 430,320 L 465,355 L 470,405 L 440,450 L 380,465 L 315,458 L 280,420 L 260,385 Z',
  '甘肃': 'M 320,290 L 375,260 L 435,242 L 495,250 L 550,270 L 580,305 L 565,350 L 520,380 L 465,355 L 430,320 L 375,305 L 320,290 Z',
  '宁夏': 'M 495,235 L 530,222 L 565,240 L 565,285 L 530,310 L 495,280 L 495,235 Z',
  '陕西': 'M 530,310 L 565,285 L 600,305 L 625,355 L 615,425 L 575,478 L 530,495 L 495,465 L 495,410 L 520,360 L 530,310 Z',
  '山西': 'M 565,240 L 610,222 L 660,235 L 685,285 L 670,340 L 625,355 L 600,305 L 565,285 L 565,240 Z',
  '河北': 'M 660,185 L 720,172 L 765,195 L 775,250 L 745,300 L 705,320 L 685,285 L 670,340 L 625,355 L 610,315 L 618,265 L 640,220 L 660,185 Z',
  '北京': 'M 680,210 L 708,203 L 722,220 L 712,242 L 688,242 L 678,225 L 680,210 Z',
  '天津': 'M 722,220 L 750,212 L 765,230 L 755,252 L 730,258 L 712,242 L 722,220 Z',
  '辽宁': 'M 765,105 L 815,92 L 865,115 L 888,162 L 870,215 L 820,245 L 775,250 L 765,195 L 765,105 Z',
  '吉林': 'M 815,55 L 882,48 L 932,72 L 945,125 L 905,162 L 865,115 L 815,92 L 815,55 Z',
  '黑龙江': 'M 882,15 L 970,8 L 1015,48 L 1008,118 L 968,162 L 945,125 L 932,72 L 882,48 L 882,15 Z',
  '山东': 'M 705,320 L 765,300 L 815,320 L 835,370 L 805,410 L 740,420 L 695,385 L 680,345 L 705,320 Z',
  '河南': 'M 615,425 L 670,400 L 695,385 L 740,420 L 722,478 L 660,500 L 600,488 L 575,478 L 615,425 Z',
  '江苏': 'M 740,420 L 805,410 L 840,450 L 828,505 L 775,535 L 720,522 L 722,478 L 740,420 Z',
  '安徽': 'M 660,500 L 722,478 L 720,522 L 775,535 L 762,590 L 700,615 L 640,602 L 625,550 L 660,500 Z',
  '湖北': 'M 575,478 L 600,488 L 660,500 L 625,550 L 640,602 L 575,620 L 515,602 L 495,545 L 530,495 L 575,478 Z',
  '湖南': 'M 515,602 L 575,620 L 598,675 L 570,735 L 508,752 L 450,730 L 440,670 L 468,615 L 515,602 Z',
  '江西': 'M 640,602 L 700,615 L 722,670 L 695,732 L 635,755 L 570,735 L 598,675 L 640,602 Z',
  '浙江': 'M 775,535 L 828,505 L 862,545 L 845,608 L 790,642 L 732,635 L 722,670 L 700,615 L 775,535 Z',
  '福建': 'M 732,635 L 790,642 L 818,692 L 795,752 L 732,775 L 682,758 L 695,732 L 732,635 Z',
  '广东': 'M 570,735 L 635,755 L 695,732 L 682,758 L 732,775 L 710,835 L 645,858 L 570,845 L 520,810 L 540,765 L 570,735 Z',
  '广西': 'M 450,730 L 508,752 L 540,765 L 520,810 L 460,838 L 390,832 L 358,785 L 388,740 L 450,730 Z',
  '海南': 'M 440,880 L 485,872 L 510,902 L 492,938 L 445,945 L 412,915 L 440,880 Z',
  '台湾': 'M 862,580 L 890,555 L 918,580 L 912,645 L 882,692 L 850,685 L 845,625 L 862,580 Z',
  '四川': 'M 315,458 L 380,465 L 440,450 L 530,495 L 495,545 L 468,615 L 440,670 L 380,688 L 315,670 L 275,615 L 260,550 L 285,500 L 315,458 Z',
  '贵州': 'M 380,688 L 440,670 L 450,730 L 388,740 L 358,785 L 315,772 L 298,720 L 335,695 L 380,688 Z',
  '云南': 'M 245,695 L 290,645 L 305,570 L 315,670 L 335,695 L 298,720 L 315,772 L 290,830 L 225,855 L 160,830 L 130,772 L 148,705 L 200,680 L 245,695 Z',
  '重庆': 'M 468,615 L 515,602 L 530,495 L 495,510 L 468,615 Z',
  '上海': 'M 840,495 L 870,488 L 888,512 L 875,538 L 845,538 L 840,495 Z',
};

// 中国主要地震带路径（平滑曲线）
const seismicBelts = [
  {
    name: '青藏高原地震带',
    path: 'M 160,700 C 200,650 250,600 310,550 C 370,500 420,460 480,450 C 540,440 580,460 600,500',
    color: '#ef4444',
  },
  {
    name: '华北地震带',
    path: 'M 560,250 C 600,260 640,270 680,280 C 720,290 760,285 800,270',
    color: '#f97316',
  },
  {
    name: '东南沿海地震带',
    path: 'M 720,640 C 760,680 790,720 820,760 C 850,800 870,820 890,830',
    color: '#eab308',
  },
  {
    name: '南北地震带',
    path: 'M 320,280 C 340,350 350,420 360,500 C 370,580 360,650 340,720',
    color: '#dc2626',
  },
];

// 经纬度转SVG坐标（优化版 - 更准确的投影）
function geoToSvg(lat: number, lng: number): { x: number; y: number } {
  // 中国范围：lng 73-135, lat 18-54
  // SVG viewBox: 0-1024 (x), 0-900 (y)
  const x = ((lng - 73) / 62) * 1024;
  const y = ((54 - lat) / 36) * 900;
  return { x: Math.max(20, Math.min(1000, x)), y: Math.max(20, Math.min(880, y)) };
}

// 获取省份颜色
function getProvinceColor(name: string): { fill: string; stroke: string } {
  const level = provinceRiskLevel[name] || 'low';
  return provinceColors[level];
}

export default function ChinaMap() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);
  const [showBelts, setShowBelts] = useState(true);

  // 按类型分组灾害点
  const groupedDisasters = useMemo(() => {
    const groups: Record<DisasterType, DisasterLocation[]> = {
      earthquake: [],
      landslide: [],
      rainstorm: [],
      fire: [],
      heatwave: [],
      flood: [],
    };
    disasterLocations.forEach(loc => {
      groups[loc.type].push(loc);
    });
    return groups;
  }, []);

  return (
    <svg viewBox="0 0 1024 900" className="w-full h-full" style={{ fontFamily: 'system-ui, sans-serif' }}>
      <defs>
        {/* 海洋渐变 */}
        <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        
        {/* 阴影效果 */}
        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#000" floodOpacity="0.1"/>
        </filter>
        
        {/* 灾害带发光效果 */}
        <filter id="beltGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        {/* 灾害点发光效果 */}
        <filter id="pointGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* 海洋背景 */}
      <rect width="1024" height="900" fill="url(#oceanGradient)" />

      {/* 省份区域 */}
      <g id="provinces" filter="url(#dropShadow)">
        {Object.entries(provincePaths).map(([name, path]) => {
          const colors = getProvinceColor(name);
          const isHovered = hoveredProvince === name;
          return (
            <path
              key={name}
              d={path}
              fill={isHovered ? '#fff' : colors.fill}
              stroke={colors.stroke}
              strokeWidth={isHovered ? 2 : 1}
              className="transition-all duration-150 cursor-pointer"
              onMouseEnter={() => setHoveredProvince(name)}
              onMouseLeave={() => setHoveredProvince(null)}
            />
          );
        })}
      </g>

      {/* 灾害带 */}
      {showBelts && (
        <g id="seismic-belts" opacity={0.6}>
          {seismicBelts.map((belt, index) => (
            <g key={index}>
              <path
                d={belt.path}
                fill="none"
                stroke={belt.color}
                strokeWidth="12"
                strokeLinecap="round"
                opacity={0.2}
                filter="url(#beltGlow)"
              />
              <path
                d={belt.path}
                fill="none"
                stroke={belt.color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="8,4"
              />
            </g>
          ))}
        </g>
      )}

      {/* 主要河流 */}
      <g fill="none" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" opacity={0.5}>
        {/* 黄河 */}
        <path d="M 160,310 C 200,305 260,320 320,335 C 380,350 440,330 500,305 C 560,278 620,268 680,290 C 740,315 780,350 810,395" />
        {/* 长江 */}
        <path d="M 130,480 C 200,475 300,485 400,495 C 500,505 600,500 700,490 C 780,482 840,480 890,490" />
        {/* 珠江 */}
        <path d="M 450,680 C 500,688 560,695 620,710 C 680,725 720,745 750,770" />
      </g>

      {/* 主要湖泊 */}
      <g fill="#7dd3fc" opacity={0.5}>
        <ellipse cx="295" cy="365" rx="18" ry="10" />
        <ellipse cx="650" cy="510" rx="10" ry="15" />
        <ellipse cx="575" cy="505" rx="14" ry="10" />
        <ellipse cx="780" cy="465" rx="8" ry="6" />
      </g>

      {/* 灾害点标记 */}
      <g id="disaster-points">
        {disasterLocations.map((location) => {
          const { x, y } = geoToSvg(location.lat, location.lng);
          const isHovered = hoveredId === location.id;
          const color = disasterColors[location.type];
          
          return (
            <g 
              key={location.id}
              transform={`translate(${x}, ${y})`}
              onMouseEnter={() => setHoveredId(location.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* 外圈光晕 */}
              <circle r={isHovered ? 16 : 12} fill={color} opacity={0.15} />
              {/* 中圈 */}
              <circle r={isHovered ? 10 : 7} fill={color} opacity={0.3} />
              {/* 内核 */}
              <circle r={isHovered ? 6 : 4} fill={color} stroke="#fff" strokeWidth={1.5} filter="url(#pointGlow)" />
              
              {/* 悬停提示 */}
              {isHovered && (
                <g transform="translate(0, -24)">
                  <rect x="-50" y="-22" width="100" height="38" rx="5" fill="white" stroke="#e2e8f0" strokeWidth="1" filter="url(#dropShadow)" />
                  <text x="0" y="-5" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e293b">{location.name}</text>
                  <text x="0" y="8" textAnchor="middle" fontSize="9" fill="#64748b">{location.province} · {location.year}年</text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* 南海诸岛示意框 */}
      <g transform="translate(620, 760)">
        <rect x="0" y="0" width="110" height="80" rx="5" fill="white" fillOpacity={0.9} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,2" />
        <text x="55" y="45" textAnchor="middle" fontSize="11" fill="#475569">南海诸岛</text>
        <circle cx="28" cy="22" r="2" fill="#94a3b8" />
        <circle cx="50" cy="28" r="2.5" fill="#94a3b8" />
        <circle cx="78" cy="20" r="2" fill="#94a3b8" />
        <circle cx="62" cy="58" r="2" fill="#94a3b8" />
      </g>

      {/* 图例 */}
      <g transform="translate(25, 680)">
        <rect x="0" y="0" width="140" height="170" rx="6" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="70" y="20" textAnchor="middle" fontSize="11" fontWeight="600" fill="#374151">灾害类型图例</text>
        <line x1="10" y1="30" x2="130" y2="30" stroke="#e2e8f0" />
        
        {/* 灾害类型图例 */}
        {[
          { type: 'earthquake', name: '地震', color: '#ef4444', count: groupedDisasters.earthquake.length },
          { type: 'landslide', name: '滑坡', color: '#f97316', count: groupedDisasters.landslide.length },
          { type: 'rainstorm', name: '暴雨', color: '#3b82f6', count: groupedDisasters.rainstorm.length },
          { type: 'fire', name: '火灾', color: '#dc2626', count: groupedDisasters.fire.length },
          { type: 'heatwave', name: '高温', color: '#eab308', count: groupedDisasters.heatwave.length },
          { type: 'flood', name: '洪水', color: '#0ea5e9', count: groupedDisasters.flood.length },
        ].map((item, i) => (
          <g key={item.type} transform={`translate(12, ${45 + i * 16})`}>
            <circle cx="5" cy="0" r="4" fill={item.color} />
            <text x="16" y="3" fontSize="9" fill="#4b5563">{item.name}</text>
            <text x="60" y="3" fontSize="8" fill="#9ca3af">({item.count})</text>
          </g>
        ))}
        
        {/* 风险等级图例 */}
        <line x1="10" y1="145" x2="130" y2="145" stroke="#e2e8f0" />
        <text x="70" y="160" textAnchor="middle" fontSize="8" fill="#6b7280">
          颜色越深，灾害风险越高
        </text>
      </g>

      {/* 灾害带图例 */}
      <g transform="translate(25, 560)">
        <rect x="0" y="0" width="140" height="110" rx="6" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="70" y="18" textAnchor="middle" fontSize="10" fontWeight="600" fill="#374151">主要地震带</text>
        <line x1="10" y1="26" x2="130" y2="26" stroke="#e2e8f0" />
        
        {seismicBelts.map((belt, i) => (
          <g key={i} transform={`translate(12, ${40 + i * 16})`}>
            <line x1="0" y1="0" x2="20" y2="0" stroke={belt.color} strokeWidth="3" strokeDasharray="4,2" />
            <text x="28" y="3" fontSize="9" fill="#4b5563">{belt.name}</text>
          </g>
        ))}
      </g>

      {/* 统计信息 */}
      <g transform="translate(880, 25)">
        <rect x="0" y="0" width="120" height="60" rx="6" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="60" y="28" textAnchor="middle" fontSize="24" fontWeight="700" fill="#2563eb">{disasterLocations.length}</text>
        <text x="60" y="48" textAnchor="middle" fontSize="10" fill="#64748b">历史灾害案例点</text>
      </g>

      {/* 地图标题 */}
      <g transform="translate(512, 28)">
        <rect x="-90" y="-14" width="180" height="28" rx="14" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1e293b">中国自然灾害分布图</text>
      </g>

      {/* 省份悬停提示 */}
      {hoveredProvince && (
        <g transform="translate(512, 60)">
          <rect x="-40" y="-10" width="80" height="20" rx="4" fill="#1e293b" fillOpacity={0.9} />
          <text x="0" y="3" textAnchor="middle" fontSize="10" fill="white">{hoveredProvince}</text>
        </g>
      )}
    </svg>
  );
}
