import Link from "next/link";

const navItems = [
  { href: "/", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/tags", label: "Tags" },
  { href: "/about", label: "About" },
  { href: "/search", label: "Search" },
] as const;

export function SiteHeader() {
  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-accent-link focus:bg-bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-accent-link"
      >
        Skip to content
      </a>

      <header className="border-b border-bg-muted">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="shrink-0 font-mono text-sm font-bold text-accent-link hover:no-underline"
          >
            ~ $ whoami<span className="ml-1 text-accent-success">█</span>
          </Link>
          <ul className="flex flex-wrap justify-end gap-x-4 gap-y-1 font-mono text-xs text-text-muted sm:gap-6 sm:text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-text-primary hover:no-underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
