import type { Metadata } from "next";
import Link from "next/link";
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

      <div className="mt-10 flex flex-wrap items-center gap-1">
        <MagneticLink
          href="https://github.com/birenwithbrain/"
          external
          className="inline-flex min-h-12 items-center rounded-md border border-slate-800 px-5 py-3 text-sm font-medium transition-colors hover:bg-slate-900"
        >
          GitHub
        </MagneticLink>

        <MagneticLink
          href="https://linkedin.com/in/birendra-sasmal"
          external
          className="inline-flex min-h-12 items-center rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          LinkedIn
        </MagneticLink>

        <MagneticLink
          href="mailto:birendrasasmal13@gmail.com"
          className="inline-flex min-h-12 items-center rounded-md bg-white px-5 py-3 text-sm font-medium text-slate-950 transition-opacity hover:opacity-90"
        >
          Email Me
        </MagneticLink>

        <MagneticLink
          href="/resume"
          className="inline-flex min-h-12 items-center rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          View Resume
        </MagneticLink>
      </div>
      </div>
    </section>
  );
}
