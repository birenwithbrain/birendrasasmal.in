import Link from "next/link";
import { getAllContent } from "@/lib/mdx";

const articles = getAllContent("blog");

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">
          Blog
        </p>

        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          Notes from the journey.
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Technical articles about cloud, DevOps, networking, automation,
          and the things I learn while building.
        </p>
      </div>

      {/* ADD THE ARTICLE LIST AFTER THE INTRO ABOVE */}
      <div className="mt-16 divide-y divide-border border-y border-border">
        {articles.map((article) => (
          <article key={article.slug} className="py-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {article.frontmatter.category}
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  <Link href={`/blog/${article.slug}`}>
                    {article.frontmatter.title}
                  </Link>
                </h2>

                <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                  {article.frontmatter.description}
                </p>
              </div>

              <span className="shrink-0 text-sm text-muted-foreground">
                {article.frontmatter.date}
              </span>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}