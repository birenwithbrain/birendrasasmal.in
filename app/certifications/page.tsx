import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { credentialGroups } from "@/data/credentials";

export const metadata: Metadata = {
  title: "Certifications & Credentials | Birendra Sasmal",
  description:
    "Professional certification, Google specializations, technical training credentials, and leadership recognition earned by Birendra Sasmal.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">Certifications & Credentials</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">Learning, verified.</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          A record of professional certification, structured learning, technical training,
          and community leadership. Each entry links to its issuing platform or credential record.
        </p>
      </div>
      <div className="mt-16 space-y-16">
        {credentialGroups.map((group) => {
          const sectionId = group.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
          return (
            <section key={group.title} aria-labelledby={sectionId}>
              <div className="mb-6 max-w-2xl">
                <h2 id={sectionId} className="text-2xl font-semibold tracking-tight">{group.title}</h2>
                <p className="mt-2 leading-7 text-muted-foreground">{group.description}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {group.credentials.map((credential) => (
                  <article key={credential.title + credential.issuer} className="flex h-full flex-col rounded-xl border border-border bg-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground">{credential.category}</span>
                      {credential.issued ? <span className="text-xs text-muted-foreground">{credential.issued}</span> : null}
                    </div>
                    <h3 className="mt-5 text-lg font-semibold leading-7 tracking-tight">{credential.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{credential.issuer}</p>
                    <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{credential.description}</p>
                    {credential.credentialId ? <p className="mt-4 break-all font-mono text-xs text-muted-foreground">Credential ID: {credential.credentialId}</p> : null}
                    <a href={credential.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium underline-offset-4 transition-colors hover:underline">
                      {credential.linkLabel}<ExternalLink aria-hidden="true" className="size-4" />
                    </a>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
