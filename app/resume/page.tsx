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
      </div>

      {/* ADD THE RESUME ACTIONS AFTER THE INTRO ABOVE */}
      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          View Resume
        </a>

        <a
          href="/resume.pdf"
          download
          className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          Download PDF
        </a>
      </div>
    </section>
  );
}