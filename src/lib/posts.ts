import type { MarkdownInstance } from "astro";

export type PostAccent = "orange" | "green" | "yellow";

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  readingTime: string;
  featured?: boolean;
  accent?: PostAccent;
}

export type BlogPost = MarkdownInstance<PostFrontmatter> & {
  slug: string;
};

const postModules = import.meta.glob<MarkdownInstance<PostFrontmatter>>(
  "../content/blog/*.md",
  { eager: true },
);

export function getAllPosts(): BlogPost[] {
  return Object.entries(postModules)
    .map(([path, post]) => ({
      ...post,
      slug: path.split("/").at(-1)?.replace(/\.md$/, "") ?? "",
    }))
    .sort(
      (first, second) =>
        new Date(second.frontmatter.date).getTime() -
        new Date(first.frontmatter.date).getTime(),
    );
}

export function getAllTags(posts = getAllPosts()): string[] {
  return [...new Set(posts.flatMap((post) => post.frontmatter.tags))];
}

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Shanghai",
  }).format(new Date(`${date}T00:00:00+08:00`));
}

export function toIsoDate(date: string): string {
  return new Date(`${date}T00:00:00+08:00`).toISOString();
}
