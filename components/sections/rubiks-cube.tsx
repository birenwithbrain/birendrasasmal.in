"use client";

const FACE_TRANSFORMS = [
  "translateZ(90px)",
  "rotateY(180deg) translateZ(90px)",
  "rotateY(90deg) translateZ(90px)",
  "rotateY(-90deg) translateZ(90px)",
  "rotateX(90deg) translateZ(90px)",
  "rotateX(-90deg) translateZ(90px)",
];

const FACE_TONES = [
  "from-cyan-200/90 via-cyan-400/75 to-cyan-700/80",
  "from-sky-200/90 via-sky-400/75 to-blue-800/80",
  "from-teal-100/90 via-cyan-300/75 to-cyan-700/80",
  "from-blue-200/90 via-sky-400/75 to-blue-900/80",
  "from-cyan-100/90 via-teal-300/75 to-teal-800/80",
  "from-sky-300/90 via-blue-400/75 to-slate-900/80",
];

function CubeFace({ face }: { face: number }) {
  return (
    <div
      className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[5px] border border-cyan-100/70 bg-[#031521] p-[6px] shadow-[inset_0_0_28px_rgba(34,211,238,.24),0_0_22px_rgba(34,211,238,.18)]"
      style={{
        transform: FACE_TRANSFORMS[face],
        backfaceVisibility: "hidden",
      }}
    >
      {Array.from({ length: 9 }, (_, index) => (
        <span
          key={index}
          className={`rounded-[5px] border border-cyan-100/50 bg-gradient-to-br ${FACE_TONES[face]} shadow-[inset_0_0_12px_rgba(207,250,254,.32),0_0_9px_rgba(34,211,238,.28)]`}
          style={{ opacity: 0.72 + ((index + face) % 3) * 0.12 }}
        />
      ))}
    </div>
  );
}

function CubeVisual() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-label="Animated blue 3D cube">
      <div className="relative h-[180px] w-[180px] [perspective:900px] sm:h-[200px] sm:w-[200px]">
        <div className="absolute inset-0 [transform-style:preserve-3d] [animation:cube-fallback-spin_14s_linear_infinite]">
          {FACE_TRANSFORMS.map((_, face) => (
            <CubeFace key={face} face={face} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RubiksCube({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <div className="relative mx-auto aspect-square min-h-[300px] w-full max-w-[430px] sm:min-h-[340px] sm:max-w-[470px] lg:min-h-[380px] lg:max-w-[500px]">
      <div className="pointer-events-none absolute inset-[9%] rounded-full bg-cyan-400/35 blur-[90px]" />
      <div className="pointer-events-none absolute inset-[22%] rounded-full bg-teal-300/30 blur-[70px]" />
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className={reducedMotion ? "" : "[animation:cube-float_5s_ease-in-out_infinite]"}>
          <CubeVisual />
        </div>
      </div>
      <div className="pointer-events-none absolute right-[1%] top-[14%] rounded-full border border-cyan-100/20 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/80 shadow-lg backdrop-blur-md">
        CUBE / {reducedMotion ? "STATIC" : "ROTATION"}
      </div>
      <div className="pointer-events-none absolute bottom-[10%] left-[1%] rounded-full border border-white/10 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/80 shadow-lg backdrop-blur-md">
        27 CUBIES / 3D MOTION
      </div>
    </div>
  );
}
