import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

import { Article } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

/**
 * Returns every published article.
 */
export function getAllArticles(): Article[] {
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const articles = files.map((file) => {
    const filePath = path.join(CONTENT_DIR, file);
    const source = fs.readFileSync(filePath, "utf8");

    const { data, content } = matter(source);

    return {
      title: data.title,
      slug: data.slug,
      category: data.category,
      summary: data.summary,
      pageTitle: data.pageTitle,
      pageSummary: data.pageSummary,
      topicCount: data.topicCount,
      author: data.author,
      published: data.published,
      featured: data.featured,
      order: data.order,
      faqSection: data.faqSection,
      faqOrder: data.faqOrder,
      lastUpdated: data.lastUpdated,
      audience: data.audience ?? [],
      tags: data.tags ?? [],
      content,
      readingTime: readingTime(content).text,
      fileName: file,
    } as Article;
  });

  return articles
    .filter((article) => article.published)
    .sort((a, b) => {
      const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
      return orderA - orderB;
    });
}

/**
 * Returns one article by slug.
 */
export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

/**
 * Returns featured articles.
 */
export function getFeaturedArticles(): Article[] {
  return getAllArticles().filter((article) => article.featured);
}

export const FAQ_SECTIONS = [
  { slug: "health-recovery", title: "Health & Recovery", description: "Sleep, injury communication, nutrition, hydration, race-day fueling, and supplements." },
  { slug: "shoes-equipment", title: "Shoes & Equipment", description: "Training shoes, shoe rotation, replacement timing, and cross-country spikes." },
  { slug: "training-development", title: "Training & Development", description: "Practice, pace zones, offseason consistency, ownership, and long-term improvement." },
  { slug: "racing-team-culture", title: "Racing & Team Culture", description: "Race planning, learning from results, supporting teammates, and team traditions." },
] as const;

export function getFaqSection(slug: string) {
  return FAQ_SECTIONS.find((section) => section.slug === slug);
}

export function getFaqArticles(section: string): Article[] {
  return getAllArticles()
    .filter((article) => article.faqSection === section)
    .sort((a, b) => (a.faqOrder ?? Number.MAX_SAFE_INTEGER) - (b.faqOrder ?? Number.MAX_SAFE_INTEGER));
}

/**
 * Returns articles in a category.
 */
export function getArticlesByCategory(category: Article["category"]): Article[] {
  return getAllArticles().filter(
    (article) => article.category === category
  );
}

/**
 * Returns all categories that have published articles.
 */
export function getCategories(): string[] {
  return Array.from(new Set(getAllArticles().map((article) => article.category))).sort();
}

/**
 * Converts a category slug into a human-readable label.
 */
export function formatCategoryLabel(category: string): string {
  return category
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
