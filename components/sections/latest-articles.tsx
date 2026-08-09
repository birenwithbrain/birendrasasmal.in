import Link from "next/link";

const articles = [
  {
    title: "AWS Transit Gateway: Connecting VPCs Across Regions",
    description:
      "A practical walkthrough of connecting AWS VPCs across regions using Transit Gateway peering.",
    date: "2026",
    tags: ["AWS", "Networking"],
  },
  {
    title: "AWS VPC Peering: Connecting Private Networks",
    description:
      "Understanding and implementing private communication between VPCs using VPC Peering.",
    date: "2026",
    tags: ["AWS", "VPC"],
  },
  {
    title: "AWS Systems Manager Session Manager",
    description:
      "Exploring secure EC2 access through Session Manager without relying on SSH.",
    date: "2026",
    tags: ["AWS", "SSM", "DevOps"],
  },
];

export function LatestArticles() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <p className="font-mono text-sm text-muted-foreground">
          Learning in Public
        </p>

        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Latest Articles
        </h2>

        <p className="mt-3 max-w-2xl text-muted-foreground">
          Technical articles documenting what I learn, build, and discover
          throughout my DevOps journey.
        </p>
      </div>

      <div className="divide-y divide-border rounded-xl border border-border">
        {articles.map((article) => (
          <Link
            key={article.title}
            href="/blog"
            className="block p-6 transition-colors hover:bg-muted"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {article.title}
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {article.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span className="shrink-0 text-sm text-muted-foreground">
                {article.date}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}