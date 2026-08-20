import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content");
const files = fs.readdirSync(contentDirectory).filter((file) => file.endsWith(".mdx"));
const requiredFields = ["title", "slug", "category", "published", "audience", "tags"];
const faqSections = new Set(["health-recovery", "shoes-equipment", "training-development", "racing-team-culture"]);
const errors = [];
const published = [];
const slugs = new Set();

for (const file of files) {
  const source = fs.readFileSync(path.join(contentDirectory, file), "utf8");
  const { data, content } = matter(source);

  if (!data.published) continue;
  published.push({ file, data, content });

  for (const field of requiredFields) {
    if (data[field] === undefined) errors.push(`${file}: missing ${field}`);
  }

  if (!content.trim()) errors.push(`${file}: empty article body`);
  if (slugs.has(data.slug)) errors.push(`${file}: duplicate slug ${data.slug}`);
  slugs.add(data.slug);

  if (!Array.isArray(data.audience) || data.audience.length === 0) {
    errors.push(`${file}: audience must contain at least one value`);
  }

  if (data.faqSection !== undefined) {
    if (!faqSections.has(data.faqSection)) errors.push(`${file}: invalid faqSection ${data.faqSection}`);
    if (!Number.isInteger(data.faqOrder) || data.faqOrder < 1) errors.push(`${file}: faqOrder must be a positive integer`);
  }
}

const faqArticles = published.filter(({ data }) => data.faqSection);
for (const section of faqSections) {
  const orders = faqArticles
    .filter(({ data }) => data.faqSection === section)
    .map(({ data }) => data.faqOrder)
    .sort((a, b) => a - b);
  const expected = Array.from({ length: orders.length }, (_, index) => index + 1);
  if (JSON.stringify(orders) !== JSON.stringify(expected)) {
    errors.push(`${section}: faqOrder values must be contiguous and unique`);
  }
}

if (faqArticles.length !== 22) errors.push(`expected 22 FAQ questions, found ${faqArticles.length}`);

if (errors.length > 0) {
  console.error(`Content validation failed:\n${errors.map((error) => `- ${error}`).join("\n")}`);
  process.exit(1);
}

console.log(`Validated ${published.length} published articles, including ${faqArticles.length} FAQ questions.`);
