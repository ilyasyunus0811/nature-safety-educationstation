'use client';

import { memo } from 'react';

/**
 * 中国地图SVG组件
 * 包含完整的省份轮廓、河流、湖泊
 * viewBox: "0 0 1000 800"
 */

// 省份颜色配置 - 柔和的浅色系
const provinceColors: Record<string, { fill: string; stroke: string }> = {
  '新疆': { fill: '#f5f0e6', stroke: '#c9c4ba' },
  '西藏': { fill: '#f0ebe0', stroke: '#c4bfb5' },
  '内蒙古': { fill: '#f8f4ed', stroke: '#ccc8be' },
  '青海': { fill: '#e8f4e8', stroke: '#b8c8b8' },
  '甘肃': { fill: '#faf5eb', stroke: '#d0cbbf' },
  '宁夏': { fill: '#f5f0e5', stroke: '#c5c0b5' },
  '陕西': { fill: '#fef8f0', stroke: '#d4cec4' },
  '山西': { fill: '#f8f3e8', stroke: '#c8c3b8' },
  '河北': { fill: '#f5f5f0', stroke: '#c5c5ba' },
  '北京': { fill: '#fff8f0', stroke: '#d4ccc4' },
  '天津': { fill: '#fffdf5', stroke: '#d5d3c5' },
  '辽宁': { fill: '#f8f8f5', stroke: '#c8c8c0' },
  '吉林': { fill: '#f5f8f5', stroke: '#c5c8c5' },
  '黑龙江': { fill: '#f0f5f0', stroke: '#c0c8c0' },
  '山东': { fill: '#fff8f0', stroke: '#d5ccc4' },
  '河南': { fill: '#faf5f0', stroke: '#d0cbc5' },
  '江苏': { fill: '#f5f8fa', stroke: '#c5c8d0' },
  '安徽': { fill: '#faf8f5', stroke: '#d0ccc5' },
  '湖北': { fill: '#f8faf5', stroke: '#c8d0c5' },
  '湖南': { fill: '#f5faf8', stroke: '#c5d0c8' },
  '江西': { fill: '#faf8f8', stroke: '#d0ccc8' },
  '浙江': { fill: '#f8faf8', stroke: '#c8d0c8' },
  '福建': { fill: '#f5faf5', stroke: '#c5d0c5' },
  '广东': { fill: '#faf5f8', stroke: '#d0c5c8' },
  '广西': { fill: '#f8f5f8', stroke: '#c8c5d0' },
  '海南': { fill: '#f5faf5', stroke: '#c5d0c5' },
  '台湾': { fill: '#faf8f5', stroke: '#d0ccc5' },
  '四川': { fill: '#f8f5f0', stroke: '#c8c5c0' },
  '贵州': { fill: '#f5f8f5', stroke: '#c5c8c5' },
  '云南': { fill: '#faf5f0', stroke: '#d0c5c0' },
  '重庆': { fill: '#fff5f0', stroke: '#d5c5c0' },
  '上海': { fill: '#fffdf8', stroke: '#d5d3c8' },
  '香港': { fill: '#f8f8f8', stroke: '#c8c8c8' },
  '澳门': { fill: '#f8f8f8', stroke: '#c8c8c8' },
};

