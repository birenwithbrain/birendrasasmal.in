export interface ContentFrontmatter {
  title: string;
  description: string;
  category: string;
  date: string;
  tags: string[];
  status?: string;
  featured?: boolean;
}

export interface ContentItem {
  slug: string;
  frontmatter: ContentFrontmatter;
  content: string;
}
