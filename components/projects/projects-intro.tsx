"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Layers3 } from "lucide-react";
import { projects } from "@/data/projects";

function DeepSeaFish() {
  return (
    <svg viewBox="0 0 220 110" fill="none" aria-hidden="true" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="fish-body" x1="34" y1="20" x2="174" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B9F5FF" />
          <stop offset=".42" stopColor="#36C9E8" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <filter id="fish-glow" x="0" y="0" width="220" height="110" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <path d="M40 55C65 17 139 13 174 54C139 96 65 93 40 55Z" fill="#38BDF8" opacity=".24" filter="url(#fish-glow)" />
      <path d="M43 54C68 20 137 17 174 54C137 91 68 89 43 54Z" fill="url(#fish-body)" stroke="#C8F7FF" strokeOpacity=".72" strokeWidth="1.5" />
      <path d="M48 54L17 29C22 49 22 62 17 81L48 54Z" fill="#38BDF8" stroke="#A5F3FC" strokeOpacity=".7" />
      <path d="M99 25L116 7L131 25M100 84L118 101L133 83" fill="#38BDF8" fillOpacity=".7" stroke="#A5F3FC" strokeOpacity=".65" />
      <path d="M84 38C105 29 131 31 148 45" stroke="white" strokeOpacity=".38" strokeWidth="2" strokeLinecap="round" />
      <circle cx="151" cy="47" r="4" fill="#061321" />
      <circle cx="152" cy="46" r="1.3" fill="white" />
      <path d="M165 63C171 62 176 59 180 55" stroke="#D9FBFF" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M64 56C74 51 84 50 95 53" stroke="#E0FBFF" strokeOpacity=".4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function ProjectsIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const fishX = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -115]);
  const fishY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 92]);
  const fishRotate = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -12]);

  return (
    <section ref={sectionRef} className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 md:pb-24 md:pt-32">
      <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-end">
        <div>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-cyan-300/80">
            <span className="h-px w-8 bg-cyan-300/70" />
            SELECTED WORK / 2026
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-tight text-white md:text-7xl lg:text-8xl">
            Built with curiosity.
            <span className="block text-slate-500">Driven by systems.</span>
          </h1>
        </div>

        <div className="relative max-w-md pb-2 md:justify-self-end">
          <motion.div
            className="pointer-events-none absolute -top-24 right-4 z-10 h-24 w-48 md:-top-28 md:right-12"
            style={{ x: fishX, y: fishY, rotate: fishRotate }}
            animate={reduceMotion ? undefined : { y: [0, -9, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <DeepSeaFish />
          </motion.div>
          <p className="max-w-md text-base leading-7 text-slate-300 md:text-lg">
            A collection of experiments and engineering work across cloud,
            automation, desktop software, and the web.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <Layers3 className="h-4 w-4 text-cyan-300" />
            <span>{projects.length} projects</span>
            <span className="text-slate-700">/</span>
            <span>{projects.filter((project) => project.status === "Completed").length} completed</span>
            <a
              href="#featured-work"
              className="group ml-2 inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-200/[0.06] px-3 py-2 text-xs text-cyan-100 transition-colors hover:border-cyan-200/60 hover:bg-cyan-200/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Scroll to explore
              <motion.span
                aria-hidden="true"
                animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
