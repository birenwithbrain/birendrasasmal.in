import type { Metadata } from "next";
import ProjectCard from "@/components/projects/project-card";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import ProjectsIntro from "@/components/projects/projects-intro";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Birendra Sasmal",
  description:
    "Selected software, cloud, automation, and DevOps projects by Birendra Sasmal.",
  alternates: { canonical: "/projects" },
};

const featuredSlugs = [
  "magic-arrow",
  "aws-path-based-routing-alb",
  "aws-automated-log-archival",
];

const projectNotes: Record<string, string> = {
  "magic-arrow": "LOCAL AI · VOICE INTERACTION",
  "dynamic-island-for-windows": "DESKTOP · OPEN SOURCE",
  "personal-portfolio": "WEB · PERSONAL BRAND",
  "aws-path-based-routing-alb": "AWS · NETWORKING",
  "aws-automated-log-archival": "AWS · OBSERVABILITY",
};

function ProjectVisual({ slug }: { slug: string }) {
  if (slug === "magic-arrow") {
    return (
      <div className="relative flex h-full min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#071421]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(34,211,238,0.18),transparent_38%),radial-gradient(circle_at_50%_100%,rgba(37,99,235,0.16),transparent_55%)]" />
        <div className="absolute h-44 w-44 rounded-full border border-cyan-200/10" />
        <div className="absolute h-32 w-32 rounded-full border border-cyan-200/15" />
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-100/30 bg-cyan-100/[0.08] shadow-[0_0_70px_rgba(34,211,238,0.24)] backdrop-blur-xl">
          <div className="h-12 w-12 rounded-full bg-cyan-100/20 blur-xl" />
          <div className="absolute h-8 w-8 rounded-full border border-cyan-100/70 bg-cyan-100/10" />
        </div>
        <div className="absolute bottom-6 left-6 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-cyan-100/70">
          LISTENING / THINKING / RESPONDING
        </div>
        <div className="absolute right-6 top-6 font-mono text-xs text-white/35">01 — AI</div>
      </div>
    );
  }

  if (slug === "aws-path-based-routing-alb") {
    return (
      <div className="relative flex h-full min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#091321] p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.2),transparent_55%)]" />
        <div className="relative w-full max-w-md">
          <div className="mx-auto w-fit rounded-lg border border-sky-300/30 bg-sky-300/10 px-5 py-3 text-center">
            <div className="font-mono text-[10px] tracking-[0.18em] text-sky-200/70">ENTRY POINT</div>
            <div className="mt-1 text-sm font-medium text-white">Application Load Balancer</div>
          </div>
          <div className="mx-auto h-8 w-px bg-gradient-to-b from-sky-300/70 to-white/20" />
          <div className="grid grid-cols-3 gap-2">
            {["/api/*", "/app/*", "/static/*"].map((path, index) => (
              <div key={path} className="text-center">
                <div className="mx-auto h-5 w-px bg-white/30" />
                <div className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-2 font-mono text-xs text-sky-100">{path}</div>
                <div className="mx-auto h-5 w-px bg-white/30" />
                <div className="rounded-md border border-white/10 bg-white/[0.07] px-2 py-2 text-[10px] text-white/65">Target {index + 1}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-5 right-6 font-mono text-[10px] tracking-[0.18em] text-white/35">PATH-BASED ROUTING</div>
      </div>
    );
  }

  if (slug === "aws-automated-log-archival") {
    return (
      <div className="relative flex h-full min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0a1420] p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.13),transparent_60%)]" />
        <div className="relative flex w-full max-w-md items-center justify-between gap-2">
          {[
            ["EC2", "LOG SOURCE"],
            ["Lambda", "PROCESS"],
            ["S3", "ARCHIVE"],
            ["Athena", "QUERY"],
          ].map(([name, label], index) => (
            <div key={name} className="flex min-w-0 flex-1 flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200/20 bg-sky-200/[0.08] text-xs font-semibold text-sky-100">{name}</div>
              <span className="mt-3 text-center font-mono text-[8px] tracking-[0.12em] text-white/45">{label}</span>
              {index < 3 && <div className="absolute mt-6 hidden h-px w-[14%] bg-sky-200/30 sm:block" style={{ left: `${(index + 1) * 24.8}%` }} />}
            </div>
          ))}
        </div>
        <div className="absolute bottom-5 left-6 font-mono text-[10px] tracking-[0.18em] text-white/35">COLLECT → ARCHIVE → QUERY</div>
      </div>
    );
  }

  if (slug === "dynamic-island-for-windows") {
    return (
      <div className="relative flex h-full min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#11131b]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(168,85,247,0.2),transparent_55%)]" />
        <div className="relative w-[78%] rounded-[2rem] border border-white/15 bg-black/65 p-3 shadow-2xl backdrop-blur-2xl">
          <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.06] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-300" />
              <span className="text-xs text-white/80">Now playing</span>
            </div>
            <span className="font-mono text-[10px] text-white/45">DESKTOP UI</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Media", "System", "Quick look"].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-4 text-center text-[10px] text-white/60">{item}</div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-5 left-6 font-mono text-[10px] tracking-[0.18em] text-white/35">WINDOWS EXPERIMENT</div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0c1420]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(59,130,246,0.18),transparent_45%)]" />
      <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
        {["Next.js", "TypeScript", "Cloudflare", "GitHub"].map((item, index) => (
          <div key={item} className={`rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs text-white/75 shadow-xl backdrop-blur ${index % 2 ? "translate-y-5" : ""}`}>{item}</div>
        ))}
      </div>
      <div className="absolute bottom-5 left-6 font-mono text-[10px] tracking-[0.18em] text-white/35">BUILT IN PUBLIC</div>
    </div>
  );
}

export default function ProjectsPage() {
  const featuredProjects = projects.filter((project) =>
    featuredSlugs.includes(project.slug),
  );
  const otherProjects = projects.filter(
    (project) => !featuredSlugs.includes(project.slug),
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050914] text-slate-100 selection:bg-cyan-300/30 selection:text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(30,91,150,0.24),transparent_68%)]" />

      <ProjectsIntro />

      <section id="featured-work" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-24">
        <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="font-mono text-xs tracking-[0.2em] text-slate-400">FEATURED WORK</h2>
          <span className="font-mono text-xs text-slate-500">01 — 03</span>
        </div>

        <div className="space-y-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group grid gap-6 rounded-3xl border border-white/10 bg-[#091827]/65 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-colors duration-500 hover:border-cyan-200/30 hover:bg-[#0d2032]/80 md:grid-cols-2 md:gap-8 md:p-6"
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <ProjectVisual slug={project.slug} />
              </div>
              <div className={`flex flex-col justify-center px-2 py-5 md:px-5 md:py-8 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-cyan-200/75">
                  <span>{projectNotes[project.slug]}</span>
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="text-slate-400">{project.status.toUpperCase()}</span>
                </div>
                <h3 className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 md:text-base">
                  {project.tagline}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((technology) => (
                    <span key={technology} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">
                      {technology}
                    </span>
                  ))}
                </div>
                <div className="mt-9 flex items-center gap-2 text-sm font-medium">
                  Explore case study
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </div>
            </ProjectCard>
          ))}
        </div>
      </section>

      {otherProjects.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-28">
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="font-mono text-xs tracking-[0.2em] text-slate-400">MORE EXPERIMENTS & BUILDS</h2>
            <ArrowDownRight className="h-4 w-4 text-slate-400" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-2xl border border-white/10 bg-[#091827]/55 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-colors duration-500 hover:border-cyan-200/30 hover:bg-[#0d2032]/75 md:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-cyan-200/75">{project.category.toUpperCase()}</span>
                  <span className="text-xs text-slate-400">{project.status}</span>
                </div>
                <h3 className="mt-7 text-2xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{project.tagline}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((technology) => (
                    <span key={technology} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">{technology}</span>
                  ))}
                </div>
                <div className="mt-8 flex items-center gap-2 text-sm font-medium">
                  View project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </ProjectCard>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
