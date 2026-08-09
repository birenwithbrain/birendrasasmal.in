const labs = {
  "aws-transit-gateway": {
    title: "AWS Transit Gateway",
    description:
      "Connecting VPCs across AWS regions using Transit Gateway and Transit Gateway peering.",
  },

  "vpc-peering": {
    title: "VPC Peering",
    description:
      "Connecting private resources between VPCs using VPC Peering.",
  },

  "ssm-vpc-endpoints": {
    title: "SSM through VPC Endpoints",
    description:
      "Accessing private EC2 instances through Systems Manager using VPC endpoints.",
  },
};

export default async function LabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lab = labs[slug as keyof typeof labs];

  if (!lab) {
    return <div>Lab not found.</div>;
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <p className="font-mono text-sm text-muted-foreground">
        DevOps Lab
      </p>

      <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
        {lab.title}
      </h1>

      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        {lab.description}
      </p>

      {/* MORE LAB CONTENT WILL BE ADDED HERE */}
    </article>
  );
}