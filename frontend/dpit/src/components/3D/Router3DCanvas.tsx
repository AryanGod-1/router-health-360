import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import type { RouterStatus } from '../../types/router';

interface RouterModelProps {
  status: RouterStatus;
  healthScore: number;
}

function RouterChassis({ status }: { status: RouterStatus }) {
  const routerRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const isUnhealthy = status === 'critical' || status === 'warning';
  const mainColor = status === 'critical' ? '#ff3366' : status === 'warning' ? '#f59e0b' : '#00f3ff';

  useFrame((state, delta) => {
    // Continuous Y-axis rotation for 3D router icon/model
    if (routerRef.current) {
      routerRef.current.rotation.y += delta * (isUnhealthy ? 0.9 : 0.4);
      routerRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    }

    // Crucial Status Animation: Pulsing expanding red signal wave rings for unhealthy routers
    if (isUnhealthy) {
      const time = state.clock.elapsedTime * 2.2;
      
      if (ring1Ref.current) {
        const s1 = (time % 2.5) * 1.8;
        ring1Ref.current.scale.set(s1, s1, s1);
        (ring1Ref.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - s1 / 4.5);
      }

      if (ring2Ref.current) {
        const s2 = ((time + 0.8) % 2.5) * 1.8;
        ring2Ref.current.scale.set(s2, s2, s2);
        (ring2Ref.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - s2 / 4.5);
      }

      if (ring3Ref.current) {
        const s3 = ((time + 1.6) % 2.5) * 1.8;
        ring3Ref.current.scale.set(s3, s3, s3);
        (ring3Ref.current.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - s3 / 4.5);
      }
    }
  });

  return (
    <group ref={routerRef}>
      {/* Central Base Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.4, 1.4]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Top Metallic Panel with Antigravity Accent */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[2.1, 0.05, 1.3]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Central Glowing Core Emblem */}
      <mesh position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.04, 32]} />
        <meshBasicMaterial color={mainColor} />
      </mesh>

      {/* 4 Dual-Band Antennas */}
      {[-0.8, -0.3, 0.3, 0.8].map((x, i) => (
        <group key={i} position={[x, 0.2, -0.6]}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 1.2, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color={mainColor} />
          </mesh>
        </group>
      ))}

      {/* Pulsing Signal Wave Rings emitted continuously for Unhealthy Status */}
      {isUnhealthy && (
        <>
          <mesh ref={ring1Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
            <ringGeometry args={[0.8, 0.92, 64]} />
            <meshBasicMaterial color={mainColor} transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
          <mesh ref={ring2Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
            <ringGeometry args={[0.8, 0.92, 64]} />
            <meshBasicMaterial color={mainColor} transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
          <mesh ref={ring3Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
            <ringGeometry args={[0.8, 0.92, 64]} />
            <meshBasicMaterial color={mainColor} transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}
    </group>
  );
}

export const Router3DCanvas: React.FC<RouterModelProps> = ({ status }) => {
  const isUnhealthy = status === 'critical' || status === 'warning';
  const particleColor = status === 'critical' ? '#ff3366' : status === 'warning' ? '#f59e0b' : '#00f3ff';

  return (
    <div className="relative w-full h-52 md:h-60 rounded-xl overflow-hidden glass-panel border border-slate-700/60 flex items-center justify-center shadow-glass">
      {/* Header Pill */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs font-semibold">
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            status === 'critical'
              ? 'bg-rose-500 animate-ping'
              : status === 'warning'
              ? 'bg-amber-400 animate-pulse'
              : 'bg-cyan-400'
          }`}
        />
        <span className="capitalize text-slate-200">{status} 3D Router Live Signal</span>
      </div>

      <div className="absolute bottom-3 right-3 z-10 text-[10px] text-slate-400 bg-slate-950/70 px-2 py-1 rounded backdrop-blur-sm border border-slate-800">
        Drag to Rotate 3D Model
      </div>

      <Canvas camera={{ position: [0, 2.2, 4.2], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <pointLight position={[-10, -5, -10]} intensity={0.6} color={particleColor} />
        
        <Float speed={isUnhealthy ? 4 : 2} rotationIntensity={0.25} floatIntensity={0.4}>
          <RouterChassis status={status} />
        </Float>

        <Sparkles
          count={isUnhealthy ? 70 : 35}
          scale={3.8}
          size={isUnhealthy ? 3.2 : 2.0}
          speed={isUnhealthy ? 1.4 : 0.5}
          color={particleColor}
        />

        <OrbitControls enableZoom={false} autoRotate={false} maxPolarAngle={Math.PI / 2.05} minPolarAngle={Math.PI / 6} />
      </Canvas>
    </div>
  );
};
