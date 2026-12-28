import Link from "next/link";
import { getAllContent } from "@/lib/mdx";

const labs = getAllContent("labs").slice(0, 3);

export function LatestLabs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <p className="font-mono text-sm text-muted-foreground">
          Hands-on Learning
        </p>

        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Latest DevOps Labs
        </h2>

        <p className="mt-3 max-w-2xl text-muted-foreground">
          Practical labs where I experiment with cloud infrastructure,
          networking, automation, and DevOps technologies.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {labs.map((lab) => (
          <Link
            key={lab.slug}
            href={`/labs/${lab.slug}`}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted"
          >
            <p className="font-mono text-xs text-muted-foreground">
              {lab.frontmatter.category}
            </p>

            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              {lab.frontmatter.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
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

            <p className="mt-6 text-sm font-medium">
              Explore lab →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
