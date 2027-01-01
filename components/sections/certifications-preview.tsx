import Link from "next/link";
import { credentialGroups } from "@/data/credentials";

const previewCredentials = credentialGroups
  .flatMap((group) => group.credentials)
  .filter((credential) => credential.category !== "Course Completion")
  .slice(0, 3);

export function CertificationsPreview() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Certifications & Recognition</h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Professional certification, structured learning, and community recognition,
          with links to the corresponding credential records.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {previewCredentials.map((credential) => (
          <article
            key={credential.title + credential.issuer}
            className="rounded-xl border border-slate-800 bg-slate-900/75 p-6 transition-colors hover:border-slate-700 hover:bg-slate-900"
          >
            <p className="font-mono text-xs text-slate-400">{credential.category}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">{credential.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{credential.issuer}</p>
          </article>
        ))}
      </div>
      <Link href="/certifications" className="mt-6 inline-flex text-sm font-medium text-slate-200 underline-offset-4 transition-colors hover:text-cyan-200 hover:underline">
        View all credentials
      </Link>
    </section>
  );
}
