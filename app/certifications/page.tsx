import type { Metadata } from "next";
import { ArrowUpRight, ExternalLink, FileBadge, ShieldCheck } from "lucide-react";
import { credentialGroups, type Credential } from "@/data/credentials";

export const metadata: Metadata = {
  title: "Certifications & Credentials | Birendra Sasmal",
  description:
    "A curated record of professional certification, structured learning, technical training, and community leadership.",
  alternates: { canonical: "/certifications" },
};

function CredentialDetails({ credential }: { credential: Credential }) {
  return (
    <details className="group/details mt-5 border-t border-white/10 pt-4">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#080d16] [&::-webkit-details-marker]:hidden">
        <span className="grid size-5 place-items-center rounded-full border border-white/20 text-xs transition-transform group-open/details:rotate-45">
          +
        </span>
        Inspect credential record
      </summary>
      <div className="mt-4 grid gap-4 border-l border-sky-300/30 pl-4 text-sm sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Issued by</p>
          <p className="mt-1 text-slate-200">{credential.issuer}</p>
        </div>
        {credential.issued ? (
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Issue date</p>
            <p className="mt-1 text-slate-200">{credential.issued}</p>
          </div>
        ) : null}
        {credential.credentialId ? (
          <div className="sm:col-span-2">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Credential ID</p>
            <p className="mt-1 break-all font-mono text-xs text-slate-300">{credential.credentialId}</p>
          </div>
        ) : null}
        <p className="leading-6 text-slate-400 sm:col-span-2">{credential.description}</p>
        <a
          href={credential.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 font-medium text-sky-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          {credential.linkLabel}
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>
      </div>
    </details>
  );
}

function CredentialRecord({
  credential,
  index,
}: {
  credential: Credential;
  index: number;
}) {
  return (
    <article className="group relative grid gap-4 border-t border-white/10 py-6 transition-colors sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:items-start sm:gap-6">
      <span className="font-mono text-xs tracking-wider text-slate-600">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-xs uppercase tracking-[0.14em] text-sky-200/75">
            {credential.category}
          </span>
          {credential.issued ? (
            <span className="text-xs text-slate-500">{credential.issued}</span>
          ) : null}
        </div>
        <h3 className="mt-2 text-lg font-medium leading-snug tracking-tight text-slate-100 transition-colors group-hover:text-white sm:text-xl">
          {credential.title}
        </h3>
        <p className="mt-1 text-sm text-slate-400">{credential.issuer}</p>
        <CredentialDetails credential={credential} />
      </div>
      <a
        href={credential.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${credential.linkLabel}: ${credential.title}`}
        className="inline-flex w-fit items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 sm:mt-1"
      >
        Verify
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </article>
  );
}

export default function CertificationsPage() {
  const [featuredGroup, ...remainingGroups] = credentialGroups;
  const featuredCredential = featuredGroup?.credentials[0];
  const credentialCount = credentialGroups.reduce(
    (total, group) => total + group.credentials.length,
    0,
  );

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080d16] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(ellipse_at_52%_0%,rgba(42,102,165,0.2),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-14rem] top-[36rem] -z-10 size-[30rem] rounded-full border border-sky-200/[0.045] shadow-[0_0_120px_rgba(47,111,176,0.08)]"
      />

      <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-8 md:pt-32 lg:px-10">
        <header className="grid gap-10 border-b border-white/10 pb-14 md:grid-cols-[minmax(0,1fr)_13rem] md:items-end md:pb-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl md:text-7xl">
              Credentials,
              <span className="block text-slate-400">earned.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              A record of learning, exploration, and professional development.
              Each credential is presented with its source and a path to verification.
            </p>
          </div>
          <div className="flex items-end gap-4 md:justify-end">
            <span className="h-12 w-px bg-sky-300/50" aria-hidden="true" />
            <div>
              <p className="font-mono text-4xl tracking-tight text-white">{String(credentialCount).padStart(2, "0")}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-500">Credential records</p>
            </div>
          </div>
        </header>

        {featuredCredential ? (
          <section aria-labelledby="featured-credential" className="relative py-14 md:py-20">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(20rem,1.2fr)] lg:items-center lg:gap-16">
              <div className="max-w-md">
                <div className="flex items-center gap-3 text-sm text-sky-200/80">
                  <ShieldCheck aria-hidden="true" className="size-4" />
                  Principal record
                </div>
                <h2 id="featured-credential" className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
                  The foundation of the archive.
                </h2>
                <p className="mt-4 leading-7 text-slate-400">
                  The professional certification is given its own space. The remaining records are arranged as a catalogue of continued learning.
                </p>
              </div>

              <article className="relative overflow-hidden border border-sky-200/15 bg-[linear-gradient(135deg,rgba(23,39,59,0.88),rgba(11,18,29,0.96)_62%)] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.24)] sm:p-8 md:p-10">
                <div aria-hidden="true" className="absolute -right-16 -top-20 size-64 rounded-full border border-sky-200/10 shadow-[0_0_90px_rgba(72,142,207,0.12)]" />
                <div aria-hidden="true" className="absolute -right-5 -top-9 size-44 rounded-full border border-sky-200/[0.07]" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid size-12 place-items-center border border-sky-100/20 bg-sky-100/[0.06] text-sky-100">
                      <FileBadge aria-hidden="true" className="size-6" />
                    </div>
                    <span className="font-mono text-xs tracking-[0.18em] text-slate-500">RECORD / 001</span>
                  </div>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-sky-200/75">{featuredCredential.category}</p>
                  <h3 className="mt-3 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.025em] text-white sm:text-3xl">
                    {featuredCredential.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-400">{featuredCredential.issuer}</p>
                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5 text-sm">
                    {featuredCredential.issued ? (
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Issued</p>
                        <p className="mt-1 text-slate-200">{featuredCredential.issued}</p>
                      </div>
                    ) : null}
                    {featuredCredential.credentialId ? (
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-[0.14em] text-slate-500">Credential ID</p>
                        <p className="mt-1 break-all font-mono text-xs text-slate-300">{featuredCredential.credentialId}</p>
                      </div>
                    ) : null}
                  </div>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">{featuredCredential.description}</p>
                  <a
                    href={featuredCredential.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 border border-sky-200/25 bg-sky-200/[0.07] px-4 py-3 text-sm font-medium text-sky-100 transition-colors hover:border-sky-100/50 hover:bg-sky-200/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
                  >
                    {featuredCredential.linkLabel}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </div>
              </article>
            </div>
          </section>
        ) : null}

        <div className="border-t border-white/10 pt-12 md:pt-16">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">The collection</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Further records, grouped by the kind of learning or recognition they represent.
              </p>
            </div>
            <span className="font-mono text-xs tracking-wider text-slate-500">ARCHIVE / 002—{String(credentialCount).padStart(2, "0")}</span>
          </div>

          <div className="space-y-14">
            {remainingGroups.map((group, groupIndex) => (
              <section key={group.title} aria-labelledby={`group-${groupIndex}`} className="grid gap-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
                <div className="lg:pt-6">
                  <p className="font-mono text-xs tracking-[0.16em] text-sky-200/60">SECTION {String(groupIndex + 2).padStart(2, "0")}</p>
                  <h3 id={`group-${groupIndex}`} className="mt-3 text-xl font-semibold tracking-tight text-white">{group.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{group.description}</p>
                </div>
                <div>
                  {group.credentials.map((credential, index) => (
                    <CredentialRecord key={credential.title + credential.issuer} credential={credential} index={index} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <footer className="mt-20 border-t border-white/10 pt-8">
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            Learning matters most when it moves beyond the certificate and into the things we build.
          </p>
          <p className="mt-3 text-sm text-slate-500">Explore the projects to see that learning put into practice.</p>
          <a href="/projects" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-sky-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300">
            Explore projects <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </footer>
      </div>
    </main>
  );
}
