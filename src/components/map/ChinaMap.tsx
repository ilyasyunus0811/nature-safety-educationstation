'use client';

import { useState, useMemo } from 'react';
import {
  chinaDisasters,
  disasterColors,
  type ChinaDisaster,
  type DisasterType,
} from '@/data/chinaDisasters';

type RiskLevel = 'high' | 'medium' | 'low';

const provinceRiskLevel: Record<string, RiskLevel> = {
  'Sichuan': 'high', 'Yunnan': 'high', 'Qinghai': 'high', 'Gansu': 'high',
  'Xizang': 'high', 'Hebei': 'high', 'Taiwan': 'high',
  'Henan': 'medium', 'Hubei': 'medium', 'Hunan': 'medium', 'Jiangxi': 'medium',
  'Guangdong': 'medium', 'Guangxi': 'medium', 'Hainan': 'medium', 'Zhejiang': 'medium',
  'Fujian': 'medium', 'Jiangsu': 'medium', 'Anhui': 'medium', 'Chongqing': 'medium',
  'Guizhou': 'medium', 'Shaanxi': 'medium', 'Shanxi': 'medium', 'Shandong': 'medium',
  'Liaoning': 'medium', 'Jilin': 'medium', 'Heilongjiang': 'medium', 'Neimenggu': 'medium',
  'Beijing': 'medium', 'Tianjin': 'medium', 'Shanghai': 'medium',
  'Xinjiang': 'low', 'Ningxia': 'low',
};

const provinceColors: Record<RiskLevel, { fill: string; stroke: string }> = {
  high: { fill: '#fef2f2', stroke: '#fecaca' },
  medium: { fill: '#fefce8', stroke: '#fde047' },
  low: { fill: '#f0fdf4', stroke: '#86efac' },
};

