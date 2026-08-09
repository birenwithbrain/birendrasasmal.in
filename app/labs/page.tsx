import Link from "next/link";

const labs = [
  {
    title: "AWS Transit Gateway",
    slug: "aws-transit-gateway",
    description:
      "Connected VPCs across AWS regions using Transit Gateway and Transit Gateway peering.",
    tags: ["AWS", "Networking", "Transit Gateway"],
  },
  {
    title: "VPC Peering",
    slug: "vpc-peering",
    description:
      "Configured private communication between VPCs and validated connectivity between private resources.",
    tags: ["AWS", "VPC", "Networking"],
  },
  {
    title: "SSM through VPC Endpoints",
    slug: "ssm-vpc-endpoints",
    description:
      "Configured Systems Manager access to private EC2 instances using VPC endpoints instead of a NAT Gateway.",
    tags: ["AWS", "SSM", "VPC Endpoints"],
  },
];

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

      {/* ADD THE LAB GRID AFTER THE INTRO ABOVE */}
      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab) => (
          <Link
            key={lab.title}
            href={`/labs/${lab.slug}`}
            className="rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted"
          >
            <h2 className="text-xl font-semibold tracking-tight">
              {lab.title}
            </h2>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {lab.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {lab.tags.map((tag) => (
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