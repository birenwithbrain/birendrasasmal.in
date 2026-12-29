import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications | Birendra Sasmal",
  description:
    "View verified professional certifications and credentials published by Birendra Sasmal.",
};

export default function CertificationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">
          Certifications
        </p>

        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          Verified credentials.
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          This page is reserved for certifications and credentials that can be
          verified through their issuing organization or certificate link.
        </p>
      </div>

      <div className="mt-16 rounded-xl border border-dashed border-border p-8 md:p-10">
        <h2 className="text-xl font-semibold tracking-tight">
          No credentials published yet
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
          This section will be updated when verified certification details are
          ready. No placeholder or planned credential is presented as earned.
        </p>
      </div>
    </section>
  );
}
