import Link from "next/link";
import { credentialGroups } from "@/data/credentials";

const previewCredentials = credentialGroups
  .flatMap((group) => group.credentials)
  .filter((credential) => credential.category !== "Course Completion")
  .slice(0, 3);

export function CertificationsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <p className="font-mono text-sm text-muted-foreground">Credentials</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">Certifications & Recognition</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Professional certification, structured learning, and community recognition,
          with links to the corresponding credential records.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {previewCredentials.map((credential) => (
          <article key={credential.title + credential.issuer} className="rounded-xl border border-border bg-card p-6">
            <p className="font-mono text-xs text-muted-foreground">{credential.category}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">{credential.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{credential.issuer}</p>
          </article>
        ))}
      </div>
      <Link href="/certifications" className="mt-6 inline-flex text-sm font-medium underline-offset-4 hover:underline">
        View all credentials
      </Link>
    </section>
  );
}
