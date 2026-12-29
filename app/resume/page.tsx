import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume | Birendra Sasmal",
  description:
    "View or download Birendra Sasmal's resume, covering education, technical skills, projects, and professional development.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <p className="font-mono text-sm text-muted-foreground">
          Resume
        </p>

        <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
          My professional journey.
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          A concise overview of my education, projects, technical skills,
          certifications, and experience.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View resume
          </a>

          <a
            href="/resume.pdf"
            download="Birendra-Sasmal-Resume.pdf"
            className="inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
