"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const nodes = [
  { x: 112, y: 72, delay: 0.1 },
  { x: 260, y: 54, delay: 0.35 },
  { x: 336, y: 164, delay: 0.2 },
  { x: 286, y: 302, delay: 0.5 },
  { x: 112, y: 316, delay: 0.25 },
  { x: 42, y: 190, delay: 0.45 },
];

function NetworkOrb({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden="true">
      <div className="absolute inset-[9%] rounded-full bg-cyan-400/[0.08] blur-[70px]" />
      <div className="absolute inset-[14%] rounded-full border border-cyan-100/[0.09]" />
      <div className="absolute inset-[22%] rounded-full border border-dashed border-cyan-100/[0.13]" />
      <div className="absolute inset-[5%] rounded-full border border-white/[0.05]" />

      <motion.div
        className="absolute inset-[20%] rounded-[34%] border border-cyan-100/20 bg-gradient-to-br from-white/[0.16] via-cyan-200/[0.06] to-blue-500/[0.13] shadow-[inset_1px_1px_35px_rgba(255,255,255,0.09),0_0_90px_rgba(34,211,238,0.13)] backdrop-blur-xl"
        style={{ rotate: 45 }}
        animate={reduceMotion ? undefined : { y: [0, -12, 0], rotate: [45, 48, 45] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-[13%] rounded-[30%] border border-white/10" />
        <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-2xl" />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-100 shadow-[0_0_22px_8px_rgba(103,232,249,0.35)]" />
      </motion.div>

      <svg viewBox="0 0 380 380" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="hero-link" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity=".55" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity=".08" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#hero-link)" strokeWidth="1">
          <path d="M112 72 260 54 336 164 286 302 112 316 42 190Z" />
          <path d="M112 72 190 190 260 54M336 164 190 190 286 302M112 316 190 190 42 190" opacity=".7" />
          <path d="M112 72 286 302M260 54 112 316M42 190 336 164" opacity=".3" />
        </g>
        {nodes.map((node, index) => (
          <g key={index}>
            <circle cx={node.x} cy={node.y} r="10" fill="#22d3ee" opacity=".08" />
            <circle cx={node.x} cy={node.y} r="3" fill="#a5f3fc" />
            <circle cx={node.x} cy={node.y} r="6" fill="none" stroke="#67e8f9" strokeOpacity=".45" />
          </g>
        ))}
        <circle cx="190" cy="190" r="4" fill="#cffafe" />
      </svg>

      <motion.div
        className="absolute right-[5%] top-[17%] rounded-full border border-cyan-100/15 bg-[#0c1b2b]/80 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/75 shadow-lg backdrop-blur-md"
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        SYSTEMS / 01
      </motion.div>
      <motion.div
        className="absolute bottom-[13%] left-[2%] rounded-full border border-white/10 bg-[#0c1b2b]/80 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/75 shadow-lg backdrop-blur-md"
        animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        CONNECTED / ALWAYS LEARNING
      </motion.div>
    </div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#070c15] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_48%,rgba(8,145,178,0.13),transparent_38%),radial-gradient(ellipse_at_15%_5%,rgba(30,64,175,0.12),transparent_35%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />

      <div className="relative mx-auto grid min-h-[min(760px,calc(100svh-4rem))] max-w-7xl items-center gap-4 px-6 py-16 md:grid-cols-[1.02fr_0.98fr] md:py-20 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-2xl"
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-300/80" />
            <p className="font-mono text-[10px] font-medium tracking-[0.28em] text-cyan-100/75 sm:text-xs">
              CLOUD &amp; DEVOPS ENGINEER
            </p>
          </div>

          <h1 className="text-[clamp(3.4rem,7.2vw,6.6rem)] font-semibold leading-[0.94] tracking-[-0.075em]">
            Birendra
            <span className="mt-2 block bg-gradient-to-r from-white via-slate-200 to-cyan-200 bg-clip-text text-transparent">
              Sasmal<span className="text-cyan-300">.</span>
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-slate-300/75 sm:text-lg">
            Building reliable cloud infrastructure and thoughtful automation.
            Exploring how systems can be made simpler, stronger, and more useful.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-cyan-200 px-6 text-sm font-semibold text-slate-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070c15]"
            >
              Explore projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/about"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-medium text-white/85 transition-colors hover:border-white/35 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070c15]"
            >
              A little about me
              <ArrowUpRight className="h-4 w-4 text-cyan-200/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 font-mono text-[9px] tracking-[0.2em] text-slate-400/65 sm:text-[10px]">
            <span>CLOUD INFRASTRUCTURE</span>
            <span className="h-1 w-1 rounded-full bg-cyan-300/60" />
            <span>AUTOMATION</span>
            <span className="h-1 w-1 rounded-full bg-cyan-300/60" />
            <span>RELIABILITY</span>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative -my-4 md:my-0"
        >
          <NetworkOrb reduceMotion={Boolean(reduceMotion)} />
        </motion.div>
      </div>

      <div className="absolute bottom-5 right-6 hidden items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-slate-500 md:flex">
        SCROLL TO EXPLORE <ArrowDownRight className="h-3.5 w-3.5 text-cyan-300/70" />
      </div>
    </section>
  );
}
