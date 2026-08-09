import { getContentBySlug } from "@/lib/mdx";
import { notFound } from "next/navigation";


export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    let article;

    try {
        article = getContentBySlug("blog", slug);
    } catch {
        notFound();
    }

    const { default: MDXContent } = await import(
        `../../../content/blog/${slug}.mdx`
    );
    return (
        <article>
            <h1>{article.frontmatter.title}</h1>

            <p>{article.frontmatter.description}</p>

            <p>{article.frontmatter.date}</p>

            <div>
                <MDXContent />
            </div>
        </article>
    );
}