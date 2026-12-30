import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Birendra Sasmal",
  description:
    "Birendra Sasmal explores cloud infrastructure, DevOps, and automation through hands-on projects.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#063b50] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_20%,#087b91_0%,#08647a_35%,#06435a_68%,#031a2b_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[42%] bg-gradient-to-b from-transparent via-[#031b2b]/55 to-[#020d1a]" />

      <section className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1800px] flex-col justify-between px-6 pb-7 pt-10 sm:px-10 sm:pt-16 lg:px-[6.6%] lg:pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute right-[-12%] top-0 z-0 h-[58%] w-[105%] sm:right-[-7%] sm:h-[72%] lg:bottom-[7%] lg:left-[36%] lg:right-[-7%] lg:top-0 lg:h-auto lg:w-auto lg:translate-x-[3%]">
          <img
            src="/images/hero-profile-photo.png"
            alt=""
            className="h-full w-full object-contain object-top"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 48%, rgba(0,0,0,0.94) 59%, rgba(0,0,0,0.68) 73%, rgba(0,0,0,0.28) 88%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, black 0%, black 48%, rgba(0,0,0,0.94) 59%, rgba(0,0,0,0.68) 73%, rgba(0,0,0,0.28) 88%, transparent 100%)",
            }}
            draggable={false}
            fetchPriority="high"
          />
        </div>

        <div className="relative z-20 order-2 max-w-[780px] pt-8 sm:pt-10 lg:order-1 lg:w-[57%] lg:pt-0">
          <h2 className="mb-5 max-w-[700px] text-[clamp(2rem,5vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white lg:mb-6 lg:text-[clamp(1.45rem,2vw,2.25rem)]">
            Cloud &amp; DevOps enthusiast building practical solutions through curiosity.
          </h2>
          <Link href="/resume" className="group mt-5 lg:hidden inline-flex items-center gap-3 border-b border-white/55 pb-2 text-sm font-medium tracking-wide text-white transition-colors hover:border-white hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:text-xs">
            View Resume <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link href="/resume" className="group mb-5 mt-0 hidden items-center gap-3 border-b border-white/55 pb-2 text-xs font-medium tracking-wide text-white transition-colors hover:border-white hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:mb-6 lg:mt-0 lg:inline-flex">
            View Resume <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <p className="max-w-[620px] text-sm leading-7 text-cyan-50/85 sm:text-base sm:leading-8 lg:text-sm lg:leading-[1.9] xl:text-base">
            I&apos;m Birendra, focused on cloud infrastructure, DevOps, and automation. I learn by building practical labs, experimenting with cloud services and deployment workflows, and documenting what I discover. This portfolio brings together the projects I build and the lessons behind them.
          </p>
        </div>

        <div className="relative z-10 order-1 mt-0 lg:order-2 lg:mt-0">
          <h1 className="hidden text-[clamp(3.2rem,13vw,5.5rem)] font-semibold leading-[0.82] tracking-[-0.085em] text-white lg:block lg:whitespace-nowrap lg:text-[clamp(3.1rem,12.8vw,12.5rem)]">
            Birendra Sasmal
          </h1>
          <div className="mt-5 hidden flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-[10px] tracking-[0.16em] text-cyan-50/55 sm:flex lg:mt-8 lg:text-xs">
            <span>LEARNING · BUILDING · ITERATING</span>
            <span>ENGINEERING PORTFOLIO / ABOUT</span>
          </div>
        </div>
      </section>
    </main>
  );
}
