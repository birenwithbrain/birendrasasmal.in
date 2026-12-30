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
    <main className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#07536b] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_68%_26%,#1686a0_0%,#08627b_38%,#06334d_78%,#041629_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(120deg,transparent_35%,rgba(125,225,255,0.12)_50%,transparent_65%)]" />

      <section className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1600px] flex-col justify-between px-6 pb-8 pt-16 sm:px-10 sm:pt-20 lg:px-[7%] lg:pt-24">
        <div className="relative z-20 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-[720px]">
            <p className="mb-5 max-w-[520px] text-[clamp(1.35rem,2.4vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
              Cloud &amp; DevOps enthusiast building practical solutions through curiosity and experimentation.
            </p>
            <div className="grid max-w-[680px] gap-6 text-[11px] leading-[1.75] text-cyan-50/75 sm:grid-cols-2 sm:text-xs">
              <p>
                I&apos;m Birendra Sasmal, a developer focused on cloud infrastructure,
                DevOps, automation, and learning through hands-on projects. I enjoy
                exploring how systems work and turning ideas into something practical.
              </p>
              <p>
                I document what I build and what I learn through practical labs,
                technical articles, and projects. My goal is to turn theoretical
                knowledge into real engineering experience.
              </p>
            </div>
            <Link href="/resume" className="group mt-7 inline-flex items-center gap-3 border-b border-white/55 pb-2 text-xs font-medium tracking-wide text-white transition-colors hover:border-white hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              View Resume <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
        </div>

        <div className="pointer-events-none absolute right-[-8%] top-[-2%] z-0 h-[78%] w-[68%] sm:right-[-3%] sm:w-[62%] lg:right-[1%] lg:top-[-5%] lg:h-[91%] lg:w-[54%]">
          <img src="/images/hero-profile-photo.png" alt="" className="h-full w-full object-contain object-top" draggable={false} fetchPriority="high" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#07536b_0%,rgba(7,83,107,0.78)_10%,rgba(7,83,107,0.12)_42%,transparent_68%),linear-gradient(0deg,#041629_0%,rgba(4,22,41,0.88)_8%,rgba(4,22,41,0.2)_34%,transparent_62%),linear-gradient(180deg,rgba(7,83,107,0.08),transparent_30%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_36%,transparent_30%,rgba(4,22,41,0.12)_72%,rgba(4,22,41,0.42)_100%)]" />
        </div>

        <div className="relative z-10 mt-20 sm:mt-24 lg:mt-16">
          <p className="mb-3 font-mono text-[9px] tracking-[0.32em] text-cyan-100/65 sm:text-[10px]">CLOUD · DEVOPS · AUTOMATION</p>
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
