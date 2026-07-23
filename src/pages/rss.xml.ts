import type { APIRoute } from "astro";
import { getAllPosts, toIsoDate } from "../lib/posts";

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

export const GET: APIRoute = ({ site }) => {
  const baseURL = site ?? new URL("https://coisinic.com");
  const posts = getAllPosts();
  const items = posts
    .map(({ frontmatter, slug }) => {
      const url = new URL(`/blog/${slug}/`, baseURL).href;
      return `
    <item>
      <title>${escapeXml(frontmatter.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(toIsoDate(frontmatter.date)).toUTCString()}</pubDate>
      <description>${escapeXml(frontmatter.description)}</description>
      ${frontmatter.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("\n      ")}
    </item>`;
    })
    .join("");

  const latestDate = posts[0]
    ? new Date(toIsoDate(posts[0].frontmatter.date)).toUTCString()
    : new Date().toUTCString();

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Coisinic 笔记</title>
    <link>${new URL("/blog/", baseURL).href}</link>
    <description>记录 Web 开发、工程实践、学习方法和独立开发过程中的思考。</description>
    <language>zh-CN</language>
    <lastBuildDate>${latestDate}</lastBuildDate>
    <atom:link href="${new URL("/rss.xml", baseURL).href}" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
      },
    },
  );
};
