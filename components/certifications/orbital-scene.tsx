"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type OrbitalSceneProps = {
  reducedMotion: boolean;
};

function createPlanetMaps() {
  const width = 512;
  const height = 256;
  const colorData = new Uint8Array(width * height * 4);
  const bumpData = new Uint8Array(width * height * 4);

  const smoothNoise = (x: number, y: number, scale: number) => {
    const a = Math.sin(x * scale * 1.7 + Math.sin(y * scale * 0.8) * 1.4);
    const b = Math.cos(y * scale * 1.25 - Math.sin(x * scale * 0.6));
    const c = Math.sin((x + y) * scale * 0.55 + Math.cos(y * scale));
    return (a * 0.42 + b * 0.34 + c * 0.24 + 1) * 0.5;
  };

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const u = x / width;
      const v = y / height;
      const broad = smoothNoise(u, v, 8);
      const medium = smoothNoise(u, v, 23);
      const fine = smoothNoise(u, v, 61);
      const value = broad * 0.58 + medium * 0.29 + fine * 0.13;
      const index = (y * width + x) * 4;

      const ridge = Math.max(0, value - 0.53);
      const shadow = Math.max(0, 0.48 - value);
      colorData[index] = Math.min(255, 10 + ridge * 42 + medium * 12);
      colorData[index + 1] = Math.min(255, 39 + ridge * 92 + medium * 26 - shadow * 14);
      colorData[index + 2] = Math.min(255, 68 + ridge * 118 + fine * 36);
      colorData[index + 3] = 255;

      const bump = Math.round(value * 255);
      bumpData[index] = bump;
      bumpData[index + 1] = bump;
      bumpData[index + 2] = bump;
      bumpData[index + 3] = 255;
    }
  }

  const color = new THREE.DataTexture(colorData, width, height, THREE.RGBAFormat);
  color.colorSpace = THREE.SRGBColorSpace;
  color.wrapS = THREE.RepeatWrapping;
  color.wrapT = THREE.ClampToEdgeWrapping;
  color.anisotropy = 4;
  color.needsUpdate = true;

  const bump = new THREE.DataTexture(bumpData, width, height, THREE.RGBAFormat);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.ClampToEdgeWrapping;
  bump.needsUpdate = true;

  return { color, bump };
}

function StarField({ count = 260 }: { count?: number }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    let seed = 918273;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let index = 0; index < count; index += 1) {
      const radius = 6 + random() * 8;
      const theta = random() * Math.PI * 2;
      values[index * 3] = Math.cos(theta) * radius;
      values[index * 3 + 1] = (random() - 0.5) * 9;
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
        color="#c1e2fa"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.66}
        depthWrite={false}
      />
    </points>
  );
}

function OrbitalBody({ reducedMotion }: OrbitalSceneProps) {
  const body = useRef<THREE.Group>(null);
  const moonOrbit = useRef<THREE.Group>(null);
  const ringGroup = useRef<THREE.Group>(null);
  const maps = useMemo(() => createPlanetMaps(), []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (body.current) body.current.rotation.y += delta * 0.028;
    if (moonOrbit.current) moonOrbit.current.rotation.z += delta * 0.055;
    if (ringGroup.current) ringGroup.current.rotation.z -= delta * 0.009;
  });

  return (
    <group position={[-0.22, -0.04, 0]}>
      <group ref={body}>
        <mesh>
          <sphereGeometry args={[1.58, 96, 96]} />
          <meshStandardMaterial
            map={maps.color}
            bumpMap={maps.bump}
            bumpScale={0.055}
            roughness={0.94}
            metalness={0.04}
          />
        </mesh>

        <mesh scale={1.018}>
          <sphereGeometry args={[1.58, 72, 72]} />
          <meshBasicMaterial
            color="#55b9ed"
            transparent
            opacity={0.075}
            side={THREE.BackSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <mesh position={[-0.52, 0.82, 1.12]} scale={[0.58, 0.18, 0.08]}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshBasicMaterial color="#b6e8ff" transparent opacity={0.09} />
        </mesh>
      </group>

      <group ref={ringGroup} rotation={[1.12, 0.22, -0.3]}>
        <mesh>
          <torusGeometry args={[2.12, 0.035, 8, 200]} />
          <meshBasicMaterial color="#75bfe8" transparent opacity={0.18} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.12, 0.006, 6, 200]} />
          <meshBasicMaterial color="#c5eaff" transparent opacity={0.62} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.42, 0.004, 6, 200]} />
          <meshBasicMaterial color="#5d9ecb" transparent opacity={0.25} />
        </mesh>
      </group>

      <group ref={moonOrbit} rotation={[0.38, 0.2, 0.15]}>
        <mesh position={[2.88, 0, 0]}>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshStandardMaterial
            color="#a9cddd"
            roughness={0.72}
            metalness={0.12}
            emissive="#17354d"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh position={[-3.18, 0.18, -0.3]}>
          <sphereGeometry args={[0.065, 20, 20]} />
          <meshStandardMaterial color="#719db8" roughness={0.82} />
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
      <ambientLight intensity={0.32} color="#8db8d9" />
      <directionalLight
        position={[-4, 4, 6]}
        intensity={2.65}
        color="#c2eaff"
      />
      <directionalLight
        position={[4, -2, -5]}
        intensity={0.5}
        color="#244f9a"
      />
      <pointLight position={[3, -2, 2]} intensity={28} distance={9} color="#258bd0" />
      <pointLight position={[-4, 1, -3]} intensity={15} distance={8} color="#3152a0" />
      <StarField />
      <OrbitalBody reducedMotion={reducedMotion} />
    </>
  );
}

export default function OrbitalScene({ reducedMotion }: OrbitalSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.2], fov: 37, near: 0.1, far: 40 }}
      dpr={[1, 1.25]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
      aria-label="A three-dimensional orbital environment"
    >
      <Scene reducedMotion={reducedMotion} />
    </Canvas>
  );
}
