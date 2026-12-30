"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Layers3 } from "lucide-react";
import { projects } from "@/data/projects";

export default function ProjectsIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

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
            <span className="block text-cyan-100 md:text-slate-500">Driven by systems.</span>
          </h1>
        </div>

        <div className="relative max-w-md pb-2 md:justify-self-end">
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
