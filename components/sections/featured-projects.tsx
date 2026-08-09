import Link from "next/link";

const projects = [
  {
    title: "AWS Infrastructure Lab",
    description:
      "Hands-on AWS networking and infrastructure work covering VPCs, subnets, routing, and cloud architecture.",
    tags: ["AWS", "VPC", "Networking"],
    href: "/projects",
  },
  {
    title: "DevOps Portfolio",
    description:
      "This portfolio website, built to document projects, DevOps labs, technical articles, and my engineering journey.",
    tags: ["Next.js", "TypeScript", "Cloudflare"],
    href: "/projects",
  },
  {
    title: "Coming Soon",
    description:
      "A new project will appear here as I continue building and experimenting.",
    tags: ["Coming Soon"],
    href: "/projects",
  },
];

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      {/* ADD THIS AFTER THE SECTION'S OPENING TAG */}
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

      {/* ADD THE PROJECT GRID AFTER THE DIV ABOVE */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project.title}
            href={project.href}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted"
          >
            <h3 className="text-xl font-semibold tracking-tight">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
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