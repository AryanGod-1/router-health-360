import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';

function RouterMesh({ isUnhealthy }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Continuous rotation
      groupRef.current.rotation.y += delta * 0.8;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  const mainColor = isUnhealthy ? '#ef4444' : '#10b981';
  const glowColor = isUnhealthy ? '#dc2626' : '#059669';

  return (
    <group ref={groupRef}>
      {/* Router Main Chassis */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.4, 1.4]} />
        <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Front Accent Panel */}
      <mesh position={[0, 0, 0.71]}>
        <boxGeometry args={[2.0, 0.25, 0.05]} />
        <meshStandardMaterial color={mainColor} emissive={glowColor} emissiveIntensity={0.6} />
      </mesh>

      {/* Antennas */}
      <mesh position={[-0.8, 0.6, -0.5]} rotation={[0, 0, -0.1]}>
        <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0.7, -0.5]}>
        <cylinderGeometry args={[0.04, 0.04, 1.3, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.9} />
      </mesh>
      <mesh position={[0.8, 0.6, -0.5]} rotation={[0, 0, 0.1]}>
        <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Pulsing Signal Wave Sphere for Unhealthy Routers */}
      {isUnhealthy && (
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[1.5, 24, 24]} />
          <meshBasicMaterial color="#ef4444" wireframe transparent opacity={0.35} />
        </mesh>
      )}
    </group>
  );
}

export default function Router3DModel({ healthScore = 100, isUnhealthy = false }) {
  return (
    <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-md overflow-hidden border border-slate-700/50 shadow-xl flex items-center justify-center">
      {/* Background Animated Signal Ripples */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {isUnhealthy ? (
          <>
            <div className="absolute w-28 h-28 rounded-full border-2 border-red-500/40 animate-pulse-ring" />
            <div className="absolute w-44 h-44 rounded-full border border-red-500/30 animate-pulse-ring [animation-delay:0.6s]" />
            <div className="absolute w-60 h-60 rounded-full border border-rose-500/20 animate-pulse-ring [animation-delay:1.2s]" />
          </>
        ) : (
          <div className="absolute w-36 h-36 rounded-full bg-emerald-500/10 blur-xl animate-pulse" />
        )}
      </div>

      {/* Status Overlay Badge */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-slate-700/60 text-xs font-semibold">
        <span className={`w-2 h-2 rounded-full ${isUnhealthy ? 'bg-red-500 animate-ping' : 'bg-emerald-400'}`} />
        <span className={isUnhealthy ? 'text-red-400 font-mono' : 'text-emerald-400 font-mono'}>
          {isUnhealthy ? '3D FAULTY NODE' : '3D HEALTHY NODE'}
        </span>
      </div>

      {/* 3D WebGL Canvas */}
      <div className="w-full h-full">
        <Canvas camera={{ position: [0, 1.8, 3.8], fov: 45 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} />
          <pointLight position={[-5, -5, -5]} intensity={0.5} />
          <Float speed={isUnhealthy ? 3 : 1.5} rotationIntensity={0.4} floatIntensity={0.6}>
            <RouterMesh isUnhealthy={isUnhealthy} />
          </Float>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={isUnhealthy ? 4 : 2} />
        </Canvas>
      </div>

      {/* Footer Health Score Bar */}
      <div className="absolute bottom-2 right-3 z-10 text-right">
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">Health Score</span>
        <span className={`text-lg font-black ${isUnhealthy ? 'text-red-400' : 'text-emerald-400'}`}>
          {healthScore} / 100
        </span>
      </div>
    </div>
  );
}
