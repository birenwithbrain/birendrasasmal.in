const projects = [
  {
    title: "AWS Infrastructure Lab",
    description:
      "Hands-on AWS infrastructure work covering VPCs, subnets, routing, load balancing, and private workloads.",
    stack: ["AWS", "VPC", "EC2", "Networking"],
  },
  {
    title: "AWS Multi-Region Networking",
    description:
      "Built and tested connectivity between AWS environments across regions using Transit Gateway.",
    stack: ["AWS", "Transit Gateway", "Networking"],
  },
  {
    title: "DevOps Portfolio",
    description:
      "A production-oriented portfolio built to document projects, DevOps labs, technical articles, and my engineering journey.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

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

      {/* ADD THE PROJECT GRID AFTER THE INTRO ABOVE */}
      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-xl border border-border bg-card p-6"
          >
            <h2 className="text-xl font-semibold tracking-tight">
              {project.title}
            </h2>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}