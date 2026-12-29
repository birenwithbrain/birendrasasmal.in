"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, UserRound } from "lucide-react";

const CUBIE = 46;
const CUBE_OFFSET = 48;

function Cubie({ x, y, z }: { x: number; y: number; z: number }) {
  const faceBase =
    "absolute inset-0 overflow-hidden rounded-[4px] border border-cyan-200/80 bg-[#031521] shadow-[inset_0_0_14px_rgba(34,211,238,.22),0_0_9px_rgba(34,211,238,.28)]";
  const facelet = (
    <span className="absolute inset-[4px] rounded-[3px] border border-cyan-200/80 bg-[linear-gradient(145deg,rgba(103,232,249,.5),rgba(8,145,178,.24)_38%,rgba(1,12,23,.98))] shadow-[inset_0_0_14px_rgba(103,232,249,.28),0_0_12px_rgba(34,211,238,.25)]" />
  );
  return (
    <div
      className="absolute h-[46px] w-[46px] [transform-style:preserve-3d]"
      style={{ transform: `translate3d(${x * CUBE_OFFSET - 23}px,${y * CUBE_OFFSET - 23}px,${z * CUBE_OFFSET - 23}px)` }}
    >
      {x === 1 && <div className={faceBase} style={{ transform: "translateX(24px) rotateY(90deg)" }}>{facelet}</div>}
      {x === -1 && <div className={faceBase} style={{ transform: "translateX(-24px) rotateY(-90deg)" }}>{facelet}</div>}
      {y === 1 && <div className={faceBase} style={{ transform: "translateY(-24px) rotateX(90deg)" }}>{facelet}</div>}
      {y === -1 && <div className={faceBase} style={{ transform: "translateY(24px) rotateX(-90deg)" }}>{facelet}</div>}
      {z === 1 && <div className={faceBase} style={{ transform: "translateZ(24px)" }}>{facelet}</div>}
      {z === -1 && <div className={faceBase} style={{ transform: "translateZ(-24px) rotateY(180deg)" }}>{facelet}</div>}
    </div>
  );
}

