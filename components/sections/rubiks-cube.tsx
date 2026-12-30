"use client";

function CubeFallback({ reducedMotion }: { reducedMotion: boolean }) {
  const faces = [
    "translateZ(75px)",
    "rotateY(180deg) translateZ(75px)",
    "rotateY(90deg) translateZ(75px)",
    "rotateY(-90deg) translateZ(75px)",
    "rotateX(90deg) translateZ(75px)",
    "rotateX(-90deg) translateZ(75px)",
  ];

  return (
    <div className="absolute inset-0 grid place-items-center" aria-label="Animated blue 3D cube">
      <div className="relative h-[150px] w-[150px] [perspective:700px] sm:h-[170px] sm:w-[170px]">
        <div
          className={`absolute inset-0 [transform-style:preserve-3d] ${reducedMotion ? "" : "animate-[cube-fallback-spin_12s_linear_infinite]"}`}
          style={{ transform: "rotateX(-22deg) rotateY(-28deg)" }}
        >
          {faces.map((transform, face) => (
            <div
              key={face}
              className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[3px] border border-cyan-100/80 bg-[#031521]/95 p-[4px] shadow-[0_0_28px_rgba(34,211,238,.3),inset_0_0_24px_rgba(34,211,238,.2)]"
              style={{ transform, backfaceVisibility: "hidden" }}
            >
              {Array.from({ length: 9 }, (_, index) => (
                <span
                  key={index}
                  className="rounded-[3px] border border-cyan-100/70 bg-[linear-gradient(145deg,rgba(103,232,249,.75),rgba(8,145,178,.38)_48%,rgba(1,12,23,.98))] shadow-[inset_0_0_12px_rgba(103,232,249,.35),0_0_8px_rgba(34,211,238,.3)]"
                />
              ))}
            </div>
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
      <CubeFallback reducedMotion={reducedMotion} />
    </div>
  );
}
