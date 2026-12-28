import Link from "next/link";

export function CertificationsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="rounded-xl border border-border bg-card p-8 md:p-10">
        <p className="font-mono text-sm text-muted-foreground">
          Credentials
        </p>

        <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">
              Certifications
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Verified credentials will be listed here when their details and
              certificate links are ready to publish.
            </p>
          </div>

          <Link
            href="/certifications"
            className="text-sm font-medium underline-offset-4 hover:underline"
          >
            View credentials page
          </Link>
        </div>
      </div>
    </section>
  );
}
