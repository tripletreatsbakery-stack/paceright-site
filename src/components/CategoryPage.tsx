import Link from "next/link";

import { getArticlesByCategory } from "@/lib/content";
import { formatCategoryLabel } from "@/lib/content";

type CategoryPageProps = {
  category: string;
};

export default function CategoryPage({ category }: CategoryPageProps) {
  const articles = getArticlesByCategory(category);
  const label = formatCategoryLabel(category);

  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <div className="space-y-3">
          <Link
            href="/"
            className="site-link inline-flex items-center text-sm font-semibold"
          >
            ← Back to PaceRight
          </Link>
          <div className="space-y-2">
            <p className="eyebrow text-sm font-semibold uppercase tracking-[0.2em]">Resources</p>
            <h1 className="primary-text text-3xl font-bold tracking-tight sm:text-4xl">
              {label}
            </h1>
            <p className="muted-text text-base leading-7">
              Practical {label.toLowerCase()} guidance for runners, families, and coaches.
            </p>
          </div>
        </div>

        {articles.length === 0 ? (
          <section className="site-panel muted-text mt-10 p-6">
            <h2 className="primary-text text-2xl font-semibold">Resources coming soon</h2>
            <p className="mt-3 text-sm leading-7">
              There are no published articles in this category yet. Check back soon for new content.
            </p>
          </section>
        ) : (
          <div className="mt-8 space-y-4">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="site-card overflow-hidden px-5 py-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="eyebrow text-sm uppercase tracking-[0.2em]">
                      {article.category}
                    </p>
                    <h2 className="primary-text mt-2 text-xl font-semibold">
                      {article.title}
                    </h2>
                    {article.summary ? (
                      <p className="muted-text mt-3 text-sm leading-7">
                        {article.summary}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <p className="muted-text text-sm">
                      {article.topicCount ? `${article.topicCount} topics` : article.readingTime}
                    </p>
                    <Link
                      href={`/${article.category}/${article.slug}`}
                      className="button-primary px-4 py-2"
                    >
                      Read
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
