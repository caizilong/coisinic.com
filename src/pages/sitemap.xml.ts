import type { APIRoute } from "astro";
import { getAllPosts } from "../lib/posts";

export const GET: APIRoute = ({ site }) => {
  const baseURL = site ?? new URL("https://coisinic.com");
  const pages: Array<{
    path: string;
    lastmod?: string;
    priority: string;
  }> = [
    { path: "/", priority: "1.0" },
    { path: "/blog/", priority: "0.9" },
    ...getAllPosts().map((post) => ({
      path: `/blog/${post.slug}/`,
      lastmod: post.frontmatter.updated ?? post.frontmatter.date,
      priority: "0.8",
    })),
  ];

  const urls = pages
    .map(
      ({ path, lastmod, priority }) => `
  <url>
    <loc>${new URL(path, baseURL).href}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""}
    <priority>${priority}</priority>
  </url>`,
    )
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  );
};
