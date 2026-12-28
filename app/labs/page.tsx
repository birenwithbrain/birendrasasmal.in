import Link from "next/link";
import { getAllContent } from "@/lib/mdx";

const labs = getAllContent("labs");

export default function LabsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">
          DevOps Labs
        </p>

        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          Learn by building.
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Hands-on experiments where I learn cloud infrastructure, networking,
          automation, and DevOps by actually building and troubleshooting them.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab) => (
          <Link
            key={lab.slug}
            href={`/labs/${lab.slug}`}
            className="rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted"
          >
            <p className="font-mono text-xs text-muted-foreground">
              {lab.frontmatter.category}
            </p>

            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              {lab.frontmatter.title}
            </h2>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {lab.frontmatter.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {lab.frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
