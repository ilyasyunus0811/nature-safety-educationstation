'use client';

import { useRef, useMemo, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// 灾害标记数据接口
export interface EarthMarker {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: string;
  description: string;
  year?: number;
  details?: string;
}

// 灾害类型配置
const disasterTypeConfig: Record<string, { color: string; name: string; icon: string }> = {
  'earthquake': { color: '#ef4444', name: '地震', icon: '🌋' },
  '地震': { color: '#ef4444', name: '地震', icon: '🌋' },
  'fire': { color: '#f97316', name: '火灾', icon: '🔥' },
  '火灾': { color: '#f97316', name: '火灾', icon: '🔥' },
  'rainstorm': { color: '#3b82f6', name: '暴雨', icon: '🌧️' },
  '暴雨': { color: '#3b82f6', name: '暴雨', icon: '🌧️' },
  'flood': { color: '#06b6d4', name: '洪水', icon: '🌊' },
  '洪水': { color: '#06b6d4', name: '洪水', icon: '🌊' },
  'heatwave': { color: '#eab308', name: '高温', icon: '☀️' },
  '高温': { color: '#eab308', name: '高温', icon: '☀️' },
  'landslide': { color: '#a16207', name: '滑坡', icon: '🏔️' },
  '滑坡': { color: '#a16207', name: '滑坡', icon: '🏔️' },
  '泥石流': { color: '#a16207', name: '泥石流', icon: '🏔️' },
};

// 经纬度转3D坐标（标准转换）
function latLngToVector3(lat: number, lng: number, radius: number = 1): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

// 单个标记组件 - 标记作为地球的子元素，自动跟随旋转
function Marker({
  marker,
  isSelected,
  onSelect,
}: {
  marker: EarthMarker;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const config = disasterTypeConfig[marker.type] || { color: '#ef4444', name: '灾害', icon: '⚠️' };
  const position = useMemo(() => latLngToVector3(marker.lat, marker.lng, 1.02), [marker.lat, marker.lng]);
  
  // 脉冲动画
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      const baseScale = isSelected ? 2 : (hovered ? 1.5 : 1);
      meshRef.current.scale.setScalar(baseScale * pulse);
    }
  });

  return (
    <group position={position}>
      {/* 光晕效果 */}
      <mesh>
        <sphereGeometry args={[0.01, 16, 16]} />
        <meshBasicMaterial color={config.color} transparent opacity={0.25} />
      </mesh>
      
      {/* 核心标记点 */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <sphereGeometry args={[0.008, 16, 16]} />
        <meshBasicMaterial color={config.color} />
      </mesh>
      
      {/* 悬浮/选中标签 */}
      {(isSelected || hovered) && (
        <Html
          center
          style={{ pointerEvents: 'none', transform: 'translateY(-25px)' }}
        >
          <div 
            className="bg-black/90 text-white px-3 py-1.5 rounded-lg text-sm whitespace-nowrap border-2 shadow-lg"
            style={{ borderColor: config.color }}
          >
            <div className="font-bold flex items-center gap-1">
              <span>{config.icon}</span>
              {marker.name}
            </div>
            <div className="text-xs opacity-80">
              {config.name} · {marker.year || '未知'}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

// 地球组件 - 使用useTexture正确加载纹理
function Earth({ 
  markers, 
  selectedId, 
  onSelectMarker 
}: {
  markers: EarthMarker[];
  selectedId: string | null;
  onSelectMarker: (id: string) => void;
}) {
  const earthRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  
  // 使用useTexture加载纹理 - 这是正确的方式
  const texture = useTexture('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg');
  
  // 地球自转动画
  useFrame((state, delta) => {
    if (earthRef.current) {
      // 计算相机距离（用户是否放大）
      const cameraDistance = camera.position.length();
      const isZoomedIn = cameraDistance < 2.2; // 放大时距离会变小
      
      // 放大时停止自转，让用户自己操作
      if (isZoomedIn) {
        return;
      }
      
      // 选中标记时减慢速度，否则正常速度
      const speed = selectedId ? 0.02 : 0.1;
      earthRef.current.rotation.y += delta * speed;
    }
  });

  return (
    <mesh ref={earthRef}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshPhongMaterial
        map={texture}
        specular={new THREE.Color(0x333333)}
        shininess={15}
      />
      
      {/* 标记作为地球mesh的子元素 - 自动跟随旋转 */}
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          marker={marker}
          isSelected={selectedId === marker.id}
          onSelect={() => onSelectMarker(marker.id)}
        />
      ))}
    </mesh>
  );
}

// 大气层组件
function Atmosphere() {
  return (
    <mesh>
      <sphereGeometry args={[1.02, 64, 64]} />
      <meshPhongMaterial
        color={0x88ccff}
        transparent
        opacity={0.15}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

// 图例组件
function Legend() {
  const legendItems = [
    { type: 'earthquake', color: '#ef4444', name: '地震', icon: '🌋' },
    { type: 'fire', color: '#f97316', name: '火灾', icon: '🔥' },
    { type: 'rainstorm', color: '#3b82f6', name: '暴雨', icon: '🌧️' },
    { type: 'flood', color: '#06b6d4', name: '洪水', icon: '🌊' },
    { type: 'heatwave', color: '#eab308', name: '高温', icon: '☀️' },
    { type: 'landslide', color: '#a16207', name: '滑坡', icon: '🏔️' },
  ];

  return (
    <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 z-10">
      <div className="text-white text-xs font-medium mb-2 opacity-80">灾害图例</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        {legendItems.map((item) => (
          <div key={item.type} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-white text-xs flex items-center gap-1">
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 操作提示
function ControlsHint() {
  return (
    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 z-10">
      <div className="text-white text-xs opacity-70">
        🖱️ 拖拽旋转 · 滚轮缩放 · 点击标记查看详情
      </div>
    </div>
  );
}

// 3D场景
function Scene({ 
  markers, 
  selectedId, 
  onSelectMarker 
}: {
  markers: EarthMarker[];
  selectedId: string | null;
  onSelectMarker: (id: string) => void;
}) {
  return (
    <>
      {/* 环境光 - 提高基础亮度 */}
      <ambientLight intensity={0.6} />
      
      {/* 主光源 - 模拟太阳光 */}
      <directionalLight position={[5, 3, 5]} intensity={2} />
      
      {/* 补光 - 照亮暗面 */}
      <directionalLight position={[-5, -3, -5]} intensity={0.8} />
      
      {/* 顶部补光 */}
      <directionalLight position={[0, 5, 0]} intensity={0.5} />
      
      {/* 地球和标记 */}
      <Earth
        markers={markers}
        selectedId={selectedId}
        onSelectMarker={onSelectMarker}
      />
      
      {/* 大气层 */}
      <Atmosphere />
      
      {/* 轨道控制器 */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={1.5}
        maxDistance={5}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
}

// 加载中组件
function LoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-white">加载3D地球中...</p>
        <p className="text-gray-400 text-sm mt-2">正在加载地球纹理</p>
      </div>
    </div>
  );
}

// 主组件
export default function Earth3D({
  markers,
  selectedId,
  onSelectMarker,
  height = '400px'
}: {
  markers: EarthMarker[];
  selectedId: string | null;
  onSelectMarker: (id: string | null) => void;
  height?: string;
}) {
  return (
    <div 
      style={{ width: '100%', height }} 
      className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800"
    >
      {/* 图例 */}
      <Legend />
      
      {/* 操作提示 */}
      <ControlsHint />
      
      {/* 3D画布 */}
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          camera={{ position: [0, 0, 2.5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          onClick={() => onSelectMarker(null)}
        >
          <Scene
            markers={markers}
            selectedId={selectedId}
            onSelectMarker={onSelectMarker}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
