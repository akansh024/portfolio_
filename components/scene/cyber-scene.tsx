"use client";

import { Suspense, useRef } from "react";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
import type { Group, Mesh } from "three";
import { MathUtils } from "three";

function FloatingWindow({
  position,
  rotation,
  scale
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
}) {
  const groupRef = useRef<Group>(null);

  useFrame(({ clock, mouse }) => {
    if (!groupRef.current) {
      return;
    }

    const t = clock.getElapsedTime();
    groupRef.current.rotation.x = rotation[0] + Math.sin(t * 0.4 + position[0]) * 0.03 + mouse.y * 0.08;
    groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, rotation[1] + mouse.x * 0.12, 0.04);
    groupRef.current.position.y = position[1] + Math.sin(t * 0.7 + position[2]) * 0.18;
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
        <RoundedBox args={[2.7, 1.65, 0.08]} radius={0.18} smoothness={6}>
          <MeshTransmissionMaterial
            transmission={1}
            thickness={0.8}
            roughness={0.16}
            chromaticAberration={0.02}
            ior={1.18}
            backside
            samples={6}
            resolution={256}
            color="#dcecff"
          />
        </RoundedBox>
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[2.42, 1.38, 0.04]} />
          <meshBasicMaterial color="#a9d2ff" transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

function GlassOrb({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.8}>
      <mesh position={position} scale={scale}>
        <icosahedronGeometry args={[0.8, 8]} />
        <MeshTransmissionMaterial
          transmission={1}
          thickness={1}
          roughness={0.08}
          chromaticAberration={0.04}
          ior={1.16}
          samples={6}
          resolution={256}
          color="#d7ebff"
        />
      </mesh>
    </Float>
  );
}

function OrbitalCore() {
  const groupRef = useRef<Group>(null);
  const orbRef = useRef<Mesh>(null);

  useFrame(({ clock, mouse }) => {
    if (!groupRef.current || !orbRef.current) {
      return;
    }

    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.2, 0.04);
    groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, mouse.y * 0.12, 0.04);
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
    orbRef.current.rotation.y += 0.0035;
    orbRef.current.rotation.x += 0.0015;
  });

  return (
    <group ref={groupRef} position={[0.15, 0.2, 0.25]}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.4}>
        <mesh ref={orbRef} scale={0.78}>
          <icosahedronGeometry args={[0.8, 8]} />
          <MeshTransmissionMaterial
            transmission={1}
            thickness={1.3}
            roughness={0.05}
            chromaticAberration={0.05}
            ior={1.14}
            samples={6}
            resolution={256}
            color="#e3f2ff"
          />
        </mesh>
      </Float>

      <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.3}>
        <mesh rotation={[Math.PI / 2.4, 0, 0]} scale={1.3}>
          <torusGeometry args={[0.95, 0.025, 24, 160]} />
          <meshBasicMaterial color="#c9e4ff" transparent opacity={0.35} />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.08} floatIntensity={0.25}>
        <mesh rotation={[Math.PI / 1.8, 0.5, 0.8]} scale={1.58}>
          <torusGeometry args={[0.78, 0.012, 20, 160]} />
          <meshBasicMaterial color="#93c5fd" transparent opacity={0.32} />
        </mesh>
      </Float>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[-4, 6, 4]} intensity={1.9} color="#f4fbff" />
      <pointLight position={[3, 2, 4]} intensity={36} color="#9ac9ff" />
      <pointLight position={[-3, -1, 2]} intensity={24} color="#dbeeff" />
      <pointLight position={[0, 0.2, 2.4]} intensity={18} color="#f4fbff" />
      <OrbitalCore />
      <FloatingWindow position={[-1.8, 0.8, -0.4]} rotation={[-0.16, 0.5, -0.08]} scale={1.1} />
      <FloatingWindow position={[1.7, -0.35, -0.7]} rotation={[0.1, -0.52, 0.09]} scale={0.95} />
      <FloatingWindow position={[0.25, -1.45, -1.1]} rotation={[0.22, -0.08, 0.14]} scale={0.68} />
      <GlassOrb position={[-3.3, -1.2, 0.5]} scale={0.35} />
      <GlassOrb position={[3.1, 1.35, -0.1]} scale={0.28} />
      <Sparkles count={70} size={2.2} speed={0.25} opacity={0.45} color="#eef7ff" scale={[12, 7, 8]} />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
    </>
  );
}

export function CyberScene() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0.2, 6], fov: 38 }} dpr={[1, 1.5]} gl={{ antialias: true }}>
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,rgba(4,8,18,0.28)_58%,rgba(4,8,18,0.78)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,18,0.16),transparent_20%,transparent_70%,rgba(4,8,18,0.76)_100%)]" />
      <div className="pointer-events-none absolute inset-0">
        <div className="ambient-line absolute left-[8%] top-[24%] h-px w-40 opacity-70" />
        <div className="ambient-line absolute right-[10%] top-[34%] h-px w-24 opacity-45" />
        <div className="absolute left-[14%] bottom-[18%] h-28 w-28 rounded-full border border-white/8 bg-white/6 blur-3xl" />
      </div>
    </div>
  );
}
