"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, UserRound } from "lucide-react";

import { RubiksCube } from "./rubiks-cube";

const portraitFrame = "polygon(14% 0%, 100% 0%, 86% 100%, 0% 100%)";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#020a12] font-sans text-white lg:h-[calc(100svh-76px)] lg:min-h-[620px]">
      <div
        className="pointer-events-none absolute inset-0 bg-[url('/images/hero-background.webp')] bg-[length:100%_100%] bg-center bg-no-repeat"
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

        <div className="relative min-h-0 lg:-ml-12">
          <div className="relative mx-auto aspect-square w-full max-w-[500px]">
            {/* The portrait sits behind the cube and is uncovered by a diagonal wipe. */}
            <motion.div
              initial={reduceMotion ? false : { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" }}
              animate={{ clipPath: portraitFrame }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 2.05, delay: 1.15, ease: [0.76, 0, 0.24, 1] }
              }
              className="absolute inset-0 overflow-hidden bg-gradient-to-br from-sky-400/10 via-blue-500/5 to-transparent"
              style={{ clipPath: reduceMotion ? portraitFrame : undefined }}
            >
              <img
                src="/images/hero-profile-photo.png"
                alt="Birendra Sasmal"
                className="h-full w-full object-contain object-center"
                draggable={false}
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-b from-transparent via-[#020a12]/35 to-[#020a12]/95"
                aria-hidden="true"
              />
            </motion.div>

            {!reduceMotion && (
              <motion.div
                initial={{ x: "-145%", opacity: 0 }}
                animate={{ x: "145%", opacity: [0, 0.9, 0.75, 0] }}
                transition={{ duration: 1.25, delay: 1.2, ease: [0.65, 0, 0.35, 1] }}
                className="pointer-events-none absolute inset-y-[-12%] left-0 z-20 w-[42%] rotate-[18deg] bg-gradient-to-r from-transparent via-cyan-100/35 to-sky-300/5 blur-[2px]"
                aria-hidden="true"
              />
            )}

            <motion.div
              initial={reduceMotion ? false : { opacity: 1, scale: 1, y: 0 }}
              animate={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: [1, 1, 0], scale: [1, 1, 0.94], y: [0, 0, 8] }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 1.05, delay: 2.1, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1] }
              }
              className="absolute inset-0 z-10"
              aria-hidden="true"
            >
              <RubiksCube reducedMotion={Boolean(reduceMotion)} />
            </motion.div>

            <div
              className="pointer-events-none absolute inset-0 z-30 border border-sky-200/10 [clip-path:polygon(14%_0%,100%_0%,86%_100%,0%_100%)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 right-7 z-20 hidden items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-slate-400/60 md:flex">
        SCROLL TO EXPLORE <ArrowDown className="h-3.5 w-3.5 text-sky-300/80" />
      </div>
    </section>
  );
}
