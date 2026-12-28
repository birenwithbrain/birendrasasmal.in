import { getContentBySlug } from "@/lib/mdx";
import { notFound } from "next/navigation";

export default async function LabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let lab;

  try {
    lab = getContentBySlug("labs", slug);
  } catch {
    notFound();
  }

  const { default: MDXContent } = await import(
    `../../../content/labs/${slug}.mdx`
  );

  return (
    <article className="mx-auto max-w-4xl px-6 py-24 md:py-32">
      <p className="font-mono text-sm text-muted-foreground">
        {lab.frontmatter.category} / DevOps Lab
      </p>

      <h1 className="mt-3 text-5xl font-semibold tracking-tight md:text-6xl">
        {lab.frontmatter.title}
      </h1>

      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        {lab.frontmatter.description}
      </p>

      <p className="mt-4 text-sm text-muted-foreground">
        {lab.frontmatter.date}
      </p>

      <div className="mt-12">
        <MDXContent />
      </div>
    </article>
  );
}
