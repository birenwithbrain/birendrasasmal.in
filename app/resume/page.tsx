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

        <p className="mt-6 text-sm leading-7 text-muted-foreground">
          The downloadable resume will be available here soon. In the meantime,
          please use the contact page to request a copy.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
        >
          Contact me
        </a>
      </div>
    </section>
  );
}
