"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, UserRound } from "lucide-react";

function GlassSculpture({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[650px]" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-sky-500/20 blur-[100px]" />
      <div className="absolute inset-[22%] rounded-full bg-cyan-300/10 blur-[65px]" />
      <motion.svg
        viewBox="0 0 620 620"
        className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_0_38px_rgba(14,165,233,0.2)]"
        animate={reduceMotion ? undefined : { y: [0, -9, 0], rotate: [0, 1.2, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="glass-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dffaff" stopOpacity=".34" />
            <stop offset=".42" stopColor="#38bdf8" stopOpacity=".12" />
            <stop offset="1" stopColor="#075985" stopOpacity=".32" />
          </linearGradient>
          <linearGradient id="glass-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0c4a6e" stopOpacity=".55" />
            <stop offset=".5" stopColor="#020617" stopOpacity=".88" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity=".32" />
          </linearGradient>
          <linearGradient id="glass-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#bae6fd" stopOpacity=".52" />
            <stop offset=".55" stopColor="#0c4a6e" stopOpacity=".24" />
            <stop offset="1" stopColor="#020617" stopOpacity=".75" />
          </linearGradient>
          <linearGradient id="orbit-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset=".48" stopColor="#7dd3fc" />
            <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
          <filter id="blue-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Interlocking faceted glass ribbons */}
        <g stroke="#7dd3fc" strokeOpacity=".72" strokeWidth="1.35" strokeLinejoin="round">
          <path d="M190 105 315 45 445 150 426 284 301 345 170 252Z" fill="url(#glass-top)" />
          <path d="M190 105 315 45 282 182 170 252Z" fill="url(#glass-front)" />
          <path d="M315 45 445 150 426 284 282 182Z" fill="url(#glass-side)" />
          <path d="M190 105 282 182 170 252 135 365 70 300 82 175Z" fill="url(#glass-side)" />
          <path d="M282 182 426 284 510 395 384 468 250 375 170 252Z" fill="url(#glass-front)" />
          <path d="M426 284 510 395 384 468 384 342Z" fill="url(#glass-side)" />
          <path d="M170 252 250 375 205 500 82 415 70 300Z" fill="url(#glass-front)" />
          <path d="M250 375 384 468 384 555 252 510 205 500Z" fill="url(#glass-side)" />
          <path d="M205 500 252 510 384 555 320 590 185 535Z" fill="url(#glass-top)" />
          <path d="M250 375 384 342 510 395 384 468Z" fill="url(#glass-top)" />
          <path d="M170 252 282 182 426 284 384 342 250 375Z" fill="url(#glass-side)" />
          <path d="M82 415 205 500 185 535 70 455Z" fill="url(#glass-side)" />
        </g>

        {/* Facet highlights and internal reflections */}
        <g fill="none" stroke="#bae6fd" strokeOpacity=".55" strokeWidth="1">
          <path d="m190 105 92 77 33-137M315 45l-33 137 144 102M170 252l112-70 144 102M250 375l134-33 126 53M205 500l45-125 134 93M82 415l123 85 45-125M384 468l-2 87M70 300l100-48 80 123" />
          <path d="m135 365 115 10 134 93m-214-216 35 113 80 10" strokeOpacity=".28" />
        </g>
        <path d="M190 105 315 45 282 182 170 252 250 375 384 468" fill="none" stroke="#e0f2fe" strokeOpacity=".65" strokeWidth="2" />
        <path d="M82 415 205 500 252 510 384 555" fill="none" stroke="#38bdf8" strokeOpacity=".7" strokeWidth="2" filter="url(#blue-glow)" />

        {/* Orbital light trails */}
        <g fill="none" stroke="url(#orbit-line)" strokeWidth="1.7">
          <ellipse cx="310" cy="310" rx="285" ry="108" transform="rotate(-24 310 310)" />
          <ellipse cx="310" cy="310" rx="240" ry="145" transform="rotate(32 310 310)" strokeOpacity=".35" />
        </g>
        <g filter="url(#blue-glow)">
          <circle cx="70" cy="410" r="6" fill="#7dd3fc" />
          <circle cx="70" cy="410" r="12" fill="none" stroke="#38bdf8" strokeOpacity=".5" />
          <circle cx="532" cy="220" r="6" fill="#7dd3fc" />
          <circle cx="532" cy="220" r="12" fill="none" stroke="#38bdf8" strokeOpacity=".45" />
          <circle cx="450" cy="105" r="4" fill="#bae6fd" />
        </g>
      </motion.svg>

      <motion.div
        className="absolute right-[1%] top-[14%] rounded-full border border-cyan-100/20 bg-[#071522]/80 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-cyan-100/80 shadow-lg backdrop-blur-md"
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        SYSTEMS / 01
      </motion.div>
      <motion.div
        className="absolute bottom-[10%] left-[1%] rounded-full border border-white/10 bg-[#071522]/85 px-3 py-2 font-mono text-[9px] tracking-[0.2em] text-slate-300/80 shadow-lg backdrop-blur-md"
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
    <section className="relative isolate min-h-[min(850px,calc(100svh-4rem))] overflow-hidden bg-[#020a12] font-sans text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_48%,rgba(2,132,199,0.22),transparent_42%),radial-gradient(ellipse_at_42%_100%,rgba(3,105,161,0.2),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-[linear-gradient(180deg,transparent,rgba(2,20,34,0.55)_45%,rgba(1,8,15,0.95))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[12%] h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent shadow-[0_0_35px_8px_rgba(14,165,233,0.12)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[15%] opacity-50 [background:repeating-linear-gradient(90deg,transparent_0,rgba(56,189,248,0.05)_1px,transparent_2px,transparent_90px)]" />

      <div className="relative mx-auto grid min-h-[min(850px,calc(100svh-4rem))] max-w-[1536px] items-center gap-0 px-6 pb-16 pt-12 sm:px-10 lg:grid-cols-[0.92fr_1.08fr] lg:px-20 lg:py-10">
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
          className="relative -my-10 lg:-ml-12 lg:my-0"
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
