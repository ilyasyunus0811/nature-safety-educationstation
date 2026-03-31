'use client';

import { memo, useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Globe, Info, X } from 'lucide-react';
import { 
  globalDisasterCases, 
  disasterTypeColors,
  type GlobalDisasterCase 
} from '@/data/globalDisasterData';
import {
  globalDisasterBelts,
  beltTypeColors,
  type GlobalDisasterBelt
} from '@/data/globalDisasterBelts';

// 经纬度转SVG坐标 (Web Mercator投影简化版)
function latLngToSvg(lat: number, lng: number): { x: number; y: number } {
  // SVG viewBox: 0-180 (x), 0-90 (y)
  // 经度: -180到180 映射到 0到180
  // 纬度: 90到-90 映射到 0到90
  const x = (lng + 180) / 2;  // 0-180
  const y = (90 - lat) / 2;   // 0-90 (北半球在上)
  return { x, y };
}

// 灾害点标记组件
const DisasterPoint = memo(function DisasterPoint({
  disaster,
  isHovered,
  isSelected,
  onHover,
  onSelect,
}: {
  disaster: GlobalDisasterCase;
  isHovered: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onSelect: (disaster: GlobalDisasterCase) => void;
}) {
  const { x, y } = latLngToSvg(disaster.lat, disaster.lng);
  const typeConfig = disasterTypeColors[disaster.type] || disasterTypeColors.earthquake;
  
  return (
    <g
      className="cursor-pointer"
      onMouseEnter={() => onHover(disaster.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(disaster)}
    >
      {/* 发光效果 */}
      <circle
        cx={x}
        cy={y}
        r={isSelected ? 3.5 : (isHovered ? 3 : 2.2)}
        fill={typeConfig.color}
        opacity={0.3}
        className="transition-all duration-200"
      />
      {/* 主圆点 */}
      <circle
        cx={x}
        cy={y}
        r={isSelected ? 2.2 : (isHovered ? 1.8 : 1.4)}
        fill={typeConfig.color}
        stroke="white"
        strokeWidth={0.3}
        className="transition-all duration-200"
      />
      {/* 悬停/选中标签 */}
      {(isHovered || isSelected) && (
        <g>
          <rect
            x={x - 25}
            y={y - 12}
            width="50"
            height="10"
            rx="2"
            fill="rgba(0,0,0,0.85)"
            stroke={typeConfig.color}
            strokeWidth="0.3"
          />
          <text
            x={x}
            y={y - 6}
            textAnchor="middle"
            fontSize="4"
            fill="white"
            fontWeight="500"
          >
            {disaster.name}
          </text>
          <text
            x={x}
            y={y - 2}
            textAnchor="middle"
            fontSize="3"
            fill="rgba(255,255,255,0.7)"
          >
            {disaster.year} · {disaster.country}
          </text>
        </g>
      )}
    </g>
  );
});

// 灾害带组件
const DisasterBelt = memo(function DisasterBelt({
  belt,
  isHovered,
  onHover,
  onSelect,
}: {
  belt: GlobalDisasterBelt;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (belt: GlobalDisasterBelt) => void;
}) {
  const typeConfig = beltTypeColors[belt.type] || beltTypeColors.earthquake;
  
  return (
    <g
      className="cursor-pointer"
      onMouseEnter={() => onHover(belt.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(belt)}
    >
      {/* 发光底层 */}
      <path
        d={belt.path}
        fill={typeConfig.glow}
        opacity={isHovered ? 0.8 : 0.5}
        className="transition-opacity duration-300"
      />
      {/* 主要区域 */}
      <path
        d={belt.path}
        fill={typeConfig.bg}
        stroke={typeConfig.border}
        strokeWidth={isHovered ? 0.4 : 0.25}
        strokeLinejoin="round"
        opacity={isHovered ? 1 : 0.85}
        className="transition-all duration-300"
      />
    </g>
  );
});

// 图例组件
function Legend({ showBelts }: { showBelts: boolean }) {
  const legendItems = [
    { type: 'earthquake', icon: '🌋', name: '地震' },
    { type: 'volcano', icon: '🌋', name: '火山' },
    { type: 'flood', icon: '🌊', name: '洪水' },
    { type: 'hurricane', icon: '🌀', name: '台风/飓风' },
    { type: 'fire', icon: '🔥', name: '火灾' },
    { type: 'heatwave', icon: '☀️', name: '高温' },
    { type: 'landslide', icon: '🏔️', name: '滑坡' },
    { type: 'tsunami', icon: '🌊', name: '海啸' },
  ];

  return (
    <Card className="absolute bottom-3 left-3 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm shadow-lg">
      <CardContent className="p-2.5">
        <div className="text-xs font-semibold mb-2 text-slate-700 dark:text-slate-200">灾害类型</div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {legendItems.map((item) => {
            const config = disasterTypeColors[item.type];
            return (
              <div key={item.type} className="flex items-center gap-1.5">
                <div 
                  className="w-2.5 h-2.5 rounded-full" 
                  style={{ backgroundColor: config?.color || '#888' }}
                />
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  {item.icon} {item.name}
                </span>
              </div>
            );
          })}
        </div>
        
        {showBelts && (
          <>
            <div className="border-t my-2 border-slate-200 dark:border-slate-700" />
            <div className="text-xs font-semibold mb-2 text-slate-700 dark:text-slate-200">灾害带风险</div>
            <div className="flex gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-red-500/40" />
                <span className="text-[11px] text-slate-600 dark:text-slate-300">高风险</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-amber-500/40" />
                <span className="text-[11px] text-slate-600 dark:text-slate-300">中风险</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

// 统计卡片
function StatsCard({ count }: { count: number }) {
  return (
    <Card className="absolute top-3 right-3 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm shadow-lg">
      <CardContent className="p-2.5 text-center">
        <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{count}</div>
        <div className="text-[11px] text-slate-500 dark:text-slate-400">灾害案例点</div>
      </CardContent>
    </Card>
  );
}

// 主组件
export default function GlobalMapView({
  selectedDisaster,
  onSelectDisaster,
  selectedBelt,
  onSelectBelt,
  filterType,
}: {
  selectedDisaster: GlobalDisasterCase | null;
  onSelectDisaster: (disaster: GlobalDisasterCase | null) => void;
  selectedBelt: GlobalDisasterBelt | null;
  onSelectBelt: (belt: GlobalDisasterBelt | null) => void;
  filterType: string | null;
}) {
  const [showBelts, setShowBelts] = useState(true);
  const [hoveredDisaster, setHoveredDisaster] = useState<string | null>(null);
  const [hoveredBelt, setHoveredBelt] = useState<string | null>(null);

  // 过滤灾害点
  const filteredDisasters = useMemo(() => {
    if (!filterType) return globalDisasterCases;
    return globalDisasterCases.filter(d => d.type === filterType);
  }, [filterType]);

  // 过滤灾害带
  const filteredBelts = useMemo(() => {
    if (!filterType) return globalDisasterBelts;
    return globalDisasterBelts.filter(b => b.type === filterType);
  }, [filterType]);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border shadow-md bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <svg 
        className="w-full h-full" 
        viewBox="0 0 180 90" 
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* 陆地渐变 */}
          <linearGradient id="landGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#fef3c7" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0.4" />
          </linearGradient>
          
          {/* 海洋渐变 */}
          <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.2" />
          </linearGradient>
          
          {/* 网格线渐变 */}
          <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* 海洋背景 */}
        <rect width="180" height="90" fill="url(#oceanGradient)" />
        
        {/* 经纬网格 */}
        <g stroke="url(#gridGradient)" strokeWidth="0.15">
          {/* 纬线 */}
          {[15, 30, 45, 60, 75].map((y) => (
            <line key={`lat-${y}`} x1="0" y1={y} x2="180" y2={y} />
          ))}
          {/* 经线 */}
          {[30, 60, 90, 120, 150].map((x) => (
            <line key={`lng-${x}`} x1={x} y1="0" x2={x} y2="90" />
          ))}
        </g>

        {/* 简化的世界地图轮廓 - 使用平滑曲线 */}
        <g fill="url(#landGradient)" stroke="rgba(180,83,9,0.25)" strokeWidth="0.2">
          {/* 北美洲 */}
          <path d="M 12,12 Q 22,8 35,15 Q 45,22 48,35 Q 42,45 32,48 Q 22,50 15,42 Q 8,32 10,22 Q 10,15 12,12 Z" />
          
          {/* 南美洲 */}
          <path d="M 35,52 Q 42,48 48,55 Q 52,68 45,78 Q 38,85 30,80 Q 28,70 32,60 Q 33,54 35,52 Z" />
          
          {/* 欧洲 */}
          <path d="M 45,18 Q 55,15 62,20 Q 68,28 65,38 Q 58,42 50,38 Q 44,32 45,24 Q 45,20 45,18 Z" />
          
          {/* 非洲 */}
          <path d="M 50,42 Q 62,38 72,48 Q 78,62 68,75 Q 55,82 48,72 Q 45,58 50,42 Z" />
          
          {/* 亚洲 */}
          <path d="M 65,12 Q 95,8 125,18 Q 145,28 150,45 Q 145,58 130,65 Q 110,70 90,62 Q 72,55 68,42 Q 65,28 65,12 Z" />
          
          {/* 澳大利亚 */}
          <path d="M 145,62 Q 158,58 168,68 Q 172,78 162,82 Q 150,85 145,78 Q 142,70 145,62 Z" />
          
          {/* 印度尼西亚群岛 */}
          <path d="M 130,58 Q 142,55 152,62 Q 155,68 148,70 Q 140,72 132,68 Q 128,62 130,58 Z" />
          
          {/* 日本 */}
          <path d="M 158,28 Q 162,25 165,32 Q 165,40 160,42 Q 156,38 157,32 Q 158,28 158,28 Z" />
          
          {/* 新西兰 */}
          <path d="M 172,75 Q 175,72 176,78 Q 175,82 172,82 Q 170,80 172,75 Z" />
          
          {/* 英国 */}
          <path d="M 45,25 Q 48,24 49,28 Q 48,32 45,32 Q 43,30 45,25 Z" />
          
          {/* 马达加斯加 */}
          <path d="M 75,72 Q 78,70 78,78 Q 76,82 73,80 Q 72,76 75,72 Z" />
          
          {/* 格陵兰 */}
          <path d="M 32,5 Q 42,3 48,12 Q 48,22 38,25 Q 28,22 28,12 Q 30,6 32,5 Z" />
          
          {/* 中美洲 */}
          <path d="M 18,42 Q 25,40 28,48 Q 26,52 20,50 Q 16,48 18,42 Z" />
          
          {/* 中东 */}
          <path d="M 62,35 Q 72,32 78,42 Q 75,52 65,52 Q 58,48 60,40 Q 62,36 62,35 Z" />
        </g>

        {/* 灾害带图层 */}
        {showBelts && filteredBelts.map((belt) => (
          <DisasterBelt
            key={belt.id}
            belt={belt}
            isHovered={hoveredBelt === belt.id}
            onHover={setHoveredBelt}
            onSelect={onSelectBelt}
          />
        ))}

        {/* 灾害点图层 */}
        {filteredDisasters.map((disaster) => (
          <DisasterPoint
            key={disaster.id}
            disaster={disaster}
            isHovered={hoveredDisaster === disaster.id}
            isSelected={selectedDisaster?.id === disaster.id}
            onHover={setHoveredDisaster}
            onSelect={onSelectDisaster}
          />
        ))}

        {/* 标题 */}
        <text
          x="90"
          y="6"
          textAnchor="middle"
          fontSize="4"
          fill="rgba(180,83,9,0.7)"
          fontWeight="600"
          className="dark:fill-amber-400"
        >
          全球自然灾害分布图
        </text>
      </svg>

      {/* 灾害带开关 */}
      <div className="absolute top-3 left-3 z-20">
        <Button 
          variant="secondary" 
          size="sm" 
          className={cn(
            "h-8 text-xs bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm shadow-md",
            showBelts && "ring-2 ring-blue-500"
          )}
          onClick={() => setShowBelts(!showBelts)}
        >
          <Globe className="w-3.5 h-3.5 mr-1.5" />
          {showBelts ? '隐藏灾害带' : '显示灾害带'}
        </Button>
      </div>

      {/* 图例 */}
      <Legend showBelts={showBelts} />

      {/* 统计卡片 */}
      <StatsCard count={filteredDisasters.length} />

      {/* 灾害带详情弹窗 */}
      {selectedBelt && (
        <Card className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-72 bg-white/98 dark:bg-slate-900/98 backdrop-blur-md shadow-xl">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100">{selectedBelt.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedBelt.nameEn}</p>
              </div>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => onSelectBelt(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">{selectedBelt.description}</p>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium">涉及国家：</span>
              {selectedBelt.countries}
            </div>
            <div className={cn(
              "mt-2 text-xs px-2 py-1 rounded inline-block",
              selectedBelt.riskLevel === 'high' 
                ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
            )}>
              {selectedBelt.riskLevel === 'high' ? '高风险区域' : '中风险区域'}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 灾害详情弹窗 */}
      {selectedDisaster && (
        <Card className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-80 bg-white/98 dark:bg-slate-900/98 backdrop-blur-md shadow-xl">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100">{selectedDisaster.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedDisaster.country} · {selectedDisaster.region} · {selectedDisaster.year}年
                </p>
              </div>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => onSelectDisaster(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex gap-2 mb-2">
              {selectedDisaster.magnitude && (
                <span className="text-xs px-2 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                  {selectedDisaster.magnitude}
                </span>
              )}
              <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                {disasterTypeColors[selectedDisaster.type]?.icon} {disasterTypeColors[selectedDisaster.type]?.name || selectedDisaster.type}
              </span>
            </div>
            
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{selectedDisaster.description}</p>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              {selectedDisaster.casualties && (
                <div className="p-2 rounded bg-slate-100 dark:bg-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">伤亡情况</div>
                  <div className="font-medium text-slate-700 dark:text-slate-200">{selectedDisaster.casualties}</div>
                </div>
              )}
              {selectedDisaster.economicLoss && (
                <div className="p-2 rounded bg-slate-100 dark:bg-slate-800">
                  <div className="text-slate-500 dark:text-slate-400">经济损失</div>
                  <div className="font-medium text-slate-700 dark:text-slate-200">{selectedDisaster.economicLoss}</div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
