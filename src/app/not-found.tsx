import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6">
        <section className="site-panel p-6 sm:p-8">
          <p className="eyebrow text-sm font-semibold uppercase tracking-[0.2em]">404</p>
          <h1 className="primary-text mt-3 text-3xl font-bold">Resource not found</h1>
          <p className="muted-text mt-4 leading-7">The resource may have moved or may not be published.</p>
          <Link href="/" className="button-primary mt-6">Return to PaceRight</Link>
        </section>
      </div>
    </main>
  );
}
