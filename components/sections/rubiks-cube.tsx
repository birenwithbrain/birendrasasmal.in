"use client";

export function RubiksCube({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <div className="relative mx-auto aspect-square min-h-[300px] w-full max-w-[430px] sm:min-h-[340px] sm:max-w-[470px] lg:min-h-[380px] lg:max-w-[500px]">
      <div className="pointer-events-none absolute inset-[9%] rounded-full bg-cyan-400/35 blur-[90px]" />
      <div className="pointer-events-none absolute inset-[22%] rounded-full bg-teal-300/30 blur-[70px]" />
      <video
        className="absolute inset-0 h-full w-full object-contain"
        autoPlay={!reducedMotion}
        loop={!reducedMotion}
        muted
        playsInline
        preload="auto"
        aria-label="Blue metallic Rubik's cube scrambling and solving animation"
      >
        <source src="/videos/hero-cube.webm" type="video/webm" />
      </video>
      <div className="pointer-events-none absolute right-[1%] top-[14%] rounded-full border border-cyan-100/20 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/80 shadow-lg backdrop-blur-md">
        CUBE / {reducedMotion ? "SOLVED" : "SEQUENCE"}
      </div>
      <div className="pointer-events-none absolute bottom-[10%] left-[1%] rounded-full border border-white/10 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/80 shadow-lg backdrop-blur-md">
        27 CUBIES / 3D MOTION
      </div>
    </div>
  );
}