// 中国省份SVG路径 - 简化但准确的轮廓
const provincePaths: Record<string, string> = {
  // 新疆 - 西北大区域
  '新疆': 'M 45,95 L 75,80 L 130,85 L 175,95 L 210,120 L 235,165 L 250,220 L 245,290 L 230,355 L 195,395 L 145,405 L 90,385 L 50,340 L 30,280 L 25,210 L 30,145 L 45,95 Z',
  
  // 西藏 - 西南大区域
  '西藏': 'M 50,340 L 90,385 L 145,405 L 195,395 L 230,400 L 260,445 L 280,505 L 270,570 L 230,615 L 165,630 L 100,605 L 55,555 L 35,490 L 40,420 L 50,340 Z',
  
  // 内蒙古 - 北部长条
  '内蒙古': 'M 175,95 L 210,75 L 280,60 L 360,55 L 445,65 L 530,75 L 610,80 L 680,85 L 735,95 L 765,115 L 780,155 L 775,195 L 745,225 L 685,235 L 615,225 L 545,210 L 475,195 L 410,185 L 350,185 L 295,195 L 250,220 L 235,165 L 210,120 L 175,95 Z',
  
  // 青海
  '青海': 'M 230,355 L 245,290 L 280,275 L 330,285 L 385,295 L 425,320 L 430,365 L 405,405 L 355,420 L 295,415 L 260,385 L 230,355 Z',
  
  // 甘肃 - 狭长形状
  '甘肃': 'M 280,275 L 330,245 L 385,230 L 445,235 L 495,250 L 525,280 L 515,320 L 475,345 L 425,320 L 385,295 L 330,285 L 280,275 Z M 330,245 L 355,220 L 390,215 L 420,225 L 445,235 L 385,230 L 330,245 Z',
  
  // 宁夏
  '宁夏': 'M 495,215 L 525,205 L 555,220 L 555,260 L 525,280 L 495,250 L 495,215 Z',
  
  // 陕西
  '陕西': 'M 525,280 L 555,260 L 585,275 L 610,320 L 600,385 L 565,430 L 525,445 L 495,420 L 495,370 L 515,320 L 525,280 Z',
  
  // 山西
  '山西': 'M 555,220 L 595,205 L 640,215 L 660,260 L 650,310 L 610,320 L 585,275 L 555,260 L 555,220 Z',
  
  // 河北
  '河北': 'M 640,165 L 695,155 L 735,175 L 745,225 L 725,275 L 690,295 L 660,260 L 650,310 L 610,320 L 595,285 L 600,240 L 620,200 L 640,165 Z',
  
  // 北京
  '北京': 'M 658,185 L 682,180 L 695,195 L 685,215 L 665,215 L 655,200 L 658,185 Z',
  
  // 天津
  '天津': 'M 695,195 L 720,190 L 732,205 L 725,225 L 700,230 L 685,215 L 695,195 Z',
  
  // 辽宁
  '辽宁': 'M 735,95 L 780,85 L 825,105 L 845,145 L 830,190 L 785,215 L 745,225 L 735,175 L 735,95 Z',
  
  // 吉林
  '吉林': 'M 780,55 L 840,50 L 885,70 L 895,115 L 860,145 L 825,105 L 780,85 L 780,55 Z',
  
  // 黑龙江
  '黑龙江': 'M 840,20 L 920,15 L 960,50 L 955,110 L 920,145 L 895,115 L 885,70 L 840,50 L 840,20 Z',
  
  // 山东
  '山东': 'M 690,295 L 745,280 L 790,295 L 810,340 L 785,375 L 725,385 L 685,355 L 670,320 L 690,295 Z',
  
  // 河南
  '河南': 'M 600,385 L 650,365 L 685,355 L 725,385 L 710,435 L 655,455 L 600,445 L 565,430 L 600,385 Z',
  
  // 江苏
  '江苏': 'M 725,385 L 785,375 L 815,410 L 805,460 L 755,485 L 710,475 L 710,435 L 725,385 Z',
  
  // 安徽
  '安徽': 'M 655,455 L 710,435 L 710,475 L 755,485 L 745,535 L 690,555 L 635,545 L 620,500 L 655,455 Z',
  
  // 湖北
  '湖北': 'M 565,430 L 600,445 L 655,455 L 620,500 L 635,545 L 580,560 L 525,545 L 505,495 L 525,445 L 565,430 Z',
  
  // 湖南
  '湖南': 'M 525,545 L 580,560 L 600,610 L 575,665 L 520,680 L 465,660 L 455,605 L 480,555 L 525,545 Z',
  
  // 江西
  '江西': 'M 635,545 L 690,555 L 710,605 L 685,660 L 630,680 L 575,665 L 600,610 L 635,545 Z',
  
  // 浙江
  '浙江': 'M 755,485 L 805,460 L 835,495 L 820,550 L 770,580 L 720,575 L 710,605 L 690,555 L 755,485 Z',
  
  // 福建
  '福建': 'M 720,575 L 770,580 L 795,625 L 775,680 L 720,700 L 680,685 L 685,660 L 720,575 Z',
  
  // 广东
  '广东': 'M 575,665 L 630,680 L 685,660 L 680,685 L 720,700 L 700,755 L 640,775 L 575,765 L 530,735 L 545,695 L 575,665 Z',
  
  // 广西
  '广西': 'M 455,660 L 520,680 L 545,695 L 530,735 L 475,760 L 410,755 L 380,715 L 405,675 L 455,660 Z',
  
  // 海南
  '海南': 'M 485,785 L 525,780 L 545,805 L 530,835 L 490,840 L 460,815 L 485,785 Z',
  
  // 台湾
  '台湾': 'M 835,555 L 860,535 L 885,555 L 880,610 L 855,650 L 825,645 L 820,595 L 835,555 Z',
  
  // 四川
  '四川': 'M 295,415 L 355,420 L 405,405 L 475,415 L 525,445 L 505,495 L 480,555 L 455,605 L 400,620 L 340,605 L 295,560 L 280,505 L 260,445 L 295,415 Z',
  
  // 贵州
  '贵州': 'M 400,620 L 455,605 L 480,555 L 455,660 L 405,675 L 380,715 L 340,705 L 325,660 L 355,625 L 400,620 Z',
  
  // 云南
  '云南': 'M 230,615 L 280,570 L 295,560 L 340,605 L 355,625 L 325,660 L 340,705 L 320,755 L 260,775 L 200,755 L 165,705 L 180,645 L 230,615 Z',
  
  // 重庆
  '重庆': 'M 475,465 L 520,450 L 525,495 L 505,530 L 460,535 L 445,500 L 475,465 Z',
  
  // 上海
  '上海': 'M 815,450 L 840,445 L 855,465 L 845,485 L 820,485 L 815,450 Z',
  
  // 香港
  '香港': 'M 695,745 L 715,740 L 725,755 L 715,770 L 695,770 L 690,755 L 695,745 Z',
  
  // 澳门
  '澳门': 'M 665,765 L 680,760 L 688,775 L 680,788 L 665,785 L 665,765 Z',
};

