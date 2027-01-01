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
    <section className="relative isolate min-h-screen overflow-hidden bg-[#070B14] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(30,64,175,0.16),transparent_48%)]" />
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-semibold tracking-tight text-white md:text-6xl">Learning, verified.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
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
                  <h2 id={sectionId} className="text-2xl font-semibold tracking-tight text-white">{group.title}</h2>
                  <p className="mt-2 leading-7 text-slate-400">{group.description}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {group.credentials.map((credential) => {
                    const isFeatured =
                      credential.title === "DevSecOps with Multi Cloud" &&
                      credential.issuer === "NareshIT";

                    return (
                      <article
                        key={credential.title + credential.issuer}
                        className={[
                          "group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300",
                          isFeatured
                            ? "border-cyan-400/65 bg-[linear-gradient(135deg,rgba(8,47,73,0.96),rgba(15,23,42,0.98)_58%,rgba(8,20,39,0.98))] shadow-[0_0_34px_-12px_rgba(34,211,238,0.42)] hover:-translate-y-1 hover:border-cyan-300 hover:shadow-[0_0_42px_-10px_rgba(34,211,238,0.58)]"
                            : "border-slate-800 bg-slate-900/75 hover:border-slate-700 hover:bg-slate-900",
                        ].join(" ")}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md border border-slate-700 bg-slate-950/50 px-2.5 py-1 text-xs font-medium text-slate-300">
                              {credential.category}
                            </span>
                            {isFeatured ? (
                              <span className="rounded-md border border-cyan-300/50 bg-cyan-300/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-cyan-200 shadow-[0_0_14px_-5px_rgba(103,232,249,0.8)]">
                                FEATURED
                              </span>
                            ) : null}
                          </div>
                          {credential.issued ? (
                            <span className="text-xs font-medium text-slate-400">{credential.issued}</span>
                          ) : null}
                        </div>
                        <h3 className="mt-5 text-lg font-semibold leading-7 tracking-tight text-white">{credential.title}</h3>
                        <p className={isFeatured ? "mt-1 text-sm font-medium text-cyan-100" : "mt-1 text-sm text-slate-400"}>
                          {credential.issuer}
                        </p>
                        <p className="mt-4 flex-1 text-sm leading-6 text-slate-300">{credential.description}</p>
                        {credential.credentialId ? (
                          <p className="mt-4 break-all font-mono text-xs text-slate-400">
                            Credential ID: {credential.credentialId}
                          </p>
                        ) : null}
                        <a
                          href={credential.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={[
                            "mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold underline-offset-4 transition-colors hover:underline",
                            isFeatured ? "text-cyan-200 hover:text-white" : "text-slate-200 hover:text-cyan-200",
                          ].join(" ")}
                        >
                          {credential.linkLabel}
                          <ExternalLink aria-hidden="true" className="size-4" />
                        </a>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
