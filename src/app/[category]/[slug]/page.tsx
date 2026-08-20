import { notFound } from "next/navigation";
import Link from "next/link";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import { getAllArticles, getArticleBySlug, getFaqArticles, getFaqSection } from "@/lib/content";
import { FaqAllQuestions, FaqBrowseNav } from "@/components/FaqNavigation";

type Params = { category: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.category !== category) notFound();

  const mdxModule = await evaluate(article.content, { Fragment, jsx, jsxs, development: false });
  const ArticleContent = mdxModule.default;
  const faqSection = article.faqSection ? getFaqSection(article.faqSection) : undefined;
  const relatedQuestions = article.faqSection ? getFaqArticles(article.faqSection) : [];
  const questionIndex = relatedQuestions.findIndex((question) => question.slug === article.slug);
  const nextQuestion = questionIndex >= 0 ? relatedQuestions[questionIndex + 1] : undefined;
  const isFaqIndex = article.slug === "nhs-boys-cross-country-faq";
  const articleMeta = article.topicCount ? `${article.topicCount} topics` : article.readingTime;

  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
        <nav className="muted-text mb-6 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {faqSection ? <><Link href={`/team-guides/nhs-boys-cross-country-faq/${faqSection.slug}`} className="site-link font-semibold">← {faqSection.title}</Link><Link href="/team-guides/nhs-boys-cross-country-faq" className="site-link font-semibold">Main FAQ</Link></> : <Link href={`/${article.category}`} className="site-link font-semibold">← Back to {article.category}</Link>}
          </div>
          <span>{articleMeta}</span>
        </nav>
        <article className="site-panel p-6">
          <div className="mb-4 space-y-3">
            <p className="eyebrow inline-flex rounded-full border border-[var(--gold-soft)] bg-[rgba(212,175,55,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em]">{faqSection?.title ?? article.category}</p>
            <h1 className="primary-text text-3xl font-bold tracking-tight sm:text-4xl">{article.pageTitle ?? article.title}</h1>
            {article.pageSummary ? <p className="muted-text text-base leading-7">{article.pageSummary}</p> : null}
            <p className="muted-text text-sm leading-6">{article.author} · {articleMeta}</p>
          </div>
          <div className="article-content max-w-none"><ArticleContent /></div>
          {isFaqIndex ? <><FaqBrowseNav active="all" /><FaqAllQuestions /></> : null}
          {faqSection ? <nav className="mt-8 border-t border-[var(--gold-soft)] pt-6" aria-label="FAQ question navigation"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><Link href={`/team-guides/nhs-boys-cross-country-faq/${faqSection.slug}`} className="site-link text-sm font-semibold">← All {faqSection.title} questions</Link>{nextQuestion ? <Link href={`/team-guides/${nextQuestion.slug}`} className="button-primary text-center">Next question →</Link> : <Link href="/team-guides/nhs-boys-cross-country-faq" className="button-secondary text-center">Return to main FAQ</Link>}</div></nav> : null}
        </article>
      </div>
    </main>
  );
}
