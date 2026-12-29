import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";

const projects = getFeaturedProjects(3);

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <p className="font-mono text-sm text-muted-foreground">
          Selected Work
        </p>

        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Featured Projects
        </h2>

        <p className="mt-3 max-w-2xl text-muted-foreground">
          A quick look at the problems I&apos;m exploring and the tools I use
          to build solutions.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

            <h3 className="mt-3 text-xl font-semibold tracking-tight">
              {project.title}
            </h3>

            <p className="mt-2 text-sm font-medium text-muted-foreground">
              {project.tagline}
            </p>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {project.problem}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.slice(0, 5).map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>

            <p className="mt-6 text-sm font-medium">
              View project <span aria-hidden="true">→</span>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
