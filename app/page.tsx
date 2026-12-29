import type { Metadata } from "next";
import Link from "next/link";
import { CommandCenter } from "@/components/sections/command-center";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CertificationsPreview } from "@/components/sections/certifications-preview";

export const metadata: Metadata = {
  title: "Birendra Sasmal | Cloud & DevOps Engineer",
  description:
    "Explore the portfolio of Birendra Sasmal, featuring cloud infrastructure, DevOps projects, automation experiments, and hands-on engineering work.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-4xl">
          <p className="mb-6 font-mono text-sm text-muted-foreground">
            Cloud • DevOps • Automation
          </p>

          <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
            Birendra Sasmal
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
            Building cloud infrastructure, exploring automation, and sharing
            practical engineering work.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              View Projects
            </Link>

            <Link
              href="/contact"
              className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <CommandCenter />
      <FeaturedProjects />
      <CertificationsPreview />
    </>
  );
}
