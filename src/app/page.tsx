import Image from "next/image";
import Link from "next/link";

const faqTopics = [
  {
    title: "Health & Recovery",
    description: "Sleep, injuries, nutrition, hydration, fueling, and supplements.",
    href: "/team-guides/nhs-boys-cross-country-faq/health-recovery",
  },
  {
    title: "Shoes & Equipment",
    description: "Training shoes, shoe replacement, multiple pairs, and racing spikes.",
    href: "/team-guides/nhs-boys-cross-country-faq/shoes-equipment",
  },
  {
    title: "Training & Development",
    description: "Training zones, practice schedules, offseason running, and long-term development.",
    href: "/team-guides/nhs-boys-cross-country-faq/training-development",
  },
  {
    title: "Racing & Team Culture",
    description: "Race strategy, personal records, teammates, and team traditions.",
    href: "/team-guides/nhs-boys-cross-country-faq/racing-team-culture",
  },
];

export default function Home() {
  return (
    <main className="page-shell pb-16">
      <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-6">
        <section className="site-panel p-6">
          <div className="flex flex-col gap-5 sm:flex-row-reverse sm:items-start sm:justify-between sm:gap-8">
            <div className="logo-tile mx-auto shrink-0 sm:mx-0">
              <Image src="/millerman.jpg" alt="Noblesville Millers logo" width={110} height={110} preload className="h-auto w-[110px] object-contain" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-sm font-semibold uppercase tracking-[0.24em]">Noblesville Millers</p>
              <h1 className="primary-text mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Noblesville Boys Cross Country
              </h1>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Link
                  href="https://athlete.paceright.run"
                  className="button-primary"
                >
                  Athlete Portal
                </Link>
                <Link
                  href="https://parent.paceright.run"
                  className="button-secondary"
                >
                  Parent Portal
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="resources" className="mt-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-sm font-semibold uppercase tracking-[0.24em]">FAQs</p>
              <h2 className="primary-text mt-2 text-2xl font-bold">Browse by topic</h2>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {faqTopics.map((topic) => (
              <Link
                key={topic.href}
                href={topic.href}
                className="site-card p-5"
              >
                <p className="eyebrow text-sm font-semibold uppercase tracking-[0.2em]">
                  {topic.title}
                </p>
                <p className="muted-text mt-3 text-sm leading-6">
                  {topic.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
