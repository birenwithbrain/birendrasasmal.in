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

export default function CertificationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">
          Certifications
        </p>

        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          Credentials that support the work.
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          A collection of certifications and credentials earned throughout my
          cloud and DevOps journey.
        </p>
      </div>

      {/* ADD THE CERTIFICATION GRID AFTER THE INTRO ABOVE */}
      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certification) => (
          <article
            key={certification.title}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="flex min-h-40 flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">
                  {certification.title}
                </h2>

                <p className="mt-3 text-sm text-muted-foreground">
                  {certification.issuer}
                </p>
              </div>

              <span className="mt-8 w-fit rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
                {certification.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}