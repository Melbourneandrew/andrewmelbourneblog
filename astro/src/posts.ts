import type { MarkdownInstance } from "astro";
interface Meta { title: string; slug: string; description: string; date: string; image?: string }
export const posts = Object.values(import.meta.glob<MarkdownInstance<Meta>>("./posts/*.md", {eager: true})).sort((a,b) =>
  Date.parse(b.frontmatter.date) - Date.parse(a.frontmatter.date)
);
