"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type OrbitalSceneProps = {
  reducedMotion: boolean;
};

function StarField({ count = 320 }: { count?: number }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    let seed = 918273;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let index = 0; index < count; index += 1) {
      const radius = 5.5 + random() * 8;
      const theta = random() * Math.PI * 2;
      const vertical = (random() - 0.5) * 9;
      values[index * 3] = Math.cos(theta) * radius;
      values[index * 3 + 1] = vertical;
      values[index * 3 + 2] = Math.sin(theta) * radius - 2;
    }

    return values;
  }, [count]);

  const geometry = useMemo(() => {
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return result;
  }, [positions]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        color="#b8d9f5"
        size={0.026}
        sizeAttenuation
        transparent
        opacity={0.72}
        depthWrite={false}
      />
    </points>
  );
}

function OrbitalBody({ reducedMotion }: OrbitalSceneProps) {
  const body = useRef<THREE.Group>(null);
  const moonOrbit = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (body.current) body.current.rotation.y += delta * 0.035;
    if (moonOrbit.current) moonOrbit.current.rotation.z += delta * 0.075;
    if (halo.current) halo.current.rotation.z -= delta * 0.018;
  });

  return (
    <group position={[-0.25, -0.04, 0]}>
      <group ref={body}>
        <mesh>
          <sphereGeometry args={[1.48, 72, 72]} />
          <meshStandardMaterial
            color="#164d79"
            roughness={0.88}
            metalness={0.12}
          />
        </mesh>

        <mesh scale={1.012}>
          <sphereGeometry args={[1.48, 72, 72]} />
          <meshBasicMaterial
            color="#4ca6d9"
            transparent
            opacity={0.055}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh position={[-0.48, 0.66, 1.03]} scale={[0.62, 0.24, 0.12]}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshBasicMaterial color="#9bdcff" transparent opacity={0.12} />
        </mesh>
      </group>

      <mesh ref={halo} rotation={[1.12, 0.22, -0.3]}>
        <torusGeometry args={[2.02, 0.012, 8, 180]} />
        <meshBasicMaterial color="#83c9ed" transparent opacity={0.32} />
      </mesh>

      <mesh rotation={[1.12, 0.22, -0.3]}>
        <torusGeometry args={[2.02, 0.003, 6, 180]} />
        <meshBasicMaterial color="#c3eaff" transparent opacity={0.5} />
      </mesh>

      <group ref={moonOrbit} rotation={[0.38, 0.2, 0.15]}>
        <mesh position={[2.75, 0, 0]}>
          <sphereGeometry args={[0.19, 32, 32]} />
          <meshStandardMaterial
            color="#a4c9df"
            roughness={0.7}
            metalness={0.18}
            emissive="#16334c"
            emissiveIntensity={0.45}
          />
        </mesh>
        <mesh position={[-3.05, 0.18, -0.3]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshStandardMaterial color="#6b9fc1" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

function Scene({ reducedMotion }: OrbitalSceneProps) {
  return (
    <>
      <color attach="background" args={["#050b18"]} />
      <fog attach="fog" args={["#050b18", 11, 22]} />
      <ambientLight intensity={0.48} color="#8db8d9" />
      <directionalLight
        position={[-4, 4, 6]}
        intensity={2.25}
        color="#b9e4ff"
      />
      <pointLight position={[3, -2, 2]} intensity={34} distance={9} color="#258bd0" />
      <pointLight position={[-4, 1, -3]} intensity={18} distance={8} color="#3152a0" />
      <StarField />
      <OrbitalBody reducedMotion={reducedMotion} />
    </>
  );
}

export default function OrbitalScene({ reducedMotion }: OrbitalSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.2], fov: 37, near: 0.1, far: 40 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
      aria-label="A three-dimensional orbital environment"
    >
      <Scene reducedMotion={reducedMotion} />
    </Canvas>
  );
}
