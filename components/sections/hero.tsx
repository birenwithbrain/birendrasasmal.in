"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, UserRound } from "lucide-react";

type CubeLayer = { x: number; turns: number[]; delay: number };

const solveSequence: CubeLayer[] = [
  { x: -1, turns: [0, -90, -90, 0], delay: 0 },
  { x: 0, turns: [0, 0, 90, 0], delay: 0.35 },
  { x: 1, turns: [0, 90, 90, 0], delay: 0.7 },
];

function Cubie() {
  const faceClass =
    "absolute inset-0 border border-cyan-200/80 bg-[linear-gradient(145deg,rgba(10,65,78,.9),rgba(1,12,23,.98))] shadow-[inset_0_0_16px_rgba(34,211,238,.2),0_0_7px_rgba(34,211,238,.22)]";
  return (
    <div className="absolute h-12 w-12 [transform-style:preserve-3d]">
      <div className={faceClass} style={{ transform: "translateZ(24px)" }} />
      <div className={faceClass} style={{ transform: "rotateY(180deg) translateZ(24px)" }} />
      <div className={faceClass} style={{ transform: "rotateY(90deg) translateZ(24px)" }} />
      <div className={faceClass} style={{ transform: "rotateY(-90deg) translateZ(24px)" }} />
      <div className={faceClass} style={{ transform: "rotateX(90deg) translateZ(24px)" }} />
      <div className={faceClass} style={{ transform: "rotateX(-90deg) translateZ(24px)" }} />
    </div>
  );
}

function GlassSculpture({ reduceMotion }: { reduceMotion: boolean }) {
  const [solved, setSolved] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setSolved(true);
      return;
    }
    const solveTimer = window.setTimeout(() => setSolved(true), 4200);
    const resetTimer = window.setTimeout(() => {
      setSolved(false);
      setCycle((value) => value + 1);
    }, 9000);
    const loop = window.setInterval(() => {
      setSolved(false);
      setCycle((value) => value + 1);
    }, 12500);
    return () => {
      window.clearTimeout(solveTimer);
      window.clearTimeout(resetTimer);
      window.clearInterval(loop);
    };
  }, [reduceMotion, cycle]);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[650px] items-center justify-center" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-cyan-400/35 blur-[100px]" />
      <div className="absolute inset-[24%] rounded-full bg-teal-300/25 blur-[65px]" />
      <div className="absolute h-[78%] w-[78%] rounded-full border border-cyan-300/15 shadow-[0_0_65px_rgba(34,211,238,.14)]" />
      <motion.div
        className="relative z-10 h-36 w-36 [perspective:900px] sm:h-48 sm:w-48"
        animate={reduceMotion ? undefined : { rotateY: [-28, -28, 332, 692], rotateX: [-18, -18, -18, -18] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear", times: [0, 0.2, 0.6, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {solveSequence.map((layer) => (
            <motion.div
              key={layer.x}
              className="absolute left-1/3 top-0 h-full w-12 [transform-style:preserve-3d]"
              style={{ transform: `translateX(${layer.x * 48}px)`, transformOrigin: "center center" }}
              animate={reduceMotion ? undefined : { rotateX: solved ? 0 : [0, layer.turns[1], layer.turns[2], 0] }}
              transition={{ duration: solved ? 0.8 : 4.2, delay: solved ? 0 : layer.delay, ease: [0.65, 0, 0.35, 1] }}
            >
              {[-1, 0, 1].flatMap((y) =>
                [-1, 0, 1].map((z) => (
                  <div
                    key={`${y}-${z}`}
                    className="absolute left-0 top-1/3"
                    style={{ transform: `translate3d(0, ${y * 48}px, ${z * 48}px)` }}
                  >
                    <Cubie />
                  </div>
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
      <motion.div
        className="absolute right-[1%] top-[14%] rounded-full border border-cyan-100/20 bg-[#071522]/80 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/80 shadow-lg backdrop-blur-md"
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        {solved ? "SEQUENCE / SOLVED" : "SEQUENCE / ACTIVE"}
      </motion.div>
      <motion.div
        className="absolute bottom-[10%] left-[1%] rounded-full border border-white/10 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/80 shadow-lg backdrop-blur-md"
        animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        LIGHT / IN MOTION
      </motion.div>
    </div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate h-[calc(100svh-76px)] min-h-[620px] overflow-hidden bg-[#020a12] font-sans text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[url('/images/hero-background.webp')] bg-cover bg-center"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#020a12]/25 via-transparent to-transparent" />

      <div className="relative mx-auto grid h-full min-h-0 max-w-[1536px] items-center gap-0 px-6 py-8 sm:px-10 lg:grid-cols-[0.92fr_1.08fr] lg:px-20 lg:py-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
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
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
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
