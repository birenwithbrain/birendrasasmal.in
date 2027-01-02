import type { Metadata } from "next";
import { ResumeDownloadButton } from "@/components/resume/resume-download-button";

export const metadata: Metadata = {
  title: "Resume | Birendra Sasmal",
  description:
    "View or download Birendra Sasmal's resume, covering education, technical skills, projects, and professional development.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#070B14] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(30,64,175,0.16),transparent_48%)]" />
      <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
      <div className="max-w-3xl">
        <h1 className="text-5xl font-semibold tracking-tight md:text-6xl">
          My professional journey.
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-400">
          A concise overview of my education, projects, technical skills,
          certifications, and experience.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6 md:gap-8">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-md border border-white/20 bg-[#070B14] px-5 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors hover:border-white/40 hover:bg-slate-900"
          >
            View resume
          </a>

          <ResumeDownloadButton />
        </div>
      </div>
      </div>
    </section>
  );
}
