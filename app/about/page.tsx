import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Birendra Sasmal",
  description:
    "Learn about Birendra Sasmal's focus on cloud infrastructure, DevOps, automation, and practical engineering through hands-on projects.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
        Building toward a career in Cloud & DevOps.
      </h1>

      <div className="mt-5 md:hidden">
        <Link
          href="/resume"
          className="inline-flex rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          View Resume
        </Link>
      </div>

      <div className="mt-8 space-y-6 text-lg leading-8 text-muted-foreground">
        <p>
          I&apos;m Birendra Sasmal, a developer focused on cloud infrastructure,
          DevOps, automation, and learning through hands-on projects.
        </p>

        <p>
          I document what I build and what I learn through practical labs,
          technical articles, and projects. My goal is to turn theoretical
          knowledge into real engineering experience.
        </p>

        <p>
          This website is my engineering portfolio and a record of that
          journey.
        </p>
      </div>

      <div className="mt-10 hidden md:block">
        <Link
          href="/resume"
          className="inline-flex rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          View Resume
        </Link>
      </div>
    </section>
  );
}
