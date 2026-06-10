import Link from "next/link";
import { HeaderNav } from "./HeaderNav.client";

export function SiteHeader() {
  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border focus:border-accent-link focus:bg-bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-accent-link"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-bg-primary/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="shrink-0 text-sm font-semibold text-text-primary transition-colors duration-150 hover:text-accent-link hover:no-underline"
          >
            warmstone
          </Link>
          <HeaderNav />
        </nav>
      </header>
    </>
  );
}
