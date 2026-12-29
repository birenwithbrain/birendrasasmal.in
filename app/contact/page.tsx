import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | Birendra Sasmal",
  description:
    "Get in touch with Birendra Sasmal about cloud and DevOps projects, collaboration, engineering opportunities, or technical discussions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <p className="font-mono text-sm text-muted-foreground">
        Contact
      </p>

      <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
        Let&apos;s connect.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
        Whether it&apos;s about a project, collaboration, opportunity, or
        simply talking about cloud and DevOps, feel free to reach out.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="https://github.com/birenwithbrain/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          GitHub
        </Link>

        <Link
          href="https://linkedin.com/in/birendra-sasmal"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          LinkedIn
        </Link>

        <a
          href="mailto:birendrasasmal13@gmail.com"
          className="rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Email Me
        </a>

        <Link
          href="/resume"
          className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          View Resume
        </Link>
      </div>
    </section>
  );
}
