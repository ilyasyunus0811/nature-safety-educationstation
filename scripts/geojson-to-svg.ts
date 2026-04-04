/**
 * GeoJSON 转 SVG 路径转换脚本
 * 将阿里云DataV的中国地图GeoJSON转换为SVG路径
 */

import * as fs from 'fs';

// GeoJSON类型定义
interface GeoJSONFeature {
  type: 'Feature';
  properties: {
    adcode: number;
    name: string;
    center: [number, number];
    centroid: [number, number];
    childrenNum: number;
    level: string;
    parent: { adcode: number };
    subFeatureIndex: number;
    acroutes: number[];
  };
  geometry: {
    type: 'MultiPolygon' | 'Polygon';
    coordinates: number[][][][] | number[][][];
  };
}

interface GeoJSONData {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

// 中国边界范围
const CHINA_BOUNDS = {
  minLng: 73.5,   // 最西
  maxLng: 135.0,  // 最东
  minLat: 18.0,   // 最南（不含南海诸岛）
  maxLat: 53.5,   // 最北
};

// SVG画布尺寸
const SVG_WIDTH = 1024;
const SVG_HEIGHT = 900;

// 经纬度转SVG坐标
function geoToSvg(lng: number, lat: number): { x: number; y: number } {
  const x = ((lng - CHINA_BOUNDS.minLng) / (CHINA_BOUNDS.maxLng - CHINA_BOUNDS.minLng)) * SVG_WIDTH;
  const y = ((CHINA_BOUNDS.maxLat - lat) / (CHINA_BOUNDS.maxLat - CHINA_BOUNDS.minLat)) * SVG_HEIGHT;
  return { 
    x: Math.max(5, Math.min(SVG_WIDTH - 5, x)), 
    y: Math.max(5, Math.min(SVG_HEIGHT - 5, y)) 
  };
}

// 将坐标数组转换为SVG路径
function coordinatesToPath(coordinates: number[][]): string {
  if (coordinates.length === 0) return '';
  
  const points = coordinates.map(([lng, lat]) => geoToSvg(lng, lat));
  
  // 简化路径：每隔几个点取一个
  const step = Math.max(1, Math.floor(points.length / 200));
  const simplified = points.filter((_, i) => i % step === 0);
  
  if (simplified.length < 3) return '';
  
  let path = `M ${simplified[0].x.toFixed(1)},${simplified[0].y.toFixed(1)}`;
  
  for (let i = 1; i < simplified.length; i++) {
    path += ` L ${simplified[i].x.toFixed(1)},${simplified[i].y.toFixed(1)}`;
  }
  
  path += ' Z';
  return path;
}

// 处理Polygon
function polygonToPath(polygon: number[][][]): string {
  // polygon[0] 是外环，其余是内环（孔洞）
  const outerRing = coordinatesToPath(polygon[0]);
  
  // 暂时忽略内环（简化处理）
  return outerRing;
}

// 处理MultiPolygon
function multiPolygonToPath(multiPolygon: number[][][][]): string {
  // 多个Polygon合并为一个路径
  return multiPolygon
    .map(polygon => polygonToPath(polygon))
    .filter(path => path.length > 0)
    .join(' ');
}

// 主函数
function convertGeoJSONToSVG() {
  console.log('读取GeoJSON文件...');
  
  const geoJsonPath = '/home/z/my-project/download/china_geojson.json';
  const outputPath = '/home/z/my-project/src/data/chinaProvincePaths.ts';
  
  const rawData = fs.readFileSync(geoJsonPath, 'utf-8');
  const geoData: GeoJSONData = JSON.parse(rawData);
  
  console.log(`共有 ${geoData.features.length} 个省级区域`);
  
  // 省份名称映射（简化）
  const nameMap: Record<string, string> = {
    '北京市': '北京',
    '天津市': '天津',
    '河北省': '河北',
    '山西省': '山西',
    '内蒙古自治区': '内蒙古',
    '辽宁省': '辽宁',
    '吉林省': '吉林',
    '黑龙江省': '黑龙江',
    '上海市': '上海',
    '江苏省': '江苏',
    '浙江省': '浙江',
    '安徽省': '安徽',
    '福建省': '福建',
    '江西省': '江西',
    '山东省': '山东',
    '河南省': '河南',
    '湖北省': '湖北',
    '湖南省': '湖南',
    '广东省': '广东',
    '广西壮族自治区': '广西',
    '海南省': '海南',
    '重庆市': '重庆',
    '四川省': '四川',
    '贵州省': '贵州',
    '云南省': '云南',
    '西藏自治区': '西藏',
    '陕西省': '陕西',
    '甘肃省': '甘肃',
    '青海省': '青海',
    '宁夏回族自治区': '宁夏',
    '新疆维吾尔自治区': '新疆',
    '台湾省': '台湾',
    '香港特别行政区': '香港',
    '澳门特别行政区': '澳门',
  };
  
  const provincePaths: Record<string, string> = {};
  
  geoData.features.forEach((feature) => {
    const fullName = feature.properties.name;
    const shortName = nameMap[fullName] || fullName.replace(/省|市|自治区|特别行政区/g, '');
    
    let path = '';
    
    if (feature.geometry.type === 'MultiPolygon') {
      path = multiPolygonToPath(feature.geometry.coordinates as number[][][][]);
    } else if (feature.geometry.type === 'Polygon') {
      path = polygonToPath(feature.geometry.coordinates as number[][][]);
    }
    
    if (path && shortName) {
      provincePaths[shortName] = path;
      console.log(`✓ ${fullName} -> ${shortName}`);
    } else {
      console.log(`✗ 跳过: ${fullName}`);
    }
  });
  
  // 生成TypeScript文件
  const output = `// 中国省份SVG路径 - 从GeoJSON自动生成
// 数据来源：阿里云DataV
// 生成时间：${new Date().toISOString()}

export const provincePaths: Record<string, string> = ${JSON.stringify(provincePaths, null, 2)};

// 中国边界范围（用于坐标转换）
export const CHINA_BOUNDS = ${JSON.stringify(CHINA_BOUNDS, null, 2)};

// SVG画布尺寸
export const SVG_SIZE = {
  width: ${SVG_WIDTH},
  height: ${SVG_HEIGHT}
};
`;
  
  fs.writeFileSync(outputPath, output, 'utf-8');
  console.log(`\n✅ 已生成: ${outputPath}`);
  console.log(`共 ${Object.keys(provincePaths).length} 个省份路径`);
}

// 执行
convertGeoJSONToSVG();
