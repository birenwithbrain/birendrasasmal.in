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

      <div className="mt-10 flex flex-wrap items-center gap-16 md:gap-20">
        <MagneticLink
          href="https://github.com/birenwithbrain/"
          external
          className="inline-flex min-h-12 items-center rounded-md border border-white/20 bg-[#070B14] px-5 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors hover:border-white/40 hover:bg-slate-900"
        >
          GitHub
        </MagneticLink>

        <MagneticLink
          href="https://linkedin.com/in/birendra-sasmal"
          external
          className="inline-flex min-h-12 items-center rounded-md border border-white bg-white px-5 py-3 text-sm font-medium text-[#070B14] shadow-sm transition-colors hover:border-slate-200 hover:bg-slate-100"
        >
          LinkedIn
        </MagneticLink>

        <MagneticLink
          href="mailto:birendrasasmal13@gmail.com"
          className="inline-flex min-h-12 items-center rounded-md border border-white/20 bg-[#070B14] px-5 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors hover:border-white/40 hover:bg-slate-900"
        >
          Email Me
        </MagneticLink>

        <MagneticLink
          href="/resume"
          className="inline-flex md:hidden min-h-12 items-center rounded-md border border-white bg-white px-5 py-3 text-sm font-medium text-[#070B14] shadow-sm transition-colors hover:border-slate-200 hover:bg-slate-100"
        >
          View Resume
        </MagneticLink>
      </div>
      </div>
    </section>
  );
}
