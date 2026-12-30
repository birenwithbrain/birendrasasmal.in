import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Birendra Sasmal",
  description:
    "Learn about Birendra Sasmal's focus on cloud infrastructure, DevOps, automation, and practical engineering through hands-on projects.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#063b50] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_20%,#087b91_0%,#08647a_35%,#06435a_68%,#031a2b_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38%] bg-gradient-to-b from-transparent via-[#031b2b]/55 to-[#020d1a]" />
      <section className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1800px] flex-col justify-between px-6 pb-7 pt-16 sm:px-10 sm:pt-20 lg:px-[6.6%] lg:pt-24">
        <div className="relative z-20 max-w-[780px] lg:w-[57%]">
          <h2 className="mb-7 max-w-[700px] text-[clamp(1.65rem,2.45vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
            Cloud &amp; DevOps enthusiast building practical solutions through curiosity and experimentation.
          </h2>
          <div className="grid max-w-[760px] gap-6 text-[11px] leading-[1.8] text-cyan-50/80 sm:grid-cols-2 sm:text-xs">
            <p>I&apos;m Birendra Sasmal, a developer focused on cloud infrastructure, DevOps, automation, and learning through hands-on projects. I enjoy exploring how systems work and turning ideas into something practical.</p>
            <p>I document what I build and what I learn through practical labs, technical articles, and projects. My goal is to turn theoretical knowledge into real engineering experience.</p>
          </div>
          <Link href="/resume" className="group mt-7 inline-flex items-center gap-3 border-b border-white/55 pb-2 text-xs font-medium tracking-wide text-white transition-colors hover:border-white hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            View Resume <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[7%] left-[29%] right-[-7%] top-0 z-0 translate-x-[3%] sm:left-[34%] lg:left-[36%]">
          <img
            src="/images/hero-profile-photo.png"
            alt=""
            className="h-full w-full object-contain object-top"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 18%, rgba(0,0,0,0.62) 38%, black 58%, black 100%), linear-gradient(to bottom, black 0%, black 48%, rgba(0,0,0,0.82) 66%, transparent 100%)",
              maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 18%, rgba(0,0,0,0.62) 38%, black 58%, black 100%), linear-gradient(to bottom, black 0%, black 48%, rgba(0,0,0,0.82) 66%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
            }}
            draggable={false}
            fetchPriority="high"
          />
        </div>
        <div className="relative z-10 mt-[30rem] sm:mt-[27rem] lg:mt-0">
          <p className="mb-3 font-mono text-[9px] tracking-[0.32em] text-cyan-100/70 sm:text-[10px]">CLOUD · DEVOPS · AUTOMATION</p>
          <h1 className="whitespace-nowrap text-[clamp(3.1rem,12.8vw,12.5rem)] font-semibold leading-[0.78] tracking-[-0.085em] text-white">Birendra Sasmal</h1>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-[10px] tracking-[0.16em] text-cyan-50/55 sm:text-xs">
            <span>LEARNING · BUILDING · ITERATING</span>
            <span>ENGINEERING PORTFOLIO / ABOUT</span>
          </div>
        </div>
      </section>
    </main>
  );
}
