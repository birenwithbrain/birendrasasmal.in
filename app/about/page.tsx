import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Cloud, Code2, Workflow } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Birendra Sasmal",
  description:
    "Learn about Birendra Sasmal's focus on cloud infrastructure, DevOps, automation, and practical engineering through hands-on projects.",
  alternates: { canonical: "/about" },
};

const focusAreas = [
  { number: "01", title: "Cloud infrastructure", description: "Understanding how reliable systems are designed, connected, and operated.", icon: Cloud },
  { number: "02", title: "DevOps & automation", description: "Exploring workflows that make building and shipping software more dependable.", icon: Workflow },
  { number: "03", title: "Learning by building", description: "Turning concepts into practical labs, experiments, and documented projects.", icon: Code2 },
];

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#030b16] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_18%,rgba(14,116,190,0.18),transparent_34%),radial-gradient(ellipse_at_12%_58%,rgba(8,47,88,0.24),transparent_38%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.13] [background-image:linear-gradient(rgba(125,181,225,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(125,181,225,0.18)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />

      <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-24 sm:px-10 md:pb-28 md:pt-32 lg:px-20">
        <div className="grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div className="relative z-10 max-w-[720px]">
            <div className="mb-8 flex items-center gap-3 font-mono text-[11px] tracking-[0.28em] text-sky-300/80"><span className="h-px w-9 bg-sky-400/70" />ABOUT / THE PERSON BEHIND THE BUILDS</div>
            <h1 className="max-w-[760px] text-[clamp(3.5rem,7.4vw,7rem)] font-semibold leading-[0.91] tracking-[-0.075em] text-white">
              Curious by nature.
              <span className="mt-2 block bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-500 bg-clip-text text-transparent">Building in the cloud.</span>
            </h1>
            <div className="mt-9 h-px w-28 bg-gradient-to-r from-sky-400 to-transparent" />
            <div className="mt-8 max-w-[590px] space-y-5 text-base leading-8 text-slate-300/80 sm:text-lg">
              <p>I&apos;m Birendra Sasmal, a developer focused on cloud infrastructure, DevOps, automation, and learning through hands-on projects.</p>
              <p>I document what I build and what I learn through practical labs, technical articles, and projects. My goal is to turn theoretical knowledge into real engineering experience.</p>
              <p>This website is my engineering portfolio and a record of that journey.</p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link href="/resume" className="group inline-flex min-h-12 items-center gap-4 rounded-full border border-sky-400/80 bg-sky-400/[0.07] px-6 text-sm font-medium text-white shadow-[0_0_28px_rgba(14,165,233,0.08)] transition duration-300 hover:border-sky-300 hover:bg-sky-400/[0.14] hover:shadow-[0_0_34px_rgba(14,165,233,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300">
                View Resume <ArrowUpRight className="h-4 w-4 text-sky-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a href="#focus" className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300">A little more about me <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" /></a>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center lg:-mr-5">
            <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-sky-300/10" />
            <div aria-hidden="true" className="absolute inset-[17%] rounded-full border border-dashed border-sky-300/15 [animation:spin_48s_linear_infinite]" />
            <div aria-hidden="true" className="absolute inset-[27%] rounded-full border border-sky-300/10" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-px w-[90%] -translate-x-1/2 -translate-y-1/2 rotate-[-32deg] bg-gradient-to-r from-transparent via-sky-300/25 to-transparent" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[90%] w-px -translate-x-1/2 -translate-y-1/2 rotate-[32deg] bg-gradient-to-b from-transparent via-sky-300/20 to-transparent" />
            <div className="relative flex h-[48%] w-[48%] items-center justify-center rounded-full border border-sky-200/25 bg-[radial-gradient(circle_at_35%_28%,rgba(56,189,248,0.24),rgba(7,28,52,0.78)_58%,rgba(2,10,20,0.96))] shadow-[0_0_90px_rgba(14,165,233,0.16),inset_0_0_42px_rgba(56,189,248,0.08)] backdrop-blur-xl">
              <div aria-hidden="true" className="absolute inset-3 rounded-full border border-sky-200/10" />
              <div className="text-center"><span className="block font-mono text-[10px] tracking-[0.3em] text-sky-300/70">EXPLORING</span><span className="mt-2 block text-4xl font-semibold tracking-[-0.08em] text-white sm:text-5xl">BS<span className="text-sky-400">.</span></span><span className="mt-2 block text-[10px] tracking-[0.18em] text-slate-400">CLOUD · DEVOPS</span></div>
            </div>
            <div className="absolute right-[2%] top-[18%] flex items-center gap-2 rounded-xl border border-sky-300/20 bg-[#071a2d]/80 px-3 py-2.5 text-xs text-sky-100 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl"><Cloud className="h-4 w-4 text-sky-300" /> Cloud</div>
            <div className="absolute bottom-[17%] right-[1%] flex items-center gap-2 rounded-xl border border-sky-300/20 bg-[#071a2d]/80 px-3 py-2.5 text-xs text-sky-100 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl"><Workflow className="h-4 w-4 text-sky-300" /> Automation</div>
            <div className="absolute bottom-[20%] left-[0%] flex items-center gap-2 rounded-xl border border-sky-300/20 bg-[#071a2d]/80 px-3 py-2.5 text-xs text-sky-100 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl"><Code2 className="h-4 w-4 text-sky-300" /> DevOps</div>
            <div className="absolute left-[8%] top-[20%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_5px_rgba(34,211,238,0.35)]" />
            <div className="absolute bottom-[8%] right-[28%] h-1.5 w-1.5 rounded-full bg-blue-300 shadow-[0_0_16px_4px_rgba(96,165,250,0.4)]" />
          </div>
        </div>

        <div id="focus" className="mt-24 scroll-mt-24 border-t border-sky-200/10 pt-8 md:mt-32">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div><p className="mb-3 font-mono text-[10px] tracking-[0.28em] text-sky-300/70">WHAT I&apos;M DRAWN TO</p><h2 className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">The things I keep building toward.</h2></div>
            <span className="hidden font-mono text-xs text-slate-500 md:block">01 — 03</span>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {focusAreas.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.number} className="group relative overflow-hidden rounded-2xl border border-sky-200/10 bg-gradient-to-br from-sky-300/[0.07] to-white/[0.015] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:from-sky-300/[0.11]">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-sky-400/[0.07] blur-3xl transition duration-500 group-hover:bg-sky-400/[0.14]" />
                  <div className="relative flex items-start justify-between"><Icon className="h-6 w-6 text-sky-300" strokeWidth={1.6} /><span className="font-mono text-[10px] tracking-widest text-slate-500">{item.number}</span></div>
                  <h3 className="relative mt-10 text-xl font-medium tracking-tight text-slate-100">{item.title}</h3>
                  <p className="relative mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
                  <ArrowRight className="relative mt-7 h-4 w-4 text-sky-400/70 transition-transform group-hover:translate-x-1" />
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
