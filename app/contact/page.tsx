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
    <section className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
        Let&apos;s connect.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
        Whether it&apos;s about a project, collaboration, opportunity, or
        simply talking about cloud and DevOps, feel free to reach out.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-1">
        <MagneticLink
          href="https://github.com/birenwithbrain/"
          external
          className="inline-flex min-h-12 items-center rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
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
          className="inline-flex min-h-12 items-center rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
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
    </section>
  );
}
