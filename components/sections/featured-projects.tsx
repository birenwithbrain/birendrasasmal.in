import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";

const projects = getFeaturedProjects(3);

export function FeaturedProjects() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Featured Projects</h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          A quick look at the problems I&apos;m exploring and the tools I use to build solutions.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group rounded-xl border border-slate-800 bg-slate-900/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs text-slate-400">{project.category}</p>
              <span className="rounded-md border border-slate-700 bg-slate-950/50 px-2 py-1 text-xs text-slate-300">
                {project.status}
              </span>
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">{project.title}</h3>
            <p className="mt-2 text-sm font-medium text-slate-400">{project.tagline}</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">{project.problem}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.slice(0, 5).map((technology) => (
                <span key={technology} className="rounded-md border border-slate-700 bg-slate-950/40 px-2 py-1 text-xs text-slate-400">
                  {technology}
                </span>
              ))}
            </div>
            <p className="mt-6 text-sm font-medium text-slate-200 transition-colors group-hover:text-cyan-200">
              View project <span aria-hidden="true">→</span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