// 南海诸岛（九段线）路径
const southChinaSeaPath = 'M 240,820 L 280,815 L 330,825 L 380,840 L 430,850 L 480,845 L 530,830 L 560,810 L 530,860 L 480,880 L 430,890 L 380,885 L 330,870 L 280,855 L 240,840 L 240,820 Z';

// 南海诸岛指示框
const southChinaSeaBox = {
  x: 245,
  y: 680,
  width: 120,
  height: 100,
  rx: 5,
};

interface ChinaMapSVGProps {
  className?: string;
  showRivers?: boolean;
  showLakes?: boolean;
  showSouthChinaSea?: boolean;
  highlightedProvinces?: string[];
  onProvinceClick?: (province: string) => void;
  onProvinceHover?: (province: string | null) => void;
}

const ChinaMapSVG = memo(function ChinaMapSVG({
  className = '',
  showRivers = true,
  showLakes = true,
  showSouthChinaSea = true,
  highlightedProvinces = [],
  onProvinceClick,
  onProvinceHover,
}: ChinaMapSVGProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1000 800"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* 海洋渐变 */}
        <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e6f3ff" />
          <stop offset="100%" stopColor="#d4e8f5" />
        </linearGradient>
        
        {/* 国界线阴影 */}
        <filter id="borderShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#666" floodOpacity="0.3" />
        </filter>
        
        {/* 河流渐变 */}
        <linearGradient id="riverGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4a90d9" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#5ba0e9" stopOpacity="0.8" />
        </linearGradient>
        
        {/* 湖泊渐变 */}
        <radialGradient id="lakeGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#87ceeb" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#4a90d9" stopOpacity="0.4" />
        </radialGradient>
        
        {/* 高亮效果 */}
        <filter id="highlightGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* 海洋背景 */}
      <rect x="0" y="0" width="1000" height="800" fill="url(#oceanGradient)" />
      
      {/* 省份区域 */}
      <g id="provinces">
        {Object.entries(provincePaths).map(([name, path]) => {
          const colors = provinceColors[name] || { fill: '#f5f5f0', stroke: '#c5c5c0' };
          const isHighlighted = highlightedProvinces.includes(name);
          
          return (
            <path
              key={name}
              d={path}
              fill={colors.fill}
              stroke={isHighlighted ? '#3b82f6' : colors.stroke}
              strokeWidth={isHighlighted ? 2 : 1}
              filter={isHighlighted ? 'url(#highlightGlow)' : undefined}
              className="transition-all duration-200 cursor-pointer hover:opacity-90"
              onClick={() => onProvinceClick?.(name)}
              onMouseEnter={() => onProvinceHover?.(name)}
              onMouseLeave={() => onProvinceHover?.(null)}
            />
          );
        })}
      </g>
      
      {/* 国界线 */}
      <g id="national-border" filter="url(#borderShadow)">
        {/* 主国界线 */}
        <path
          d="M 45,95 L 25,210 L 30,280 L 50,340 L 40,420 L 55,555 L 100,605 L 165,630 L 180,645 L 230,615 L 260,445 L 280,275 L 330,245 L 355,220 L 420,180 L 530,175 L 680,180 L 780,155 L 830,190 L 860,145 L 895,115 L 920,145 L 955,110 L 960,50 L 920,15 L 840,20 L 780,55 L 735,95 L 680,85 L 530,75 L 445,65 L 360,55 L 280,60 L 210,75 L 175,95 L 130,85 L 75,80 L 45,95"
          fill="none"
          stroke="#666"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>
      
      {/* 主要河流 */}
      {showRivers && (
        <g id="rivers">
          {/* 长江 - 从西到东 */}
          <path
            d="M 180,570 
               C 230,555 280,540 330,520
               C 380,500 430,490 480,485
               C 530,480 580,475 630,470
               C 680,465 730,460 780,455
               C 810,452 840,450 870,455"
            fill="none"
            stroke="url(#riverGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
          
          {/* 黄河 - 几字形 */}
          <path
            d="M 180,420 
               C 210,400 250,380 300,360
               C 350,340 400,320 450,300
               C 480,290 510,280 540,275
               C 580,272 620,275 660,285
               C 700,295 740,310 780,330"
            fill="none"
            stroke="url(#riverGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          
          {/* 珠江 */}
          <path
            d="M 400,680 
               C 440,670 480,665 520,660
               C 560,655 600,660 640,680"
            fill="none"
            stroke="url(#riverGradient)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
          
          {/* 淮河 */}
          <path
            d="M 510,450 
               C 560,445 610,440 660,435
               C 710,430 760,435 810,445"
            fill="none"
            stroke="url(#riverGradient)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      )}
      
      {/* 主要湖泊 */}
      {showLakes && (
        <g id="lakes">
          {/* 鄱阳湖 */}
          <ellipse
            cx="650"
            cy="555"
            rx="18"
            ry="25"
            fill="url(#lakeGradient)"
            stroke="#4a90d9"
            strokeWidth="0.5"
          />
          
          {/* 洞庭湖 */}
          <ellipse
            cx="545"
            cy="555"
            rx="20"
            ry="28"
            fill="url(#lakeGradient)"
            stroke="#4a90d9"
            strokeWidth="0.5"
          />
          
          {/* 青海湖 */}
          <ellipse
            cx="320"
            cy="350"
            rx="22"
            ry="15"
            fill="url(#lakeGradient)"
            stroke="#4a90d9"
            strokeWidth="0.5"
          />
          
          {/* 太湖 */}
          <ellipse
            cx="785"
            cy="475"
            rx="15"
            ry="12"
            fill="url(#lakeGradient)"
            stroke="#4a90d9"
            strokeWidth="0.5"
          />
          
          {/* 巢湖 */}
          <ellipse
            cx="695"
            cy="500"
            rx="10"
            ry="8"
            fill="url(#lakeGradient)"
            stroke="#4a90d9"
            strokeWidth="0.5"
          />
          
          {/* 洪泽湖 */}
          <ellipse
            cx="735"
            cy="445"
            rx="12"
            ry="9"
            fill="url(#lakeGradient)"
            stroke="#4a90d9"
            strokeWidth="0.5"
          />
        </g>
      )}
      
      {/* 南海诸岛 */}
      {showSouthChinaSea && (
        <g id="south-china-sea">
          {/* 指示框 */}
          <rect
            x={southChinaSeaBox.x}
            y={southChinaSeaBox.y}
            width={southChinaSeaBox.width}
            height={southChinaSeaBox.height}
            rx={southChinaSeaBox.rx}
            fill="#f5f8fa"
            stroke="#c0d0d8"
            strokeWidth="1"
          />
          
          {/* 南海区域 */}
          <path
            d={southChinaSeaPath}
            fill="#f0f5f8"
            stroke="#c0d0d8"
            strokeWidth="1"
            transform="translate(-35, -120) scale(0.35)"
          />
          
          {/* 九段线 */}
          <path
            d="M 255,690 Q 275,700 295,695 Q 315,690 335,700 Q 355,710 355,770"
            fill="none"
            stroke="#666"
            strokeWidth="1.5"
            strokeDasharray="4,2"
          />
          
          {/* 南海岛屿点 */}
          {[
            { x: 265, y: 700, r: 2 },
            { x: 280, y: 720, r: 2 },
            { x: 300, y: 735, r: 2.5 },
            { x: 320, y: 750, r: 2 },
            { x: 340, y: 765, r: 2 },
            { x: 350, y: 770, r: 1.5 },
          ].map((island, idx) => (
            <circle
              key={`island-${idx}`}
              cx={island.x}
              cy={island.y}
              r={island.r}
              fill="#8b7355"
              stroke="#6b5344"
              strokeWidth="0.5"
            />
          ))}
          
          {/* 标注文字 */}
          <text
            x={southChinaSeaBox.x + southChinaSeaBox.width / 2}
            y={southChinaSeaBox.y + southChinaSeaBox.height - 8}
            textAnchor="middle"
            fontSize="9"
            fill="#666"
          >
            南海诸岛
          </text>
        </g>
      )}
      
      {/* 省份名称标注（可选显示） */}
      <g id="province-labels" opacity="0">
        {Object.entries(provincePaths).map(([name, path]) => {
          // 计算省份中心点（简化）
          const centerMap: Record<string, { x: number; y: number }> = {
            '新疆': { x: 130, y: 220 },
            '西藏': { x: 160, y: 500 },
            '内蒙古': { x: 500, y: 140 },
            '青海': { x: 330, y: 350 },
            '甘肃': { x: 400, y: 280 },
            '宁夏': { x: 525, y: 245 },
            '陕西': { x: 550, y: 355 },
            '山西': { x: 600, y: 260 },
            '河北': { x: 660, y: 230 },
            '北京': { x: 670, y: 200 },
            '天津': { x: 710, y: 210 },
            '辽宁': { x: 780, y: 160 },
            '吉林': { x: 840, y: 100 },
            '黑龙江': { x: 900, y: 70 },
            '山东': { x: 740, y: 340 },
            '河南': { x: 650, y: 420 },
            '江苏': { x: 755, y: 440 },
            '安徽': { x: 685, y: 495 },
            '湖北': { x: 580, y: 495 },
            '湖南': { x: 540, y: 610 },
            '江西': { x: 650, y: 610 },
            '浙江': { x: 765, y: 530 },
            '福建': { x: 740, y: 640 },
            '广东': { x: 630, y: 720 },
            '广西': { x: 470, y: 710 },
            '海南': { x: 505, y: 810 },
            '台湾': { x: 855, y: 595 },
            '四川': { x: 400, y: 510 },
            '贵州': { x: 400, y: 660 },
            '云南': { x: 280, y: 680 },
            '重庆': { x: 485, y: 495 },
            '上海': { x: 830, y: 465 },
          };
          const center = centerMap[name];
          if (!center) return null;
          
          return (
            <text
              key={`label-${name}`}
              x={center.x}
              y={center.y}
              textAnchor="middle"
              fontSize="10"
              fill="#666"
            >
              {name}
            </text>
          );
        })}
      </g>
    </svg>
  );
});

export default ChinaMapSVG;
