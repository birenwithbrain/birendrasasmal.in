"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, UserRound } from "lucide-react";

const RubiksCube = dynamic(
  () => import("./rubiks-cube").then((module) => module.RubiksCube),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto aspect-square w-full max-w-[620px]" aria-hidden="true" />
    ),
  },
);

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
          <div className="relative mx-auto w-full max-w-[500px]">
            <RubiksCube reducedMotion={Boolean(reduceMotion)} />
            <div className="pointer-events-none absolute right-[1%] top-[14%] z-20 rounded-full border border-cyan-100/20 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/80 shadow-lg backdrop-blur-md">
              CUBE / {reduceMotion ? "SOLVED" : "SEQUENCE"}
            </div>
            <div className="pointer-events-none absolute bottom-[10%] left-[1%] z-20 rounded-full border border-white/10 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/80 shadow-lg backdrop-blur-md">
              27 CUBIES / 3D MOTION
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-5 right-7 z-20 hidden items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-slate-400/60 md:flex">
        SCROLL TO EXPLORE <ArrowDown className="h-3.5 w-3.5 text-sky-300/80" />
      </div>
    </section>
  );
}
