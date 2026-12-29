import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Birendra Sasmal",
  description:
    "Browse cloud, DevOps, automation, and software projects by Birendra Sasmal, including technical details and individual project case studies.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">Projects</p>

        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          Things I&apos;ve built.
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          A selection of practical projects, experiments, and engineering work.
          Each project explains the problem, my contribution, and the technology
          behind it.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs text-muted-foreground">
                {project.category}
              </p>
              <span className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
                {project.status}
              </span>
            </div>

            <h2 className="mt-3 text-xl font-semibold tracking-tight">
              {project.title}
            </h2>

            <p className="mt-2 text-sm font-medium text-muted-foreground">
              {project.tagline}
            </p>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {project.problem}
            </p>

            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              My contribution
            </p>
            <p className="mt-1 text-sm leading-6">
              {project.contribution[0]}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>

            <p className="mt-6 text-sm font-medium">
              Explore case study <span aria-hidden="true">→</span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
