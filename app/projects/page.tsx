import Link from "next/link";
import { getAllContent } from "@/lib/mdx";

const projects = getAllContent("projects");

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">
          Projects
        </p>

        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          Things I&apos;ve built.
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Practical projects where I apply cloud, DevOps, networking, and
          software engineering concepts.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted"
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

            <h2 className="mt-3 text-xl font-semibold tracking-tight">
              {project.frontmatter.title}
            </h2>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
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
              View case study →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
