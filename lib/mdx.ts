import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ContentItem } from "@/types/content";


const contentDirectory = path.join(process.cwd(), "content");

export function getContentBySlug(
  type: "blog" | "labs",
  slug: string
): ContentItem {
  const filePath = path.join(
    contentDirectory,
    type,
    `${slug}.mdx`
  );

  const fileContent = fs.readFileSync(filePath, "utf8");

  const { data, content } = matter(fileContent);

  const frontmatter = data as ContentItem["frontmatter"];

  return {
    slug,
    frontmatter,
    content,
  };
}

export function getAllContent(
  type: "blog" | "labs"
): ContentItem[] {
  const directory = path.join(contentDirectory, type);

  const files = fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"));

  const content = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");

    return getContentBySlug(type, slug);
  });

  return content.sort(
    (a, b) =>
      new Date(b.frontmatter.date).getTime() -
      new Date(a.frontmatter.date).getTime()
  );
}