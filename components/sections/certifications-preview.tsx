import Link from "next/link";

const certifications = [
  {
    title: "AWS Certification",
    issuer: "Amazon Web Services",
    status: "Coming Soon",
  },
  {
    title: "DevOps Certification",
    issuer: "Coming Soon",
    status: "Coming Soon",
  },
  {
    title: "Additional Certification",
    issuer: "Coming Soon",
    status: "Coming Soon",
  },
];

export function CertificationsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-muted-foreground">
            Credentials
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            Certifications
          </h2>

          <p className="mt-3 max-w-2xl text-muted-foreground">
            Certifications and credentials supporting my cloud and DevOps
            journey.
          </p>
        </div>

        <Link
          href="/certifications"
          className="hidden text-sm font-medium md:block"
        >
          View all →
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {certifications.map((certification) => (
          <div
            key={certification.title}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold">
                  {certification.title}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {certification.issuer}
                </p>
              </div>

              <span className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
                {certification.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/certifications"
        className="mt-6 block text-sm font-medium md:hidden"
      >
        View all →
      </Link>
    </section>
  );
}