// Province SVG paths - optimized for better China outline
const provincePaths: Record<string, string> = {
  'Xinjiang': 'M 70,95 Q 95,75 140,70 Q 200,60 250,75 L 280,110 Q 310,160 295,220 L 280,290 Q 260,350 230,400 L 200,440 Q 160,460 120,445 Q 75,420 55,370 Q 35,310 40,240 Q 50,160 70,95 Z',
  'Xizang': 'M 55,370 Q 75,420 120,445 Q 160,460 200,440 L 230,400 Q 270,420 300,470 Q 330,530 320,590 Q 305,650 265,700 Q 220,745 165,755 Q 110,755 70,720 Q 35,670 30,600 Q 28,530 40,470 Q 50,410 55,370 Z',
  'Qinghai': 'M 230,400 Q 260,350 280,290 L 320,275 Q 365,285 400,310 Q 435,345 450,390 Q 455,440 430,480 Q 395,510 350,520 Q 305,515 275,490 Q 250,455 230,400 Z',
  'Gansu': 'M 280,290 Q 310,260 360,245 Q 420,235 480,250 Q 530,270 555,310 Q 560,355 530,390 Q 490,410 450,390 Q 435,345 400,310 Q 365,285 320,275 L 280,290 Z',
  'Neimenggu': 'M 250,75 Q 300,55 380,45 Q 470,38 560,45 Q 650,55 720,70 Q 780,85 820,105 Q 855,130 870,165 Q 875,210 850,250 Q 810,280 750,290 Q 680,295 610,285 Q 540,275 480,250 Q 420,235 360,245 Q 310,260 280,290 Q 260,350 230,400 L 200,440 Q 160,460 120,445 Q 95,420 75,370 Q 60,310 65,250 Q 80,180 120,130 Q 170,90 250,75 Z',
  'Heilongjiang': 'M 820,35 Q 880,25 940,40 Q 990,60 1010,100 Q 1015,150 985,195 Q 950,230 905,240 Q 860,235 830,210 Q 810,175 815,135 Q 805,90 820,35 Z',
  'Jilin': 'M 830,210 Q 860,235 905,240 Q 920,275 900,315 Q 870,345 825,350 Q 785,340 770,305 Q 775,265 810,240 Q 825,225 830,210 Z',
  'Liaoning': 'M 770,305 Q 785,340 825,350 Q 830,390 805,425 Q 765,445 720,435 Q 685,415 690,375 Q 700,335 740,315 Q 760,305 770,305 Z',
  'Hebei': 'M 690,375 Q 685,415 720,435 Q 710,475 670,500 Q 620,510 585,485 Q 575,445 610,420 Q 650,400 690,375 Z',
  'Beijing': 'M 700,320 Q 720,312 735,325 Q 740,345 725,355 Q 705,355 695,340 Q 695,328 700,320 Z',
  'Tianjin': 'M 735,355 Q 755,350 765,365 Q 765,385 750,392 Q 735,388 735,375 Q 732,362 735,355 Z',
  'Shandong': 'M 720,435 Q 765,445 805,425 Q 845,440 865,480 Q 855,520 815,535 Q 765,540 730,515 Q 705,490 720,435 Z',
  'Shanxi': 'M 585,385 Q 610,360 635,380 Q 650,420 635,465 Q 605,490 575,470 Q 565,430 585,385 Z',
  'Shaanxi': 'M 530,390 Q 560,355 585,385 Q 565,430 575,470 Q 555,520 520,545 Q 485,530 490,485 Q 505,435 530,390 Z',
  'Ningxia': 'M 530,335 Q 555,325 565,350 Q 560,385 535,395 Q 515,385 520,355 Q 525,340 530,335 Z',
  'Henan': 'M 575,470 Q 605,490 635,465 Q 670,500 660,545 Q 625,570 580,560 Q 545,540 555,500 Q 565,480 575,470 Z',
  'Jiangsu': 'M 660,545 Q 670,500 720,515 Q 765,535 785,570 Q 780,615 740,635 Q 695,640 665,610 Q 650,580 660,545 Z',
  'Anhui': 'M 580,560 Q 625,570 660,545 Q 650,580 665,610 Q 650,660 605,680 Q 560,670 555,625 Q 560,590 580,560 Z',
  'Shanghai': 'M 785,570 Q 810,565 820,585 Q 815,610 795,615 Q 778,608 785,570 Z',
  'Zhejiang': 'M 740,635 Q 780,615 785,570 Q 810,565 825,590 Q 835,640 805,680 Q 765,700 735,680 Q 720,655 740,635 Z',
  'Fujian': 'M 735,680 Q 765,700 805,680 Q 825,720 810,765 Q 770,795 735,780 Q 710,755 735,680 Z',
  'Jiangxi': 'M 605,680 Q 650,660 665,610 Q 695,640 740,635 Q 720,655 735,680 Q 710,755 735,780 Q 700,810 655,795 Q 620,770 605,720 Q 595,695 605,680 Z',
  'Hubei': 'M 520,545 Q 555,520 575,470 Q 565,480 555,500 Q 545,540 580,560 Q 560,590 555,625 Q 510,635 480,605 Q 485,565 520,545 Z',
  'Hunan': 'M 480,605 Q 510,635 555,625 Q 560,670 605,680 Q 595,695 605,720 Q 575,760 530,765 Q 485,750 475,705 Q 470,650 480,605 Z',
  'Guangdong': 'M 530,765 Q 575,760 605,720 Q 620,770 655,795 Q 660,840 620,865 Q 570,875 535,855 Q 500,830 530,765 Z',
  'Guangxi': 'M 475,705 Q 485,750 530,765 Q 500,830 535,855 Q 510,895 460,885 Q 415,865 420,820 Q 435,770 475,705 Z',
  'Hainan': 'M 480,920 Q 515,910 530,935 Q 525,970 495,980 Q 465,975 460,945 Q 465,925 480,920 Z',
  'Taiwan': 'M 840,650 Q 870,630 890,655 Q 895,710 870,755 Q 845,770 825,745 Q 820,695 840,650 Z',
  'Sichuan': 'M 350,520 Q 395,510 430,480 Q 455,440 450,390 Q 490,410 530,390 Q 505,435 490,485 Q 485,565 520,545 Q 485,565 480,605 Q 440,600 400,580 Q 365,555 350,520 Z',
  'Guizhou': 'M 400,580 Q 440,600 480,605 Q 470,650 475,705 Q 435,770 420,820 Q 375,810 345,780 Q 340,730 370,695 Q 390,650 400,580 Z',
  'Yunnan': 'M 265,700 Q 305,650 350,520 Q 365,555 400,580 Q 390,650 370,695 Q 340,730 345,780 Q 320,840 270,865 Q 215,870 180,835 Q 170,780 200,735 Q 235,710 265,700 Z',
  'Chongqing': 'M 480,530 Q 510,520 525,545 Q 520,585 490,600 Q 460,595 455,560 Q 460,535 480,530 Z',
};

