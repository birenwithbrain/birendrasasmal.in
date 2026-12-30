"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import {
  BoxGeometry,
  Color,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Vector3,
} from "three";

type Axis = "x" | "y" | "z";
type Turn = { axis: Axis; layer: number; direction: 1 | -1 };

const SPACING = 1.035;
const TURN_DURATION = 0.32;
const SCRAMBLE: Turn[] = [
  { axis: "x", layer: 1, direction: 1 },
  { axis: "y", layer: -1, direction: -1 },
  { axis: "z", layer: 1, direction: 1 },
  { axis: "x", layer: 0, direction: -1 },
  { axis: "y", layer: 1, direction: 1 },
  { axis: "z", layer: -1, direction: -1 },
  { axis: "x", layer: -1, direction: 1 },
  { axis: "y", layer: 0, direction: -1 },
];

function makeMaterials(x: number, y: number, z: number) {
  const dark = new MeshPhysicalMaterial({
    color: "#061521",
    metalness: 0.72,
    roughness: 0.24,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    emissive: new Color("#062c3a"),
    emissiveIntensity: 0.58,
  });
  const sticker = (color: string) =>
    new MeshPhysicalMaterial({
      color,
      metalness: 0.34,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: new Color(color),
      emissiveIntensity: 0.72,
    });

  return [
    x === 1 ? sticker("#48e5f2") : dark,
    x === -1 ? sticker("#159dbd") : dark,
    y === 1 ? sticker("#a0f6ff") : dark,
    y === -1 ? sticker("#087f9f") : dark,
    z === 1 ? sticker("#35cce5") : dark,
    z === -1 ? sticker("#0b6688") : dark,
  ];
}

function CubeFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-label="Glowing 3D cube">
      <div className="relative h-[150px] w-[150px] [perspective:700px] sm:h-[170px] sm:w-[170px]">
        <div className="absolute inset-0 [transform-style:preserve-3d] animate-[cube-fallback-spin_12s_linear_infinite]">
          {[
            "translateZ(75px)",
            "rotateY(180deg) translateZ(75px)",
            "rotateY(90deg) translateZ(75px)",
            "rotateY(-90deg) translateZ(75px)",
            "rotateX(90deg) translateZ(75px)",
            "rotateX(-90deg) translateZ(75px)",
          ].map((transform, face) => (
            <div
              key={face}
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[3px] border border-cyan-200/70 bg-[#031521] p-[4px] shadow-[0_0_28px_rgba(34,211,238,.3),inset_0_0_24px_rgba(34,211,238,.2)]"
              style={{ transform, backfaceVisibility: "hidden" }}
            >
              {Array.from({ length: 9 }, (_, index) => (
                <span
                  key={index}
                  className="rounded-[3px] border border-cyan-200/70 bg-[linear-gradient(145deg,rgba(103,232,249,.75),rgba(8,145,178,.38)_48%,rgba(1,12,23,.98))] shadow-[inset_0_0_12px_rgba(103,232,249,.35),0_0_8px_rgba(34,211,238,.3)]"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CubeScene({ reducedMotion, onReady }: { reducedMotion: boolean; onReady: () => void }) {
  const root = useRef<Group>(null);
  const activePivot = useRef<Group | null>(null);
  const cubies = useRef<Mesh[]>([]);
  const turnIndex = useRef(0);
  const turnStarted = useRef(0);
  const pauseUntil = useRef(0);
  const currentTurn = useRef<Turn | null>(null);
  const readyNotified = useRef(false);

  useEffect(() => {
    const group = root.current;
    if (!group) return;

    const pieces: Mesh[] = [];
    const geometry = new BoxGeometry(0.94, 0.94, 0.94);
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          const cubie = new Mesh(geometry, makeMaterials(x, y, z));
          cubie.position.set(x * SPACING, y * SPACING, z * SPACING);
          cubie.userData.grid = new Vector3(x, y, z);
          group.add(cubie);
          pieces.push(cubie);
        }
      }
    }
    cubies.current = pieces;

    return () => {
      pieces.forEach((piece) => {
        group.remove(piece);
        if (Array.isArray(piece.material)) {
          piece.material.forEach((material) => material.dispose());
        }
      });
      geometry.dispose();
      cubies.current = [];
    };
  }, []);

  useFrame((state, delta) => {
    const group = root.current;
    if (!group) return;

    if (!reducedMotion) {
      group.rotation.y += delta * 0.2;
      group.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.07;
      group.rotation.x = -0.28 + Math.sin(state.clock.elapsedTime * 0.22) * 0.025;
    }

    if (cubies.current.length === 27 && !readyNotified.current) {
      readyNotified.current = true;
      onReady();
    }

    if (reducedMotion || cubies.current.length !== 27) return;

    if (!currentTurn.current) {
      const sequenceLength = SCRAMBLE.length * 2;
      if (turnIndex.current >= sequenceLength) {
        turnIndex.current = 0;
        pauseUntil.current = state.clock.elapsedTime + 1.4;
      }
      if (state.clock.elapsedTime < pauseUntil.current) return;
      const isSolving = turnIndex.current >= SCRAMBLE.length;
      const moveIndex = isSolving
        ? sequenceLength - 1 - turnIndex.current
        : turnIndex.current;
      const base = SCRAMBLE[moveIndex];
      const turn: Turn = {
        ...base,
        direction: (isSolving ? -base.direction : base.direction) as 1 | -1,
      };
      const pivot = new Group();
      group.add(pivot);
      const selected = cubies.current.filter((piece) => {
        const grid = piece.userData.grid as Vector3;
        const coordinate =
          turn.axis === "x" ? grid.x : turn.axis === "y" ? grid.y : grid.z;
        return Math.round(coordinate) === turn.layer;
      });
      selected.forEach((piece) => pivot.attach(piece));
      activePivot.current = pivot;
      currentTurn.current = turn;
      turnStarted.current = state.clock.elapsedTime;
      return;
    }

    const turn = currentTurn.current;
    const pivot = activePivot.current;
    if (!turn || !pivot) return;

    const elapsed = state.clock.elapsedTime - turnStarted.current;
    const progress = Math.min(elapsed / TURN_DURATION, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const angle = (Math.PI / 2) * turn.direction * eased;
    pivot.rotation.set(0, 0, 0);
    pivot.rotation[turn.axis] = angle;

    if (progress >= 1) {
      const selected = [...pivot.children] as Mesh[];
      selected.forEach((piece) => {
        group.attach(piece);
        piece.position.set(
          Math.round(piece.position.x / SPACING) * SPACING,
          Math.round(piece.position.y / SPACING) * SPACING,
          Math.round(piece.position.z / SPACING) * SPACING,
        );
        (piece.userData.grid as Vector3).set(
          Math.round(piece.position.x / SPACING),
          Math.round(piece.position.y / SPACING),
          Math.round(piece.position.z / SPACING),
        );
      });
      group.remove(pivot);
      activePivot.current = null;
      currentTurn.current = null;
      turnIndex.current += 1;
    }
  });

  return (
    <group ref={root}>
      <mesh position={[0, 0, 0]} visible={false}>
        <boxGeometry args={[0.01, 0.01, 0.01]} />
        <meshBasicMaterial />
      </mesh>
    </group>
  );
}

export function RubiksCube({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [rendererReady, setRendererReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);

    canvas.addEventListener("webglcontextlost", handleContextLost, false);
    canvas.addEventListener("webglcontextrestored", handleContextRestored, false);

    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, []);

  return (
    <div className="relative mx-auto aspect-square min-h-[300px] w-full max-w-[430px] sm:min-h-[340px] sm:max-w-[470px] lg:min-h-[380px] lg:max-w-[500px]">
      <div className="pointer-events-none absolute inset-[9%] rounded-full bg-cyan-400/35 blur-[90px]" />
      <div className="pointer-events-none absolute inset-[22%] rounded-full bg-teal-300/30 blur-[70px]" />
      <div
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 ${sceneReady && rendererReady && !contextLost ? "opacity-0" : "opacity-100"}`}
        aria-hidden="true"
      >
        <CubeFallback />
      </div>
      <Canvas
        ref={canvasRef}
        fallback={<CubeFallback />}
        camera={{ position: [6.2, 5.1, 7.1], fov: 36 }}
        dpr={1}
        gl={{ alpha: true, antialias: false, powerPreference: "default" }}
        className="!absolute inset-0 h-full w-full"
        onCreated={({ gl }) => {
          gl.setClearColor("#020a12", 0);
          setRendererReady(true);
        }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[5, 7, 6]} intensity={3.2} color="#d8faff" />
        <pointLight position={[-4, 1, 3]} intensity={32} distance={12} color="#18c9f2" />
        <pointLight position={[3, -3, -4]} intensity={24} distance={10} color="#087eae" />
        <CubeScene reducedMotion={reducedMotion} onReady={() => setSceneReady(true)} />
      </Canvas>
      <div className="pointer-events-none absolute right-[1%] top-[14%] rounded-full border border-cyan-100/20 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/80 shadow-lg backdrop-blur-md">
        CUBE / {reducedMotion ? "SOLVED" : "SEQUENCE"}
      </div>
      <div className="pointer-events-none absolute bottom-[10%] left-[1%] rounded-full border border-white/10 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/80 shadow-lg backdrop-blur-md">
        27 CUBIES / 3D MOTION
      </div>
    </div>
  );
}
