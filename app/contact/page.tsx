import type { Metadata } from "next";
import { MagneticLink } from "@/components/contact/magnetic-link";

export const metadata: Metadata = {
  title: "Contact | Birendra Sasmal",
  description:
    "Get in touch with Birendra Sasmal about cloud and DevOps projects, collaboration, engineering opportunities, or technical discussions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#070B14] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(30,64,175,0.16),transparent_48%)]" />
      <div className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
        Let&apos;s connect.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
        Whether it&apos;s about a project, collaboration, opportunity, or
        simply talking about cloud and DevOps, feel free to reach out.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-5 md:gap-6">
        <MagneticLink
          href="https://github.com/birenwithbrain/"
          external
          className="inline-flex min-h-12 items-center rounded-md border border-cyan-400/20 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-cyan-300/40 hover:bg-slate-800"
        >
          GitHub
        </MagneticLink>

        <MagneticLink
          href="https://linkedin.com/in/birendra-sasmal"
          external
          className="inline-flex min-h-12 items-center rounded-md border border-slate-800 px-5 py-3 text-sm font-medium transition-colors hover:bg-slate-900"
        >
          LinkedIn
        </MagneticLink>

        <MagneticLink
          href="mailto:birendrasasmal13@gmail.com"
          className="inline-flex min-h-12 items-center rounded-md border border-cyan-300/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors hover:border-cyan-200/50 hover:bg-cyan-400/15"
        >
          Email Me
        </MagneticLink>

        <MagneticLink
          href="/resume"
          className="inline-flex min-h-12 items-center rounded-md border border-slate-800 px-5 py-3 text-sm font-medium transition-colors hover:bg-slate-900"
        >
          View Resume
        </MagneticLink>
      </div>
      </div>
    </section>
  );
}