// China outline border
const chinaOutline = 'M 70,95 Q 95,75 140,70 Q 200,60 250,75 Q 300,55 380,45 Q 470,38 560,45 Q 650,55 720,70 Q 780,85 820,105 Q 855,130 870,165 Q 875,210 850,250 Q 830,275 790,290 Q 830,390 805,425 Q 845,440 865,480 Q 855,520 815,535 Q 825,590 805,680 Q 825,720 810,765 Q 770,795 735,780 Q 700,810 655,795 Q 660,840 620,865 Q 570,875 535,855 Q 510,895 460,885 Q 415,865 420,820 Q 375,810 345,780 Q 320,840 270,865 Q 215,870 180,835 Q 170,780 200,735 Q 220,745 265,700 Q 305,650 350,520 Q 395,510 430,480 Q 455,440 450,390 Q 490,410 530,390 Q 560,355 555,310 Q 560,355 530,390 Q 490,410 450,390 Q 435,345 400,310 Q 365,285 320,275 Q 310,260 280,290 Q 260,350 230,400 Q 270,420 300,470 Q 330,530 320,590 Q 305,650 265,700 Q 220,745 165,755 Q 110,755 70,720 Q 35,670 30,600 Q 28,530 40,470 Q 50,410 55,370 Q 35,310 40,240 Q 50,160 70,95 Z';

// Seismic belts
const seismicBelts = [
  { name: 'Qingzang', path: 'M 170,730 C 220,670 280,600 340,540 C 400,480 450,440 510,430', color: '#ef4444' },
  { name: 'Huabei', path: 'M 560,280 C 610,290 660,300 710,310 C 760,320 800,310 840,290', color: '#f97316' },
  { name: 'Dongnan', path: 'M 750,650 C 790,700 820,750 850,800', color: '#eab308' },
  { name: 'Nanbei', path: 'M 340,290 C 360,380 370,470 365,560 C 355,650 330,720', color: '#dc2626' },
];

function geoToSvg(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - 73) / 62) * 900 + 50;
  const y = ((54 - lat) / 40) * 850 + 50;
  return { x: Math.max(30, Math.min(970, x)), y: Math.max(30, Math.min(970, y)) };
}

function getProvinceColor(name: string): { fill: string; stroke: string } {
  const level = provinceRiskLevel[name] || 'low';
  return provinceColors[level];
}

interface ChinaMapProps {
  onSelectDisaster?: (disaster: ChinaDisaster) => void;
}

