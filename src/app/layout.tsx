import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "PaceRight",
  description:
    "Health and equipment resources for high-school cross-country athletes and parents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
            <Link href="/" className="site-wordmark text-lg font-bold">
              PaceRight
            </Link>

            <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
              <Link href="/" className="site-nav-link">Home</Link>
              <Link href="/#resources" className="site-nav-link">Resources</Link>
              <a href="https://athlete.paceright.run" target="_blank" rel="noreferrer" className="site-nav-link">
                Athlete Portal
              </a>
              <a href="https://parent.paceright.run" target="_blank" rel="noreferrer" className="site-nav-link">
                Parent Portal
              </a>
            </nav>

            <details className="relative md:hidden">
              <summary className="flex cursor-pointer items-center gap-2 rounded-full border border-[var(--gold)] bg-[var(--panel)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:text-[var(--gold)]">
                Menu
              </summary>
              <div className="site-panel absolute right-0 z-10 mt-2 w-[220px] p-3">
                <Link href="/" className="site-nav-link block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[rgba(212,175,55,0.08)]">
                  Home
                </Link>
                <Link href="/#resources" className="site-nav-link block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[rgba(212,175,55,0.08)]">
                  Resources
                </Link>
                <a href="https://athlete.paceright.run" target="_blank" rel="noreferrer" className="site-nav-link block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[rgba(212,175,55,0.08)]">
                  Athlete Portal
                </a>
                <a href="https://parent.paceright.run" target="_blank" rel="noreferrer" className="site-nav-link block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[rgba(212,175,55,0.08)]">
                  Parent Portal
                </a>
              </div>
            </details>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}
