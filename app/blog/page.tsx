const articles = [
  {
    title: "AWS Transit Gateway: Connecting VPCs Across Regions",
    description:
      "A practical walkthrough of connecting AWS VPCs across regions using Transit Gateway.",
    category: "AWS",
    date: "2026",
  },
  {
    title: "AWS VPC Peering: Connecting Private Networks",
    description:
      "Understanding private communication between VPCs using VPC Peering.",
    category: "Networking",
    date: "2026",
  },
  {
    title: "AWS Systems Manager Session Manager",
    description:
      "Learning secure EC2 access through Systems Manager without traditional SSH.",
    category: "DevOps",
    date: "2026",
  },
];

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
          <article key={article.title} className="py-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {article.category}
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  {article.title}
                </h2>

                <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                  {article.description}
                </p>
              </div>

              <span className="shrink-0 text-sm text-muted-foreground">
                {article.date}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}