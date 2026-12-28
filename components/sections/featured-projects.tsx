import Link from "next/link";
import { getAllContent } from "@/lib/mdx";

const projects = getAllContent("projects")
  .filter((project) => project.frontmatter.featured)
  .slice(0, 3);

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
          A selection of projects where I apply what I learn to real
          engineering problems.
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
                {project.frontmatter.category}
              </p>

              {project.frontmatter.status ? (
                <span className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
                  {project.frontmatter.status}
                </span>
              ) : null}
            </div>

            <h3 className="mt-3 text-xl font-semibold tracking-tight">
              {project.frontmatter.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {project.frontmatter.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-6 text-sm font-medium">
              View project →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
