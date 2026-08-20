import Link from "next/link";

import { FAQ_SECTIONS, getFaqArticles } from "@/lib/content";
import type { Article } from "@/lib/types";

const FAQ_URL = "/team-guides/nhs-boys-cross-country-faq";

export function FaqBrowseNav({ active = "all" }: { active?: string }) {
  const options = [{ slug: "all", title: "All", href: FAQ_URL }, ...FAQ_SECTIONS.map((section) => ({ ...section, href: `${FAQ_URL}/${section.slug}` }))];

  return (
    <nav aria-label="Browse FAQ collections" className="mt-6 flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = active === option.slug;
        return <Link key={option.slug} href={option.href} aria-current={selected ? "page" : undefined} className={selected ? "rounded-full border border-[var(--gold)] bg-[var(--gold)] px-4 py-2 text-sm font-semibold text-black" : "rounded-full border border-[var(--gold-soft)] bg-[var(--panel)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--gold)] hover:text-[var(--gold)]"}>{option.title}</Link>;
      })}
    </nav>
  );
}

export function FaqQuestionList({ questions }: { questions: Article[] }) {
  return (
    <div className="mt-4 grid gap-3">
      {questions.map((question) => <Link key={question.slug} href={`/team-guides/${question.slug}`} className="site-card group p-4"><span className="primary-text font-semibold leading-6 group-hover:text-[var(--gold)]">{question.title}</span><span className="muted-text mt-1 block text-sm">{question.readingTime}</span></Link>)}
    </div>
  );
}

export function FaqAllQuestions() {
  return (
    <div className="mt-10 space-y-10">
      {FAQ_SECTIONS.map((section) => {
        const questions = getFaqArticles(section.slug);
        return <section key={section.slug} aria-labelledby={`faq-${section.slug}`}><div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"><div><h2 id={`faq-${section.slug}`} className="primary-text text-2xl font-semibold">{section.title}</h2><p className="muted-text mt-2 text-sm leading-6">{section.description}</p></div><Link href={`${FAQ_URL}/${section.slug}`} className="site-link shrink-0 text-sm font-semibold">View collection →</Link></div><FaqQuestionList questions={questions} /></section>;
      })}
    </div>
  );
}