export default function ChinaMap({ onSelectDisaster }: ChinaMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);

  const groupedDisasters = useMemo(() => {
    const groups: Record<DisasterType, number> = {
      earthquake: 0, landslide: 0, rainstorm: 0, fire: 0,
      heatwave: 0, flood: 0, freezing: 0,
    };
    chinaDisasters.forEach(loc => { groups[loc.type]++; });
    return groups;
  }, []);

  return (
    <svg viewBox="0 0 1024 1024" className="w-full h-full" style={{ fontFamily: 'system-ui, sans-serif' }}>
      <defs>
        <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.15"/>
        </filter>
        <filter id="outlineShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#1e40af" floodOpacity="0.2"/>
        </filter>
        <filter id="pointGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Ocean background */}
      <rect width="1024" height="1024" fill="url(#oceanGradient)" />

      {/* China outline border */}
      <path
        d={chinaOutline}
        fill="#fff7ed"
        stroke="#c2410c"
        strokeWidth="4"
        strokeLinejoin="round"
        filter="url(#outlineShadow)"
      />

      {/* Province regions */}
      <g id="provinces" filter="url(#dropShadow)">
        {Object.entries(provincePaths).map(([name, path]) => {
          const colors = getProvinceColor(name);
          const isHovered = hoveredProvince === name;
          return (
            <path
              key={name}
              d={path}
              fill={isHovered ? '#fff' : colors.fill}
              stroke={isHovered ? '#1e40af' : colors.stroke}
              strokeWidth={isHovered ? 2 : 1}
              className="transition-all duration-150 cursor-pointer"
              onMouseEnter={() => setHoveredProvince(name)}
              onMouseLeave={() => setHoveredProvince(null)}
            />
          );
        })}
      </g>

      {/* Province borders */}
      <g fill="none" stroke="#d4a574" strokeWidth="0.5" opacity="0.6">
        {Object.values(provincePaths).map((path, i) => (
          <path key={i} d={path} />
        ))}
      </g>

      {/* Rivers */}
      <g fill="none" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <path d="M 170,340 C 220,335 280,355 340,375 C 400,395 460,375 520,350 C 580,320 640,310 700,335 C 760,365 800,400 830,450" />
        <path d="M 140,520 C 220,515 320,525 420,535 C 520,545 620,540 720,530 C 800,520 860,515 910,525" />
        <path d="M 470,710 C 520,720 580,730 640,745 C 700,760 740,780 770,805" />
      </g>

      {/* Disaster points */}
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
              onClick={(e) => { e.stopPropagation(); onSelectDisaster?.(location); }}
              style={{ cursor: 'pointer' }}
            >
              <circle r={isHovered ? 16 : 12} fill={color} opacity={0.15} />
              <circle r={isHovered ? 10 : 7} fill={color} opacity={0.3} />
              <circle r={isHovered ? 6 : 4} fill={color} stroke="#fff" strokeWidth={1.5} filter="url(#pointGlow)" />
              {isHovered && (
                <g transform="translate(0, -24)">
                  <rect x="-50" y="-22" width="100" height="38" rx="5" fill="white" stroke="#e2e8f0" strokeWidth="1" filter="url(#dropShadow)" />
                  <text x="0" y="-5" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e293b">{location.name}</text>
                  <text x="0" y="8" textAnchor="middle" fontSize="9" fill="#64748b">{location.province} - {location.year}</text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* South China Sea islands */}
      <g transform="translate(620, 880)">
        <rect x="0" y="0" width="110" height="85" rx="5" fill="white" fillOpacity={0.95} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4,2" />
        <text x="55" y="48" textAnchor="middle" fontSize="11" fill="#475569">Nanhai</text>
        <circle cx="28" cy="25" r="2" fill="#94a3b8" />
        <circle cx="50" cy="32" r="2.5" fill="#94a3b8" />
        <circle cx="78" cy="22" r="2" fill="#94a3b8" />
        <circle cx="62" cy="62" r="2" fill="#94a3b8" />
      </g>

      {/* Legend */}
      <g transform="translate(25, 750)">
        <rect x="0" y="0" width="140" height="185" rx="6" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="70" y="20" textAnchor="middle" fontSize="11" fontWeight="600" fill="#374151">Disaster Types</text>
        <line x1="10" y1="30" x2="130" y2="30" stroke="#e2e8f0" />
        {[
          { type: 'earthquake', name: 'Earthquake' },
          { type: 'landslide', name: 'Landslide' },
          { type: 'rainstorm', name: 'Rainstorm' },
          { type: 'fire', name: 'Fire' },
          { type: 'heatwave', name: 'Heatwave' },
          { type: 'flood', name: 'Flood' },
          { type: 'freezing', name: 'Freezing' },
        ].map((item, i) => (
          <g key={item.type} transform={`translate(12, ${50 + i * 16})`}>
            <circle cx="5" cy="0" r="4" fill={disasterColors[item.type as DisasterType]} />
            <text x="16" y="3" fontSize="9" fill="#4b5563">{item.name}</text>
            <text x="85" y="3" fontSize="8" fill="#9ca3af">({groupedDisasters[item.type as DisasterType]})</text>
          </g>
        ))}
        <line x1="10" y1="170" x2="130" y2="170" stroke="#e2e8f0" />
        <text x="70" y="182" textAnchor="middle" fontSize="8" fill="#6b7280">Darker = Higher Risk</text>
      </g>

      {/* Seismic belts legend */}
      <g transform="translate(25, 620)">
        <rect x="0" y="0" width="140" height="115" rx="6" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="70" y="18" textAnchor="middle" fontSize="10" fontWeight="600" fill="#374151">Seismic Belts</text>
        <line x1="10" y1="26" x2="130" y2="26" stroke="#e2e8f0" />
        {seismicBelts.map((belt, i) => (
          <g key={i} transform={`translate(12, ${42 + i * 18})`}>
            <line x1="0" y1="0" x2="25" y2="0" stroke={belt.color} strokeWidth="3" strokeDasharray="4,2" />
            <text x="32" y="3" fontSize="9" fill="#4b5563">{belt.name}</text>
          </g>
        ))}
      </g>

      {/* Stats */}
      <g transform="translate(880, 25)">
        <rect x="0" y="0" width="120" height="60" rx="6" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="60" y="28" textAnchor="middle" fontSize="24" fontWeight="700" fill="#2563eb">{chinaDisasters.length}</text>
        <text x="60" y="48" textAnchor="middle" fontSize="10" fill="#64748b">Disaster Points</text>
      </g>

      {/* Title */}
      <g transform="translate(512, 28)">
        <rect x="-100" y="-16" width="200" height="32" rx="16" fill="white" fillOpacity={0.95} stroke="#e2e8f0" filter="url(#dropShadow)" />
        <text x="0" y="6" textAnchor="middle" fontSize="14" fontWeight="600" fill="#1e293b">China Natural Disaster Map</text>
      </g>

      {/* Province hover tooltip */}
      {hoveredProvince && (
        <g transform="translate(512, 70)">
          <rect x="-50" y="-12" width="100" height="24" rx="4" fill="#1e293b" fillOpacity={0.9} />
          <text x="0" y="4" textAnchor="middle" fontSize="11" fill="white">{hoveredProvince}</text>
        </g>
      )}
    </svg>
  );
}
