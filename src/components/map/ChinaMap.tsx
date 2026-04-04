'use client';

import { memo, useState, useMemo } from 'react';
import {
  chinaDisasters,
  disasterColors,
  type ChinaDisaster,
  type DisasterType,
} from '@/data/chinaDisasters';
import { provincePaths, CHINA_BOUNDS, SVG_SIZE } from '@/data/chinaProvincePaths';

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

// 经纬度转SVG坐标（使用GeoJSON数据相同的映射）
function geoToSvg(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - CHINA_BOUNDS.minLng) / (CHINA_BOUNDS.maxLng - CHINA_BOUNDS.minLng)) * SVG_SIZE.width;
  const y = ((CHINA_BOUNDS.maxLat - lat) / (CHINA_BOUNDS.maxLat - CHINA_BOUNDS.minLat)) * SVG_SIZE.height;
  return { 
    x: Math.max(5, Math.min(SVG_SIZE.width - 5, x)), 
    y: Math.max(5, Math.min(SVG_SIZE.height - 5, y)) 
  };
}

// 获取省份颜色
function getProvinceColor(name: string): { fill: string; stroke: string } {
  const level = provinceRiskLevel[name] || 'low';
  return provinceColors[level];
}

// 组件属性 - 只保留点击回调
interface ChinaMapProps {
  onSelectDisaster?: (disaster: ChinaDisaster) => void;
}

export default function ChinaMap({ onSelectDisaster }: ChinaMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);
  const [showBelts, setShowBelts] = useState(true);

  // 按类型分组灾害点（用于图例统计）
  const groupedDisasters = useMemo(() => {
    const groups: Record<DisasterType, number> = {
      earthquake: 0,
      landslide: 0,
      rainstorm: 0,
      fire: 0,
      heatwave: 0,
      flood: 0,
      freezing: 0,
    };
    chinaDisasters.forEach(loc => {
      groups[loc.type]++;
    });
    return groups;
  }, []);

  return (
    <svg
      viewBox="0 0 1024 900"
      preserveAspectRatio="none"
      className="w-full h-full"
      style={{ fontFamily: 'system-ui, sans-serif' }}
    >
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
        {chinaDisasters.map((location) => {
          const { x, y } = geoToSvg(location.lat, location.lng);
          const isHovered = hoveredId === location.id;
          const color = disasterColors[location.type];

          return (
            <g
              key={location.id}
              transform={`translate(${x}, ${y})`}
              onMouseEnter={() => setHoveredId(location.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={(e) => {
                e.stopPropagation();
                onSelectDisaster?.(location);
              }}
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
        {(
          [
            { type: 'earthquake', name: '地震' },
            { type: 'landslide', name: '滑坡' },
            { type: 'rainstorm', name: '暴雨' },
            { type: 'fire', name: '火灾' },
            { type: 'heatwave', name: '高温' },
            { type: 'flood', name: '洪水' },
            { type: 'freezing', name: '冰冻' },
          ] as const
        ).map((item, i) => (
          <g key={item.type} transform={`translate(12, ${45 + i * 14})`}>
            <circle cx="5" cy="0" r="4" fill={disasterColors[item.type]} />
            <text x="16" y="3" fontSize="9" fill="#4b5563">{item.name}</text>
            <text x="60" y="3" fontSize="8" fill="#9ca3af">({groupedDisasters[item.type]})</text>
          </g>
        ))}

        {/* 风险等级图例 */}
        <line x1="10" y1="155" x2="130" y2="155" stroke="#e2e8f0" />
        <text x="70" y="170" textAnchor="middle" fontSize="8" fill="#6b7280">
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
        <text x="60" y="28" textAnchor="middle" fontSize="24" fontWeight="700" fill="#2563eb">{chinaDisasters.length}</text>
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
