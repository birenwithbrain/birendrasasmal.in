import { notFound } from "next/navigation";
import { getContentBySlug } from "@/lib/mdx";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let project;

  try {
    project = getContentBySlug("projects", slug);
  } catch {
    notFound();
  }

  const { default: MDXContent } = await import(
    `../../../content/projects/${slug}.mdx`
  );

  return (
    <article className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <p className="font-mono text-sm text-muted-foreground">
        {project.frontmatter.category} / Project
      </p>

      <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
        {project.frontmatter.title}
      </h1>

      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        {project.frontmatter.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <span>{project.frontmatter.date}</span>
        {project.frontmatter.status ? (
          <>
            <span aria-hidden="true">·</span>
            <span>{project.frontmatter.status}</span>
          </>
        ) : null}
      </div>

      <div className="mt-12">
        <MDXContent />
      </div>
    </article>
  );
}