function GlassSculpture({ reduceMotion }: { reduceMotion: boolean }) {
  const [solved, setSolved] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setSolved(true);
      return;
    }
    const solve = window.setTimeout(() => setSolved(true), 5200);
    const reset = window.setTimeout(() => {
      setSolved(false);
      setPhase((value) => value + 1);
    }, 9500);
    const loop = window.setInterval(() => {
      setSolved(false);
      setPhase((value) => value + 1);
    }, 14500);
    return () => {
      window.clearTimeout(solve);
      window.clearTimeout(reset);
      window.clearInterval(loop);
    };
  }, [reduceMotion, phase]);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[620px] items-center justify-center" aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full bg-cyan-400/30 blur-[100px]" />
      <div className="absolute inset-[20%] rounded-full bg-teal-300/25 blur-[70px]" />
      <motion.div
        className="relative h-[144px] w-[144px] sm:h-[192px] sm:w-[192px] [transform-style:preserve-3d]"
        style={{ transformStyle: "preserve-3d", perspective: "1100px" }}
        animate={reduceMotion ? undefined : { rotateX: -22, rotateY: [28, 388, 748] }}
        transition={{ rotateY: { duration: 24, repeat: Infinity, ease: "linear" } }}
      >
        <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]">
          {[-1, 0, 1].map((x, layerIndex) => (
            <motion.div
              key={x}
              className="absolute left-0 top-0 h-0 w-0 [transform-style:preserve-3d]"
              style={{ transform: `translateX(${x * CUBE_OFFSET}px)`, transformOrigin: "center center" }}
              animate={
                reduceMotion
                  ? undefined
                  : solved
                    ? { rotateY: 0 }
                    : { rotateY: layerIndex === 0 ? [0, 90, 90, 0] : layerIndex === 1 ? [0, 0, -90, 0] : [0, -90, -90, 0] }
              }
              transition={{ duration: solved ? 0.9 : 5.2, delay: solved ? 0 : layerIndex * 0.28, ease: [0.65, 0, 0.35, 1] }}
            >
              {[-1, 0, 1].flatMap((y) =>
                [-1, 0, 1].map((z) => (
                  <Cubie key={`${y},${z}`} x={0} y={y} z={z} />
                )),
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
      <motion.div
        className="absolute inset-[7%] rounded-full border border-teal-200/20"
        style={{ transform: "rotateX(68deg) rotateZ(22deg)" }}
        animate={reduceMotion ? undefined : { rotateZ: [22, 382] }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute right-[1%] top-[14%] rounded-full border border-cyan-100/20 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/80 shadow-lg backdrop-blur-md">
        {solved ? "SEQUENCE / SOLVED" : "SEQUENCE / ACTIVE"}
      </div>
      <div className="absolute bottom-[10%] left-[1%] rounded-full border border-white/10 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/80 shadow-lg backdrop-blur-md">
        LIGHT / IN MOTION
      </div>
    </div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#020a12] font-sans text-white lg:h-[calc(100svh-76px)] lg:min-h-[620px]">
      <div
        className="pointer-events-none absolute inset-0 bg-[url('/images/hero-background.webp')] bg-cover bg-center"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020a12]/25 via-transparent to-transparent" />

      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1536px] items-center gap-8 px-6 py-12 sm:px-10 lg:h-full lg:min-h-0 lg:grid-cols-[0.92fr_1.08fr] lg:gap-0 lg:px-20 lg:py-8">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 max-w-[620px]"
        >
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.035] px-4 py-2.5 text-xs text-slate-200 shadow-[0_0_28px_rgba(148,163,184,0.04)] backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-30" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>
            Available for opportunities
          </div>

          <h1 className="text-[clamp(4.2rem,8.2vw,7.5rem)] font-bold leading-[0.86] tracking-[-0.075em]">
            <span className="block text-slate-50">Birendra</span>
            <span className="mt-2 block bg-gradient-to-r from-sky-300 via-blue-400 to-blue-500 bg-clip-text text-transparent">
              Sasmal
            </span>
          </h1>

          <p className="mt-7 text-[clamp(1rem,2vw,1.45rem)] font-medium tracking-[0.22em] text-slate-100/90">
            Cloud <span className="px-1 text-sky-300">·</span> DevOps <span className="px-1 text-sky-300">·</span> Automation
          </p>
          <div className="mt-7 h-px w-24 bg-gradient-to-r from-sky-400 to-blue-500 shadow-[0_0_14px_rgba(56,189,248,0.55)]" />
          <p className="mt-6 max-w-[440px] text-base leading-[1.55] text-slate-300/75 sm:text-lg">
            Building reliable cloud infrastructure
            <br className="hidden sm:block" /> and thoughtful automation.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="group inline-flex min-h-[54px] items-center gap-4 rounded-full border border-sky-400/90 bg-sky-400/[0.06] px-8 text-sm font-medium text-white shadow-[inset_0_0_18px_rgba(56,189,248,0.05),0_0_20px_rgba(14,165,233,0.08)] transition-all hover:bg-sky-400/15 hover:shadow-[0_0_28px_rgba(14,165,233,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020a12]"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="group inline-flex min-h-[54px] items-center gap-3 rounded-full border border-white/15 bg-white/[0.025] px-8 text-sm font-medium text-white/90 transition-colors hover:border-white/35 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020a12]"
            >
              About Me
              <UserRound className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-0 lg:-ml-12"
        >
          <GlassSculpture reduceMotion={Boolean(reduceMotion)} />
        </motion.div>
      </div>

      <div className="absolute bottom-5 right-7 z-20 hidden items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-slate-400/60 md:flex">
        SCROLL TO EXPLORE <ArrowDown className="h-3.5 w-3.5 text-sky-300/80" />
      </div>
    </section>
  );
}
