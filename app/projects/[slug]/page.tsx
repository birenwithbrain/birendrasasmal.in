import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import type { Project } from "@/types/project";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Birendra Sasmal",
      description: "The requested project could not be found.",
    };
  }

  return {
    title: `${project.title} | Projects | Birendra Sasmal`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

function DetailList({
  title,
  items,
}: {
  title: string;
  items?: string[];
}) {
  if (!items?.length) return null;

  return (
    <section className="border-t border-border pt-8">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="pl-5">
            <span className="mr-2" aria-hidden="true">•</span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links.length) return null;

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <header>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="font-mono">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.status}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={project.date}>{project.displayDate ?? project.date}</time>
        </div>

        <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-6xl">
          {project.title}
        </h1>

        <p className="mt-4 text-xl leading-8 text-muted-foreground">
          {project.tagline}
        </p>

        <p className="mt-6 text-base leading-8 text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
            >
              {technology}
            </span>
          ))}
        </div>

        <ProjectLinks project={project} />
      </header>

      <div className="mt-16 space-y-10">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">
            The problem
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            {project.problem}
          </p>
        </section>

        <section className="border-t border-border pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            The solution
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            {project.solution}
          </p>
        </section>

        <section className="border-t border-border pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            My contribution
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            {project.contribution.map((item) => (
              <li key={item} className="pl-5">
                <span className="mr-2" aria-hidden="true">•</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <DetailList
          title="Architecture"
          items={project.caseStudy.architecture}
        />
        <DetailList
          title="Implementation"
          items={project.caseStudy.implementation}
        />
        <DetailList
          title="Challenges"
          items={project.caseStudy.challenges}
        />
        <DetailList
          title="Outcomes"
          items={project.caseStudy.outcomes}
        />
        <DetailList
          title="Lessons learned"
          items={project.caseStudy.lessonsLearned}
        />
      </div>

      <div className="mt-16 border-t border-border pt-8">
        <Link
          href="/projects"
          className="text-sm font-medium underline-offset-4 hover:underline"
        >
          <span aria-hidden="true">←</span> Back to all projects
        </Link>
      </div>
    </article>
  );
}
