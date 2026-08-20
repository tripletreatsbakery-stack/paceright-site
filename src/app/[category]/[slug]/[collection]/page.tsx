import { notFound } from "next/navigation";
import Link from "next/link";
import { FAQ_SECTIONS, getFaqArticles, getFaqSection } from "@/lib/content";
import { FaqBrowseNav, FaqQuestionList } from "@/components/FaqNavigation";

type Params = { category: string; slug: string; collection: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return FAQ_SECTIONS.map((section) => ({
    category: "team-guides",
    slug: "nhs-boys-cross-country-faq",
    collection: section.slug,
  }));
}

export default async function FaqCollectionPage({ params }: { params: Promise<Params> }) {
  const { category, slug, collection } = await params;
  const section = getFaqSection(collection);
  if (category !== "team-guides" || slug !== "nhs-boys-cross-country-faq" || !section) notFound();
  const questions = getFaqArticles(section.slug);
  return <main className="page-shell"><div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-12">
    <nav className="mb-6 flex flex-wrap gap-x-4 gap-y-2 text-sm"><Link href="/team-guides/nhs-boys-cross-country-faq" className="site-link font-semibold">← Main FAQ</Link><Link href="/team-guides" className="site-link font-semibold">Team Guides</Link></nav>
    <header className="space-y-3"><p className="eyebrow text-sm font-semibold uppercase tracking-[0.2em]">NHS Boys Cross Country: FAQ &amp; Guidance</p><h1 className="primary-text text-3xl font-bold tracking-tight sm:text-4xl">{section.title}</h1><p className="muted-text text-base leading-7">{section.description}</p></header>
    <FaqBrowseNav active={section.slug} />
    <div className="mt-8"><FaqQuestionList questions={questions} /></div>
  </div></main>;
}
